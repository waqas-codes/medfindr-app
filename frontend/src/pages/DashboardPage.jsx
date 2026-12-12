import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, MapPin, Mail, Phone, ShieldCheck } from 'lucide-react';
import toast from 'react-hot-toast';
import MediFindLogo from '../components/MediFindLogo';
import { useAuth } from '../context/AuthContext';

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    if (loggingOut) return;
    setLoggingOut(true);
    try {
      await logout();
      toast.success('Logged out successfully.');
      navigate('/login', { replace: true });
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#E9F7F5]/50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
          <MediFindLogo size="sm" />
          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-[#172D35] hover:bg-[#E9F7F5] transition-colors disabled:opacity-60 cursor-pointer"
          >
            <LogOut className="h-4 w-4 text-[#087F79]" />
            <span>{loggingOut ? 'Logging out...' : 'Logout'}</span>
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <div className="rounded-2xl bg-white p-6 sm:p-8 shadow-sm border border-slate-100">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#087F79]">
                Authenticated Session
              </p>
              <h1 className="mt-1 text-2xl font-bold text-[#172D35]">
                Welcome, {user?.fullName || 'User'}
              </h1>
            </div>
            {user?.role && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E9F7F5] px-3 py-1 text-xs font-semibold text-[#075B57] capitalize">
                <ShieldCheck className="h-3.5 w-3.5 text-[#087F79]" />
                {user.role}
              </span>
            )}
          </div>

          <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3 text-sm">
            <div className="rounded-xl bg-[#E9F7F5]/40 p-4 border border-[#E9F7F5]">
              <dt className="flex items-center gap-1.5 text-slate-500 font-medium">
                <Mail className="h-4 w-4 text-[#087F79]" />
                Email
              </dt>
              <dd className="mt-1 font-semibold text-[#172D35] break-all">
                {user?.email || '—'}
              </dd>
            </div>

            <div className="rounded-xl bg-[#E9F7F5]/40 p-4 border border-[#E9F7F5]">
              <dt className="flex items-center gap-1.5 text-slate-500 font-medium">
                <Phone className="h-4 w-4 text-[#087F79]" />
                Phone
              </dt>
              <dd className="mt-1 font-semibold text-[#172D35]">
                {user?.phone || '—'}
              </dd>
            </div>

            <div className="rounded-xl bg-[#E9F7F5]/40 p-4 border border-[#E9F7F5]">
              <dt className="flex items-center gap-1.5 text-slate-500 font-medium">
                <MapPin className="h-4 w-4 text-[#087F79]" />
                Address
              </dt>
              <dd className="mt-1 font-semibold text-[#172D35]">
                {user?.address || '—'}
              </dd>
            </div>
          </dl>
        </div>
      </main>
    </div>
  );
}
