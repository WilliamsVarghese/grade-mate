import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  TrendingUp,
  Award,
  BookOpen,
  Calendar,
  AlertTriangle,
  Plus,
  ArrowUpRight,
  Calculator,
  Percent,
  CheckCircle2,
  GraduationCap,
  Sparkles,
  ShieldCheck,
  Clock,
  Layers,
  ChevronRight,
  ChevronDown,
  AlertCircle
} from 'lucide-react';
import { useAcademic } from '../context/AcademicContext';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { SubjectModal } from '../components/subjects/SubjectModal';
import { MarksCalculatorModal } from '../components/subjects/MarksCalculatorModal';
import { calculateAverageCIA } from '../utils/calculations';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';

export function Dashboard() {
  const navigate = useNavigate();
  const {
    semesters,
    selectedSemesterId,
    selectedSemester,
    setSelectedSemesterId,
    currentSemesterSubjects,
    currentSemesterSGPA,
    allSemestersSGPA,
    addSubject,
    minorSubjects,
    electiveSubjects,
    cumulativeCGPA,
    activities,
    settings,
  } = useAcademic();

  const [addSubjectModalOpen, setAddSubjectModalOpen] = useState(false);
  const [calculatorModalOpen, setCalculatorModalOpen] = useState(false);
  const [calculatorTab, setCalculatorTab] = useState('internal');
  const [calculatorSubjectId, setCalculatorSubjectId] = useState(null);

  const openCalculator = (tab = 'internal', subjectId = null) => {
    setCalculatorTab(tab);
    setCalculatorSubjectId(subjectId);
    setCalculatorModalOpen(true);
  };

  const { avgCIA, avgCIAPercentage } = calculateAverageCIA(currentSemesterSubjects);
  const targetCredits = Number(settings.studentProfile.degreeCreditsTarget) || 160;
  const completedCredits = cumulativeCGPA.totalCompletedCredits || 0;
  const creditsPercentage = Math.min(100, Math.round((completedCredits / targetCredits) * 100));

  // Analytics chart data across all 8 semesters
  const trendData = allSemestersSGPA.map((s) => ({
    name: s.shortName,
    fullName: s.name,
    sgpa: s.isEvaluated ? Number(s.sgpa) : null,
    isCurrent: s.id === selectedSemesterId,
  }));

  // Detect labs for the active semester
  const labCourses = currentSemesterSubjects.filter(s =>
    (s.name || '').toLowerCase().includes('lab') || (s.code || '').toLowerCase().includes('lab')
  );

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Top Greeting */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold uppercase tracking-wider text-[#9AF04F]">
              Academic Dashboard
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Hi, {settings.studentProfile.name} • <span className="text-emerald-600 dark:text-[#9AF04F]">{selectedSemester.name}</span>
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="dark"
            size="sm"
            icon={Calculator}
            onClick={() => openCalculator('internal')}
          >
            Internal Calc
          </Button>
          <Button
            variant="neon"
            size="sm"
            icon={Plus}
            onClick={() => setAddSubjectModalOpen(true)}
          >
            Add Course
          </Button>
        </div>
      </div>

      {/* 1. HERO CARD: Academic Standing, CGPA, Credits & Curriculum Streams (Semester, Minor, Elective, Open Elective) */}
      <div className="relative rounded-3xl bg-[#9AF04F] text-[#0A0D06] p-6 sm:p-8 shadow-neon-glow overflow-hidden transition-all duration-300 hover:scale-[1.005] animate-subtle-float animate-neon-pulse">
        {/* Subtle decorative curved background overlay with gentle organic motion */}
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-white/25 blur-2xl pointer-events-none animate-orb-float-1" />
        <div className="absolute bottom-0 right-1/4 -mb-12 w-48 h-48 rounded-full bg-[#84cc16]/40 blur-xl pointer-events-none animate-orb-float-2" />
        
        {/* Animated sheen glare sweeping smoothly across */}
        <div className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent pointer-events-none animate-card-shimmer" />

        <div className="relative z-10 space-y-6">
          {/* Top Row: Academic Standing Badge + Semester Dropdown Selector + Honours Status */}
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="text-xs font-black uppercase tracking-wider text-[#0A0D06]/80 px-3 py-1 rounded-full bg-black/10">
                Academic Standing • Cumulative CGPA
              </span>

              {/* Semester Selector Pill Dropdown */}
              <div className="relative inline-flex items-center">
                <select
                  value={selectedSemesterId}
                  onChange={(e) => setSelectedSemesterId(e.target.value)}
                  className="appearance-none bg-black text-[#9AF04F] text-xs font-black px-3.5 py-1.5 pr-8 rounded-full cursor-pointer focus:outline-none shadow-sm hover:bg-black/90 transition-colors"
                  title="Switch Active Semester"
                >
                  {semesters.map((sem) => (
                    <option key={sem.id} value={sem.id} className="bg-[#121420] text-white font-bold">
                      {sem.name} {sem.id === selectedSemesterId ? '★ Active' : ''}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-[#9AF04F] absolute right-3 pointer-events-none stroke-[2.5]" />
              </div>

              {cumulativeCGPA.isIncomplete ? (
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-900/20 text-amber-900 border border-amber-900/30 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> Data Incomplete: {cumulativeCGPA.missingPriorSemesters.join(', ')} pending
                </span>
              ) : (
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-white/40 text-[#0A0D06]">
                  Honours Candidate ({cumulativeCGPA.evaluatedSemestersCount} Semesters Evaluated)
                </span>
              )}
            </div>

            {/* Quick Transfers / Actions on Hero */}
            <div className="flex items-center gap-3 shrink-0">
              <div className="flex flex-col items-center gap-1">
                <button
                  type="button"
                  onClick={() => setAddSubjectModalOpen(true)}
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#0A0D06] hover:bg-[#1C2030] text-[#9AF04F] flex items-center justify-center transition-all shadow-md active:scale-95"
                  title={`Add Course to ${selectedSemester.name}`}
                >
                  <Plus className="w-5 h-5 stroke-[2.5]" />
                </button>
                <span className="text-[10px] font-bold text-[#0A0D06]">Add Course</span>
              </div>

              <div className="flex flex-col items-center gap-1">
                <button
                  type="button"
                  onClick={() => openCalculator('internal')}
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#0A0D06] hover:bg-[#1C2030] text-[#9AF04F] flex items-center justify-center transition-all shadow-md active:scale-95"
                  title="Internal Assessment Calculator"
                >
                  <Calculator className="w-5 h-5 stroke-[2.5]" />
                </button>
                <span className="text-[10px] font-bold text-[#0A0D06]">Internal Calc</span>
              </div>

              <div className="flex flex-col items-center gap-1">
                <button
                  type="button"
                  onClick={() => navigate('/calendar')}
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#0A0D06] hover:bg-[#1C2030] text-[#9AF04F] flex items-center justify-center transition-all shadow-md active:scale-95"
                  title="Academic Calendar"
                >
                  <Calendar className="w-5 h-5 stroke-[2.5]" />
                </button>
                <span className="text-[10px] font-bold text-[#0A0D06]">Calendar</span>
              </div>
            </div>
          </div>

          {/* Middle Row: Giant CGPA & Credits Metrics */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-[#0A0D06]/75 block mb-1">
                Current Cumulative CGPA
              </span>
              <div className="flex items-baseline gap-3">
                <span className="text-5xl sm:text-6xl font-black tracking-tight text-[#0A0D06] leading-none">
                  {cumulativeCGPA.cgpa > 0 ? cumulativeCGPA.cgpa : '—'}
                </span>
                <span className="text-xl sm:text-2xl font-bold text-[#0A0D06]/70">
                  / 10.0 CGPA
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2.5 flex-wrap text-xs font-bold text-[#0A0D06]">
              <span className="px-3 py-1.5 rounded-xl bg-black/10">
                Total Credits: <strong>{completedCredits} / {targetCredits}</strong> ({creditsPercentage}%)
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-black/10">
                {selectedSemester.name} Credits: <strong>{currentSemesterSGPA.totalCredits}</strong>
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-black/10">
                {selectedSemester.name} SGPA: <strong>{currentSemesterSGPA.sgpa > 0 ? currentSemesterSGPA.sgpa : 'Awaiting'}</strong>
              </span>
            </div>
          </div>

          {/* Bottom Grid: Curriculum Details (Semester, Minor, Elective, Open Elective) */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 pt-2 border-t border-black/10">
            {/* 1. Which Semester */}
            <div className="p-3 rounded-2xl bg-black/10 hover:bg-black/15 transition-colors border border-black/10">
              <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-[#0A0D06]/70 mb-1">
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Semester</span>
              </div>
              <p className="text-sm font-black text-[#0A0D06] truncate">
                {selectedSemester.name}
              </p>
              <p className="text-[10px] font-bold text-[#0A0D06]/70 mt-0.5">
                {currentSemesterSubjects.length} Courses • {currentSemesterSGPA.totalCredits} Credits
              </p>
            </div>

            {/* 2. Minor */}
            <div
              onClick={() => navigate('/minor')}
              className="p-3 rounded-2xl bg-black/10 hover:bg-black/15 transition-colors border border-black/10 cursor-pointer group"
              title="View Minor Details"
            >
              <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-[#0A0D06]/70 mb-1">
                <Layers className="w-3.5 h-3.5" />
                <span>Minor Course</span>
              </div>
              <p className="text-sm font-black text-[#0A0D06] truncate group-hover:underline">
                {minorSubjects[0]?.name || minorSubjects[0]?.track || settings.studentProfile?.minorTrack || 'IoT & Sensors'}
              </p>
              <p className="text-[10px] font-bold text-[#0A0D06]/70 mt-0.5">
                {minorSubjects[0]?.code || 'IOT301'} • {minorSubjects[0]?.credits || 4} Credits
              </p>
            </div>

            {/* 3. Professional Elective */}
            <div
              onClick={() => navigate('/elective')}
              className="p-3 rounded-2xl bg-black/10 hover:bg-black/15 transition-colors border border-black/10 cursor-pointer group"
              title="View Elective Details"
            >
              <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-[#0A0D06]/70 mb-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Elective</span>
              </div>
              <p className="text-sm font-black text-[#0A0D06] truncate group-hover:underline">
                {electiveSubjects[0]?.name || settings.studentProfile?.electiveTrack || 'OS Security'}
              </p>
              <p className="text-[10px] font-bold text-[#0A0D06]/70 mt-0.5">
                {electiveSubjects[0]?.code || 'PE-CS411'} • {electiveSubjects[0]?.credits || 3} Credits
              </p>
            </div>

            {/* 4. Open Elective */}
            <div className="p-3 rounded-2xl bg-black/10 hover:bg-black/15 transition-colors border border-black/10">
              <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-[#0A0D06]/70 mb-1">
                <Award className="w-3.5 h-3.5" />
                <span>Open Elective</span>
              </div>
              <p className="text-sm font-black text-[#0A0D06] truncate">
                {settings.studentProfile?.openElective || 'Robotics & Automation'}
              </p>
              <p className="text-[10px] font-bold text-[#0A0D06]/70 mt-0.5">
                OE Stream • 3 Credits
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. DYNAMIC SUMMARY METRIC CARDS */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <div className="p-4 rounded-2xl bg-white dark:bg-[#11131B] border border-slate-200 dark:border-white/[0.06] hover:border-[#9AF04F]/40 shadow-sm dark:shadow-none transition-all text-left">
          <p className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-bold tracking-wider">
            {selectedSemester.name} SGPA
          </p>
          <p className="text-2xl font-black text-emerald-600 dark:text-[#9AF04F] mt-1">
            {currentSemesterSGPA.sgpa > 0 ? currentSemesterSGPA.sgpa : '—'}
            <span className="text-xs font-bold text-slate-400 dark:text-slate-500"> / 10</span>
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-[#11131B] border border-slate-200 dark:border-white/[0.06] hover:border-slate-300 dark:hover:border-white/[0.15] shadow-sm dark:shadow-none transition-all text-left">
          <p className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-bold tracking-wider">
            Cumulative CGPA
          </p>
          <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">
            {cumulativeCGPA.cgpa > 0 ? cumulativeCGPA.cgpa : '—'}
            <span className="text-xs font-bold text-slate-400 dark:text-slate-500"> / 10</span>
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-[#11131B] border border-slate-200 dark:border-white/[0.06] hover:border-slate-300 dark:hover:border-white/[0.15] shadow-sm dark:shadow-none transition-all text-left">
          <p className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-bold tracking-wider">
            {selectedSemester.shortName} Credits
          </p>
          <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">
            {currentSemesterSGPA.totalCredits}
            <span className="text-xs font-normal text-slate-500 dark:text-slate-400"> Credits</span>
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-[#11131B] border border-slate-200 dark:border-white/[0.06] hover:border-slate-300 dark:hover:border-white/[0.15] shadow-sm dark:shadow-none transition-all text-left">
          <p className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-bold tracking-wider">
            Enrolled Subjects
          </p>
          <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">
            {currentSemesterSubjects.length}
            <span className="text-xs font-normal text-slate-500 dark:text-slate-400"> Courses</span>
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-[#11131B] border border-slate-200 dark:border-white/[0.06] hover:border-slate-300 dark:hover:border-white/[0.15] shadow-sm dark:shadow-none transition-all text-left">
          <p className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-bold tracking-wider">
            Average CIA Score
          </p>
          <p className="text-2xl font-black text-purple-600 dark:text-[#9655F5] mt-1">
            {avgCIA > 0 ? avgCIA : '—'}
            <span className="text-xs font-normal text-slate-500 dark:text-slate-400"> / 50</span>
          </p>
        </div>
      </div>

      {/* 3. SUBJECT CATEGORIES (Colourful Pastel Cards) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Curriculum Streams for {selectedSemester.name}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Categorized course streams with dedicated credit and performance metrics
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Pastel Mint Card: Current Semester Regular Core */}
          <div
            onClick={() => navigate('/semester-5')}
            className="p-5 rounded-3xl bg-[#D8F7E0] text-[#0F4725] cursor-pointer hover:shadow-lg transition-all group relative overflow-hidden"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-10 h-10 rounded-2xl bg-white/70 text-[#0F4725] flex items-center justify-center shadow-xs">
                <BookOpen className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-white/60 text-[#0F4725]">
                {currentSemesterSubjects.length} Courses
              </span>
            </div>
            <span className="text-[11px] font-bold uppercase tracking-wider opacity-80 block">
              Core Degree
            </span>
            <h3 className="text-lg font-black tracking-tight mt-0.5">
              {selectedSemester.name} Core
            </h3>
            <div className="mt-4 pt-3 border-t border-[#0F4725]/15 flex items-center justify-between text-xs font-bold">
              <span>{currentSemesterSGPA.totalCredits} Credits</span>
              <span className="flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                SGPA {currentSemesterSGPA.sgpa > 0 ? currentSemesterSGPA.sgpa : '—'} <ChevronRight className="w-4 h-4" />
              </span>
            </div>
          </div>

          {/* Pastel Peach Card: Elective – OS Security */}
          <div
            onClick={() => navigate('/elective')}
            className="p-5 rounded-3xl bg-[#FFE7D9] text-[#682D0F] cursor-pointer hover:shadow-lg transition-all group relative overflow-hidden"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-10 h-10 rounded-2xl bg-white/70 text-[#682D0F] flex items-center justify-center shadow-xs">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-white/60 text-[#682D0F]">
                {electiveSubjects.length} Course
              </span>
            </div>
            <span className="text-[11px] font-bold uppercase tracking-wider opacity-80 block">
              Professional Elective
            </span>
            <h3 className="text-lg font-black tracking-tight mt-0.5">
              OS Security
            </h3>
            <div className="mt-4 pt-3 border-t border-[#682D0F]/15 flex items-center justify-between text-xs font-bold">
              <span>3 Credits</span>
              <span className="flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                Grade O <ChevronRight className="w-4 h-4" />
              </span>
            </div>
          </div>

          {/* Pastel Sky Blue Card: Engineering Labs & Practical */}
          <div
            onClick={() => navigate('/semester-5')}
            className="p-5 rounded-3xl bg-[#DCF1FF] text-[#103F64] cursor-pointer hover:shadow-lg transition-all group relative overflow-hidden"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-10 h-10 rounded-2xl bg-white/70 text-[#103F64] flex items-center justify-center shadow-xs">
                <Layers className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-white/60 text-[#103F64]">
                {labCourses.length} Labs
              </span>
            </div>
            <span className="text-[11px] font-bold uppercase tracking-wider opacity-80 block">
              Practicals
            </span>
            <h3 className="text-lg font-black tracking-tight mt-0.5">
              {selectedSemester.shortName} Practicals
            </h3>
            <div className="mt-4 pt-3 border-t border-[#103F64]/15 flex items-center justify-between text-xs font-bold">
              <span>{labCourses.reduce((sum, c) => sum + (Number(c.credits) || 0), 0)} Credits</span>
              <span className="flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                {labCourses.length > 0 ? 'Enrolled' : 'No Labs'} <ChevronRight className="w-4 h-4" />
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 4. PERFORMANCE ANALYTICS */}
      <div className="rounded-3xl bg-gradient-to-br from-[#1C112F] via-[#140D24] to-[#0D0917] border border-[#9655F5]/30 p-6 sm:p-7 shadow-purple-glow flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#C084FC]">
                  8-Semester Trajectory
                </span>
                <span className="px-2 py-0.5 rounded-full bg-[#9655F5]/20 text-[#C084FC] text-[10px] font-bold">
                  {selectedSemester.name} Highlighted
                </span>
              </div>
              <h3 className="text-lg font-black text-white mt-0.5">
                Academic Performance Curve
              </h3>
            </div>

            <div className="text-right">
              <span className="text-2xl font-black text-[#9AF04F]">
                {currentSemesterSGPA.sgpa > 0 ? currentSemesterSGPA.sgpa : '—'}
              </span>
              <span className="text-xs text-slate-400 block font-semibold">{selectedSemester.shortName} SGPA</span>
            </div>
          </div>

          {/* Recharts Performance Area Chart with Purple Gradient & Neon Dot */}
          <div className="h-56 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="purpleFintech" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#9655F5" stopOpacity={0.6} />
                    <stop offset="95%" stopColor="#9655F5" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#2B1A48" vertical={false} />
                <XAxis dataKey="name" stroke="#A78BFA" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis domain={[6, 10]} stroke="#A78BFA" fontSize={11} tickLine={false} axisLine={false} ticks={[6, 7, 8, 9, 10]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#160E27',
                    borderColor: '#9655F5',
                    borderRadius: '1rem',
                    color: '#ffffff',
                    fontSize: '12px',
                  }}
                  formatter={(val, name, item) => [`${val || 'Pending'} / 10`, item.payload.fullName]}
                />
                <Area
                  type="monotone"
                  dataKey="sgpa"
                  stroke="#9655F5"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#purpleFintech)"
                  activeDot={{ r: 6, fill: '#9AF04F', stroke: '#000000', strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="pt-4 border-t border-[#9655F5]/20 flex items-center justify-between text-xs text-slate-300">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#9AF04F]" /> Cumulative CGPA: <strong className="text-white">{cumulativeCGPA.cgpa > 0 ? cumulativeCGPA.cgpa : '—'}</strong>
          </span>
          <button
            type="button"
            onClick={() => navigate('/calendar')}
            className="text-[#9AF04F] hover:underline font-bold inline-flex items-center gap-1"
          >
            Academic Calendar <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 5. DYNAMIC SUBJECTS LIST FOR ACTIVE SEMESTER */}
      <div className="rounded-3xl bg-white dark:bg-[#11131B] border border-slate-200 dark:border-white/[0.07] p-6 shadow-sm dark:shadow-card-dark">
        <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-white/[0.06] mb-4">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#9AF04F]" />
              {selectedSemester.name} Subjects & Marks
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Curriculum courses, internal assessments, and end-sem evaluations
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Badge color="neonOutline" size="xs">
              {currentSemesterSubjects.length} Courses
            </Badge>
            <button
              type="button"
              onClick={() => navigate('/semester-5')}
              className="text-xs font-bold text-emerald-700 dark:text-[#9AF04F] hover:underline hidden sm:inline"
            >
              Manage All →
            </button>
          </div>
        </div>

          {currentSemesterSubjects.length === 0 ? (
            <div className="py-12 text-center text-slate-500">
              <BookOpen className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p className="text-sm font-bold text-slate-900 dark:text-white">No courses recorded for {selectedSemester.name}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 mb-4">Add your courses to track credits, internal marks, and SGPA.</p>
              <Button variant="neon" size="sm" icon={Plus} onClick={() => setAddSubjectModalOpen(true)}>
                Add Course to {selectedSemester.name}
              </Button>
            </div>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-white/[0.04]">
              {currentSemesterSubjects.slice(0, 6).map((sub, idx) => {
                const pastelVariants = [
                  'bg-[#D8F7E0] text-[#0F4725]',
                  'bg-[#EBDDFB] text-[#3B1768]',
                  'bg-[#FFE7D9] text-[#682D0F]',
                  'bg-[#DCF1FF] text-[#103F64]',
                  'bg-[#FFF3CD] text-[#594406]',
                ];
                const pastelStyle = pastelVariants[idx % pastelVariants.length];

                return (
                  <div
                    key={sub.id}
                    className="py-3.5 flex items-center justify-between gap-4 hover:bg-slate-50 dark:hover:bg-white/[0.02] transition-colors rounded-xl px-2"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className={`w-11 h-11 rounded-2xl flex items-center justify-center font-bold text-xs shrink-0 ${pastelStyle}`}>
                        {sub.code ? sub.code.slice(0, 3) : 'CS'}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
                            {sub.name}
                          </p>
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-100 dark:bg-white/[0.06] text-slate-700 dark:text-slate-400">
                            {sub.code || 'NO-CODE'}
                          </span>
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-white/[0.04] text-slate-700 dark:text-slate-400">
                            {sub.credits} Credits
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          CIA: {sub.ciaMarks ?? 0}/{sub.ciaMax ?? 50} • ESE: {sub.eseMarks ?? 0}/{sub.eseMax ?? 50}
                        </p>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-sm sm:text-base font-black text-emerald-600 dark:text-[#9AF04F] block">
                        +{sub.totalMarks ?? 0} <span className="text-xs font-normal text-slate-500 dark:text-slate-400">/ {sub.maxMarks ?? 100}</span>
                      </span>
                      <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
                        Grade: <span className="text-emerald-600 dark:text-[#9AF04F]">{sub.grade || '—'}</span> ({sub.gradePoint ?? 0} GP)
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

      {/* Add Subject Modal */}
      <SubjectModal
        isOpen={addSubjectModalOpen}
        onClose={() => setAddSubjectModalOpen(false)}
        onSave={(data) => addSubject(data, selectedSemesterId)}
        sectionTitle={`${selectedSemester.name} Subject`}
      />

      {/* Marks Calculator Modal */}
      <MarksCalculatorModal
        isOpen={calculatorModalOpen}
        onClose={() => setCalculatorModalOpen(false)}
        initialTab={calculatorTab}
        initialSubjectId={calculatorSubjectId}
      />
    </div>
  );
}
