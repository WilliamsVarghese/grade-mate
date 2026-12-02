import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Capacitor } from '@capacitor/core';
import { NativeBiometric } from '@capgo/capacitor-native-biometric';

const AppLockContext = createContext();

const PIN_HASH_KEY = 'grademate_pin_hash_v1';
const IS_DEFAULT_PIN_KEY = 'grademate_is_default_pin_v1';
const LOCK_ENABLED_KEY = 'grademate_lock_enabled_v1';
const BIOMETRIC_CRED_KEY = 'grademate_biometric_cred_v1';

// Default PIN is 1234 (hashed with SHA-256)
const DEFAULT_PIN = '1234';

async function hashPin(pin) {
  const input = `grademate_salt_${pin}`;
  if (window.crypto && window.crypto.subtle) {
    const data = new TextEncoder().encode(input);
    const hashBuffer = await window.crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
  }
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    hash = (hash << 5) - hash + input.charCodeAt(i);
    hash |= 0;
  }
  return `fallback_${hash}`;
}

function bufferToBase64Url(buffer) {
  const bytes = new Uint8Array(buffer);
  let str = '';
  for (const b of bytes) str += String.fromCharCode(b);
  return btoa(str).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlToBuffer(base64url) {
  const base64 = base64url.replace(/-/g, '+').replace(/_/g, '/');
  const pad = base64.length % 4 ? '='.repeat(4 - (base64.length % 4)) : '';
  const binary = atob(base64 + pad);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes.buffer;
}

function isNativePlatform() {
  try {
    return Capacitor.isNativePlatform();
  } catch {
    return false;
  }
}

export function AppLockProvider({ children }) {
  const [lockEnabled, setLockEnabledState] = useState(() => {
    const saved = localStorage.getItem(LOCK_ENABLED_KEY);
    return saved === null ? true : saved === 'true';
  });

  const [isLocked, setIsLocked] = useState(() => {
    const saved = localStorage.getItem(LOCK_ENABLED_KEY);
    return saved === null ? true : saved === 'true';
  });

  const [isDefaultPin, setIsDefaultPin] = useState(() => {
    const flag = localStorage.getItem(IS_DEFAULT_PIN_KEY);
    return flag === null ? true : flag === 'true';
  });

  const [biometricCredId, setBiometricCredId] = useState(() => {
    return localStorage.getItem(BIOMETRIC_CRED_KEY) || null;
  });

  const [biometricSupported, setBiometricSupported] = useState(false);

  // Ensure a default hashed PIN exists and detect native/web biometric availability
  useEffect(() => {
    const initDefaultPin = async () => {
      if (!localStorage.getItem(PIN_HASH_KEY)) {
        const defaultHash = await hashPin(DEFAULT_PIN);
        localStorage.setItem(PIN_HASH_KEY, defaultHash);
        localStorage.setItem(IS_DEFAULT_PIN_KEY, 'true');
        setIsDefaultPin(true);
      }
    };
    initDefaultPin();

    if (isNativePlatform()) {
      NativeBiometric.isAvailable({ useFallback: true })
        .then((res) => setBiometricSupported(!!res?.isAvailable))
        .catch(() => setBiometricSupported(false));
    } else if (
      window.PublicKeyCredential &&
      window.PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable
    ) {
      window.PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable()
        .then((available) => setBiometricSupported(available))
        .catch(() => setBiometricSupported(false));
    }
  }, []);

  const setLockEnabled = useCallback((enabled) => {
    setLockEnabledState(enabled);
    localStorage.setItem(LOCK_ENABLED_KEY, String(enabled));
    if (!enabled) {
      setIsLocked(false);
    }
  }, []);

  const verifyPin = useCallback(async (pin) => {
    if (!/^\d{4}$/.test(pin)) return false;
    const storedHash = localStorage.getItem(PIN_HASH_KEY);
    const enteredHash = await hashPin(pin);
    if (storedHash && enteredHash === storedHash) {
      setIsLocked(false);
      return true;
    }
    return false;
  }, []);

  const updatePin = useCallback(async (newPin) => {
    if (!/^\d{4}$/.test(newPin)) {
      return { success: false, error: 'PIN must be exactly 4 digits.' };
    }
    const newHash = await hashPin(newPin);
    localStorage.setItem(PIN_HASH_KEY, newHash);
    localStorage.setItem(IS_DEFAULT_PIN_KEY, 'false');
    setIsDefaultPin(false);
    return { success: true };
  }, []);

  const lockApp = useCallback(() => {
    setLockEnabledState(true);
    localStorage.setItem(LOCK_ENABLED_KEY, 'true');
    setIsLocked(true);
  }, []);

  const registerBiometric = useCallback(async () => {
    // Native Android / iOS BiometricPrompt
    if (isNativePlatform()) {
      try {
        const avail = await NativeBiometric.isAvailable({ useFallback: true });
        if (!avail?.isAvailable) {
          return {
            success: false,
            error:
              'No fingerprint or biometric lock is enrolled on this phone. Please add a fingerprint in Android Settings first.',
          };
        }

        await NativeBiometric.verifyIdentity({
          reason: 'Verify your fingerprint to enable biometric unlock',
          title: 'Setup Fingerprint Unlock',
          subtitle: 'Verify your identity for GradeMate',
          negativeButtonText: 'Cancel',
        });

        localStorage.setItem(BIOMETRIC_CRED_KEY, 'native_biometric_enabled');
        setBiometricCredId('native_biometric_enabled');
        return { success: true };
      } catch (err) {
        return {
          success: false,
          error: err?.message || 'Fingerprint setup was cancelled or failed.',
        };
      }
    }

    // Web Browser WebAuthn fallback
    if (!window.PublicKeyCredential) {
      return { success: false, error: 'Biometric authentication is not supported in this browser.' };
    }
    try {
      const challenge = new Uint8Array(32);
      window.crypto.getRandomValues(challenge);
      const userId = new Uint8Array(16);
      window.crypto.getRandomValues(userId);

      const credential = await navigator.credentials.create({
        publicKey: {
          challenge,
          rp: { name: 'GradeMate' },
          user: {
            id: userId,
            name: 'grademate-student',
            displayName: 'GradeMate Student',
          },
          pubKeyCredParams: [
            { type: 'public-key', alg: -7 },
            { type: 'public-key', alg: -257 },
          ],
          authenticatorSelection: {
            authenticatorAttachment: 'platform',
            userVerification: 'required',
          },
          timeout: 60000,
        },
      });

      if (credential && credential.rawId) {
        const credId = bufferToBase64Url(credential.rawId);
        localStorage.setItem(BIOMETRIC_CRED_KEY, credId);
        setBiometricCredId(credId);
        return { success: true };
      }
      return { success: false, error: 'Could not register biometric credential.' };
    } catch (err) {
      return {
        success: false,
        error: err?.message || 'Fingerprint / biometric setup was cancelled or unavailable.',
      };
    }
  }, []);

  const unlockWithBiometric = useCallback(async () => {
    // Native Android / iOS BiometricPrompt
    if (isNativePlatform()) {
      if (!biometricCredId) {
        return { success: false, error: 'Fingerprint is not enabled yet. Setup in Settings or tap again.' };
      }
      try {
        await NativeBiometric.verifyIdentity({
          reason: 'Unlock GradeMate with your fingerprint',
          title: 'Unlock GradeMate',
          subtitle: 'Confirm your fingerprint',
          negativeButtonText: 'Use PIN',
        });
        setIsLocked(false);
        return { success: true };
      } catch (err) {
        return {
          success: false,
          error: err?.message || 'Fingerprint verification cancelled or failed.',
        };
      }
    }

    // Web Browser WebAuthn fallback
    if (!biometricCredId || !window.PublicKeyCredential) {
      return { success: false, error: 'Fingerprint is not enrolled on this device yet.' };
    }
    try {
      const challenge = new Uint8Array(32);
      window.crypto.getRandomValues(challenge);

      const assertion = await navigator.credentials.get({
        publicKey: {
          challenge,
          allowCredentials: [
            {
              type: 'public-key',
              id: base64UrlToBuffer(biometricCredId),
            },
          ],
          userVerification: 'required',
          timeout: 60000,
        },
      });

      if (assertion) {
        setIsLocked(false);
        return { success: true };
      }
      return { success: false, error: 'Biometric verification failed.' };
    } catch (err) {
      return {
        success: false,
        error: err?.message || 'Fingerprint verification cancelled or failed.',
      };
    }
  }, [biometricCredId]);

  const removeBiometric = useCallback(() => {
    localStorage.removeItem(BIOMETRIC_CRED_KEY);
    setBiometricCredId(null);
  }, []);

  return (
    <AppLockContext.Provider
      value={{
        isLocked,
        lockEnabled,
        setLockEnabled,
        isDefaultPin,
        biometricEnabled: !!biometricCredId,
        biometricSupported,
        verifyPin,
        updatePin,
        lockApp,
        registerBiometric,
        unlockWithBiometric,
        removeBiometric,
      }}
    >
      {children}
    </AppLockContext.Provider>
  );
}

export function useAppLock() {
  const context = useContext(AppLockContext);
  if (!context) {
    throw new Error('useAppLock must be used within an AppLockProvider');
  }
  return context;
}
