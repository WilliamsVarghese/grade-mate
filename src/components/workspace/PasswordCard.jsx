import React, { useState } from 'react';
import {
  Key,
  Copy,
  Check,
  Eye,
  EyeOff,
  ExternalLink,
  Edit2,
  Trash2,
  Pin,
  Shield,
  Wifi,
  Globe,
  Lock,
} from 'lucide-react';

export function PasswordCard({
  item,
  onEdit,
  onDelete,
  onTogglePin,
}) {
  const [showPassword, setShowPassword] = useState(false);
  const [copiedUser, setCopiedUser] = useState(false);
  const [copiedPass, setCopiedPass] = useState(false);

  const handleCopyUsername = (e) => {
    e.stopPropagation();
    if (!item.username) return;
    navigator.clipboard.writeText(item.username);
    setCopiedUser(true);
    setTimeout(() => setCopiedUser(false), 2000);
  };

  const handleCopyPassword = (e) => {
    e.stopPropagation();
    if (!item.password) return;
    navigator.clipboard.writeText(item.password);
    setCopiedPass(true);
    setTimeout(() => setCopiedPass(false), 2000);
  };

  const getCategoryIcon = (cat) => {
    switch ((cat || '').toLowerCase()) {
      case 'wifi':
      case 'wifi & network':
      case 'network':
        return Wifi;
      case 'college portal':
      case 'portal':
      case 'academic':
        return Globe;
      default:
        return Lock;
    }
  };

  const CategoryIcon = getCategoryIcon(item.category);
  const isPinned = !!item.isPinned;

  return (
    <div
      className={`group relative rounded-2xl p-4 sm:p-4.5 transition-all duration-200 flex flex-col justify-between border ${
        isPinned
          ? 'bg-emerald-50/40 dark:bg-[#131625] border-[#9AF04F] shadow-sm dark:shadow-neon-sm'
          : 'bg-white hover:bg-slate-50 dark:bg-[#11131B] dark:hover:bg-[#141624] border-slate-200 dark:border-white/[0.08] hover:border-slate-300 dark:hover:border-white/[0.2] hover:shadow-md'
      }`}
    >
      <div>
        {/* Top Row: Service Name & Category / Pin */}
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-purple-500/10 dark:bg-[#9655F5]/15 text-purple-700 dark:text-[#C084FC] flex items-center justify-center shrink-0">
              <CategoryIcon className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white tracking-tight truncate">
                {item.title}
              </h3>
              {item.category && (
                <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                  {item.category}
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            {onTogglePin && (
              <button
                type="button"
                onClick={() => onTogglePin(item.id)}
                className={`p-1.5 rounded-lg transition-colors ${
                  isPinned
                    ? 'text-emerald-700 dark:text-[#9AF04F] bg-[#9AF04F]/10'
                    : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 opacity-60 sm:opacity-0 group-hover:opacity-100'
                }`}
                title={isPinned ? 'Unpin' : 'Pin to top'}
              >
                <Pin className={`w-3.5 h-3.5 ${isPinned ? 'fill-current' : ''}`} />
              </button>
            )}
            <button
              type="button"
              onClick={() => onEdit(item)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.06] transition-colors"
              title="Edit Account"
            >
              <Edit2 className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onDelete(item.id)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors"
              title="Delete Account"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Username Row */}
        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#161826] border border-slate-200/80 dark:border-white/[0.05] mb-2">
          <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 mb-0.5">
            <span>Username / Email</span>
            {copiedUser && (
              <span className="text-[#9AF04F] font-bold text-[10px] flex items-center gap-0.5">
                <Check className="w-3 h-3" /> Copied
              </span>
            )}
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-mono font-bold text-slate-900 dark:text-white truncate select-all">
              {item.username || '—'}
            </span>
            <button
              type="button"
              onClick={handleCopyUsername}
              className="p-1 rounded-lg text-slate-400 hover:text-[#9AF04F] hover:bg-white dark:hover:bg-white/[0.08] transition-colors shrink-0"
              title="Copy Username"
            >
              {copiedUser ? <Check className="w-3.5 h-3.5 text-[#9AF04F]" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {/* Password Row */}
        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#161826] border border-slate-200/80 dark:border-white/[0.05]">
          <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 mb-0.5">
            <span>Password</span>
            {copiedPass && (
              <span className="text-[#9AF04F] font-bold text-[10px] flex items-center gap-0.5">
                <Check className="w-3 h-3" /> Copied
              </span>
            )}
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-mono font-bold text-slate-900 dark:text-white truncate select-all">
              {showPassword ? item.password : '••••••••••••'}
            </span>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white dark:hover:bg-white/[0.08] transition-colors"
                title={showPassword ? 'Hide Password' : 'Show Password'}
              >
                {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              </button>
              <button
                type="button"
                onClick={handleCopyPassword}
                className="p-1 rounded-lg text-slate-400 hover:text-[#9AF04F] hover:bg-white dark:hover:bg-white/[0.08] transition-colors"
                title="Copy Password"
              >
                {copiedPass ? <Check className="w-3.5 h-3.5 text-[#9AF04F]" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Notes Hint (Optional) */}
        {item.notes && (
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2.5 line-clamp-2 leading-relaxed italic">
            {item.notes}
          </p>
        )}
      </div>

      {/* Website Link (Optional) */}
      {item.website && (
        <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-white/[0.04] flex items-center justify-between">
          <a
            href={item.website.startsWith('http') ? item.website : `https://${item.website}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="text-[11px] font-semibold text-[#9AF04F] hover:underline flex items-center gap-1 truncate"
          >
            <ExternalLink className="w-3 h-3 shrink-0" />
            <span className="truncate">{item.website.replace(/^https?:\/\//, '')}</span>
          </a>
        </div>
      )}
    </div>
  );
}
export default PasswordCard;
