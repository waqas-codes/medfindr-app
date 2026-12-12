import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AlertCircle, Eye, EyeOff, Loader2, Lock, Mail } from 'lucide-react';
import toast from 'react-hot-toast';
import authHeroImg from '../assets/auth-hero-blue.jpg';
import MediFindLogo from '../components/MediFindLogo';
import { getApiErrorMessage } from '../api/axios';
import { useAuth } from '../context/AuthContext';

const REMEMBERED_EMAIL_KEY = 'medifind_remembered_email';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, login } = useAuth();

  const savedEmail = localStorage.getItem(REMEMBERED_EMAIL_KEY) || '';
  const initialEmail = location.state?.registeredEmail || savedEmail;
  const [email, setEmail] = useState(initialEmail);
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(Boolean(savedEmail));
  const [showPassword, setShowPassword] = useState(false);

  const [fieldErrors, setFieldErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submittingRef = useRef(false);

  useEffect(() => {
    if (user) {
      navigate('/dashboard', { replace: true });
    }
  }, [user, navigate]);

  const validate = () => {
    const errors = {};
    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      errors.email = 'Email address is required.';
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      errors.email = 'Please enter a valid email address.';
    }

    if (!password) {
      errors.password = 'Password is required.';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submittingRef.current || isSubmitting) return;

    setServerError('');
    if (!validate()) return;

    submittingRef.current = true;
    setIsSubmitting(true);

    try {
      const normalizedEmail = email.trim().toLowerCase();
      await login({ email: normalizedEmail, password });

      if (rememberMe) {
        localStorage.setItem(REMEMBERED_EMAIL_KEY, normalizedEmail);
      } else {
        localStorage.removeItem(REMEMBERED_EMAIL_KEY);
      }

      toast.success('Signed in successfully!');
      navigate('/dashboard', { replace: true });
    } catch (error) {
      const message = getApiErrorMessage(error, 'Invalid email or password.');
      setServerError(message);
      toast.error(message);
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const handleForgotPassword = () => {
    toast('Password reset is not available yet. Please contact support.', {
      icon: 'ℹ️',
    });
  };

  const handleGoogleSignIn = () => {
    toast.error('Google Sign-In is not configured on the backend yet.');
  };

  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden w-full grid grid-cols-1 lg:grid-cols-2 bg-slate-50 lg:bg-white">
      {/* Left Showcase Panel */}
      <section className="relative hidden lg:flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0B1120] via-[#0F1B35] to-[#0B1120] p-8 xl:p-10 h-full">
        {/* Top-left floating glassmorphism brand pill */}
        <div className="relative z-10">
          <div className="inline-flex items-center rounded-xl bg-white/45 backdrop-blur-md border border-white/50 px-3.5 py-2 shadow-lg">
            <MediFindLogo size="sm" variant="midnight" />
          </div>
        </div>

        {/* Centered compact showcase image so it fits cleanly inside the viewport */}
        <div className="relative z-10 my-auto flex items-center justify-center py-4">
          <div className="w-full
           max-w-[460px] xl:max-w-full overflow-hidden rounded-2xl border border-white/15 bg-white/5 shadow-2xl">
            <img
              src={authHeroImg}
              alt="Customer receiving medicine from a pharmacist while searching MediFind"
              className="block w-full h-auto max-h-[45vh] object-cover object-center"
            />
          </div>
        </div>

        {/* Bottom-left hero copy */}
        <div className="relative z-10 max-w-xl">
          <h2 className="text-2xl xl:text-[30px] font-bold text-white leading-[1.2] tracking-tight">
            Find your medicine at nearby pharmacies in seconds.
          </h2>
          <p className="mt-2 text-sm xl:text-[15px] text-slate-300 leading-relaxed">
            Real-time stock checks, instant directions, and trusted pharmacies
            right in your neighborhood.
          </p>
        </div>
      </section>

      {/* Right Form Panel */}
      <main className="flex items-center justify-center px-4 py-8 sm:px-8 lg:px-12 lg:overflow-y-auto bg-transparent lg:bg-white">
        <div className="w-full max-w-[420px] rounded-2xl bg-white p-6 sm:p-8 shadow-sm border border-slate-100 lg:rounded-none lg:p-0 lg:shadow-none lg:border-0">
          {/* Logo */}
          <div className="flex justify-center">
            <MediFindLogo size="md" variant="midnight" />
          </div>

          {/* Heading */}
          <div className="mt-6 text-center">
            <h1 className="text-[28px] font-bold text-[#0B1120] tracking-tight">
              Welcome Back
            </h1>
            <p className="mt-1.5 text-sm text-slate-500">
              Sign in to search medicines and check local pharmacy stock
            </p>
          </div>

          {/* Server Error Alert */}
          {serverError && (
            <div
              role="alert"
              className="mt-5 flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700"
            >
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{serverError}</span>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            {/* Email */}
            <div>
              <label
                htmlFor="login-email"
                className="block text-sm font-medium text-[#0B1120] mb-1.5"
              >
                Email Address
              </label>
              <div
                className={`flex items-center rounded-lg border bg-white px-3 transition-colors focus-within:ring-2 ${fieldErrors.email
                  ? 'border-red-400 focus-within:border-red-500 focus-within:ring-red-500/20'
                  : 'border-slate-300 focus-within:border-[#1E3A8A] focus-within:ring-[#1E3A8A]/20'
                  }`}
              >
                <Mail className="h-[18px] w-[18px] shrink-0 text-slate-400" />
                <input
                  id="login-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (fieldErrors.email) {
                      setFieldErrors((prev) => ({ ...prev, email: '' }));
                    }
                    if (serverError) setServerError('');
                  }}
                  placeholder="Enter your email address"
                  disabled={isSubmitting}
                  className="w-full bg-transparent py-2.5 pl-2.5 text-sm text-[#0B1120] placeholder:text-slate-400 focus:outline-none disabled:opacity-60"
                />
              </div>
              {fieldErrors.email && (
                <p className="mt-1 text-xs text-red-600">{fieldErrors.email}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="login-password"
                className="block text-sm font-medium text-[#0B1120] mb-1.5"
              >
                Password
              </label>
              <div
                className={`flex items-center rounded-lg border bg-white px-3 transition-colors focus-within:ring-2 ${fieldErrors.password
                  ? 'border-red-400 focus-within:border-red-500 focus-within:ring-red-500/20'
                  : 'border-slate-300 focus-within:border-[#1E3A8A] focus-within:ring-[#1E3A8A]/20'
                  }`}
              >
                <Lock className="h-[18px] w-[18px] shrink-0 text-slate-400" />
                <input
                  id="login-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (fieldErrors.password) {
                      setFieldErrors((prev) => ({ ...prev, password: '' }));
                    }
                    if (serverError) setServerError('');
                  }}
                  placeholder="Enter your password"
                  disabled={isSubmitting}
                  className="w-full bg-transparent py-2.5 pl-2.5 pr-2 text-sm text-[#0B1120] placeholder:text-slate-400 focus:outline-none disabled:opacity-60"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  disabled={isSubmitting}
                  className="text-slate-400 hover:text-slate-600 focus:outline-none cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="h-[18px] w-[18px]" />
                  ) : (
                    <Eye className="h-[18px] w-[18px]" />
                  )}
                </button>
              </div>
              {fieldErrors.password && (
                <p className="mt-1 text-xs text-red-600">{fieldErrors.password}</p>
              )}
            </div>

            {/* Remember me & Forgot password */}
            <div className="flex items-center justify-between pt-0.5">
              <label className="inline-flex items-center gap-2 text-sm text-slate-600 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  disabled={isSubmitting}
                  className="h-4 w-4 rounded border-slate-300 accent-[#1E3A8A] cursor-pointer"
                />
                <span>Remember me</span>
              </label>

              <button
                type="button"
                onClick={handleForgotPassword}
                className="text-sm font-medium text-[#1E3A8A] hover:text-[#172E6E] transition-colors cursor-pointer"
              >
                Forgot Password?
              </button>
            </div>

            {/* Submit button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-lg bg-[#1E3A8A] hover:bg-[#172E6E] text-white font-semibold py-2.5 px-4 text-sm transition-colors flex items-center justify-center gap-2 shadow-sm disabled:opacity-65 disabled:cursor-not-allowed cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Signing In...</span>
                </>
              ) : (
                <span>Sign In</span>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-5 flex items-center justify-center">
            <div className="w-full border-t border-slate-200" />
            <span className="bg-white px-3 text-xs text-slate-400 whitespace-nowrap">
              or continue with
            </span>
            <div className="w-full border-t border-slate-200" />
          </div>

          {/* Google Button */}
          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={isSubmitting}
            className="w-full rounded-lg border border-slate-300 bg-white hover:bg-slate-50 py-2.5 px-4 text-sm font-medium text-[#0B1120] transition-colors flex items-center justify-center gap-2.5 disabled:opacity-60 cursor-pointer"
          >
            <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            <span>Continue with Google</span>
          </button>

          {/* Sign Up Link */}
          <p className="mt-6 text-center text-sm text-slate-500">
            Don&apos;t have an account?{' '}
            <Link
              to="/register"
              className="font-semibold text-[#1E3A8A] hover:text-[#172E6E] transition-colors"
            >
              Sign Up
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
