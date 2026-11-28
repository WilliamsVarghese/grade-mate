import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import {
  GraduationCap,
  Mail,
  Lock,
  Eye,
  EyeOff,
  User,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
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

  // Sign In Form State (clean empty inputs by default)
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);

  // Sign Up Form State
  const [signupForm, setSignupForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleSignIn = async (e) => {
    e.preventDefault();
    setError('');
    setInfoMessage('');

    if (!identifier.trim()) {
      setError('Please enter your email or username');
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
      setError('Please enter your email');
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
    setInfoMessage('Password reset link sent to your registered email.');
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
          </div>
        </Link>

        <Link
          to="/"
          className="text-xs sm:text-sm font-semibold text-slate-400 hover:text-white flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] transition-all"
        >
          <span>Dashboard</span>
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
              <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                {mode === 'signin' ? 'Welcome Back' : 'Create Account'}
              </h1>
              <p className="text-xs sm:text-sm text-slate-400 mt-1.5">
                {mode === 'signin'
                  ? 'Sign in to access your dashboard'
                  : 'Get started with your academic tracker'}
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
                Register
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
                {/* Email / Username Input */}
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">
                    Email or Username
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                      <Mail className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      placeholder="Enter your email or username"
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
                      placeholder="Enter your password"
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
                      Remember me
                    </span>
                  </label>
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
                    Or
                  </span>
                </div>

                {/* Clean Quick Demo Access Button */}
                <button
                  type="button"
                  onClick={handleDemoSignIn}
                  disabled={demoLoading}
                  className="w-full py-2.5 px-4 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] hover:border-[#9AF04F]/40 text-slate-300 hover:text-white font-semibold text-xs flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
                >
                  <span className="w-2 h-2 rounded-full bg-[#9AF04F] shadow-neon-sm" />
                  <span>
                    {demoLoading ? 'Signing in...' : 'Sign In as Demo User'}
                  </span>
                </button>
              </form>
            ) : (
              /* REGISTRATION FORM */
              <form onSubmit={handleSignUp} className="space-y-4">
                {/* Full Name */}
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">
                    Full Name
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
                      placeholder="Enter your name"
                      className="w-full bg-[#151824] border border-white/[0.08] focus:border-[#9AF04F] focus:ring-1 focus:ring-[#9AF04F] rounded-2xl pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none transition-all"
                      required
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">
                    Email Address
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
                      placeholder="name@example.com"
                      className="w-full bg-[#151824] border border-white/[0.08] focus:border-[#9AF04F] focus:ring-1 focus:ring-[#9AF04F] rounded-2xl pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none transition-all"
                      required
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">
                    Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                      <Lock className="w-4 h-4" />
                    </div>
                    <input
                      type="password"
                      value={signupForm.password}
                      onChange={(e) =>
                        setSignupForm({
                          ...signupForm,
                          password: e.target.value,
                        })
                      }
                      placeholder="Create a password"
                      className="w-full bg-[#151824] border border-white/[0.08] focus:border-[#9AF04F] focus:ring-1 focus:ring-[#9AF04F] rounded-2xl pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none transition-all"
                      required
                    />
                  </div>
                </div>

                {/* Confirm Password */}
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                      <Lock className="w-4 h-4" />
                    </div>
                    <input
                      type="password"
                      value={signupForm.confirmPassword}
                      onChange={(e) =>
                        setSignupForm({
                          ...signupForm,
                          confirmPassword: e.target.value,
                        })
                      }
                      placeholder="Confirm your password"
                      className="w-full bg-[#151824] border border-white/[0.08] focus:border-[#9AF04F] focus:ring-1 focus:ring-[#9AF04F] rounded-2xl pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none transition-all"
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
                  className="w-full mt-2"
                >
                  <span>Create Account</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </form>
            )}
          </div>
        </div>
      </main>

      {/* Clean Page Footer */}
      <footer className="relative z-10 py-4 px-4 text-center text-xs text-slate-600">
        <p>© 2026 GradeMate. All rights reserved.</p>
      </footer>
    </div>
  );
}
export default Login;
