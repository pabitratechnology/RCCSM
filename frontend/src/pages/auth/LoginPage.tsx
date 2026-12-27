import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Eye,
  EyeOff,
  GraduationCap,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';
import { CollegeCrest } from '../../components/website/AcademicGraphics';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

interface LoginPageProps {
  portalTitle?: string;
  portalSubtitle?: string;
}

const PORTAL_ROLES = [
  { key: 'STUDENT', label: 'Student', icon: GraduationCap, target: '/student/dashboard', placeholder: 'student.bsc@rccsm.local' },
  { key: 'FACULTY', label: 'Faculty', icon: Users, target: '/faculty/dashboard', placeholder: 'faculty.physics@rccsm.local' },
  { key: 'DEPARTMENT_ADMIN', label: 'Dept Admin', icon: Building2, target: '/department/physics/dashboard', placeholder: 'physics.admin@rccsm.local' },
  { key: 'SUPER_ADMIN', label: 'Super Admin', icon: ShieldCheck, target: '/super-admin/dashboard', placeholder: 'superadmin@rccsm.local' },
];

export function LoginPage({
  portalTitle = 'Unified ERP & Portal Sign In',
  portalSubtitle = 'RCCSM College of Managements',
}: LoginPageProps) {
  useDocumentTitle('Portal Login', 'Sign in to RCCSM College of Managements ERP Portals.');
  const { login, loginAsRole } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [selectedRole, setSelectedRole] = useState<string>(
    portalTitle.toLowerCase().includes('student')
      ? 'STUDENT'
      : portalTitle.toLowerCase().includes('super')
      ? 'SUPER_ADMIN'
      : 'STUDENT'
  );
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const activeRoleMeta =
    PORTAL_ROLES.find((r) => r.key === selectedRole) || PORTAL_ROLES[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const loggedIn = await login(email, password, selectedRole);
    setLoading(false);
    showToast(`Signed in to ${activeRoleMeta.label} Portal (Dev Preview)`, 'success');
    if (loggedIn.roles.includes('STUDENT')) navigate('/student/dashboard');
    else if (loggedIn.roles.includes('FACULTY')) navigate('/faculty/dashboard');
    else if (loggedIn.roles.includes('DEPARTMENT_ADMIN')) navigate('/department/physics/dashboard');
    else navigate('/super-admin/dashboard');
  };

  const quickDemo = (role: string, target: string) => {
    loginAsRole(role, 'physics');
    showToast(`Entered ${role.replace('_', ' ')} Dev Preview`, 'info');
    navigate(target);
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-12 bg-[#F4F7FA]">
      {/* LEFT BRANDING & CAMPUS PANEL */}
      <div className="hidden lg:flex lg:col-span-6 relative bg-[#102B46] text-white flex-col justify-between p-12 overflow-hidden">
        <img
          src="/images/hero-campus.jpg"
          alt="Illustrative college campus building"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(155deg, rgba(16,43,70,0.95) 0%, rgba(23,60,90,0.88) 55%, rgba(36,107,158,0.78) 100%)',
          }}
        />
        <div className="absolute -right-24 -bottom-24 w-96 h-96 rounded-full border border-[#D4AF70]/25 pointer-events-none" />

        <div className="relative z-10 flex items-center justify-between">
          <Link to="/" className="inline-flex items-center gap-2 text-xs font-bold text-[#D4AF70] hover:underline">
            <ArrowLeft className="w-4 h-4" /> Back to College Website
          </Link>
          <span className="px-3 py-1 rounded-full bg-white/10 border border-[#D4AF70]/40 text-[10px] font-bold text-[#D4AF70]">
            Nayagarh, Odisha
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative z-10 space-y-6 max-w-lg"
        >
          <CollegeCrest className="w-16 h-16" />
          <h2 className="text-3xl xl:text-4xl font-extrabold leading-tight">
            RCCSM{' '}
            <span className="text-[#D4AF70]">(Degree) College, Nayagarh</span>
          </h2>
          <p className="font-serif-accent italic text-lg text-slate-200">
            &ldquo;Shaping Knowledge. Inspiring Futures.&rdquo;
          </p>
          <div className="grid gap-3 pt-2 text-xs text-slate-200">
            {[
              'Role-scoped access for Students, Faculty, Departments & Administration',
              'Real-time attendance, internal assessment, notices & fee receipts',
              'Centralized NEP-UGCF & CBCS academic governance',
            ].map((item) => (
              <div key={item} className="flex items-center gap-2.5">
                <Sparkles className="w-4 h-4 text-[#D4AF70] shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <p className="relative z-10 text-[11px] text-slate-400">
          3MM+X7M, Nayagarh, Nayagarh, Odisha – 752085 &bull; 6357121862
        </p>
      </div>

      {/* RIGHT LOGIN FORM PANEL */}
      <div className="lg:col-span-6 flex items-center justify-center p-6 sm:p-10">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-[#E4EAF0] p-7 sm:p-9 space-y-6"
        >
          <div className="lg:hidden flex items-center justify-between">
            <Link to="/" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#246B9E]">
              <ArrowLeft className="w-3.5 h-3.5" /> Public Website
            </Link>
            <CollegeCrest className="w-9 h-9" />
          </div>

          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#246B9E]">
              Digital Campus Access
            </span>
            <h1 className="text-2xl font-extrabold text-[#102B46] mt-1">{portalTitle}</h1>
            <p className="text-xs text-[#718096] mt-1">{portalSubtitle}</p>
          </div>

          {/* Interactive Role Selector Tabs */}
          <div className="grid grid-cols-4 gap-1.5 p-1 rounded-2xl bg-[#F4F7FA] border border-[#E4EAF0]">
            {PORTAL_ROLES.map((r) => {
              const active = selectedRole === r.key;
              return (
                <button
                  key={r.key}
                  type="button"
                  onClick={() => setSelectedRole(r.key)}
                  className={`py-2 px-1.5 rounded-xl text-[11px] font-bold flex flex-col items-center gap-1 transition ${
                    active
                      ? 'bg-[#102B46] text-white shadow-sm'
                      : 'text-[#273746] hover:bg-white'
                  }`}
                >
                  <r.icon className={`w-3.5 h-3.5 ${active ? 'text-[#D4AF70]' : 'text-[#246B9E]'}`} />
                  <span className="truncate w-full text-center">{r.label}</span>
                </button>
              );
            })}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#102B46] mb-1.5">
                Institutional Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#718096] absolute left-3.5 top-3" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={activeRoleMeta.placeholder}
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#E4EAF0] text-sm focus:outline-none focus:ring-2 focus:ring-[#246B9E]"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-xs font-bold text-[#102B46]">Password</label>
                <button
                  type="button"
                  onClick={() => showToast('Password reset requires backend email service.', 'info')}
                  className="text-[11px] font-semibold text-[#246B9E] hover:underline"
                >
                  Forgot Password?
                </button>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#718096] absolute left-3.5 top-3" />
                <input
                  type={showPass ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-[#E4EAF0] text-sm focus:outline-none focus:ring-2 focus:ring-[#246B9E]"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  className="absolute right-3 top-2.5 text-[#718096] hover:text-[#102B46]"
                  aria-label="Toggle password visibility"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#102B46] to-[#246B9E] hover:brightness-110 text-white font-extrabold text-sm inline-flex items-center justify-center gap-2 shadow-md transition"
            >
              {loading ? 'Signing in...' : `Sign In as ${activeRoleMeta.label}`}
              <ArrowRight className="w-4 h-4 text-[#D4AF70]" />
            </button>
          </form>

          {/* Dev Preview One-Click Portal Switcher */}
          <div className="pt-4 border-t border-[#E4EAF0] space-y-2.5">
            <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#718096]">
              Frontend Dev Preview — Instant Portal Access
            </p>
            <div className="grid grid-cols-2 gap-2 text-xs font-bold">
              {PORTAL_ROLES.map((r) => (
                <button
                  key={r.key}
                  type="button"
                  onClick={() => quickDemo(r.key, r.target)}
                  className="py-2 px-3 rounded-xl bg-[#F4F7FA] hover:bg-[#102B46] hover:text-[#D4AF70] text-[#102B46] transition text-left flex items-center justify-between"
                >
                  <span>{r.label}</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1 text-[10px] font-semibold">
              {[
                { label: 'Admission', to: '/portal/admission' },
                { label: 'Exam', to: '/portal/examination' },
                { label: 'Finance', to: '/portal/finance' },
                { label: 'Library', to: '/portal/library' },
                { label: 'IQAC', to: '/portal/iqac' },
                { label: 'Parent', to: '/portal/parent' },
              ].map((p) => (
                <Link
                  key={p.to}
                  to={p.to}
                  className="px-2.5 py-1 rounded-full bg-[#F4F7FA] hover:bg-[#D4AF70] text-[#273746] hover:text-[#102B46] transition"
                >
                  {p.label}
                </Link>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
