import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  BookOpen,
  ShieldCheck,
  Calendar,
  Settings,
  GraduationCap,
  Sparkles,
  ChevronRight,
  ArrowUpRight,
  Lock,
} from 'lucide-react';
import { useAcademic } from '../../context/AcademicContext';
import { useAppLock } from '../../context/AppLockContext';

export function Sidebar({ mobileOpen = false, setMobileOpen = () => { } }) {
  const { lockApp } = useAppLock();
  const {
    selectedSemester,
    currentSemesterSubjects,
    electiveSubjects,
    cumulativeCGPA,
    settings,
    notes = [],
    exams = [],
  } = useAcademic();

  const handleLock = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (mobileOpen) setMobileOpen(false);
    lockApp();
  };

  const navItems = [
    {
      to: '/',
      label: 'Dashboard',
      icon: LayoutDashboard,
      end: true,
    },
    {
      to: '/semester-5',
      label: 'Notes',
      icon: BookOpen,
      badge: notes.length ? `${notes.length}` : undefined,
      badgeColor: 'bg-white/10 text-white',
    },
    {
      to: '/elective',
      label: 'Elective – OS Security',
      icon: ShieldCheck,
      badge: `${electiveSubjects.length}`,
      badgeColor: 'bg-[#FFE7D9]/15 text-[#FFA07A]',
    },
    {
      to: '/calendar',
      label: 'Academic Calendar',
      icon: Calendar,
      badge: `${exams.length}`,
      badgeColor: 'bg-[#9AF04F]/20 text-emerald-800 dark:text-[#9AF04F]',
    },
    {
      to: '/settings',
      label: 'Settings',
      icon: Settings,
    },
  ];

  const handleNavClick = () => {
    if (mobileOpen) setMobileOpen(false);
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/80 backdrop-blur-md lg:hidden transition-opacity"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-72 bg-white dark:bg-[#090A10] border-r border-slate-200 dark:border-white/[0.06] flex flex-col transition-transform duration-300 ease-in-out lg:translate-x-0 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
      >
        {/* Brand Header */}
        <div className="h-20 px-6 flex items-center justify-between border-b border-slate-200 dark:border-white/[0.06] shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#9AF04F] flex items-center justify-center text-[#0A0D06] shadow-neon-sm">
              <GraduationCap className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg tracking-tight text-slate-900 dark:text-white">
                  GradeMate
                </span>
              </div>
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Academic Performance
              </p>
            </div>
          </div>
        </div>

        {/* Quick Academic Balance Pill in Sidebar */}
        <div className="px-5 pt-5 pb-2">
          <div className="p-3.5 rounded-2xl bg-slate-100 dark:bg-gradient-to-br dark:from-[#121520] dark:to-[#0D0F18] border border-slate-200 dark:border-white/[0.08] flex items-center justify-between">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
                Current Standing
              </span>
              <div className="flex items-baseline gap-1.5 mt-0.5">
                <span className="text-xl font-black text-slate-900 dark:text-white tracking-tight">
                  {cumulativeCGPA.cgpa}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold">CGPA</span>
              </div>
            </div>
            <div className="text-right">
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#9AF04F]/15 text-[#9AF04F] font-bold inline-flex items-center gap-0.5">
                <ArrowUpRight className="w-3 h-3" /> Honours
              </span>
              <span className="text-[10px] text-slate-500 block mt-1">
                {cumulativeCGPA.totalCompletedCredits} Credits
              </span>
            </div>
          </div>
        </div>

        {/* Navigation list */}
        <div className="flex-1 px-4 py-4 space-y-1.5 overflow-y-auto">
          <div className="px-3 pb-2 text-[10px] font-bold tracking-widest text-slate-500 uppercase">
            Menu
          </div>
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={handleNavClick}
                className={({ isActive }) =>
                  `group flex items-center justify-between px-4 py-3 rounded-full text-sm font-semibold transition-all ${isActive
                    ? 'bg-[#9AF04F] text-[#0A0D06] shadow-neon-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.05]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <div className="flex items-center gap-3 truncate">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${isActive
                            ? 'bg-[#0A0D06]/15 text-[#0A0D06]'
                            : 'bg-slate-100 dark:bg-white/[0.05] text-slate-500 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white group-hover:bg-slate-200 dark:group-hover:bg-white/[0.1]'
                          }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="truncate">{item.label}</span>
                    </div>
                    {item.badge !== undefined && (
                      <span
                        className={`text-xs px-2.5 py-0.5 rounded-full font-bold shrink-0 ${isActive
                            ? 'bg-[#0A0D06] text-[#9AF04F]'
                            : item.badgeColor
                          }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            );
          })}
        </div>

        {/* Student Profile Pill at Footer with Log Out Action */}
        <div className="p-4 border-t border-slate-200 dark:border-white/[0.06] shrink-0">
          <div className="flex items-center gap-2">
            <NavLink
              to="/settings"
              onClick={handleNavClick}
              className="flex-1 flex items-center gap-3 p-2 rounded-2xl bg-slate-50 dark:bg-white/[0.03] hover:bg-slate-100 dark:hover:bg-white/[0.07] border border-slate-200 dark:border-white/[0.05] transition-all group min-w-0"
              title="Open Settings & Profile"
            >
              <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#9AF04F] to-[#9655F5] p-[2px] shrink-0">
                <div className="w-full h-full rounded-full bg-[#0E1017] flex items-center justify-center text-white font-bold text-xs">
                  {(settings.studentProfile.name || 'S').charAt(0)}
                </div>
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-slate-900 dark:text-white truncate group-hover:text-[#9AF04F] transition-colors">
                  {settings.studentProfile.name}
                </p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                  {selectedSemester.name}
                </p>
              </div>
            </NavLink>

            <button
              type="button"
              onClick={handleLock}
              className="w-9 h-9 rounded-2xl bg-slate-100 hover:bg-[#9AF04F]/15 dark:bg-white/[0.04] dark:hover:bg-[#9AF04F]/15 border border-slate-200 dark:border-white/[0.06] hover:border-[#9AF04F]/40 text-slate-500 dark:text-slate-400 hover:text-[#9AF04F] flex items-center justify-center shrink-0 transition-all"
              title="Lock App"
              aria-label="Lock App"
            >
              <Lock className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
