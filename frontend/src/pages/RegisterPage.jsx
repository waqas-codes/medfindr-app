import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  Building2,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  User,
} from 'lucide-react';
import toast from 'react-hot-toast';
import authHeroBlueImg from '../assets/auth-hero-blue.jpg';
import MediFindLogo from '../components/MediFindLogo';
import { registerUser } from '../api/auth.api';
import { getApiErrorMessage } from '../api/axios';
import { useAuth } from '../context/AuthContext';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\+?[\d\s-]{10,15}$/;

const ROLE_TABS = [
  { id: 'customer', label: 'Customer', icon: User, disabled: false },
  { id: 'pharmacy', label: 'Pharmacy', icon: Building2, disabled: true },
  { id: 'admin', label: 'Admin', icon: ShieldCheck, disabled: true },
];

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  password: '',
};

const FORM_FIELDS = [
  {
    name: 'fullName',
    label: 'Full Name',
    type: 'text',
    placeholder: 'Muhammad Waqas',
    autoComplete: 'name',
    icon: User,
  },
  {
    name: 'email',
    label: 'Email Address',
    type: 'email',
    placeholder: 'arman@example.com',
    autoComplete: 'email',
    icon: Mail,
  },
  {
    name: 'phone',
    label: 'Phone Number',
    type: 'tel',
    placeholder: '03001234567',
    autoComplete: 'tel',
    icon: Phone,
  },
  {
    name: 'address',
    label: 'Address',
    type: 'text',
    placeholder: 'Peshawar, Pakistan',
    autoComplete: 'street-address',
    icon: MapPin,
  },
];

export default function RegisterPage() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [formData, setFormData] = useState(INITIAL_FORM);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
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

  const handleFieldChange = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (serverError) {
      setServerError('');
    }
  };

  const validate = () => {
    const errors = {};
    const trimmedName = formData.fullName.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedPhone = formData.phone.trim();
    const trimmedAddress = formData.address.trim();

    if (!trimmedName) {
      errors.fullName = 'Full name is required.';
    } else if (trimmedName.length < 2) {
      errors.fullName = 'Full name must be at least 2 characters.';
    }

    if (!trimmedEmail) {
      errors.email = 'Email address is required.';
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      errors.email = 'Please enter a valid email address.';
    }

    if (!trimmedPhone) {
      errors.phone = 'Phone number is required.';
    } else if (!PHONE_REGEX.test(trimmedPhone)) {
      errors.phone = 'Please enter a valid phone number (10–15 digits).';
    }

    if (!trimmedAddress) {
      errors.address = 'Address is required.';
    } else if (trimmedAddress.length < 3) {
      errors.address = 'Please enter a complete address.';
    }

    if (!formData.password) {
      errors.password = 'Password is required.';
    } else if (formData.password.length < 6) {
      errors.password = 'Password must be at least 6 characters.';
    }

    if (!agreedToTerms) {
      errors.terms = 'You must agree to the Terms of Service & Privacy Policy.';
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

    const payload = {
      fullName: formData.fullName.trim(),
      email: formData.email.trim().toLowerCase(),
      phone: formData.phone.trim(),
      address: formData.address.trim(),
      password: formData.password,
      role: 'user',
    };

    try {
      const res = await registerUser(payload);
      toast.success(res?.message || 'Account created successfully! Please sign in.');
      navigate('/login', {
        replace: true,
        state: { registeredEmail: payload.email },
      });
    } catch (error) {
      const message = getApiErrorMessage(error, 'Registration failed. Please try again.');
      setServerError(message);
      toast.error(message);
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden w-full grid grid-cols-1 lg:grid-cols-2 bg-slate-50 lg:bg-white">
      {/* Left Hero Panel */}
      <section className="relative hidden lg:flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0B1120] via-[#0F1B35] to-[#0B1120] p-8 xl:p-10 h-full">
        {/* Top-left floating glassmorphism logo */}
        <div className="relative z-10">
          <div className="inline-flex items-center rounded-xl bg-white/45 backdrop-blur-md border border-white/50 px-3.5 py-2 shadow-lg">
            <MediFindLogo size="sm" variant="midnight" />
          </div>
        </div>

        {/* Centered compact showcase image so it fits cleanly inside the viewport */}
        <div className="relative z-10 my-auto flex items-center justify-center py-4">
          <div className="w-full max-w-[460px] xl:max-w-full overflow-hidden rounded-2xl border border-white/15 bg-white/5 shadow-2xl">
            <img
              src={authHeroBlueImg}
              alt="Customer receiving medicine from a pharmacist while searching MediFind"
              className="block w-full h-auto max-h-[45vh] object-cover object-center"
            />
          </div>
        </div>

        {/* Bottom-left hero text */}
        <div className="relative z-10 max-w-xl">
          <h2 className="text-2xl xl:text-[30px] font-bold text-white leading-[1.2] tracking-tight">
            Create your account to find medicine fast.
          </h2>
          <p className="mt-2 text-sm xl:text-[15px] text-slate-300 leading-relaxed">
            Check real-time pharmacy stock, compare prices, and get instant
            directions.
          </p>
        </div>
      </section>

      {/* Right Registration Form Panel */}
      <main className="flex items-center justify-center px-4 py-4 sm:px-8 lg:px-10 lg:overflow-hidden bg-transparent lg:bg-white">
        <div className="w-full max-w-[470px] rounded-2xl bg-white p-5 sm:p-7 shadow-sm border border-slate-100 lg:rounded-none lg:p-0 lg:shadow-none lg:border-0">
          {/* Logo */}
          <div className="flex justify-center">
            <MediFindLogo size="md" variant="midnight" />
          </div>

          {/* Heading */}
          <h1 className="mt-3 text-center text-2xl sm:text-[26px] font-bold text-[#0B1120] tracking-tight">
            Create an Account
          </h1>

          {/* Role Selector Tabs */}
          <div
            role="tablist"
            aria-label="Account role"
            className="mt-3.5 grid grid-cols-3 gap-1 rounded-lg bg-slate-100 p-1"
          >
            {ROLE_TABS.map(({ id, label, icon: Icon, disabled }) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={!disabled}
                disabled={disabled}
                title={disabled ? `${label} registration is currently unavailable` : undefined}
                className={`flex items-center justify-center gap-1.5 rounded-md py-1.5 px-2 text-xs sm:text-sm font-medium transition-colors ${!disabled
                  ? 'bg-[#1E3A8A] text-white shadow-sm'
                  : 'text-slate-400 cursor-not-allowed'
                  }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span>{label}</span>
              </button>
            ))}
          </div>

          {/* Server Error Alert */}
          {serverError && (
            <div
              role="alert"
              className="mt-3 flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs sm:text-sm text-red-700"
            >
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{serverError}</span>
            </div>
          )}

          {/* Registration Form */}
          <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-2.5">
            {FORM_FIELDS.map(({ name, label, type, placeholder, autoComplete, icon: Icon }) => {
              const errorMsg = fieldErrors[name];
              return (
                <div
                  key={name}
                  className="grid grid-cols-[104px_1fr] sm:grid-cols-[120px_1fr] items-center gap-x-3"
                >
                  <label
                    htmlFor={`register-${name}`}
                    className="text-xs sm:text-sm font-medium text-[#0B1120] text-left"
                  >
                    {label}
                  </label>
                  <div
                    className={`flex items-center rounded-lg border bg-white px-3 transition-colors focus-within:ring-2 ${errorMsg
                      ? 'border-red-400 focus-within:border-red-500 focus-within:ring-red-500/20'
                      : 'border-slate-300 focus-within:border-[#1E3A8A] focus-within:ring-[#1E3A8A]/20'
                      }`}
                  >
                    <Icon className="h-4 w-4 shrink-0 text-slate-400" />
                    <input
                      id={`register-${name}`}
                      name={name}
                      type={type}
                      autoComplete={autoComplete}
                      value={formData[name]}
                      onChange={(e) => handleFieldChange(name, e.target.value)}
                      placeholder={placeholder}
                      disabled={isSubmitting}
                      className="w-full bg-transparent py-2 pl-2.5 text-sm text-[#0B1120] placeholder:text-slate-400 focus:outline-none disabled:opacity-60"
                    />
                  </div>
                  {errorMsg && (
                    <p className="col-start-2 mt-0.5 text-[11px] text-red-600">{errorMsg}</p>
                  )}
                </div>
              );
            })}

            {/* Password */}
            <div className="grid grid-cols-[104px_1fr] sm:grid-cols-[120px_1fr] items-center gap-x-3">
              <label
                htmlFor="register-password"
                className="text-xs sm:text-sm font-medium text-[#0B1120] text-left"
              >
                Password
              </label>
              <div
                className={`flex items-center rounded-lg border bg-white px-3 transition-colors focus-within:ring-2 ${fieldErrors.password
                  ? 'border-red-400 focus-within:border-red-500 focus-within:ring-red-500/20'
                  : 'border-slate-300 focus-within:border-[#1E3A8A] focus-within:ring-[#1E3A8A]/20'
                  }`}
              >
                <Lock className="h-4 w-4 shrink-0 text-slate-400" />
                <input
                  id="register-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  value={formData.password}
                  onChange={(e) => handleFieldChange('password', e.target.value)}
                  placeholder="Create a password"
                  disabled={isSubmitting}
                  className="w-full bg-transparent py-2 pl-2.5 pr-2 text-sm text-[#0B1120] placeholder:text-slate-400 focus:outline-none disabled:opacity-60"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  disabled={isSubmitting}
                  className="text-slate-400 hover:text-slate-600 focus:outline-none cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
              {fieldErrors.password && (
                <p className="col-start-2 mt-0.5 text-[11px] text-red-600">
                  {fieldErrors.password}
                </p>
              )}
            </div>

            {/* Terms of Service */}
            <div className="pt-0.5">
              <label className="inline-flex items-center gap-2 text-xs sm:text-sm text-slate-600 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={agreedToTerms}
                  onChange={(e) => {
                    setAgreedToTerms(e.target.checked);
                    if (fieldErrors.terms) {
                      setFieldErrors((prev) => ({ ...prev, terms: '' }));
                    }
                  }}
                  disabled={isSubmitting}
                  className="h-4 w-4 rounded border-slate-300 accent-[#1E3A8A] cursor-pointer"
                />
                <span>
                  I agree to the{' '}
                  <span className="font-medium text-[#0B1120]">Terms of Service</span> &amp;{' '}
                  <span className="font-medium text-[#0B1120]">Privacy Policy</span>
                </span>
              </label>
              {fieldErrors.terms && (
                <p className="mt-0.5 text-[11px] text-red-600">{fieldErrors.terms}</p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-lg bg-[#1E3A8A] hover:bg-[#172E6E] text-white font-semibold py-2.5 px-4 text-sm transition-colors flex items-center justify-center gap-2 shadow-sm disabled:opacity-65 disabled:cursor-not-allowed cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Creating Account...</span>
                </>
              ) : (
                <span>Create Customer Account</span>
              )}
            </button>
          </form>

          {/* Sign In Link */}
          <p className="mt-4 text-center text-sm text-slate-500">
            Already have an account?{' '}
            <Link
              to="/login"
              className="font-semibold text-[#1E3A8A] hover:text-[#172E6E] transition-colors"
            >
              Sign In
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
