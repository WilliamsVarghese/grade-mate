import React, { useState } from 'react';
import { Modal } from '../common/Modal';
import {
  Calculator,
  RotateCcw,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Percent,
  BookOpen,
} from 'lucide-react';

export function MarksCalculatorModal({
  isOpen,
  onClose,
}) {
  // Step 1: Scheme Total (50 or 60 marks)
  const [totalScheme, setTotalScheme] = useState(50); // 50 or 60

  // CAT conversion target: 12.5 or 7.5
  const [catScale, setCatScale] = useState(12.5); // 12.5 or 7.5

  // CAT raw marks conducted out of (usually 30 or 50)
  const [catOutOf, setCatOutOf] = useState(30);

  // Component values
  const [attendance, setAttendance] = useState('');
  const [assignment1, setAssignment1] = useState('');
  const [assignment2, setAssignment2] = useState('');
  const [cat1, setCat1] = useState('');
  const [cat2, setCat2] = useState('');

  // Number parses
  const attVal = parseFloat(attendance) || 0;
  const a1Val = parseFloat(assignment1) || 0;
  const a2Val = parseFloat(assignment2) || 0;
  const c1Raw = parseFloat(cat1) || 0;
  const c2Raw = parseFloat(cat2) || 0;

  // CAT conversions: (raw / catOutOf) * catScale
  const c1Converted = catOutOf > 0 ? (c1Raw / catOutOf) * catScale : 0;
  const c2Converted = catOutOf > 0 ? (c2Raw / catOutOf) * catScale : 0;

  // Round CAT conversions to 2 decimals
  const c1ConvertedRounded = Math.round(c1Converted * 100) / 100;
  const c2ConvertedRounded = Math.round(c2Converted * 100) / 100;

  // Total internal marks
  const totalInternal = Math.round((attVal + a1Val + a2Val + c1ConvertedRounded + c2ConvertedRounded) * 100) / 100;
  const percentage = totalScheme > 0 ? Math.min(100, Math.round((totalInternal / totalScheme) * 1000) / 10) : 0;

  const handleReset = () => {
    setAttendance('');
    setAssignment1('');
    setAssignment2('');
    setCat1('');
    setCat2('');
  };

  const isPassing = percentage >= 40;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Internal Marks Calculator"
      subtitle="Quickly calculate your total internal marks without saving. Live formula conversion."
      maxWidth="max-w-xl"
    >
      <div className="space-y-5 py-1">
        {/* 1. FIRST QUESTION: 50 OR 60 MARKS TOTAL */}
        <div className="bg-slate-100 dark:bg-[#141724] p-4 rounded-2xl border border-slate-200 dark:border-white/[0.08] space-y-2.5">
          <label className="text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center justify-between">
            <span>1. Total Internal Scheme</span>
            <span className="text-[11px] text-[#9AF04F] font-bold lowercase">choose total</span>
          </label>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setTotalScheme(50)}
              className={`py-3 px-4 rounded-xl text-center font-extrabold text-sm transition-all flex flex-col items-center justify-center gap-1 border ${
                totalScheme === 50
                  ? 'bg-[#9AF04F] text-[#0A0D06] border-[#9AF04F] shadow-neon-sm scale-[1.01]'
                  : 'bg-white dark:bg-[#1A1D2D] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-white/[0.08] hover:border-slate-300 dark:hover:border-white/[0.2]'
              }`}
            >
              <span>50 Marks Total</span>
              <span className={`text-[10px] font-semibold ${totalScheme === 50 ? 'text-[#0A0D06]/80' : 'text-slate-400'}`}>
                Standard KTU Scheme
              </span>
            </button>

            <button
              type="button"
              onClick={() => setTotalScheme(60)}
              className={`py-3 px-4 rounded-xl text-center font-extrabold text-sm transition-all flex flex-col items-center justify-center gap-1 border ${
                totalScheme === 60
                  ? 'bg-[#9AF04F] text-[#0A0D06] border-[#9AF04F] shadow-neon-sm scale-[1.01]'
                  : 'bg-white dark:bg-[#1A1D2D] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-white/[0.08] hover:border-slate-300 dark:hover:border-white/[0.2]'
              }`}
            >
              <span>60 Marks Total</span>
              <span className={`text-[10px] font-semibold ${totalScheme === 60 ? 'text-[#0A0D06]/80' : 'text-slate-400'}`}>
                Autonomous Revised Scheme
              </span>
            </button>
          </div>
        </div>

        {/* 2. CAT CONVERSION SETTINGS: 12.5 OR 7.5 */}
        <div className="bg-slate-100 dark:bg-[#141724] p-4 rounded-2xl border border-slate-200 dark:border-white/[0.08] space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-300">
              2. CAT Marks Conversion
            </label>
            <div className="flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
              <span>Conducted out of:</span>
              <select
                value={catOutOf}
                onChange={(e) => setCatOutOf(Number(e.target.value))}
                className="bg-white dark:bg-[#1A1D2D] border border-slate-200 dark:border-white/[0.1] rounded-lg px-2 py-0.5 text-slate-900 dark:text-white font-bold text-xs focus:outline-none focus:border-[#9AF04F]"
              >
                <option value={30}>30 Marks</option>
                <option value={50}>50 Marks</option>
                <option value={25}>25 Marks</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setCatScale(12.5)}
              className={`py-2 px-3 rounded-xl text-xs font-bold transition-all border flex items-center justify-center gap-1.5 ${
                catScale === 12.5
                  ? 'bg-slate-900 dark:bg-white text-white dark:text-[#0A0D06] border-transparent shadow-sm'
                  : 'bg-white dark:bg-[#1A1D2D] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-white/[0.08] hover:border-slate-300 dark:hover:border-white/[0.2]'
              }`}
            >
              <span>Convert CAT to 12.5</span>
            </button>

            <button
              type="button"
              onClick={() => setCatScale(7.5)}
              className={`py-2 px-3 rounded-xl text-xs font-bold transition-all border flex items-center justify-center gap-1.5 ${
                catScale === 7.5
                  ? 'bg-slate-900 dark:bg-white text-white dark:text-[#0A0D06] border-transparent shadow-sm'
                  : 'bg-white dark:bg-[#1A1D2D] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-white/[0.08] hover:border-slate-300 dark:hover:border-white/[0.2]'
              }`}
            >
              <span>Convert CAT to 7.5</span>
            </button>
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Formula: Converted CAT = (Entered Mark / {catOutOf}) × {catScale}
          </p>
        </div>

        {/* 3. INPUTS GRID: ATTENDANCE, ASSIGNMENT 1 & 2, CAT 1 & 2 */}
        <div className="space-y-3">
          <label className="text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-300 px-1">
            3. Enter Component Marks
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Attendance */}
            <div className="p-3.5 bg-white dark:bg-[#141724] border border-slate-200 dark:border-white/[0.08] rounded-2xl shadow-sm">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  Attendance
                </span>
                <span className="text-[10px] font-semibold text-slate-400">
                  e.g. max 10
                </span>
              </div>
              <input
                type="number"
                min="0"
                step="0.1"
                placeholder="0"
                value={attendance}
                onChange={(e) => setAttendance(e.target.value)}
                className="w-full px-3 py-2 text-sm font-bold bg-slate-50 dark:bg-[#1A1D2D] border border-slate-200 dark:border-white/[0.08] rounded-xl text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#9AF04F] transition-colors"
              />
            </div>

            {/* Assignment 1 */}
            <div className="p-3.5 bg-white dark:bg-[#141724] border border-slate-200 dark:border-white/[0.08] rounded-2xl shadow-sm">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  Assignment 1
                </span>
                <span className="text-[10px] font-semibold text-slate-400">
                  e.g. max {totalScheme === 60 ? '10' : '7.5'}
                </span>
              </div>
              <input
                type="number"
                min="0"
                step="0.1"
                placeholder="0"
                value={assignment1}
                onChange={(e) => setAssignment1(e.target.value)}
                className="w-full px-3 py-2 text-sm font-bold bg-slate-50 dark:bg-[#1A1D2D] border border-slate-200 dark:border-white/[0.08] rounded-xl text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#9AF04F] transition-colors"
              />
            </div>

            {/* Assignment 2 */}
            <div className="p-3.5 bg-white dark:bg-[#141724] border border-slate-200 dark:border-white/[0.08] rounded-2xl shadow-sm">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  Assignment 2
                </span>
                <span className="text-[10px] font-semibold text-slate-400">
                  e.g. max {totalScheme === 60 ? '10' : '7.5'}
                </span>
              </div>
              <input
                type="number"
                min="0"
                step="0.1"
                placeholder="0"
                value={assignment2}
                onChange={(e) => setAssignment2(e.target.value)}
                className="w-full px-3 py-2 text-sm font-bold bg-slate-50 dark:bg-[#1A1D2D] border border-slate-200 dark:border-white/[0.08] rounded-xl text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#9AF04F] transition-colors"
              />
            </div>

            {/* Empty column placeholder for symmetry or info */}
            <div className="hidden sm:flex p-3.5 bg-slate-50/60 dark:bg-[#141724]/40 border border-dashed border-slate-200 dark:border-white/[0.06] rounded-2xl items-center justify-center text-center">
              <span className="text-[11px] text-slate-400">
                Live calculation updates automatically on every keystroke
              </span>
            </div>

            {/* CAT 1 */}
            <div className="p-3.5 bg-white dark:bg-[#141724] border border-slate-200 dark:border-white/[0.08] rounded-2xl shadow-sm">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  CAT 1 Mark (out of {catOutOf})
                </span>
                <span className="text-[10px] font-bold text-[#9AF04F]">
                  &rarr; {c1ConvertedRounded} / {catScale}
                </span>
              </div>
              <input
                type="number"
                min="0"
                max={catOutOf}
                step="0.5"
                placeholder={`0 to ${catOutOf}`}
                value={cat1}
                onChange={(e) => setCat1(e.target.value)}
                className="w-full px-3 py-2 text-sm font-bold bg-slate-50 dark:bg-[#1A1D2D] border border-slate-200 dark:border-white/[0.08] rounded-xl text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#9AF04F] transition-colors"
              />
            </div>

            {/* CAT 2 */}
            <div className="p-3.5 bg-white dark:bg-[#141724] border border-slate-200 dark:border-white/[0.08] rounded-2xl shadow-sm">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  CAT 2 Mark (out of {catOutOf})
                </span>
                <span className="text-[10px] font-bold text-[#9AF04F]">
                  &rarr; {c2ConvertedRounded} / {catScale}
                </span>
              </div>
              <input
                type="number"
                min="0"
                max={catOutOf}
                step="0.5"
                placeholder={`0 to ${catOutOf}`}
                value={cat2}
                onChange={(e) => setCat2(e.target.value)}
                className="w-full px-3 py-2 text-sm font-bold bg-slate-50 dark:bg-[#1A1D2D] border border-slate-200 dark:border-white/[0.08] rounded-xl text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#9AF04F] transition-colors"
              />
            </div>
          </div>
        </div>

        {/* 4. RESULT DISPLAY (LIVE CALCULATED) */}
        <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-900 to-[#121422] dark:from-[#0F111C] dark:to-[#171B2B] border border-slate-800 dark:border-white/[0.12] text-white shadow-xl relative overflow-hidden">
          {/* Subtle neon glow in corner */}
          <div className="absolute -right-8 -top-8 w-32 h-32 bg-[#9AF04F]/10 rounded-full blur-2xl pointer-events-none" />

          <div className="flex items-start justify-between gap-4 relative z-10">
            <div>
              <span className="text-[11px] font-bold tracking-wider uppercase text-slate-400">
                Calculated Internal Total
              </span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-3xl sm:text-4xl font-black text-[#9AF04F] tracking-tight">
                  {totalInternal}
                </span>
                <span className="text-slate-400 text-sm font-bold">
                  / {totalScheme} Marks
                </span>
              </div>
            </div>

            <div className="text-right">
              <span
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-black ${
                  isPassing
                    ? 'bg-[#9AF04F]/15 text-[#9AF04F] border border-[#9AF04F]/30'
                    : 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                }`}
              >
                {percentage}%
              </span>
              <p className="text-[10px] text-slate-400 mt-1 font-semibold">
                {isPassing ? 'Above 40% Cutoff' : 'Below 40% Cutoff'}
              </p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-4 w-full bg-white/[0.08] rounded-full h-2 overflow-hidden">
            <div
              className="bg-[#9AF04F] h-full rounded-full transition-all duration-300 ease-out shadow-neon-sm"
              style={{ width: `${percentage}%` }}
            />
          </div>

          {/* Breakdown summary */}
          <div className="mt-4 pt-3 border-t border-white/[0.08] flex items-center justify-between flex-wrap gap-2 text-[11px] text-slate-300">
            <span>Attendance: <strong className="text-white">{attVal}</strong></span>
            <span>Assignments: <strong className="text-white">{(a1Val + a2Val).toFixed(1)}</strong></span>
            <span>CATs: <strong className="text-[#9AF04F]">{(c1ConvertedRounded + c2ConvertedRounded).toFixed(2)}</strong></span>
          </div>
        </div>

        {/* 5. FOOTER ACTIONS */}
        <div className="flex items-center justify-between pt-1">
          <button
            type="button"
            onClick={handleReset}
            className="px-4 py-2 rounded-xl text-xs font-bold text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.05] transition-colors flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Fields</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-white hover:bg-slate-800 dark:hover:bg-slate-100 text-white dark:text-[#0A0D06] text-xs font-black shadow-sm transition-all"
          >
            Done
          </button>
        </div>
      </div>
    </Modal>
  );
}

export default MarksCalculatorModal;
