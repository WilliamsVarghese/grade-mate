import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Award,
  GraduationCap,
  ShieldCheck,
  Layers,
  Pencil,
  Check,
  X,
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Droplets,
  Building2,
  BookOpen,
  Linkedin,
  Github,
  Globe,
  FileText,
  ExternalLink,
  Copy,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { useAcademic } from '../context/AcademicContext';
import { Button } from '../components/common/Button';

export function Dashboard() {
  const navigate = useNavigate();
  const {
    semesters,
    selectedSemesterId,
    selectedSemester,
    setSelectedSemesterId,
    currentSemesterSubjects,
    currentSemesterSGPA,
    minorSubjects,
    electiveSubjects,
    cumulativeCGPA,
    settings,
    updateSettings,
  } = useAcademic();

  const profile = settings.studentProfile || {};

  // Calculated fallback values for the Hero Card
  const targetCredits = Number(profile.degreeCreditsTarget) || 160;
  const completedCredits =
    profile.customCompletedCredits !== undefined && profile.customCompletedCredits !== ''
      ? Number(profile.customCompletedCredits)
      : cumulativeCGPA.totalCompletedCredits || 0;
  const creditsPercentage = targetCredits > 0 ? Math.min(100, Math.round((completedCredits / targetCredits) * 100)) : 0;

  const displayCgpa =
    profile.customCgpa !== undefined && profile.customCgpa !== ''
      ? profile.customCgpa
      : cumulativeCGPA.cgpa > 0
      ? cumulativeCGPA.cgpa
      : '—';

  const displaySemesterCredits =
    profile.customSemesterCredits !== undefined && profile.customSemesterCredits !== ''
      ? profile.customSemesterCredits
      : currentSemesterSGPA.totalCredits;

  const displayMinor =
    profile.minorTrack ||
    minorSubjects[0]?.name ||
    minorSubjects[0]?.track ||
    'Not set';

  const displayElective =
    profile.electiveTrack ||
    electiveSubjects[0]?.name ||
    'Not set';

  const displayOpenElective = profile.openElective || 'Not set';

  // --- HERO CARD EDIT STATE ---
  const [isEditingCard, setIsEditingCard] = useState(false);
  const [cardForm, setCardForm] = useState({
    semesterId: selectedSemesterId,
    customCgpa: '',
    customCompletedCredits: '',
    degreeCreditsTarget: '160',
    customSemesterCredits: '',
    minorTrack: '',
    electiveTrack: '',
    openElective: '',
  });

  const openCardEditor = () => {
    setCardForm({
      semesterId: selectedSemesterId,
      customCgpa:
        profile.customCgpa !== undefined && profile.customCgpa !== ''
          ? String(profile.customCgpa)
          : cumulativeCGPA.cgpa > 0
          ? String(cumulativeCGPA.cgpa)
          : '',
      customCompletedCredits: String(completedCredits),
      degreeCreditsTarget: String(targetCredits),
      customSemesterCredits: String(displaySemesterCredits),
      minorTrack: displayMinor,
      electiveTrack: displayElective,
      openElective: displayOpenElective,
    });
    setIsEditingCard(true);
  };

  const handleSaveCard = (e) => {
    e.preventDefault();
    if (cardForm.semesterId && cardForm.semesterId !== selectedSemesterId) {
      setSelectedSemesterId(cardForm.semesterId);
    }
    const chosenSem = semesters.find((s) => s.id === cardForm.semesterId) || selectedSemester;
    updateSettings({
      studentProfile: {
        ...profile,
        currentSemester: chosenSem.name,
        customCgpa: cardForm.customCgpa.trim(),
        customCompletedCredits: cardForm.customCompletedCredits.trim(),
        degreeCreditsTarget: Number(cardForm.degreeCreditsTarget) || 160,
        customSemesterCredits: cardForm.customSemesterCredits.trim(),
        minorTrack: cardForm.minorTrack.trim(),
        electiveTrack: cardForm.electiveTrack.trim(),
        openElective: cardForm.openElective.trim(),
      },
    });
    setIsEditingCard(false);
  };

  // --- STUDENT BIO-DATA & SOCIAL LINKS STATE ---
  const [isEditingBio, setIsEditingBio] = useState(false);
  const [bioSavedMsg, setBioSavedMsg] = useState(false);
  const [bioForm, setBioForm] = useState({
    name: profile.name || '',
    studentId: profile.studentId || '',
    dob: profile.dob || '',
    bloodGroup: profile.bloodGroup || '',
    phone: profile.phone || '',
    email: profile.email || '',
    location: profile.location || '',
    college: profile.college || '',
    department: profile.department || '',
    academicYear: profile.academicYear || '',
    bio: profile.bio || '',
    skills: profile.skills || '',
    linkedin: profile.linkedin || '',
    github: profile.github || '',
    portfolio: profile.portfolio || '',
    resumeUrl: profile.resumeUrl || '',
  });

  useEffect(() => {
    setBioForm({
      name: profile.name || '',
      studentId: profile.studentId || '',
      dob: profile.dob || '',
      bloodGroup: profile.bloodGroup || '',
      phone: profile.phone || '',
      email: profile.email || '',
      location: profile.location || '',
      college: profile.college || '',
      department: profile.department || '',
      academicYear: profile.academicYear || '',
      bio: profile.bio || '',
      skills: profile.skills || '',
      linkedin: profile.linkedin || '',
      github: profile.github || '',
      portfolio: profile.portfolio || '',
      resumeUrl: profile.resumeUrl || '',
    });
  }, [profile]);

  const handleSaveBio = (e) => {
    e.preventDefault();
    updateSettings({
      studentProfile: {
        ...profile,
        ...bioForm,
      },
    });
    setIsEditingBio(false);
    setBioSavedMsg(true);
    setTimeout(() => setBioSavedMsg(false), 3000);
  };

  const formatExternalUrl = (url) => {
    if (!url) return '';
    if (/^https?:\/\//i.test(url)) return url;
    return `https://${url}`;
  };

  const [activeSocialLink, setActiveSocialLink] = useState(null);
  const [copiedSocialLink, setCopiedSocialLink] = useState(false);

  const handleCopySocialLink = async (url) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        const el = document.createElement('textarea');
        el.value = url;
        el.setAttribute('readonly', '');
        el.style.position = 'absolute';
        el.style.left = '-9999px';
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
      }
      setCopiedSocialLink(true);
      setTimeout(() => setCopiedSocialLink(false), 2000);
    } catch (err) {
      console.error('Copy failed:', err);
    }
  };

  const skillList = (bioForm.skills || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  const socialLinks = [
    {
      key: 'linkedin',
      label: 'LinkedIn',
      value: bioForm.linkedin,
      icon: Linkedin,
      color: 'text-sky-400 bg-sky-500/10 border-sky-500/20',
      placeholder: 'https://linkedin.com/in/your-profile',
    },
    {
      key: 'github',
      label: 'GitHub',
      value: bioForm.github,
      icon: Github,
      color: 'text-slate-200 bg-white/[0.06] border-white/[0.12]',
      placeholder: 'https://github.com/username',
    },
    {
      key: 'portfolio',
      label: 'Portfolio / Website',
      value: bioForm.portfolio,
      icon: Globe,
      color: 'text-[#9AF04F] bg-[#9AF04F]/10 border-[#9AF04F]/25',
      placeholder: 'https://yourportfolio.dev',
    },
    {
      key: 'resumeUrl',
      label: 'Resume / CV Link',
      value: bioForm.resumeUrl,
      icon: FileText,
      color: 'text-[#C084FC] bg-[#9655F5]/10 border-[#9655F5]/25',
      placeholder: 'https://drive.google.com/...',
    },
  ];

  return (
    <div className="space-y-6 sm:space-y-7 max-w-5xl mx-auto pb-12">
      {/* Top Greeting */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#9AF04F] block mb-1">
            Student Overview
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Hi, {profile.name || 'Student'} •{' '}
            <span className="text-emerald-600 dark:text-[#9AF04F]">{selectedSemester.name}</span>
          </h1>
        </div>
      </div>

      {/* 1. HERO CARD (REFINED OLED DARK + SOFT LIME ACCENTS & SMOOTH ANIMATION) */}
      <div className="relative rounded-3xl bg-gradient-to-br from-[#131C18] via-[#10141D] to-[#0C0F16] text-white p-5 sm:p-8 border border-[#9AF04F]/25 shadow-[0_14px_40px_-12px_rgba(154,240,79,0.16)] overflow-hidden animate-card-enter">
        {/* Soft ambient glowing orbs */}
        <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-[#9AF04F]/10 blur-3xl pointer-events-none animate-orb-float-1" />
        <div className="absolute -bottom-16 left-1/4 w-48 h-48 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none animate-orb-float-2" />
        {/* Subtle sweeping sheen */}
        <div className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/[0.04] to-transparent pointer-events-none animate-card-shimmer" />

        <div className="relative z-10 space-y-5">
          {/* Card Header with Edit Toggle */}
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                Current Cumulative CGPA
              </span>
              <div className="flex items-baseline gap-2.5">
                <span className="text-5xl sm:text-6xl font-black tracking-tight text-[#A8F264] leading-none">
                  {displayCgpa}
                </span>
                <span className="text-lg sm:text-2xl font-bold text-slate-400">
                  / 10.0 CGPA
                </span>
              </div>
            </div>

            {!isEditingCard ? (
              <button
                type="button"
                onClick={openCardEditor}
                className="px-3.5 py-2 rounded-full bg-[#9AF04F]/15 hover:bg-[#9AF04F]/25 border border-[#9AF04F]/30 text-[#A8F264] text-xs font-bold flex items-center gap-1.5 active:scale-95 transition-all shrink-0"
                title="Edit Card Details"
              >
                <Pencil className="w-3.5 h-3.5" />
                <span>Edit Card</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setIsEditingCard(false)}
                className="w-9 h-9 rounded-full bg-white/[0.08] hover:bg-white/[0.15] text-white flex items-center justify-center active:scale-95 transition-all shrink-0"
                title="Cancel Editing"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div key={isEditingCard ? 'edit' : 'view'} className="animate-tab-content">
            {!isEditingCard ? (
              <div className="space-y-4">
                {/* Credits Row */}
                <div className="flex items-center gap-2 flex-wrap text-xs font-semibold text-slate-300">
                  <span className="px-3 py-1.5 rounded-xl bg-white/[0.05] border border-white/[0.08]">
                    Total Credits: <strong className="text-[#A8F264]">{completedCredits} / {targetCredits}</strong> ({creditsPercentage}%)
                  </span>
                  <span className="px-3 py-1.5 rounded-xl bg-white/[0.05] border border-white/[0.08]">
                    {selectedSemester.name} Credits: <strong className="text-white">{displaySemesterCredits}</strong>
                  </span>
                </div>

                {/* 3-Grid Curriculum Details (Minor, Elective, Open Elective) */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-3 border-t border-white/[0.08]">
                  <div className="p-3.5 rounded-2xl bg-white/[0.04] hover:bg-white/[0.07] border border-white/[0.08] hover:border-[#9AF04F]/30 transition-all active:scale-[0.99]">
                    <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#A8F264] mb-1">
                      <Layers className="w-3.5 h-3.5" />
                      <span>Minor</span>
                    </div>
                    <p className="text-sm font-bold text-white truncate">
                      {displayMinor}
                    </p>
                    <p className="text-[11px] font-medium text-slate-400 mt-0.5">
                      {minorSubjects[0]?.code
                        ? `${minorSubjects[0].code} • ${minorSubjects[0].credits} Credits`
                        : displayMinor === 'Not set'
                        ? 'Tap Edit Card to add'
                        : 'Minor Stream'}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-white/[0.04] hover:bg-white/[0.07] border border-white/[0.08] hover:border-[#9AF04F]/30 transition-all active:scale-[0.99]">
                    <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#A8F264] mb-1">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Elective</span>
                    </div>
                    <p className="text-sm font-bold text-white truncate">
                      {displayElective}
                    </p>
                    <p className="text-[11px] font-medium text-slate-400 mt-0.5">
                      {electiveSubjects[0]?.code
                        ? `${electiveSubjects[0].code} • ${electiveSubjects[0].credits} Credits`
                        : displayElective === 'Not set'
                        ? 'Tap Edit Card to add'
                        : 'Professional Elective'}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-white/[0.04] hover:bg-white/[0.07] border border-white/[0.08] hover:border-[#9AF04F]/30 transition-all active:scale-[0.99]">
                    <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#A8F264] mb-1">
                      <Award className="w-3.5 h-3.5" />
                      <span>Open Elective</span>
                    </div>
                    <p className="text-sm font-bold text-white truncate">
                      {displayOpenElective}
                    </p>
                    <p className="text-[11px] font-medium text-slate-400 mt-0.5">
                      {displayOpenElective === 'Not set' ? 'Tap Edit Card to add' : 'Open Elective Stream'}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              /* INLINE CARD EDITOR */
              <form onSubmit={handleSaveCard} className="space-y-3.5 pt-3 border-t border-white/[0.08]">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                  <div>
                    <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">
                      Semester
                    </label>
                    <select
                      value={cardForm.semesterId}
                      onChange={(e) => setCardForm({ ...cardForm, semesterId: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-white/[0.06] border border-white/[0.12] text-xs font-bold text-white focus:outline-none focus:border-[#9AF04F]"
                    >
                      {semesters.map((sem) => (
                        <option
                          key={sem.id}
                          value={sem.id}
                          className="bg-[#121420] text-white font-bold"
                        >
                          {sem.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">
                      Current CGPA
                    </label>
                    <input
                      type="text"
                      value={cardForm.customCgpa}
                      onChange={(e) => setCardForm({ ...cardForm, customCgpa: e.target.value })}
                      placeholder="e.g. 8.45"
                      className="w-full px-3 py-2 rounded-xl bg-white/[0.06] border border-white/[0.12] text-xs font-bold text-white placeholder:text-slate-500 focus:outline-none focus:border-[#9AF04F]"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">
                      Earned Credits
                    </label>
                    <input
                      type="number"
                      value={cardForm.customCompletedCredits}
                      onChange={(e) =>
                        setCardForm({ ...cardForm, customCompletedCredits: e.target.value })
                      }
                      placeholder="e.g. 144"
                      className="w-full px-3 py-2 rounded-xl bg-white/[0.06] border border-white/[0.12] text-xs font-bold text-white placeholder:text-slate-500 focus:outline-none focus:border-[#9AF04F]"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">
                      Target Credits
                    </label>
                    <input
                      type="number"
                      value={cardForm.degreeCreditsTarget}
                      onChange={(e) =>
                        setCardForm({ ...cardForm, degreeCreditsTarget: e.target.value })
                      }
                      placeholder="160"
                      className="w-full px-3 py-2 rounded-xl bg-white/[0.06] border border-white/[0.12] text-xs font-bold text-white placeholder:text-slate-500 focus:outline-none focus:border-[#9AF04F]"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">
                      Semester Credits
                    </label>
                    <input
                      type="number"
                      value={cardForm.customSemesterCredits}
                      onChange={(e) =>
                        setCardForm({ ...cardForm, customSemesterCredits: e.target.value })
                      }
                      placeholder="e.g. 21"
                      className="w-full px-3 py-2 rounded-xl bg-white/[0.06] border border-white/[0.12] text-xs font-bold text-white placeholder:text-slate-500 focus:outline-none focus:border-[#9AF04F]"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">
                      Minor Course
                    </label>
                    <input
                      type="text"
                      value={cardForm.minorTrack}
                      onChange={(e) => setCardForm({ ...cardForm, minorTrack: e.target.value })}
                      placeholder="Minor course name"
                      className="w-full px-3 py-2 rounded-xl bg-white/[0.06] border border-white/[0.12] text-xs font-bold text-white placeholder:text-slate-500 focus:outline-none focus:border-[#9AF04F]"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">
                      Elective
                    </label>
                    <input
                      type="text"
                      value={cardForm.electiveTrack}
                      onChange={(e) => setCardForm({ ...cardForm, electiveTrack: e.target.value })}
                      placeholder="Professional elective"
                      className="w-full px-3 py-2 rounded-xl bg-white/[0.06] border border-white/[0.12] text-xs font-bold text-white placeholder:text-slate-500 focus:outline-none focus:border-[#9AF04F]"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">
                      Open Elective
                    </label>
                    <input
                      type="text"
                      value={cardForm.openElective}
                      onChange={(e) => setCardForm({ ...cardForm, openElective: e.target.value })}
                      placeholder="Open elective"
                      className="w-full px-3 py-2 rounded-xl bg-white/[0.06] border border-white/[0.12] text-xs font-bold text-white placeholder:text-slate-500 focus:outline-none focus:border-[#9AF04F]"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setIsEditingCard(false)}
                    className="px-4 py-2 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] text-xs font-bold text-slate-200 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-[#9AF04F] hover:bg-[#8CE243] text-[#0A0D06] text-xs font-black flex items-center gap-1.5 shadow-sm transition-colors"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Save Card</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* 2. STUDENT BIO-DATA & SOCIAL LINKS SECTION */}
      <div className="rounded-3xl bg-white dark:bg-[#11131B] border border-slate-200 dark:border-white/[0.08] p-6 sm:p-7 shadow-sm dark:shadow-card-dark space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-white/[0.06]">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#9AF04F]/15 text-[#9AF04F] flex items-center justify-center shrink-0">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-black text-slate-900 dark:text-white tracking-tight">
                Student Bio-Data &amp; Links
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Personal details, academic identity, skills, LinkedIn, GitHub &amp; portfolio
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {bioSavedMsg && (
              <span className="text-xs font-bold text-[#9AF04F] flex items-center gap-1 mr-2">
                <CheckCircle2 className="w-4 h-4" /> Saved!
              </span>
            )}
            {!isEditingBio ? (
              <Button
                variant="neon"
                size="sm"
                icon={Pencil}
                onClick={() => setIsEditingBio(true)}
              >
                Edit Bio-Data
              </Button>
            ) : (
              <Button
                variant="dark"
                size="sm"
                icon={X}
                onClick={() => setIsEditingBio(false)}
              >
                Cancel
              </Button>
            )}
          </div>
        </div>

        {!isEditingBio ? (
          /* VIEW MODE */
          <div className="space-y-6">
            {/* About / Bio */}
            {bioForm.bio && (
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06]">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block mb-1">
                  About Me
                </span>
                <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  {bioForm.bio}
                </p>
              </div>
            )}

            {/* Personal & Academic Info Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {[
                { icon: User, label: 'Full Name', value: bioForm.name },
                { icon: BookOpen, label: 'Register / Student ID', value: bioForm.studentId },
                { icon: Building2, label: 'College / Institution', value: bioForm.college },
                { icon: GraduationCap, label: 'Department / Branch', value: bioForm.department },
                { icon: Calendar, label: 'Batch / Academic Year', value: bioForm.academicYear },
                { icon: Calendar, label: 'Date of Birth', value: bioForm.dob },
                { icon: Droplets, label: 'Blood Group', value: bioForm.bloodGroup },
                { icon: Phone, label: 'Phone Number', value: bioForm.phone },
                { icon: Mail, label: 'Email Address', value: bioForm.email },
                { icon: MapPin, label: 'Location / Address', value: bioForm.location },
              ].map((item, idx) => {
                const IconComp = item.icon;
                return (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#151824] border border-slate-200 dark:border-white/[0.06]"
                  >
                    <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                      <IconComp className="w-3.5 h-3.5 text-[#9AF04F]" />
                      <span>{item.label}</span>
                    </div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
                      {item.value || <span className="text-slate-400 font-normal">Not added yet</span>}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Skills */}
            {skillList.length > 0 && (
              <div className="space-y-2">
                <span className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#9AF04F]" /> Skills &amp; Interests
                </span>
                <div className="flex flex-wrap gap-2">
                  {skillList.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-full text-xs font-bold bg-[#9AF04F]/10 text-[#9AF04F] border border-[#9AF04F]/25"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Social & Portfolio Links */}
            <div className="space-y-2.5 pt-2 border-t border-slate-200 dark:border-white/[0.06]">
              <span className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
                Social &amp; Professional Profiles
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {socialLinks.map((link) => {
                  const IconComp = link.icon;
                  const hasVal = !!link.value;
                  return hasVal ? (
                    <button
                      key={link.key}
                      type="button"
                      onClick={() => {
                        setCopiedSocialLink(false);
                        setActiveSocialLink(link);
                      }}
                      className="w-full text-left p-3.5 rounded-2xl bg-slate-50 dark:bg-[#151824] border border-slate-200 dark:border-white/[0.08] hover:border-[#9AF04F]/50 flex items-center justify-between gap-3 transition-all group active:scale-[0.99]"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${link.color}`}>
                          <IconComp className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-black text-slate-900 dark:text-white">
                            {link.label}
                          </p>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                            {link.value}
                          </p>
                        </div>
                      </div>
                      <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-[#9AF04F] shrink-0" />
                    </button>
                  ) : (
                    <div
                      key={link.key}
                      className="p-3.5 rounded-2xl bg-slate-50/50 dark:bg-[#151824]/50 border border-slate-200 dark:border-white/[0.06] flex items-center gap-3"
                    >
                      <div className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 opacity-60 ${link.color}`}>
                        <IconComp className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                          {link.label}
                        </p>
                        <p className="text-[11px] text-slate-400">
                          Not added yet
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          /* EDIT MODE */
          <form onSubmit={handleSaveBio} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={bioForm.name}
                  onChange={(e) => setBioForm({ ...bioForm, name: e.target.value })}
                  placeholder="Your full name"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#151824] border border-slate-200 dark:border-white/[0.08] text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#9AF04F]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Register / Student ID
                </label>
                <input
                  type="text"
                  value={bioForm.studentId}
                  onChange={(e) => setBioForm({ ...bioForm, studentId: e.target.value })}
                  placeholder="e.g. SCET-CS-22-045"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#151824] border border-slate-200 dark:border-white/[0.08] text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#9AF04F]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  College / Institution
                </label>
                <input
                  type="text"
                  value={bioForm.college}
                  onChange={(e) => setBioForm({ ...bioForm, college: e.target.value })}
                  placeholder="College name"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#151824] border border-slate-200 dark:border-white/[0.08] text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#9AF04F]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Department / Branch
                </label>
                <input
                  type="text"
                  value={bioForm.department}
                  onChange={(e) => setBioForm({ ...bioForm, department: e.target.value })}
                  placeholder="e.g. Computer Science and Engineering"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#151824] border border-slate-200 dark:border-white/[0.08] text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#9AF04F]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Batch / Academic Year
                </label>
                <input
                  type="text"
                  value={bioForm.academicYear}
                  onChange={(e) => setBioForm({ ...bioForm, academicYear: e.target.value })}
                  placeholder="e.g. 2022–2026"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#151824] border border-slate-200 dark:border-white/[0.08] text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#9AF04F]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Date of Birth
                </label>
                <input
                  type="date"
                  value={bioForm.dob}
                  onChange={(e) => setBioForm({ ...bioForm, dob: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#151824] border border-slate-200 dark:border-white/[0.08] text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#9AF04F]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Blood Group
                </label>
                <input
                  type="text"
                  value={bioForm.bloodGroup}
                  onChange={(e) => setBioForm({ ...bioForm, bloodGroup: e.target.value })}
                  placeholder="e.g. O+"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#151824] border border-slate-200 dark:border-white/[0.08] text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#9AF04F]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={bioForm.phone}
                  onChange={(e) => setBioForm({ ...bioForm, phone: e.target.value })}
                  placeholder="+91 98765 43210"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#151824] border border-slate-200 dark:border-white/[0.08] text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#9AF04F]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={bioForm.email}
                  onChange={(e) => setBioForm({ ...bioForm, email: e.target.value })}
                  placeholder="student@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#151824] border border-slate-200 dark:border-white/[0.08] text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#9AF04F]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Location / Address
                </label>
                <input
                  type="text"
                  value={bioForm.location}
                  onChange={(e) => setBioForm({ ...bioForm, location: e.target.value })}
                  placeholder="City, State"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#151824] border border-slate-200 dark:border-white/[0.08] text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#9AF04F]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                About Me / Short Bio
              </label>
              <textarea
                rows={3}
                value={bioForm.bio}
                onChange={(e) => setBioForm({ ...bioForm, bio: e.target.value })}
                placeholder="Write a short bio about your interests, projects, and career goals..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#151824] border border-slate-200 dark:border-white/[0.08] text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#9AF04F]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Skills (comma separated)
              </label>
              <input
                type="text"
                value={bioForm.skills}
                onChange={(e) => setBioForm({ ...bioForm, skills: e.target.value })}
                placeholder="e.g. React, Python, Machine Learning, UI/UX"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#151824] border border-slate-200 dark:border-white/[0.08] text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#9AF04F]"
              />
            </div>

            {/* Social Links Inputs */}
            <div className="pt-2 border-t border-slate-200 dark:border-white/[0.06] space-y-3">
              <span className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
                Social &amp; Professional Links
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {socialLinks.map((link) => {
                  const IconComp = link.icon;
                  return (
                    <div key={link.key}>
                      <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                        <IconComp className="w-3.5 h-3.5 text-[#9AF04F]" />
                        <span>{link.label}</span>
                      </label>
                      <input
                        type="url"
                        value={bioForm[link.key]}
                        onChange={(e) =>
                          setBioForm({ ...bioForm, [link.key]: e.target.value })
                        }
                        placeholder={link.placeholder}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#151824] border border-slate-200 dark:border-white/[0.08] text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#9AF04F]"
                      />
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <Button variant="dark" type="button" size="sm" onClick={() => setIsEditingBio(false)}>
                Cancel
              </Button>
              <Button variant="neon" type="submit" size="sm" icon={Check}>
                Save Bio-Data
              </Button>
            </div>
          </form>
        )}
      </div>

      {/* Social Link Action Popup: Copy Link or Open */}
      {activeSocialLink && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn"
          onClick={() => setActiveSocialLink(null)}
        >
          <div
            className="w-full max-w-sm rounded-3xl bg-[#12141F] border border-white/[0.12] p-5 shadow-2xl space-y-4 animate-tab-content"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${activeSocialLink.color}`}>
                  <activeSocialLink.icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-black text-white">{activeSocialLink.label}</h3>
                  <p className="text-xs text-slate-400 truncate">{activeSocialLink.value}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveSocialLink(null)}
                className="w-8 h-8 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-slate-400 hover:text-white flex items-center justify-center shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => handleCopySocialLink(activeSocialLink.value)}
                className="py-2.5 px-4 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] border border-white/[0.1] text-xs font-bold text-white flex items-center justify-center gap-2 transition-all active:scale-95"
              >
                {copiedSocialLink ? (
                  <>
                    <Check className="w-4 h-4 text-[#9AF04F]" />
                    <span className="text-[#9AF04F]">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy Link</span>
                  </>
                )}
              </button>

              <a
                href={formatExternalUrl(activeSocialLink.value)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setActiveSocialLink(null)}
                className="py-2.5 px-4 rounded-xl bg-[#9AF04F] hover:bg-[#8CE243] text-[#0A0D06] text-xs font-black flex items-center justify-center gap-2 shadow-sm transition-all active:scale-95"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Open Link</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
