import React, { useState, useEffect } from 'react';
import {
  X,
  Key,
  Lock,
  User,
  Globe,
  RefreshCw,
  Eye,
  EyeOff,
  CheckCircle2,
  Trash2,
  Pin,
} from 'lucide-react';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';

const CATEGORIES = [
  'College Portal',
  'WiFi & Network',
  'Academic & Library',
  'Labs & Server',
  'Development & GitHub',
  'General',
];

export function PasswordModal({
  isOpen,
  onClose,
  onSave,
  onDelete,
  itemToEdit = null,
}) {
  const [form, setForm] = useState({
    title: '',
    username: '',
    password: '',
    category: 'College Portal',
    website: '',
    notes: '',
    isPinned: false,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [copiedNotification, setCopiedNotification] = useState(false);

  useEffect(() => {
    if (itemToEdit) {
      setForm({
        title: itemToEdit.title || '',
        username: itemToEdit.username || '',
        password: itemToEdit.password || '',
        category: itemToEdit.category || 'College Portal',
        website: itemToEdit.website || '',
        notes: itemToEdit.notes || '',
        isPinned: !!itemToEdit.isPinned,
      });
    } else {
      setForm({
        title: '',
        username: '',
        password: '',
        category: 'College Portal',
        website: '',
        notes: '',
        isPinned: false,
      });
    }
    setShowPassword(false);
  }, [itemToEdit, isOpen]);

  // Generate strong random password
  const handleGeneratePassword = () => {
    const chars = 'abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNOPQRSTUVWXYZ0123456789!@#$%&*';
    let pass = '';
    for (let i = 0; i < 14; i++) {
      pass += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setForm((prev) => ({ ...prev, password: pass }));
    setShowPassword(true);
    setCopiedNotification(true);
    setTimeout(() => setCopiedNotification(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.username.trim() || !form.password.trim()) {
      return;
    }
    onSave(form);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={itemToEdit ? 'Edit Account Credentials' : 'Add Username & Password'}
      subtitle="Store student portal logins, campus Wi-Fi credentials, and academic passwords."
      maxWidth="max-w-md"
    >
      <form onSubmit={handleSubmit} className="space-y-4 pt-1">
        {/* Service / Platform Title */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Service or Platform <span className="text-[#9AF04F]">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Globe className="w-4 h-4" />
            </div>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="e.g. KTU Student Portal, Campus WiFi"
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-[#151824] border border-slate-300 dark:border-white/[0.08] text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-[#9AF04F]"
              required
            />
          </div>
        </div>

        {/* Username / Email */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Username or Email <span className="text-[#9AF04F]">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <User className="w-4 h-4" />
            </div>
            <input
              type="text"
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
              placeholder="e.g. SCET22CS045 or student@mail.com"
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-[#151824] border border-slate-300 dark:border-white/[0.08] text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-[#9AF04F]"
              required
            />
          </div>
        </div>

        {/* Password with Generator */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Password <span className="text-[#9AF04F]">*</span>
            </label>
            <button
              type="button"
              onClick={handleGeneratePassword}
              className="text-[11px] font-bold text-[#9AF04F] hover:underline flex items-center gap-1"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Generate Strong</span>
            </button>
          </div>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Lock className="w-4 h-4" />
            </div>
            <input
              type={showPassword ? 'text' : 'password'}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="Enter or generate password"
              className="w-full pl-10 pr-11 py-2.5 rounded-2xl bg-slate-50 dark:bg-[#151824] border border-slate-300 dark:border-white/[0.08] text-sm font-mono text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-[#9AF04F]"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-900 dark:hover:text-white"
              aria-label="Toggle password visibility"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {copiedNotification && (
            <p className="text-[11px] text-[#9AF04F] font-semibold mt-1">
              ✨ Strong password generated!
            </p>
          )}
        </div>

        {/* Category & Website Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Category
            </label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-2xl bg-slate-50 dark:bg-[#151824] border border-slate-300 dark:border-white/[0.08] text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#9AF04F]"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Website URL (Optional)
            </label>
            <input
              type="text"
              value={form.website}
              onChange={(e) => setForm({ ...form, website: e.target.value })}
              placeholder="e.g. app.ktu.edu.in"
              className="w-full px-3.5 py-2.5 rounded-2xl bg-slate-50 dark:bg-[#151824] border border-slate-300 dark:border-white/[0.08] text-xs text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-[#9AF04F]"
            />
          </div>
        </div>

        {/* Notes / Security Hint */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Security Notes / Hint (Optional)
          </label>
          <textarea
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
            placeholder="e.g. Register number, security questions, login frequency..."
            rows={2}
            className="w-full px-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-[#151824] border border-slate-300 dark:border-white/[0.08] text-xs text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-[#9AF04F] resize-none"
          />
        </div>

        {/* Pin to Top Checkbox */}
        <div className="flex items-center justify-between pt-1">
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={form.isPinned}
              onChange={(e) => setForm({ ...form, isPinned: e.target.checked })}
              className="w-4 h-4 rounded bg-slate-100 dark:bg-[#151824] border-white/20 text-[#9AF04F] focus:ring-[#9AF04F] focus:ring-offset-0 cursor-pointer"
            />
            <span className="text-xs font-medium text-slate-700 dark:text-slate-300 flex items-center gap-1">
              <Pin className="w-3.5 h-3.5 text-[#9AF04F]" />
              Pin to top of list
            </span>
          </label>
        </div>

        {/* Submit Actions */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-white/[0.08]">
          {itemToEdit && onDelete ? (
            <Button
              type="button"
              variant="dangerOutline"
              size="sm"
              icon={Trash2}
              onClick={() => {
                onDelete(itemToEdit.id);
                onClose();
              }}
            >
              Delete
            </Button>
          ) : (
            <div />
          )}

          <div className="flex items-center gap-2">
            <Button type="button" variant="ghost" size="sm" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="neon" size="sm" icon={CheckCircle2}>
              {itemToEdit ? 'Save Changes' : 'Save Account'}
            </Button>
          </div>
        </div>
      </form>
    </Modal>
  );
}
export default PasswordModal;
