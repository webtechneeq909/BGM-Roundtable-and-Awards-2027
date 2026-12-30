import { useState } from 'react';
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import {
  apiCheckEmailExists,
  apiCreateResetToken,
  apiLoginUser,
  apiLogoutUser,
} from '../../utils/portalApi';
import {
  generateResetToken,
  sendPasswordResetEmail,
} from '../../utils/emailOtp';
import { BASE_PATH } from '../../utils/appPaths';
import '../../styles/all-entries.css';

export function AdminLogin({ onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [showForgot, setShowForgot] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetStatus, setResetStatus] = useState(null);
  const [resetDemoLink, setResetDemoLink] = useState('');
  const [isSendingReset, setIsSendingReset] = useState(false);

  const handleForgotSubmit = async (event) => {
    event.preventDefault();
    setResetStatus(null);
    setResetDemoLink('');

    const targetEmail = resetEmail.trim();
    if (!targetEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(targetEmail)) {
      setResetStatus({
        type: 'error',
        message: 'Please enter a valid admin or jury email address.',
      });
      return;
    }

    setIsSendingReset(true);
    try {
      const check = await apiCheckEmailExists(targetEmail);
      if (!check.exists || !check.account) {
        setResetStatus({
          type: 'error',
          message: 'No account found for that email address.',
        });
        return;
      }

      const token = generateResetToken();
      await apiCreateResetToken({ email: check.account.acc_email, token });

      const resetLink = `${window.location.origin}${BASE_PATH}/reset-password?token=${encodeURIComponent(
        token
      )}&email=${encodeURIComponent(check.account.acc_email)}`;

      try {
        const result = await sendPasswordResetEmail({
          toEmail: check.account.acc_email,
          toName: check.account.acc_full_name,
          resetLink,
        });
        if (result.sentViaEmail) {
          setResetStatus({
            type: 'success',
            message: `Password reset link emailed to ${check.account.acc_email} (valid for 1 hour).`,
          });
        } else {
          setResetDemoLink(resetLink);
          setResetStatus({
            type: 'success',
            message: `Reset link ready for ${check.account.acc_email} (valid for 1 hour).`,
          });
        }
      } catch {
        setResetDemoLink(resetLink);
        setResetStatus({
          type: 'error',
          message:
            'Email service could not be reached. Use the reset link below (valid for 1 hour).',
        });
      }
    } catch (err) {
      setResetStatus({
        type: 'error',
        message: err.message || 'Unable to process password reset right now.',
      });
    } finally {
      setIsSendingReset(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (!email.trim() || !password) {
      setError('Please enter your admin or jury email and password.');
      return;
    }

    setIsSubmitting(true);
    try {
      const { user } = await apiLoginUser({
        acc_email: email.trim(),
        acc_password: password,
      });

      if (user?.role !== 'super_admin' && user?.role !== 'jury') {
        await apiLogoutUser().catch(() => {});
        setError(
          'Access denied. Only Main Admin or Jury accounts can sign in here.'
        );
        return;
      }

      onLoginSuccess(user);
    } catch (err) {
      setError(err.message || 'Invalid email or password.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F9F8F4] px-4 py-12 font-sans text-[#1C1B18] antialiased">
      <div className="w-full max-w-md overflow-hidden rounded-2xl border border-[#E5E2D9] bg-white shadow-lg">
        <div className="bg-[#14452F] px-7 py-7 text-white">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-amber-200">
            <ShieldCheck className="h-3.5 w-3.5" />
            Protected Console
          </div>
          <h1 className="mt-3 font-serif text-2xl font-bold leading-tight">
            BGM Awards 2027
          </h1>
          <p className="mt-1 text-sm text-emerald-100/85">
            Sign in with your Main Admin or Jury account
          </p>
        </div>

        {showForgot ? (
          <form
            onSubmit={handleForgotSubmit}
            noValidate
            className="space-y-4 px-7 py-7"
          >
            <div>
              <h2 className="text-base font-bold text-[#1C1B18]">
                Reset Admin / Jury Password
              </h2>
              <p className="mt-1 text-xs text-stone-500">
                Enter your registered email address. We&apos;ll send a 1-hour
                password reset link.
              </p>
            </div>

            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-stone-600">
                Email Address
              </span>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
                <input
                  type="email"
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  placeholder="admin@bgmfoundation.org"
                  autoComplete="email"
                  className="h-11 w-full rounded-lg border border-[#E5E2D9] bg-[#FCFBF9] pl-10 pr-3 text-sm text-[#1C1B18] placeholder:text-stone-400 focus:border-[#14452F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#14452F]/15"
                />
              </div>
            </label>

            {resetStatus && (
              <div
                role="status"
                className={`rounded-lg border px-3.5 py-2.5 text-xs font-medium ${
                  resetStatus.type === 'success'
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                    : 'border-amber-200 bg-amber-50 text-amber-900'
                }`}
              >
                {resetStatus.message}
              </div>
            )}

            {resetDemoLink && (
              <a
                href={resetDemoLink}
                className="block truncate rounded-lg border border-[#E5E2D9] bg-[#FCFBF9] px-3 py-2 text-xs font-semibold text-[#14452F] hover:underline"
              >
                Open Reset Link →
              </a>
            )}

            <button
              type="submit"
              disabled={isSendingReset}
              className="h-11 w-full rounded-lg bg-[#14452F] text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1B5E20] disabled:cursor-wait disabled:opacity-70"
            >
              {isSendingReset ? 'Sending reset link...' : 'Send Reset Link'}
            </button>

            <button
              type="button"
              onClick={() => {
                setShowForgot(false);
                setResetStatus(null);
                setResetDemoLink('');
              }}
              className="inline-flex w-full items-center justify-center gap-1.5 pt-1 text-xs font-semibold text-stone-600 hover:text-[#14452F]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Sign In
            </button>
          </form>
        ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4 px-7 py-7">
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-stone-600">
              Email Address
            </span>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@bgmfoundation.org"
                autoComplete="email"
                className="h-11 w-full rounded-lg border border-[#E5E2D9] bg-[#FCFBF9] pl-10 pr-3 text-sm text-[#1C1B18] placeholder:text-stone-400 focus:border-[#14452F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#14452F]/15"
              />
            </div>
          </label>

          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-stone-600">
              Password
            </span>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                autoComplete="current-password"
                className="h-11 w-full rounded-lg border border-[#E5E2D9] bg-[#FCFBF9] pl-10 pr-10 text-sm text-[#1C1B18] placeholder:text-stone-400 focus:border-[#14452F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#14452F]/15"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-stone-400 hover:text-stone-700"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </label>

          {error && (
            <div
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800"
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="h-11 w-full rounded-lg bg-[#14452F] text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1B5E20] focus:outline-none focus:ring-2 focus:ring-[#14452F]/30 disabled:cursor-wait disabled:opacity-70"
          >
            {isSubmitting ? 'Signing in...' : 'Sign In to Dashboard'}
          </button>

          <div className="flex items-center justify-between pt-1">
            <button
              type="button"
              onClick={() => {
                setShowForgot(true);
                setResetEmail(email);
                setError('');
              }}
              className="text-xs font-semibold text-[#14452F] hover:underline"
            >
              Forgot password?
            </button>
            <span className="text-[11px] text-stone-400">
              Main Admin &amp; Jury only
            </span>
          </div>
        </form>
        )}
      </div>
    </div>
  );
}
