import React, { useState } from 'react';
import {
  RotateCcw,
  Trash2,
  Sun,
  Moon,
  Laptop,
  Lock,
  Fingerprint,
  KeyRound,
} from 'lucide-react';
import { useAcademic } from '../context/AcademicContext';
import { useTheme } from '../context/ThemeContext';
import { useAppLock } from '../context/AppLockContext';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { ConfirmDialog } from '../components/common/ConfirmDialog';

export function Settings() {
  const {
    lockEnabled,
    setLockEnabled,
    isDefaultPin,
    biometricEnabled,
    biometricSupported,
    updatePin,
    lockApp,
    registerBiometric,
    removeBiometric,
  } = useAppLock();

  const { resetToDefaults, clearAllData } = useAcademic();
  const { theme, setTheme } = useTheme();

  const [newPin, setNewPin] = useState('');
  const [pinStatus, setPinStatus] = useState(null);
  const [bioStatus, setBioStatus] = useState(null);
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);
  const [clearConfirmOpen, setClearConfirmOpen] = useState(false);

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Page Header */}
      <div className="pb-4 border-b border-slate-200 dark:border-white/[0.06]">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs font-bold uppercase tracking-wider text-[#9AF04F]">
            Settings &amp; Security
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
          Settings
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Manage app lock, fingerprint security, theme appearance, and local storage.
        </p>
      </div>

      {/* 1. App Security & Lock Card */}
      <Card
        title="Security & App Lock"
        subtitle="Protect GradeMate with a 4-digit PIN and Fingerprint / Biometric unlock"
      >
        <div className="space-y-4">
          {/* Enable/Disable Lock & Lock Now */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#9AF04F]/15 text-[#9AF04F] flex items-center justify-center shrink-0">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    App Lock Protection
                  </h4>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      lockEnabled
                        ? 'bg-[#9AF04F]/15 text-[#9AF04F]'
                        : 'bg-slate-200 dark:bg-white/10 text-slate-500'
                    }`}
                  >
                    {lockEnabled ? 'Enabled' : 'Disabled'}
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Require 4-digit PIN or Fingerprint when opening the app
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <Button
                variant={lockEnabled ? 'dark' : 'neon'}
                size="sm"
                onClick={() => setLockEnabled(!lockEnabled)}
                className="flex-1 sm:flex-initial"
              >
                {lockEnabled ? 'Disable Lock' : 'Enable Lock'}
              </Button>
              <Button
                variant="neon"
                size="sm"
                icon={Lock}
                onClick={lockApp}
                className="flex-1 sm:flex-initial"
              >
                Lock Now
              </Button>
            </div>
          </div>

          {/* Change 4-Digit PIN */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06] space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <KeyRound className="w-4 h-4 text-[#9AF04F]" />
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  4-Digit Number PIN
                </h4>
              </div>
              {isDefaultPin && (
                <span className="text-[11px] font-bold text-amber-400">
                  Using default PIN (1234)
                </span>
              )}
            </div>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <input
                type="password"
                inputMode="numeric"
                maxLength={4}
                value={newPin}
                onChange={(e) => {
                  setPinStatus(null);
                  setNewPin(e.target.value.replace(/\D/g, '').slice(0, 4));
                }}
                placeholder="Enter new 4-digit PIN"
                className="flex-1 px-3.5 py-2 rounded-xl bg-white dark:bg-[#141724] border border-slate-200 dark:border-white/[0.08] text-sm font-bold text-slate-900 dark:text-white tracking-widest focus:outline-none focus:border-[#9AF04F]"
              />
              <Button
                variant="neon"
                size="sm"
                onClick={async () => {
                  const res = await updatePin(newPin);
                  if (res.success) {
                    setNewPin('');
                    setPinStatus({ ok: true, msg: 'PIN updated & encrypted with SHA-256.' });
                  } else {
                    setPinStatus({ ok: false, msg: res.error });
                  }
                }}
              >
                Save New PIN
              </Button>
            </div>
            {pinStatus && (
              <p className={`text-xs font-semibold ${pinStatus.ok ? 'text-[#9AF04F]' : 'text-rose-400'}`}>
                {pinStatus.msg}
              </p>
            )}
          </div>

          {/* Fingerprint / Biometrics */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#9655F5]/15 text-[#C084FC] flex items-center justify-center shrink-0">
                <Fingerprint className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    Fingerprint / Biometric Unlock
                  </h4>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      biometricEnabled
                        ? 'bg-[#9AF04F]/15 text-[#9AF04F]'
                        : 'bg-slate-200 dark:bg-white/10 text-slate-500'
                    }`}
                  >
                    {biometricEnabled ? 'Enrolled' : 'Not Set'}
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {biometricSupported
                    ? 'Use your device fingerprint or Windows Hello to unlock instantly'
                    : 'WebAuthn platform biometrics may require HTTPS or a supported device'}
                </p>
                {bioStatus && (
                  <p className={`text-xs font-semibold mt-1 ${bioStatus.ok ? 'text-[#9AF04F]' : 'text-rose-400'}`}>
                    {bioStatus.msg}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              {biometricEnabled ? (
                <Button
                  variant="dangerOutline"
                  size="sm"
                  onClick={() => {
                    removeBiometric();
                    setBioStatus({ ok: true, msg: 'Fingerprint credential removed.' });
                  }}
                  className="flex-1 sm:flex-initial"
                >
                  Remove Fingerprint
                </Button>
              ) : (
                <Button
                  variant="dark"
                  size="sm"
                  icon={Fingerprint}
                  onClick={async () => {
                    const res = await registerBiometric();
                    if (res.success) {
                      setBioStatus({ ok: true, msg: 'Fingerprint / Biometric unlock enrolled!' });
                    } else {
                      setBioStatus({ ok: false, msg: res.error });
                    }
                  }}
                  className="flex-1 sm:flex-initial"
                >
                  Setup Fingerprint
                </Button>
              )}
            </div>
          </div>
        </div>
      </Card>

      {/* 2. Theme Selection */}
      <Card
        title="Application Theme Mode"
        subtitle="GradeMate default is the premium dark fintech interface"
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button
            type="button"
            onClick={() => setTheme('dark')}
            className={`p-4 rounded-2xl border text-left flex items-center gap-3 transition-all ${
              theme === 'dark'
                ? 'border-[#9AF04F] bg-[#9AF04F]/10 ring-1 ring-[#9AF04F]'
                : 'border-slate-200 dark:border-white/[0.06] hover:bg-slate-50 dark:hover:bg-white/[0.04]'
            }`}
          >
            <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-[#181B26] text-[#9AF04F] flex items-center justify-center shadow-sm dark:shadow-neon-sm">
              <Moon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900 dark:text-white">Fintech Dark</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Near-black &amp; neon</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setTheme('system')}
            className={`p-4 rounded-2xl border text-left flex items-center gap-3 transition-all ${
              theme === 'system'
                ? 'border-[#9AF04F] bg-[#9AF04F]/10 ring-1 ring-[#9AF04F]'
                : 'border-slate-200 dark:border-white/[0.06] hover:bg-slate-50 dark:hover:bg-white/[0.04]'
            }`}
          >
            <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-[#181B26] text-slate-600 dark:text-slate-300 flex items-center justify-center">
              <Laptop className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900 dark:text-white">Device System</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Sync with OS theme</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setTheme('light')}
            className={`p-4 rounded-2xl border text-left flex items-center gap-3 transition-all ${
              theme === 'light'
                ? 'border-[#9AF04F] bg-[#9AF04F]/10 ring-1 ring-[#9AF04F]'
                : 'border-slate-200 dark:border-white/[0.06] hover:bg-slate-50 dark:hover:bg-white/[0.04]'
            }`}
          >
            <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-[#181B26] text-amber-500 dark:text-amber-400 flex items-center justify-center">
              <Sun className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900 dark:text-white">Light Mode</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">High contrast</p>
            </div>
          </button>
        </div>
      </Card>

      {/* 3. Danger Zone */}
      <Card
        title="Danger Zone"
        subtitle="Reset demo records or purge all application data from local storage"
        className="border-rose-500/20"
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 rounded-2xl bg-rose-500/5 border border-rose-500/20">
          <div>
            <h4 className="text-sm font-bold text-rose-300">
              Reset or Purge Academic Storage
            </h4>
            <p className="text-xs text-rose-300/70 mt-0.5 max-w-xl">
              You can restore the default demonstration data at any time or completely purge all stored subjects, exams, and settings.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Button
              variant="dark"
              size="sm"
              icon={RotateCcw}
              onClick={() => setResetConfirmOpen(true)}
            >
              Reset Demo
            </Button>
            <Button
              variant="danger"
              size="sm"
              icon={Trash2}
              onClick={() => setClearConfirmOpen(true)}
            >
              Clear All Data
            </Button>
          </div>
        </div>
      </Card>

      {/* Confirm Reset Dialog */}
      <ConfirmDialog
        isOpen={resetConfirmOpen}
        onClose={() => setResetConfirmOpen(false)}
        onConfirm={resetToDefaults}
        title="Reset to Sample Data"
        message="Are you sure you want to restore the default sample curriculum data? This will overwrite your current courses and exam schedules with initial demo records."
        confirmText="Reset to Sample"
        variant="neon"
      />

      {/* Confirm Clear All Dialog */}
      <ConfirmDialog
        isOpen={clearConfirmOpen}
        onClose={() => setClearConfirmOpen(false)}
        onConfirm={clearAllData}
        title="Clear All Application Data"
        message="Are you sure you want to wipe all local data? All subjects, marks, past semesters, exams, and settings will be permanently erased from your browser storage."
        confirmText="Yes, Purge Everything"
        variant="danger"
      />
    </div>
  );
}

export default Settings;
