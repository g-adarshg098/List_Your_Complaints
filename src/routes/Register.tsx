import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth, inferRoleFromData } from '../context/AuthContext';
import { OrganizationType, Role } from '../types';
import { StatusStamp } from '../components/common/StatusStamp';
import { SocioSyncLogo } from '../components/common/SocioSyncLogo';

export const Register: React.FC = () => {
  const navigate = useNavigate();
  const { register, getHomeRouteForRole } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [organizationType, setOrganizationType] = useState<OrganizationType>('citizen');
  const [organizationName, setOrganizationName] = useState('');
  const [designation, setDesignation] = useState('');
  const [department, setDepartment] = useState('');
  const [sectorFocus, setSectorFocus] = useState('Potable Water Quality & Ground Salinity');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const liveInferredRole: Role = inferRoleFromData({ organizationType, email, organizationName, designation });

  const handleRoleTypeChange = (newType: OrganizationType) => {
    setOrganizationType(newType);
    if (newType === 'university') setSectorFocus('Water Security & Desalination Tech');
    else if (newType === 'industry') setSectorFocus('Co-development & Industrial Tooling');
    else if (newType === 'citizen') setSectorFocus('Potable Water Quality & Ground Salinity');
    else if (newType === 'admin') setSectorFocus('National Statutory Registry & Triage Oversight');
  };

  const getRoleBadgeVariant = (r: Role) => {
    switch (r) {
      case 'admin': return 'vermilion' as const;
      case 'university': return 'navy' as const;
      case 'industry': return 'copper' as const;
      case 'citizen': return 'green' as const;
    }
  };

  const getRoleDescription = (r: Role) => {
    switch (r) {
      case 'university':
        return 'Unlocks University Academic Portal: Lab team formation, proposal authoring, project Kanban, and technical deliverable ledgers.';
      case 'industry':
        return 'Unlocks Industry Portal: Research opportunity discovery, corporate LOI co-development, prototype testing, and joint venture alliance management.';
      case 'citizen':
        return 'Unlocks Citizen Portal: Problem statement filing, real-time lifecycle tracking of civic submissions, and verified societal impact logs.';
      case 'admin':
        return 'Unlocks National Directorate: Complete challenge triage queue, duplicate AI screening, academic department routing, and macro impact analytics.';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const normalizedName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();
    const namePattern = /^[A-Za-z][A-Za-z\s.'-]{1,99}$/;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (!namePattern.test(normalizedName)) {
      setError('Please provide a valid name with at least two letters (alphabetic characters only).');
      return;
    }
    if (!emailPattern.test(normalizedEmail)) {
      setError('Please provide a complete and valid email address (e.g. name@domain.com).');
      return;
    }
    if (password.length < 6) {
      setError('Security passcode must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (!organizationName.trim()) {
      setError('Please provide your organization or civic body name.');
      return;
    }
    if (!designation.trim()) {
      setError('Please provide your official role or title.');
      return;
    }

    setIsSubmitting(true);
    const result = await register({
      name: normalizedName,
      email: normalizedEmail,
      password,
      organizationType,
      organizationName: organizationName.trim(),
      designation: designation.trim(),
      department: department.trim(),
      sectorFocus,
    });

    if (!result.success || !result.role) {
      setError(result.error || 'Failed to register.');
      setIsSubmitting(false);
      return;
    }
    const target = getHomeRouteForRole(result.role);
    navigate(target, { replace: true });
  };

  return (
    <div className="min-h-screen bg-[#F5F3EF] flex flex-col justify-between relative overflow-hidden">
      {/* Ambient glow mesh */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 right-10 w-[500px] h-[500px] rounded-full blur-[140px]" style={{ background: 'rgba(74,103,65,0.07)' }} />
        <div className="absolute bottom-10 left-10 w-[500px] h-[500px] rounded-full blur-[140px]" style={{ background: 'rgba(212,160,23,0.06)' }} />
      </div>

      {/* Global Header */}
      <header className="w-full max-w-[1360px] mx-auto px-6 py-4 flex items-center justify-between border-b border-[#3A5C35]/30">
        <SocioSyncLogo size="md" showText={true} showSubtitle={true} variant="gradient" />
        <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full" style={{ background: 'rgba(74,103,65,0.1)', border: '1px solid rgba(74,103,65,0.4)', color: '#4A6741' }}>
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>SECURE ENROLLMENT</span>
        </div>
      </header>

      {/* Main Layout */}
      <main className="max-w-6xl mx-auto w-full my-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left – Context & Live Role Preview */}
        <section className="lg:col-span-5 space-y-6 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full" style={{ background: 'rgba(255,130,98,0.04)', border: '1px solid rgba(255,130,98,0.07)' }}>
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#ff8262' }} />
            <span className="font-mono text-xs uppercase tracking-wider font-semibold" style={{ color: '#ff8262' }}>Role-Based Identity Portal</span>
          </div>
          <h2 className="font-sans text-3xl md:text-4xl font-extrabold text-[#1A2614]">Enroll in the <span className="finanex-gradient-text">National Commons</span></h2>
          <p className="font-sans text-sm text-[#6B7B5E] mt-3">Register as a university researcher, industry partner, citizen advocate, or statutory administrator. Access privileges and required information adapt dynamically to your role.</p>

          {/* Live Role Card */}
          <div className="rounded-3xl bg-[#FAFAF8]/80 backdrop-blur-xl border border-[#3A5C35]/20 p-6 space-y-4 shadow-[0_15px_35px_rgba(45,74,45,0.3)]">
            <div className="flex items-center justify-between border-b border-[#3A5C35]/20 pb-3">
              <span className="font-mono text-xs uppercase tracking-wider" style={{ color: '#6B7B5E' }}>Automated Access Tier Match</span>
              <StatusStamp label={liveInferredRole.toUpperCase()} variant={getRoleBadgeVariant(liveInferredRole)} size="md" dot />
            </div>
            <p className="font-sans text-base font-bold text-[#1A2614]">
              {liveInferredRole === 'university' && 'University Academic Access'}
              {liveInferredRole === 'industry' && 'Corporate & Translation Access'}
              {liveInferredRole === 'citizen' && 'Citizen & Civil Society Access'}
              {liveInferredRole === 'admin' && 'National Directorate Oversight'}
            </p>
            <p className="font-sans text-xs text-[#6B7B5E] leading-relaxed">{getRoleDescription(liveInferredRole)}</p>
            <div className="pt-3 border-t border-[#3A5C35]/20 flex items-center gap-2" style={{ color: '#6B7B5E' }}>
              <span className="material-symbols-outlined text-sm" style={{ color: '#cf55fe' }}>verified_user</span>
              <span>Intelligent role matching updates dynamically based on your inputs.</span>
            </div>
          </div>

          {/* Quick Sign‑In link */}
          <div className="p-5 rounded-3xl border border-[#3A5C35]/10 bg-[#EDE9E3] text-xs space-y-2">
            <p className="text-[#1A2614] font-semibold">Already hold accredited credentials?</p>
            <Link to="/login" className="font-mono text-xs font-bold" style={{ color: '#cf55fe' }}>Sign In to Existing Account →</Link>
          </div>
        </section>

        {/* Right – Registration Form */}
        <section className="lg:col-span-7 rounded-3xl border border-[#3A5C35]/15 bg-[#FAFAF8]/80 backdrop-blur-2xl p-6 md:p-8 space-y-6 shadow-[0_25px_60px_rgba(45,74,45,0.35),0_0_40px_rgba(212,160,23,0.15)] animate-slide-up">
          <div className="border-b pb-4">
            <h3 className="font-sans text-2xl font-bold text-[#1A2614]">User Enrollment Form</h3>
            <p className="font-sans text-xs text-[#6B7B5E] mt-1">All credentials are cryptographically stamped into the SIH2026 registry.</p>
          </div>

          {error && (
            <div className="p-3.5 rounded-2xl bg-[#ff8262]/10 border border-[#ff8262]/30 text-[#ff8262] font-mono text-xs flex items-center justify-between">
              <span>⚠ {error}</span>
              <button type="button" onClick={() => setError('')} className="text-white hover:opacity-80">✕</button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Personal & Account Identity */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="registration-name" className="font-mono text-xs font-semibold text-[#4A6741] uppercase tracking-wider block">
                  Full Legal / Professional Name *
                </label>
                <input
                  id="registration-name"
                  name="name"
                  type="text"
                  required
                  minLength={2}
                  maxLength={100}
                  pattern="^[A-Za-z][A-Za-z\s.'-]{1,99}$"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Prof. Rajesh Sharma, Sarah Jenkins"
                  className="w-full bg-[#030712] border border-[#3A5C35]/15 rounded-2xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#cf55fe] transition-all"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="registration-email" className="font-mono text-xs font-semibold text-[#4A6741] uppercase tracking-wider block">
                  Email Address *
                </label>
                <input
                  id="registration-email"
                  name="email"
                  type="email"
                  required
                  pattern="^[^\s@]+@[^\s@]+\.[^\s@]{2,}$"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={
                    organizationType === 'university' ? 'e.g. researcher@iitd.ac.in' :
                    organizationType === 'industry' ? 'e.g. partner@corp.com' :
                    organizationType === 'admin' ? 'e.g. registrar@registry.gov' :
                    'e.g. citizen@community.org'
                  }
                  className="w-full bg-[#030712] border border-[#3A5C35]/15 rounded-2xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#cf55fe] transition-all"
                />
              </div>
            </div>

            {/* Passwords */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="registration-password" className="font-mono text-xs font-semibold text-[#4A6741] uppercase tracking-wider block">
                  Security Passcode *
                </label>
                <input
                  id="registration-password"
                  name="password"
                  type="password"
                  required
                  minLength={6}
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  className="w-full bg-[#030712] border border-[#3A5C35]/15 rounded-2xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#cf55fe] transition-all"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="registration-confirm-password" className="font-mono text-xs font-semibold text-[#4A6741] uppercase tracking-wider block">
                  Confirm Passcode *
                </label>
                <input
                  id="registration-confirm-password"
                  name="confirmPassword"
                  type="password"
                  required
                  minLength={6}
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter security passcode"
                  className="w-full bg-[#030712] border border-[#3A5C35]/15 rounded-2xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#cf55fe] transition-all"
                />
              </div>
            </div>

            {/* Role selector */}
            <div className="p-4 rounded-2xl bg-[#EDE9E3] border border-[#3A5C35]/10">
              <label htmlFor="registration-organization-type" className="font-mono text-xs font-bold text-[#43aeff] uppercase tracking-wider block mb-1">
                Select Your Role / Entity Classification *
              </label>
              <select
                id="registration-organization-type"
                name="organizationType"
                value={organizationType}
                onChange={(e) => handleRoleTypeChange(e.target.value as OrganizationType)}
                className="w-full bg-[#030712] border border-[#3A5C35]/15 rounded-2xl px-4 py-2.5 text-xs text-white font-semibold focus:outline-none focus:border-[#cf55fe] cursor-pointer transition-all"
              >
                <option value="citizen">👥 Citizen Representative / Civil Society / Community NGO</option>
                <option value="university">🎓 Academic Institution / University / Research Lab</option>
                <option value="industry">🏭 Private Sector Corporation / Industry Partner</option>
                <option value="admin">🏛️ Statutory Directorate / Government Ministry</option>
              </select>
            </div>

            {/* Dynamic fields based on role */}
            {organizationType === 'university' && (
              <div className="space-y-4 pt-3 border-t border-[#3A5C35]/10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="registration-uni-org-name" className="font-mono text-xs font-semibold text-[#4A6741] uppercase tracking-wider block">
                      University / Academic Institute Name *
                    </label>
                    <input
                      id="registration-uni-org-name"
                      name="organizationName"
                      type="text"
                      required
                      autoComplete="organization"
                      value={organizationName}
                      onChange={(e) => setOrganizationName(e.target.value)}
                      placeholder="e.g. IIT Delhi, MIT, Stanford"
                      className="w-full bg-[#030712] border border-[#3A5C35]/15 rounded-2xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#cf55fe] transition-all"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="registration-uni-designation" className="font-mono text-xs font-semibold text-[#4A6741] uppercase tracking-wider block">
                      Academic Designation / Faculty Role *
                    </label>
                    <input
                      id="registration-uni-designation"
                      name="designation"
                      type="text"
                      required
                      autoComplete="organization-title"
                      value={designation}
                      onChange={(e) => setDesignation(e.target.value)}
                      placeholder="e.g. Principal Investigator, Professor"
                      className="w-full bg-[#030712] border border-[#3A5C35]/15 rounded-2xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#cf55fe] transition-all"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="registration-uni-department" className="font-mono text-xs font-semibold text-[#4A6741] uppercase tracking-wider block">
                      Academic Department / Research Lab *
                    </label>
                    <input
                      id="registration-uni-department"
                      name="department"
                      type="text"
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      placeholder="e.g. Dept. of Civil & Environmental Eng"
                      className="w-full bg-[#030712] border border-[#3A5C35]/15 rounded-2xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#cf55fe] transition-all"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="registration-uni-sector-focus" className="font-mono text-xs font-semibold text-[#4A6741] uppercase tracking-wider block">
                      Research & Translation Domain *
                    </label>
                    <select
                      id="registration-uni-sector-focus"
                      name="sectorFocus"
                      value={sectorFocus}
                      onChange={(e) => setSectorFocus(e.target.value)}
                      className="w-full bg-[#030712] border border-[#3A5C35]/15 rounded-2xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#cf55fe] cursor-pointer transition-all"
                    >
                      <option value="Water Security & Desalination Tech">Water Security & Desalination Tech</option>
                      <option value="Civic Healthcare & Point-of-Care Diagnostics">Civic Healthcare & Point-of-Care Diagnostics</option>
                      <option value="Clean Energy & Micro-Grid Automation">Clean Energy & Micro-Grid Automation</option>
                      <option value="Urban Resilience & Advanced Materials">Urban Resilience & Advanced Materials</option>
                      <option value="AgriTech & Cold-Chain Systems">AgriTech & Cold-Chain Systems</option>
                      <option value="Circular Economy & E-Waste Robotics">Circular Economy & E-Waste Robotics</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {organizationType === 'industry' && (
              <div className="space-y-4 pt-3 border-t border-[#3A5C35]/10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="registration-ind-org-name" className="font-mono text-xs font-semibold text-[#4A6741] uppercase tracking-wider block">
                      Company / Corporate Enterprise Name *
                    </label>
                    <input
                      id="registration-ind-org-name"
                      name="organizationName"
                      type="text"
                      required
                      autoComplete="organization"
                      value={organizationName}
                      onChange={(e) => setOrganizationName(e.target.value)}
                      placeholder="e.g. Apex Industrial Consortia"
                      className="w-full bg-[#030712] border border-[#3A5C35]/15 rounded-2xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#cf55fe] transition-all"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="registration-ind-designation" className="font-mono text-xs font-semibold text-[#4A6741] uppercase tracking-wider block">
                      Corporate Role / Title *
                    </label>
                    <input
                      id="registration-ind-designation"
                      name="designation"
                      type="text"
                      required
                      autoComplete="organization-title"
                      value={designation}
                      onChange={(e) => setDesignation(e.target.value)}
                      placeholder="e.g. R&D Lead, Business Development"
                      className="w-full bg-[#030712] border border-[#3A5C35]/15 rounded-2xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#cf55fe] transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="registration-ind-sector-focus" className="font-mono text-xs font-semibold text-[#4A6741] uppercase tracking-wider block">
                    Industry Sector Focus *
                  </label>
                  <select
                    id="registration-ind-sector-focus"
                    name="sectorFocus"
                    value={sectorFocus}
                    onChange={(e) => setSectorFocus(e.target.value)}
                    className="w-full bg-[#030712] border border-[#3A5C35]/15 rounded-2xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#cf56fe] cursor-pointer transition-all"
                  >
                    <option value="Co-development & Industrial Tooling">Co-development & Industrial Tooling</option>
                    <option value="Advanced Manufacturing & Automation">Advanced Manufacturing & Automation</option>
                    <option value="Green Tech & Sustainable Materials">Green Tech & Sustainable Materials</option>
                  </select>
                </div>
              </div>
            )}

            {organizationType === 'citizen' && (
              <div className="space-y-4 pt-3 border-t border-[#3A5C35]/10">
                <div className="space-y-1.5">
                  <label htmlFor="registration-cit-org-name" className="font-mono text-xs font-semibold text-[#4A6741] uppercase tracking-wider block">
                    Community / Organization Name *
                  </label>
                  <input
                    id="registration-cit-org-name"
                    name="organizationName"
                    type="text"
                    required
                    autoComplete="organization"
                    value={organizationName}
                    onChange={(e) => setOrganizationName(e.target.value)}
                    placeholder="e.g. River Watch NGO"
                    className="w-full bg-[#030712] border border-[#3A5C35]/15 rounded-2xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#cf55fe] transition-all"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="registration-cit-designation" className="font-mono text-xs font-semibold text-[#4A6741] uppercase tracking-wider block">
                    Your Role / Title *
                  </label>
                  <input
                    id="registration-cit-designation"
                    name="designation"
                    type="text"
                    required
                    autoComplete="organization-title"
                    value={designation}
                    onChange={(e) => setDesignation(e.target.value)}
                    placeholder="e.g. Community Organizer"
                    className="w-full bg-[#030712] border border-[#3A5C35]/15 rounded-2xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#cf55fe] transition-all"
                  />
                </div>
              </div>
            )}

            {organizationType === 'admin' && (
              <div className="space-y-4 pt-3 border-t border-[#3A5C35]/10">
                <div className="space-y-1.5">
                  <label htmlFor="registration-adm-org-name" className="font-mono text-xs font-semibold text-[#4A6741] uppercase tracking-wider block">
                    Agency / Ministry Name *
                  </label>
                  <input
                    id="registration-adm-org-name"
                    name="organizationName"
                    type="text"
                    required
                    autoComplete="organization"
                    value={organizationName}
                    onChange={(e) => setOrganizationName(e.target.value)}
                    placeholder="e.g. Ministry of Water Resources"
                    className="w-full bg-[#030712] border border-[#3A5C35]/15 rounded-2xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#cf55fe] transition-all"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="registration-adm-designation" className="font-mono text-xs font-semibold text-[#4A6741] uppercase tracking-wider block">
                    Official Designation *
                  </label>
                  <input
                    id="registration-adm-designation"
                    name="designation"
                    type="text"
                    required
                    autoComplete="organization-title"
                    value={designation}
                    onChange={(e) => setDesignation(e.target.value)}
                    placeholder="e.g. Director, Water Policy"
                    className="w-full bg-[#030712] border border-[#3A5C35]/15 rounded-2xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#cf55fe] transition-all"
                  />
                </div>
              </div>
            )}

            {/* Submit */}
            <div className="pt-2">
              <button type="submit" disabled={isSubmitting} className="w-full finanex-button-primary py-3.5 text-xs font-mono uppercase tracking-wider font-bold cursor-pointer">
                <span>{isSubmitting ? 'REGISTERING...' : 'CREATE ACCOUNT & ENTER PORTAL'}</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
          </form>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-[1360px] mx-auto px-6 py-5 text-center font-mono text-xs" style={{ borderTop: '1px solid rgba(58,92,53,0.15)', color: '#6B7B5E' }}>
        ISO 27001 Certified • National Science &amp; Innovation Federation • Secure Civic Platform
      </footer>
    </div>
  );
};
