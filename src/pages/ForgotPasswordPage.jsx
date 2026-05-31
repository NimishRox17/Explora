import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Compass, Mail, ArrowLeft, AlertCircle, Loader2, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function ForgotPasswordPage() {
  const { forgotPassword } = useAuth();

  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return setError('Please enter your email address.');
    setLoading(true);
    setError('');
    try {
      await forgotPassword({ email });
      setSuccess(true);
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-slate-50 dark:bg-slate-950 px-4 py-16">
      {/* Ambient blobs */}
      <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-violet-500/10 dark:bg-violet-500/5 rounded-full blur-[90px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-teal-500/10 dark:bg-teal-500/5 rounded-full blur-[90px] pointer-events-none animate-pulse-slow" style={{ animationDelay: '-5s' }} />

      <div className="w-full max-w-md relative z-10 animate-slide-up">
        <div className="glassmorphism-card rounded-3xl p-8 sm:p-10 border border-white/25 dark:border-slate-800/30">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 mb-8 group w-fit">
            <div className="p-2 rounded-xl bg-violet-600 text-white shadow-md shadow-violet-500/20 group-hover:scale-105 transition-all">
              <Compass className="h-5 w-5" />
            </div>
            <span className="font-display font-bold text-2xl tracking-wide text-slate-800 dark:text-white">Explora</span>
          </Link>

          {/* ── Success State ─────────────────────────────── */}
          {success ? (
            <div className="flex flex-col items-center text-center py-4 animate-fade-in">
              {/* Animated Success Icon */}
              <div className="relative mb-8">
                <div className="w-20 h-20 rounded-full bg-emerald-500/10 dark:bg-emerald-500/5 flex items-center justify-center border border-emerald-500/20">
                  <CheckCircle2 className="h-10 w-10 text-emerald-500" />
                </div>
                <div className="absolute inset-0 rounded-full bg-emerald-500/10 animate-ping" style={{ animationDuration: '2s' }} />
              </div>

              <h2 className="font-display font-extrabold text-2xl text-slate-900 dark:text-white mb-3">Check your inbox!</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-2">
                We've sent a password reset link to
              </p>
              <p className="font-semibold text-slate-700 dark:text-slate-300 text-sm mb-8 px-4 py-2 rounded-xl bg-slate-100/80 dark:bg-slate-800/60 border border-slate-200/50 dark:border-slate-700/40">
                {email}
              </p>
              <p className="text-xs text-slate-400 dark:text-slate-500 mb-8 leading-relaxed">
                Didn't receive it? Check your spam folder or{' '}
                <button
                  onClick={() => { setSuccess(false); setEmail(''); }}
                  className="font-semibold text-violet-600 hover:text-violet-700 dark:text-violet-400 dark:hover:text-violet-300 transition-colors"
                >
                  try a different email
                </button>.
              </p>
              <Link
                to="/login"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-sm text-white bg-violet-600 hover:bg-violet-700 transition-all shadow-md shadow-violet-500/20 active:scale-95"
              >
                Back to Sign In
              </Link>
            </div>
          ) : (
            /* ── Request Form ─────────────────────────────── */
            <>
              <div className="mb-8">
                <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white mb-2">Forgot password?</h1>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                  No worries. Enter your account email and we'll send a secure reset link right away.
                </p>
              </div>

              {error && (
                <div className="flex items-start gap-3 p-4 mb-6 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 animate-fade-in">
                  <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
                  <p className="text-sm font-medium">{error}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="forgot-email" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 dark:text-slate-500 pointer-events-none" />
                    <input
                      id="forgot-email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => { setEmail(e.target.value); if (error) setError(''); }}
                      required
                      className="w-full pl-10 pr-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800/60 bg-white/50 dark:bg-slate-900/40 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-all text-sm font-medium"
                    />
                  </div>
                </div>

                <button
                  id="forgot-submit"
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 rounded-2xl font-bold text-sm text-white bg-linear-to-r from-violet-600 to-violet-700 hover:from-violet-700 hover:to-violet-800 active:scale-98 shadow-lg shadow-violet-500/20 transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending reset link…
                    </>
                  ) : 'Send Reset Link'}
                </button>
              </form>

              {/* Back to login */}
              <div className="mt-8 text-center">
                <Link
                  to="/login"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back to Sign In
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
