import React, { useState, useEffect, useCallback, useRef } from 'react';
import { GraduationCap, Fingerprint, Delete, ShieldCheck, Lock } from 'lucide-react';
import { useAppLock } from '../../context/AppLockContext';

export function AppLockScreen() {
  const {
    isDefaultPin,
    biometricEnabled,
    biometricSupported,
    verifyPin,
    registerBiometric,
    unlockWithBiometric,
  } = useAppLock();

  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [isShaking, setIsShaking] = useState(false);
  const pinRef = useRef('');
  const isCheckingRef = useRef(false);

  const triggerError = useCallback((msg) => {
    setError(msg);
    setIsShaking(true);
    pinRef.current = '';
    setPin('');
    setTimeout(() => setIsShaking(false), 450);
  }, []);

  const handleDigit = useCallback(
    async (digit) => {
      if (isCheckingRef.current || pinRef.current.length >= 4) return;
      setError('');
      const nextPin = pinRef.current + digit;
      pinRef.current = nextPin;
      setPin(nextPin);

      if (nextPin.length === 4) {
        isCheckingRef.current = true;
        const ok = await verifyPin(nextPin);
        isCheckingRef.current = false;
        if (!ok) {
          triggerError('Incorrect PIN. Please try again.');
        }
      }
    },
    [verifyPin, triggerError]
  );

  const handleBackspace = useCallback(() => {
    if (isCheckingRef.current) return;
    setError('');
    const nextPin = pinRef.current.slice(0, -1);
    pinRef.current = nextPin;
    setPin(nextPin);
  }, []);

  const handleFingerprint = useCallback(async () => {
    setError('');
    if (biometricEnabled) {
      const res = await unlockWithBiometric();
      if (!res.success) {
        setError(res.error || 'Fingerprint verification failed.');
      }
      return;
    }

    if (!biometricSupported) {
      setError('Fingerprint / biometric unlock is not available on this device.');
      return;
    }

    // Offer instant enrollment if supported but not yet enrolled
    const res = await registerBiometric();
    if (res.success) {
      const unlockRes = await unlockWithBiometric();
      if (!unlockRes.success) {
        setError('Fingerprint enrolled! Tap again to unlock.');
      }
    } else {
      setError(res.error || 'Could not enable fingerprint.');
    }
  }, [biometricEnabled, biometricSupported, registerBiometric, unlockWithBiometric]);

  // Physical keyboard support for desktop
  useEffect(() => {
    const onKeyDown = (e) => {
      if (/^[0-9]$/.test(e.key)) {
        handleDigit(e.key);
      } else if (e.key === 'Backspace') {
        handleBackspace();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleDigit, handleBackspace]);

  const digits = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

  return (
    <div className="fixed inset-0 z-[100] bg-[#08090C] text-white flex flex-col items-center justify-center p-4 relative overflow-hidden select-none">
      {/* Ambient Fintech Glows */}
      <div className="absolute top-[-15%] left-[-10%] w-96 h-96 rounded-full bg-[#9AF04F]/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-15%] right-[-10%] w-96 h-96 rounded-full bg-[#9655F5]/15 blur-[120px] pointer-events-none" />

      <div className="w-full max-w-sm relative z-10 flex flex-col items-center">
        {/* Brand Header */}
        <div className="flex items-center gap-2.5 mb-6">
          <div className="w-11 h-11 rounded-2xl bg-[#9AF04F] text-[#0A0D06] flex items-center justify-center shadow-neon-glow">
            <GraduationCap className="w-6 h-6 stroke-[2.5]" />
          </div>
          <div>
            <span className="text-xl font-black tracking-tight text-white">GradeMate</span>
            <div className="flex items-center gap-1 text-[10px] font-bold text-[#9AF04F] uppercase tracking-wider">
              <ShieldCheck className="w-3 h-3" />
              <span>Encrypted Lock</span>
            </div>
          </div>
        </div>

        {/* Lock Card */}
        <div className="w-full bg-[#10121C]/90 backdrop-blur-xl border border-white/[0.08] rounded-3xl p-6 sm:p-7 shadow-2xl flex flex-col items-center">
          <div className="w-10 h-10 rounded-full bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-[#9AF04F] mb-3">
            <Lock className="w-4 h-4" />
          </div>

          <h1 className="text-lg font-black text-white tracking-tight">Unlock GradeMate</h1>
          <p className="text-xs text-slate-400 mt-1 text-center">
            Enter your 4-digit PIN or use Fingerprint
          </p>

          {/* 4 PIN Dots */}
          <div
            className={`flex items-center justify-center gap-4 my-6 ${
              isShaking ? 'animate-shake' : ''
            }`}
          >
            {[0, 1, 2, 3].map((idx) => {
              const filled = idx < pin.length;
              return (
                <div
                  key={idx}
                  className={`w-4 h-4 rounded-full transition-all duration-150 ${
                    error
                      ? 'border-2 border-rose-500 bg-rose-500/20'
                      : filled
                      ? 'bg-[#9AF04F] shadow-neon-sm scale-110'
                      : 'border-2 border-white/20 bg-transparent'
                  }`}
                />
              );
            })}
          </div>

          {/* Error or Default PIN Hint */}
          <div className="h-5 mb-4 flex items-center justify-center">
            {error ? (
              <span className="text-xs font-bold text-rose-400 text-center">{error}</span>
            ) : isDefaultPin ? (
              <span className="text-[11px] font-semibold text-slate-400 bg-white/[0.04] px-3 py-0.5 rounded-full border border-white/[0.06]">
                Default PIN: <strong className="text-[#9AF04F]">1234</strong>
              </span>
            ) : null}
          </div>

          {/* 3x4 Numeric Keypad */}
          <div className="grid grid-cols-3 gap-3 w-full max-w-[260px]">
            {digits.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => handleDigit(d)}
                className="h-14 rounded-2xl bg-white/[0.04] hover:bg-white/[0.1] active:scale-95 active:bg-[#9AF04F] active:text-[#0A0D06] border border-white/[0.06] text-xl font-black text-white transition-all flex items-center justify-center"
              >
                {d}
              </button>
            ))}

            {/* Fingerprint Button */}
            <button
              type="button"
              onClick={handleFingerprint}
              title={biometricEnabled ? 'Unlock with Fingerprint' : 'Setup / Use Fingerprint'}
              className={`h-14 rounded-2xl border flex items-center justify-center transition-all active:scale-95 ${
                biometricEnabled
                  ? 'bg-[#9AF04F]/15 hover:bg-[#9AF04F]/25 border-[#9AF04F]/40 text-[#9AF04F]'
                  : 'bg-[#9655F5]/10 hover:bg-[#9655F5]/20 border-[#9655F5]/30 text-[#C084FC]'
              }`}
            >
              <Fingerprint className="w-6 h-6" />
            </button>

            {/* Zero */}
            <button
              type="button"
              onClick={() => handleDigit('0')}
              className="h-14 rounded-2xl bg-white/[0.04] hover:bg-white/[0.1] active:scale-95 active:bg-[#9AF04F] active:text-[#0A0D06] border border-white/[0.06] text-xl font-black text-white transition-all flex items-center justify-center"
            >
              0
            </button>

            {/* Backspace */}
            <button
              type="button"
              onClick={handleBackspace}
              title="Delete digit"
              className="h-14 rounded-2xl bg-white/[0.03] hover:bg-white/[0.08] active:scale-95 border border-white/[0.05] text-slate-400 hover:text-white transition-all flex items-center justify-center"
            >
              <Delete className="w-5 h-5" />
            </button>
          </div>
        </div>

        <p className="text-[11px] text-slate-500 mt-5 text-center">
          SHA-256 Encrypted PIN &amp; WebAuthn Biometric Protection
        </p>
      </div>
    </div>
  );
}

export default AppLockScreen;
