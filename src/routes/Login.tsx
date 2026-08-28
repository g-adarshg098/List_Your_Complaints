import React, { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { SocioSyncLogo } from '../components/common/SocioSyncLogo';

export const Login: React.FC = () => {
  const { login, getHomeRouteForRole } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email.trim()) { setError('Please enter your registered institutional or citizen email.'); return; }
    if (!password) { setError('Please enter your account passcode.'); return; }

    setIsSubmitting(true);
    try {
      const result = await login(email, password);
      if (result.success && result.role) {
        const stateFrom = (location.state as { from?: { pathname?: string } })?.from?.pathname;
        const destination = stateFrom && stateFrom !== '/login' ? stateFrom : getHomeRouteForRole(result.role);
        navigate(destination, { replace: true });
      } else {
        setError(result.error || 'Authentication failed. Please verify your credentials.');
        setIsSubmitting(false);
      }
    } catch {
      setError('An unexpected authentication error occurred. Please try again.');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between relative overflow-hidden" style={{ background: '#F5F3EF' }}>
      {/* Subtle ambient blobs */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full blur-[160px]" style={{ background: 'rgba(74,103,65,0.07)' }} />
        <div className="absolute top-1/2 -right-40 w-[500px] h-[500px] rounded-full blur-[140px]" style={{ background: 'rgba(212,160,23,0.06)' }} />
        <div className="absolute -bottom-40 left-1/3 w-[500px] h-[500px] rounded-full blur-[140px]" style={{ background: 'rgba(45,74,45,0.05)' }} />
      </div>

      {/* Green Header */}
      <header
        className="w-full max-w-[1360px] mx-auto px-6 py-5 flex items-center justify-between relative z-10"
        style={{ borderBottom: '1px solid rgba(58,92,53,0.2)' }}
      >
        <SocioSyncLogo size="lg" showText={true} showSubtitle={true} variant="gradient" />
        <div className="hidden sm:flex items-center gap-2.5 px-3.5 py-1.5 rounded-full font-mono text-xs"
          style={{ color: '#4A6741', background: 'rgba(74,103,65,0.1)', border: '1px solid rgba(74,103,65,0.25)' }}
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>PLATFORM ACTIVE</span>
        </div>
      </header>

      {/* Main */}
      <main className="w-full max-w-[1360px] mx-auto px-6 py-12 flex-grow flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-20 relative z-10">

        {/* Left: Hero Content */}
        <div className="flex-1 max-w-xl space-y-6 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full"
            style={{ background: 'rgba(74,103,65,0.1)', border: '1px solid rgba(74,103,65,0.25)' }}
          >
            <span className="w-2 h-2 rounded-full" style={{ background: '#4A6741' }} />
            <span className="font-mono text-xs uppercase tracking-wider font-semibold" style={{ color: '#4A6741' }}>
              National Civic Innovation Commons
            </span>
          </div>

          <h1 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight" style={{ color: '#1A2614' }}>
            Connecting citizens, researchers &{' '}
            <span className="finanex-gradient-text">industry partners</span>
          </h1>

          <p className="font-sans text-base sm:text-lg leading-relaxed" style={{ color: '#6B7B5E' }}>
            A unified civic framework bridging real societal challenges with accredited research institutions and commercial co-development partners — for measurable impact.
          </p>

          {/* Stat Badges */}
          <div className="grid grid-cols-3 gap-3 pt-2">
            {[
              { value: '1,248+', label: 'Challenges', color: '#2D4A2D' },
              { value: '85+',    label: 'Universities', color: '#4A7C59' },
              { value: '120+',   label: 'Alliances', color: '#D4A017' },
            ].map(({ value, label, color }) => (
              <div key={label} className="p-4 rounded-2xl transition-all"
                style={{ background: '#FAFAF8', border: '1px solid rgba(58,92,53,0.18)' }}
              >
                <p className="font-sans text-2xl font-bold" style={{ color }}>{value}</p>
                <p className="font-mono text-[10px] uppercase tracking-wider mt-1" style={{ color: '#6B7B5E' }}>{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Auth Card */}
        <div className="w-full max-w-md p-8 rounded-3xl space-y-6 animate-slide-up"
          style={{
            background: '#FAFAF8',
            border: '1px solid rgba(58,92,53,0.2)',
            boxShadow: '0 25px 50px rgba(45,74,45,0.14), 0 0 0 1px rgba(58,92,53,0.08)',
          }}
        >
          <div className="pb-4" style={{ borderBottom: '1px solid rgba(58,92,53,0.15)' }}>
            <h2 className="font-sans text-2xl font-bold mb-1 tracking-tight" style={{ color: '#1A2614' }}>
              Welcome back
            </h2>
            <p className="font-sans text-xs" style={{ color: '#6B7B5E' }}>
              Sign in to access your organization's portal.
            </p>
          </div>

          {error && (
            <div className="p-3.5 rounded-2xl font-mono text-xs flex items-center justify-between"
              style={{ background: 'rgba(212,134,10,0.08)', border: '1px solid rgba(212,134,10,0.3)', color: '#D4860A' }}
            >
              <span>⚠ {error}</span>
              <button onClick={() => setError('')} style={{ color: '#1A2614' }}>✕</button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex flex-col gap-1.5">
              <label className="font-mono text-xs font-semibold uppercase tracking-wider" style={{ color: '#4A6741' }} htmlFor="login-email">
                Registered Email
              </label>
              <input
                id="login-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@university.edu, partner@corp.com"
                className="w-full rounded-2xl px-4 py-3 text-sm focus:outline-none transition-all"
                style={{ background: '#EDE9E3', border: '1px solid rgba(58,92,53,0.22)', color: '#1A2614' }}
                onFocus={e => (e.target.style.borderColor = '#4A6741')}
                onBlur={e => (e.target.style.borderColor = 'rgba(58,92,53,0.22)')}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="flex justify-between items-center">
                <label className="font-mono text-xs font-semibold uppercase tracking-wider" style={{ color: '#4A6741' }} htmlFor="login-password">
                  Security Passcode
                </label>
                <span className="font-mono text-[10px]" style={{ color: '#6B7B5E' }}>256-bit Encrypted</span>
              </div>
              <input
                id="login-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-2xl px-4 py-3 text-sm focus:outline-none transition-all"
                style={{ background: '#EDE9E3', border: '1px solid rgba(58,92,53,0.22)', color: '#1A2614' }}
                onFocus={e => (e.target.style.borderColor = '#4A6741')}
                onBlur={e => (e.target.style.borderColor = 'rgba(58,92,53,0.22)')}
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full finanex-button-primary py-3.5 text-xs font-mono uppercase tracking-wider font-bold cursor-pointer"
              >
                <span>{isSubmitting ? 'VERIFYING CREDENTIALS...' : 'SIGN IN & ENTER PORTAL'}</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
          </form>

          <div className="pt-4 text-center space-y-2.5" style={{ borderTop: '1px solid rgba(58,92,53,0.15)' }}>
            <p className="font-sans text-xs" style={{ color: '#6B7B5E' }}>
              Don't have an accredited account yet?
            </p>
            <Link
              to="/register"
              className="w-full block py-2.5 rounded-2xl font-mono text-xs uppercase font-semibold tracking-wider transition-all text-center"
              style={{
                color: '#2D4A2D',
                background: 'rgba(45,74,45,0.08)',
                border: '1px solid rgba(45,74,45,0.25)',
              }}
            >
              Enroll / Register New User →
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-[1360px] mx-auto px-6 py-5 text-center font-mono text-xs relative z-10"
        style={{ borderTop: '1px solid rgba(58,92,53,0.15)', color: '#6B7B5E' }}
      >
        ISO 27001 Certified • National Science & Innovation Federation • Secure Civic Platform
      </footer>
    </div>
  );
};
