import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Compass, Eye, EyeOff, Lock, AlertCircle, Loader2, CheckCircle2, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

/* ── Password Strength (same logic as Signup) ──────── */
function getStrength(pwd) {
  let score = 0;
  if (pwd.length >= 8) score++;
  if (pwd.length >= 12) score++;
  if (/[A-Z]/.test(pwd)) score++;
  if (/[0-9]/.test(pwd)) score++;
  if (/[^A-Za-z0-9]/.test(pwd)) score++;
  return score;
}

const strengthLabels = ['', 'Very Weak', 'Weak', 'Fair', 'Strong', 'Very Strong'];
const strengthColors = ['', 'bg-rose-500', 'bg-orange-500', 'bg-amber-400', 'bg-teal-500', 'bg-emerald-500'];

function StrengthBar({ password }) {
  const score = getStrength(password);
  if (!password) return null;
  return (
    <div className="mt-2 space-y-1.5">
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className={`h-1 flex-1 rounded-full transition-all duration-300 ${i <= score ? strengthColors[score] : 'bg-slate-200 dark:bg-slate-800'}`} />
        ))}
      </div>
      <p className={`text-xs font-semibold ${score <= 2 ? 'text-rose-500' : score === 3 ? 'text-amber-500' : 'text-emerald-500'}`}>
        {strengthLabels[score]}
      </p>
    </div>
  );
}

/* ── Component ──────────────────────────────────────── */
export default function ResetPasswordPage() {
  const navigate = useNavigate();
  const { resetPassword } = useAuth();

  const [form, setForm] = useState({ password: '', confirm: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (getStrength(form.password) < 2) return setError('Please choose a stronger password.');
    if (form.password !== form.confirm) return setError('Passwords do not match.');
    setLoading(true);
    setError('');
    try {
      await resetPassword({ password: form.password });
      setSuccess(true);
    } catch (err) {
      setError(err.message || 'Reset failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-slate-50 dark:bg-slate-950 px-4 py-16">
      {/* Ambient blobs */}
      <div className="absolute top-1/4 left-1/3 w-80 h-80 bg-teal-500/10 dark:bg-teal-500/5 rounded-full blur-[90px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/3 w-80 h-80 bg-violet-500/10 dark:bg-violet-500/5 rounded-full blur-[90px] pointer-events-none animate-pulse-slow" style={{ animationDelay: '-6s' }} />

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
              <div className="relative mb-8">
                <div className="w-20 h-20 rounded-full bg-emerald-500/10 dark:bg-emerald-500/5 flex items-center justify-center border border-emerald-500/20">
                  <ShieldCheck className="h-10 w-10 text-emerald-500" />
                </div>
                <div className="absolute inset-0 rounded-full bg-emerald-500/10 animate-ping" style={{ animationDuration: '2s' }} />
              </div>

              <h2 className="font-display font-extrabold text-2xl text-slate-900 dark:text-white mb-3">Password reset!</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-8">
                Your password has been updated successfully. You can now sign in with your new credentials.
              </p>

              <button
                onClick={() => navigate('/login', { replace: true })}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-sm text-white bg-linear-to-r from-violet-600 to-teal-500 hover:from-violet-700 hover:to-teal-600 transition-all shadow-md shadow-violet-500/20 active:scale-95"
              >
                Continue to Sign In
              </button>
            </div>
          ) : (
            /* ── Reset Form ───────────────────────────────── */
            <>
              <div className="mb-8">
                <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white mb-2">Set new password</h1>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                  Create a strong new password for your Explora account.
                </p>
              </div>

              {error && (
                <div className="flex items-start gap-3 p-4 mb-6 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 animate-fade-in">
                  <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
                  <p className="text-sm font-medium">{error}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* New Password */}
                <div>
                  <label htmlFor="reset-password" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                    New Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 dark:text-slate-500 pointer-events-none" />
                    <input
                      id="reset-password"
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      autoComplete="new-password"
                      placeholder="Create a strong password"
                      value={form.password}
                      onChange={handleChange}
                      required
                      className="w-full pl-10 pr-12 py-3 rounded-2xl border border-slate-200 dark:border-slate-800/60 bg-white/50 dark:bg-slate-900/40 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-all text-sm font-medium"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 transition-colors"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  <StrengthBar password={form.password} />
                </div>

                {/* Confirm New Password */}
                <div>
                  <label htmlFor="reset-confirm" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                    Confirm New Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 dark:text-slate-500 pointer-events-none" />
                    <input
                      id="reset-confirm"
                      type={showConfirm ? 'text' : 'password'}
                      name="confirm"
                      autoComplete="new-password"
                      placeholder="Repeat your new password"
                      value={form.confirm}
                      onChange={handleChange}
                      required
                      className={`w-full pl-10 pr-12 py-3 rounded-2xl border bg-white/50 dark:bg-slate-900/40 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 transition-all text-sm font-medium ${
                        form.confirm && form.confirm !== form.password
                          ? 'border-rose-400 focus:ring-rose-500/50 focus:border-rose-500'
                          : 'border-slate-200 dark:border-slate-800/60 focus:ring-violet-500/50 focus:border-violet-500'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirm((v) => !v)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 transition-colors"
                    >
                      {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  {form.confirm && form.confirm !== form.password && (
                    <p className="text-xs text-rose-500 font-medium mt-1.5">Passwords don't match.</p>
                  )}
                  {form.confirm && form.confirm === form.password && (
                    <p className="text-xs text-emerald-500 font-medium mt-1.5 flex items-center gap-1">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Passwords match
                    </p>
                  )}
                </div>

                <button
                  id="reset-submit"
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 rounded-2xl font-bold text-sm text-white bg-linear-to-r from-violet-600 to-teal-500 hover:from-violet-700 hover:to-teal-600 active:scale-98 shadow-lg shadow-violet-500/20 transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Resetting password…
                    </>
                  ) : 'Reset Password'}
                </button>
              </form>

              <div className="mt-8 text-center">
                <Link
                  to="/login"
                  className="text-sm font-semibold text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 transition-colors"
                >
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
