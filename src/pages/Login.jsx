import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import {
  GraduationCap,
  Mail,
  Lock,
  Eye,
  EyeOff,
  User,
  School,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  KeyRound,
  AlertCircle,
  HelpCircle,
  ChevronRight,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/common/Button';

export function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, loginAsDemo, signup } = useAuth();

  const from = location.state?.from?.pathname || '/';

  const [mode, setMode] = useState('signin'); // 'signin' or 'signup'
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [demoLoading, setDemoLoading] = useState(false);
  const [error, setError] = useState('');
  const [infoMessage, setInfoMessage] = useState('');

  // Sign In Form State
  const [identifier, setIdentifier] = useState('alex.morgan@sahrdaya.ac.in');
  const [password, setPassword] = useState('••••••••');
  const [rememberMe, setRememberMe] = useState(true);

  // Sign Up Form State
  const [signupForm, setSignupForm] = useState({
    name: '',
    email: '',
    studentId: '',
    department: 'Computer Science and Engineering',
    semester: 'Semester 5',
    password: '',
    confirmPassword: '',
  });

  const handleSignIn = async (e) => {
    e.preventDefault();
    setError('');
    setInfoMessage('');

    if (!identifier.trim()) {
      setError('Please enter your email or Student ID');
      return;
    }
    if (!password.trim()) {
      setError('Please enter your password');
      return;
    }

    try {
      setLoading(true);
      await login({ identifier, password, remember: rememberMe });
      navigate(from, { replace: true });
    } catch (err) {
      setError(err?.message || 'Failed to sign in. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoSignIn = async () => {
    setError('');
    try {
      setDemoLoading(true);
      await loginAsDemo();
      navigate(from, { replace: true });
    } catch (err) {
      setError('Failed to log in with demo account');
    } finally {
      setDemoLoading(false);
    }
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    setError('');
    setInfoMessage('');

    if (!signupForm.name.trim()) {
      setError('Please enter your full name');
      return;
    }
    if (!signupForm.email.trim()) {
      setError('Please enter your student email');
      return;
    }
    if (!signupForm.password) {
      setError('Please create a password');
      return;
    }
    if (signupForm.password !== signupForm.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    try {
      setLoading(true);
      await signup(signupForm);
      navigate(from, { replace: true });
    } catch (err) {
      setError('Failed to create account. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = () => {
    setInfoMessage('Password reset link sent to registered college email.');
    setTimeout(() => setInfoMessage(''), 4000);
  };

  return (
    <div className="min-h-screen bg-[#08090C] text-white flex flex-col justify-between selection:bg-[#9AF04F] selection:text-[#0A0D06] relative overflow-hidden font-sans">
      {/* Background Animated Glowing Ambient Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-[#9AF04F]/10 blur-[130px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-[#9655F5]/15 blur-[140px] pointer-events-none" />
      <div className="absolute top-[40%] right-[15%] w-[320px] h-[320px] rounded-full bg-[#9AF04F]/5 blur-[100px] pointer-events-none" />

      {/* Top Header / Navigation Bar */}
      <header className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-8 py-5 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-2xl bg-[#9AF04F] flex items-center justify-center text-[#0A0D06] shadow-neon-sm font-bold group-hover:scale-105 transition-transform">
            <GraduationCap className="w-5 h-5 stroke-[2.5]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-lg tracking-tight text-white">
                GradeMate
              </span>
              <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#9AF04F] text-[#0A0D06]">
                PRO
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-medium hidden sm:block">
              Sahrdaya Academic Tracker
            </p>
          </div>
        </Link>

        <Link
          to="/"
          className="text-xs sm:text-sm font-semibold text-slate-400 hover:text-white flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] transition-all"
        >
          <span>Skip to Dashboard</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </header>

      {/* Main Authentication Container */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-8 sm:py-12">
        <div className="w-full max-w-md">
          {/* Main Card */}
          <div className="rounded-3xl bg-[#11131B]/90 backdrop-blur-2xl border border-white/[0.1] shadow-card-dark p-6 sm:p-8 relative">
            
            {/* Ambient accent stripe */}
            <div className="absolute top-0 left-8 right-8 h-[2px] bg-gradient-to-r from-transparent via-[#9AF04F] to-transparent opacity-80" />

            {/* Title & Subtitle */}
            <div className="text-center mb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#9AF04F]/10 border border-[#9AF04F]/20 text-[#9AF04F] text-xs font-bold mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Autonomous KTU Scheme Portal</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                {mode === 'signin' ? 'Welcome Back' : 'Create Student Account'}
              </h1>
              <p className="text-xs sm:text-sm text-slate-400 mt-1.5">
                {mode === 'signin'
                  ? 'Access your grades, internal calculations, and exams'
                  : 'Start tracking your KTU credits, SGPA & CGPA'}
              </p>
            </div>

            {/* Tab Switcher */}
            <div className="grid grid-cols-2 p-1 bg-black/40 rounded-2xl border border-white/[0.06] mb-6">
              <button
                type="button"
                onClick={() => {
                  setMode('signin');
                  setError('');
                }}
                className={`py-2 text-xs sm:text-sm font-bold rounded-xl transition-all ${
                  mode === 'signin'
                    ? 'bg-[#9AF04F] text-[#0A0D06] shadow-neon-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('signup');
                  setError('');
                }}
                className={`py-2 text-xs sm:text-sm font-bold rounded-xl transition-all ${
                  mode === 'signup'
                    ? 'bg-[#9AF04F] text-[#0A0D06] shadow-neon-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                New Registration
              </button>
            </div>

            {/* Error Message Alert */}
            {error && (
              <div className="mb-5 p-3 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-center gap-2.5 text-rose-400 text-xs font-semibold animate-shake">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Info Message Alert */}
            {infoMessage && (
              <div className="mb-5 p-3 rounded-2xl bg-[#9AF04F]/10 border border-[#9AF04F]/30 flex items-center gap-2.5 text-[#9AF04F] text-xs font-semibold">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{infoMessage}</span>
              </div>
            )}

            {/* SIGN IN FORM */}
            {mode === 'signin' ? (
              <form onSubmit={handleSignIn} className="space-y-4">
                {/* Email / Student ID Input */}
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">
                    College Email or Student ID
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                      <Mail className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      placeholder="e.g. SCET-CS-22-045 or alex.morgan@sahrdaya.ac.in"
                      className="w-full bg-[#151824] border border-white/[0.08] focus:border-[#9AF04F] focus:ring-1 focus:ring-[#9AF04F] rounded-2xl pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none transition-all"
                      required
                    />
                  </div>
                </div>

                {/* Password Input */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-bold text-slate-300">
                      Password
                    </label>
                    <button
                      type="button"
                      onClick={handleForgotPassword}
                      className="text-[11px] font-semibold text-[#9AF04F] hover:underline"
                    >
                      Forgot Password?
                    </button>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                      <Lock className="w-4 h-4" />
                    </div>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter password"
                      className="w-full bg-[#151824] border border-white/[0.08] focus:border-[#9AF04F] focus:ring-1 focus:ring-[#9AF04F] rounded-2xl pl-10 pr-11 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none transition-all"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-white transition-colors"
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Remember Me */}
                <div className="flex items-center justify-between pt-1">
                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="w-4 h-4 rounded bg-[#151824] border-white/20 text-[#9AF04F] focus:ring-[#9AF04F] focus:ring-offset-0 focus:ring-offset-transparent cursor-pointer"
                    />
                    <span className="text-xs font-medium text-slate-300">
                      Remember this browser
                    </span>
                  </label>
                  <span className="text-[11px] font-medium text-slate-500 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#9AF04F]" />
                    Encrypted
                  </span>
                </div>

                {/* Sign In Button */}
                <Button
                  type="submit"
                  variant="neon"
                  size="lg"
                  loading={loading}
                  className="w-full mt-2"
                >
                  <span>Sign In</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>

                {/* Divider */}
                <div className="relative py-2 text-center">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-white/[0.08]" />
                  </div>
                  <span className="relative bg-[#11131B] px-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                    Or Quick Access
                  </span>
                </div>

                {/* One-Click Demo Student Login */}
                <button
                  type="button"
                  onClick={handleDemoSignIn}
                  disabled={demoLoading}
                  className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-[#9AF04F]/10 via-[#9655F5]/10 to-[#9AF04F]/10 hover:from-[#9AF04F]/20 hover:via-[#9655F5]/20 hover:to-[#9AF04F]/20 border border-[#9AF04F]/30 hover:border-[#9AF04F]/60 text-white font-bold text-xs sm:text-sm flex items-center justify-between transition-all group active:scale-[0.98]"
                >
                  <div className="flex items-center gap-2.5 text-left">
                    <div className="w-7 h-7 rounded-xl bg-[#9AF04F] text-[#0A0D06] flex items-center justify-center font-black text-xs shrink-0 shadow-neon-sm">
                      AM
                    </div>
                    <div>
                      <div className="text-white group-hover:text-[#9AF04F] transition-colors">
                        One-Click Demo Student
                      </div>
                      <div className="text-[10px] text-slate-400 font-medium">
                        Alex Morgan • Semester 5 • Sahrdaya
                      </div>
                    </div>
                  </div>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-[#9AF04F]/20 text-[#9AF04F] font-bold shrink-0">
                    {demoLoading ? 'Signing in...' : 'Instant ⚡'}
                  </span>
                </button>

                {/* College SSO Option */}
                <button
                  type="button"
                  onClick={handleDemoSignIn}
                  className="w-full py-2.5 px-4 rounded-2xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.08] text-slate-300 hover:text-white font-semibold text-xs flex items-center justify-center gap-2 transition-all"
                >
                  <School className="w-4 h-4 text-[#9655F5]" />
                  <span>Sign in with Sahrdaya College SSO</span>
                </button>
              </form>
            ) : (
              /* REGISTRATION FORM */
              <form onSubmit={handleSignUp} className="space-y-3.5">
                {/* Full Name */}
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    Student Full Name
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                      <User className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      value={signupForm.name}
                      onChange={(e) =>
                        setSignupForm({ ...signupForm, name: e.target.value })
                      }
                      placeholder="e.g. Alex Morgan"
                      className="w-full bg-[#151824] border border-white/[0.08] focus:border-[#9AF04F] focus:ring-1 focus:ring-[#9AF04F] rounded-2xl pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none transition-all"
                      required
                    />
                  </div>
                </div>

                {/* College Email */}
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    College Email Address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                      <Mail className="w-4 h-4" />
                    </div>
                    <input
                      type="email"
                      value={signupForm.email}
                      onChange={(e) =>
                        setSignupForm({ ...signupForm, email: e.target.value })
                      }
                      placeholder="name@sahrdaya.ac.in"
                      className="w-full bg-[#151824] border border-white/[0.08] focus:border-[#9AF04F] focus:ring-1 focus:ring-[#9AF04F] rounded-2xl pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none transition-all"
                      required
                    />
                  </div>
                </div>

                {/* Student ID & Semester Row */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      KTU Reg. No.
                    </label>
                    <input
                      type="text"
                      value={signupForm.studentId}
                      onChange={(e) =>
                        setSignupForm({
                          ...signupForm,
                          studentId: e.target.value,
                        })
                      }
                      placeholder="SCET-CS-22-XXX"
                      className="w-full bg-[#151824] border border-white/[0.08] focus:border-[#9AF04F] focus:ring-1 focus:ring-[#9AF04F] rounded-2xl px-3.5 py-2.5 text-xs text-white placeholder:text-slate-500 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      Current Semester
                    </label>
                    <select
                      value={signupForm.semester}
                      onChange={(e) =>
                        setSignupForm({
                          ...signupForm,
                          semester: e.target.value,
                        })
                      }
                      className="w-full bg-[#151824] border border-white/[0.08] focus:border-[#9AF04F] focus:ring-1 focus:ring-[#9AF04F] rounded-2xl px-3 py-2.5 text-xs text-white outline-none transition-all"
                    >
                      <option value="Semester 1">Semester 1</option>
                      <option value="Semester 2">Semester 2</option>
                      <option value="Semester 3">Semester 3</option>
                      <option value="Semester 4">Semester 4</option>
                      <option value="Semester 5">Semester 5</option>
                      <option value="Semester 6">Semester 6</option>
                      <option value="Semester 7">Semester 7</option>
                      <option value="Semester 8">Semester 8</option>
                    </select>
                  </div>
                </div>

                {/* Password Row */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      Password
                    </label>
                    <input
                      type="password"
                      value={signupForm.password}
                      onChange={(e) =>
                        setSignupForm({
                          ...signupForm,
                          password: e.target.value,
                        })
                      }
                      placeholder="Create password"
                      className="w-full bg-[#151824] border border-white/[0.08] focus:border-[#9AF04F] focus:ring-1 focus:ring-[#9AF04F] rounded-2xl px-3.5 py-2.5 text-xs text-white placeholder:text-slate-500 outline-none transition-all"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      Confirm
                    </label>
                    <input
                      type="password"
                      value={signupForm.confirmPassword}
                      onChange={(e) =>
                        setSignupForm({
                          ...signupForm,
                          confirmPassword: e.target.value,
                        })
                      }
                      placeholder="Confirm password"
                      className="w-full bg-[#151824] border border-white/[0.08] focus:border-[#9AF04F] focus:ring-1 focus:ring-[#9AF04F] rounded-2xl px-3.5 py-2.5 text-xs text-white placeholder:text-slate-500 outline-none transition-all"
                      required
                    />
                  </div>
                </div>

                {/* Register Submit */}
                <Button
                  type="submit"
                  variant="neon"
                  size="lg"
                  loading={loading}
                  className="w-full mt-3"
                >
                  <span>Create Account</span>
                  <CheckCircle2 className="w-4 h-4" />
                </Button>
              </form>
            )}

            {/* Footer Notice */}
            <div className="mt-6 pt-5 border-t border-white/[0.08] text-center text-[11px] text-slate-500 flex items-center justify-center gap-1.5">
              <span>Sahrdaya Autonomous KTU Regulation 2023</span>
              <span>•</span>
              <span className="text-[#9AF04F]">GradeMate PRO</span>
            </div>
          </div>
        </div>
      </main>

      {/* Page Footer */}
      <footer className="relative z-10 py-4 px-4 text-center text-xs text-slate-600">
        <p>© 2026 GradeMate — Sahrdaya College of Engineering & Technology.</p>
      </footer>
    </div>
  );
}
export default Login;
