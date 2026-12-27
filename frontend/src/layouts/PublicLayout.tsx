import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUp,
  Award,
  Bell,
  BookOpen,
  Building2,
  Calendar,
  ChevronDown,
  FileText,
  FlaskConical,
  GraduationCap,
  Image,
  Library,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import { CollegeCrest } from '../components/website/AcademicGraphics';
import { COLLEGE_INFO } from '../data/mockData';

interface MegaItem {
  label: string;
  to: string;
  icon: React.ReactNode;
}

interface MegaMenuConfig {
  key: string;
  label: string;
  featuredCaption: string;
  featuredImage: string;
  featuredTo: string;
  items: MegaItem[];
}

const MEGA_MENUS: MegaMenuConfig[] = [
  {
    key: 'about',
    label: 'About Us',
    featuredCaption: 'Building a brighter future through education...',
    featuredImage: '/images/hero-campus.jpg',
    featuredTo: '/about',
    items: [
      { label: 'Overview', to: '/about', icon: <Building2 className="w-4 h-4" /> },
      { label: 'History', to: '/history', icon: <BookOpen className="w-4 h-4" /> },
      { label: 'Vision & Mission', to: '/vision-mission', icon: <Award className="w-4 h-4" /> },
      { label: "Principal's Message", to: '/principal-message', icon: <Users className="w-4 h-4" /> },
      { label: 'Governing Body', to: '/governing-body', icon: <ShieldCheck className="w-4 h-4" /> },
      { label: 'Administration', to: '/administration', icon: <FileText className="w-4 h-4" /> },
      { label: 'Infrastructure', to: '/infrastructure', icon: <Building2 className="w-4 h-4" /> },
      { label: 'Mandatory Disclosure', to: '/mandatory-disclosures', icon: <ShieldCheck className="w-4 h-4" /> },
    ],
  },
  {
    key: 'academics',
    label: 'Academics',
    featuredCaption: 'NEP-UGCF & CBCS undergraduate programmes.',
    featuredImage: '/images/library-study.jpg',
    featuredTo: '/courses',
    items: [
      { label: 'Courses & Programmes', to: '/courses', icon: <GraduationCap className="w-4 h-4" /> },
      { label: 'Academic Calendar', to: '/academic-calendar', icon: <Calendar className="w-4 h-4" /> },
      { label: 'Faculty Directory', to: '/faculty-directory', icon: <Users className="w-4 h-4" /> },
      { label: 'Syllabus & Resources', to: '/syllabus-resources', icon: <BookOpen className="w-4 h-4" /> },
      { label: 'Research & Publications', to: '/research', icon: <FileText className="w-4 h-4" /> },
      { label: 'IQAC & NAAC', to: '/iqac', icon: <ShieldCheck className="w-4 h-4" /> },
    ],
  },
  {
    key: 'departments',
    label: 'Departments',
    featuredCaption: '12+ Science, Arts & Commerce wings.',
    featuredImage: '/images/science-lab.jpg',
    featuredTo: '/departments',
    items: [
      { label: 'All Departments', to: '/departments', icon: <Building2 className="w-4 h-4" /> },
      { label: 'Physics & Mathematics', to: '/departments/physics', icon: <FlaskConical className="w-4 h-4" /> },
      { label: 'Botany, Zoology & Chem', to: '/departments/botany', icon: <FlaskConical className="w-4 h-4" /> },
      { label: 'Computer Science', to: '/departments/computer-science', icon: <BookOpen className="w-4 h-4" /> },
      { label: 'Commerce', to: '/departments/commerce', icon: <Award className="w-4 h-4" /> },
      { label: 'Arts & Humanities', to: '/departments/english', icon: <BookOpen className="w-4 h-4" /> },
    ],
  },
  {
    key: 'admissions',
    label: 'Admissions',
    featuredCaption: 'Admissions Open for +3 First Year (2025–26).',
    featuredImage: '/images/campus-courtyard.jpg',
    featuredTo: '/admissions',
    items: [
      { label: 'Admission Overview', to: '/admissions', icon: <GraduationCap className="w-4 h-4" /> },
      { label: 'Admission Guidelines', to: '/admission-guidelines', icon: <FileText className="w-4 h-4" /> },
      { label: 'Eligibility Criteria', to: '/eligibility', icon: <ShieldCheck className="w-4 h-4" /> },
      { label: 'Required Documents', to: '/required-documents', icon: <FileText className="w-4 h-4" /> },
      { label: 'Fee Information', to: '/fee-information', icon: <Award className="w-4 h-4" /> },
      { label: 'Admission FAQs', to: '/admission-faqs', icon: <Bell className="w-4 h-4" /> },
    ],
  },
  {
    key: 'examination',
    label: 'Examination',
    featuredCaption: 'Transparent internal assessments & exam schedules.',
    featuredImage: '/images/library-study.jpg',
    featuredTo: '/examination',
    items: [
      { label: 'Examination Info', to: '/examination', icon: <FileText className="w-4 h-4" /> },
      { label: 'Internal Assessment', to: '/internal-assessment', icon: <Award className="w-4 h-4" /> },
      { label: 'Admit Card Info', to: '/admit-card', icon: <GraduationCap className="w-4 h-4" /> },
      { label: 'Results & Notices', to: '/results-notices', icon: <Bell className="w-4 h-4" /> },
    ],
  },
  {
    key: 'campus',
    label: 'Campus Life',
    featuredCaption: 'Library, labs, sports & NSS community outreach.',
    featuredImage: '/images/campus-courtyard.jpg',
    featuredTo: '/infrastructure',
    items: [
      { label: 'Central Library', to: '/library', icon: <Library className="w-4 h-4" /> },
      { label: 'Laboratories', to: '/laboratories', icon: <FlaskConical className="w-4 h-4" /> },
      { label: 'Sports & Cultural', to: '/sports-cultural', icon: <Award className="w-4 h-4" /> },
      { label: 'NSS & Activities', to: '/nss', icon: <Users className="w-4 h-4" /> },
      { label: 'Photo Gallery', to: '/gallery', icon: <Image className="w-4 h-4" /> },
    ],
  },
  {
    key: 'notices',
    label: 'Notices',
    featuredCaption: 'Latest circulars, downloads & upcoming events.',
    featuredImage: '/images/hero-campus.jpg',
    featuredTo: '/results-notices',
    items: [
      { label: 'Notice Board', to: '/results-notices', icon: <Bell className="w-4 h-4" /> },
      { label: 'Events', to: '/events', icon: <Calendar className="w-4 h-4" /> },
      { label: 'Downloads', to: '/downloads', icon: <FileText className="w-4 h-4" /> },
      { label: 'College News', to: '/news', icon: <Award className="w-4 h-4" /> },
    ],
  },
];

export function PublicLayout() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [activeMega, setActiveMega] = useState<string | null>(null);
  const [erpOpen, setErpOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);
  const [footerEmail, setFooterEmail] = useState('');
  const [footerSubscribed, setFooterSubscribed] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const navContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setActiveMega(null);
    setErpOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      setShowBackToTop(window.scrollY > 360);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveMega(null);
        setErpOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navContainerRef.current && !navContainerRef.current.contains(e.target as Node)) {
        setActiveMega(null);
        setErpOpen(false);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const currentMega = MEGA_MENUS.find((m) => m.key === activeMega);

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FA] text-[#273746]">
      {/* TOP UTILITY BAR */}
      <div className="bg-[#102B46] text-white text-[11px] py-2 px-4 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-4 text-slate-200">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#D4AF70] shrink-0" />
              {COLLEGE_INFO.address}
            </span>
            <a href="tel:6357121862" className="hidden sm:flex items-center gap-1.5 hover:text-[#D4AF70] transition">
              <Phone className="w-3.5 h-3.5 text-[#D4AF70]" />
              {COLLEGE_INFO.phone}
            </a>
            <a href={`mailto:${COLLEGE_INFO.email}`} className="hidden md:flex items-center gap-1.5 hover:text-[#D4AF70] transition">
              <Mail className="w-3.5 h-3.5 text-[#D4AF70]" />
              {COLLEGE_INFO.email}
            </a>
          </div>

          <div className="flex items-center gap-3 text-slate-200">
            <Link to="/iqac" className="hover:text-[#D4AF70] transition hidden sm:inline">
              IQAC / NAAC
            </Link>
            <span className="hidden sm:inline text-white/25">|</span>
            <Link to="/academic-calendar" className="hover:text-[#D4AF70] transition hidden sm:inline">
              Academic Calendar
            </Link>
            <span className="hidden sm:inline text-white/25">|</span>
            <Link to="/mandatory-disclosures" className="hover:text-[#D4AF70] transition hidden sm:inline">
              Disclosures &amp; Helpdesk
            </Link>
            <div className="flex items-center gap-1.5 pl-1">
              {['f', '▶', '◎', 'in'].map((s, idx) => (
                <a
                  key={idx}
                  href="#contact"
                  className="w-5 h-5 rounded-full bg-white/15 hover:bg-[#D4AF70] hover:text-[#102B46] flex items-center justify-center text-[10px] font-bold transition"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* STICKY MAIN HEADER + MEGA MENU */}
      <header
        ref={navContainerRef}
        className={`sticky top-0 z-50 bg-white border-b border-[#E4EAF0] transition-shadow ${
          scrolled ? 'shadow-md' : 'shadow-xs'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
          {/* Logo & College Title */}
          <Link to="/" className="flex items-center gap-3 shrink-0 group">
            <CollegeCrest className="w-11 h-11 shrink-0 transition-transform group-hover:scale-105" />
            <div className="whitespace-nowrap">
              <p className="font-extrabold text-sm sm:text-base text-[#102B46] leading-tight">
                RCCSM
                <span className="block text-xs font-bold text-[#173C5A]">
                  (Degree) College, Nayagarh
                </span>
              </p>
              <p className="text-[10px] text-[#718096] font-medium hidden sm:block">
                Higher Education &bull; Knowledge &bull; Better Tomorrow
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-1 whitespace-nowrap">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `px-3.5 py-2 rounded-lg text-xs font-bold transition whitespace-nowrap ${
                  isActive
                    ? 'bg-[#102B46] text-white'
                    : 'text-[#273746] hover:bg-[#F4F7FA] hover:text-[#102B46]'
                }`
              }
            >
              Home
            </NavLink>

            {MEGA_MENUS.map((menu) => {
              const isOpen = activeMega === menu.key;
              return (
                <button
                  key={menu.key}
                  onClick={() => setActiveMega(isOpen ? null : menu.key)}
                  onMouseEnter={() => setActiveMega(menu.key)}
                  aria-expanded={isOpen}
                  className={`relative px-2.5 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1 transition whitespace-nowrap ${
                    isOpen
                      ? 'text-[#102B46] bg-[#F4F7FA]'
                      : 'text-[#273746] hover:text-[#102B46] hover:bg-[#F4F7FA]'
                  }`}
                >
                  {menu.label}
                  <ChevronDown
                    className={`w-3 h-3 shrink-0 transition-transform ${
                      isOpen ? 'rotate-180 text-[#D4AF70]' : ''
                    }`}
                  />
                  {isOpen && (
                    <motion.span
                      layoutId="header-gold-line"
                      className="absolute bottom-0 left-2 right-2 h-0.5 bg-[#D4AF70] rounded-full"
                    />
                  )}
                </button>
              );
            })}

            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `px-2.5 py-2 rounded-lg text-xs font-semibold transition whitespace-nowrap ${
                  isActive
                    ? 'bg-[#102B46] text-white'
                    : 'text-[#273746] hover:bg-[#F4F7FA] hover:text-[#102B46]'
                }`
              }
            >
              Contact
            </NavLink>
          </nav>

          {/* Gold ERP Login Pill */}
          <div className="hidden xl:block relative shrink-0">
            <button
              onClick={() => setErpOpen((v) => !v)}
              className="px-4 py-2.5 rounded-full bg-gradient-to-r from-[#D4AF70] to-[#E2C285] hover:brightness-105 text-[#102B46] text-xs font-extrabold inline-flex items-center gap-1.5 shadow-sm transition whitespace-nowrap"
            >
              <GraduationCap className="w-4 h-4 shrink-0" /> ERP Login <ChevronDown className="w-3.5 h-3.5 shrink-0" />
            </button>
            {erpOpen && (
              <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-white border border-[#E4EAF0] shadow-xl py-2 z-50 text-xs font-semibold">
                <Link to="/super-admin/login" className="block px-4 py-2.5 hover:bg-[#F4F7FA] text-[#102B46]">
                  Super Admin Master Panel
                </Link>
                <Link to="/login" className="block px-4 py-2.5 hover:bg-[#F4F7FA] text-[#102B46]">
                  Department Admin &amp; Faculty
                </Link>
                <Link to="/student/login" className="block px-4 py-2.5 hover:bg-[#F4F7FA] text-[#246B9E]">
                  Student Portal
                </Link>
                <Link to="/portal/admission" className="block px-4 py-2.5 hover:bg-[#F4F7FA] text-[#273746]">
                  Admission / Exam / Finance
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="xl:hidden p-2 rounded-lg text-[#102B46] hover:bg-[#F4F7FA]"
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Desktop Mega Menu Floating Card */}
        <AnimatePresence>
          {currentMega && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              onMouseLeave={() => setActiveMega(null)}
              className="hidden xl:block absolute left-1/2 -translate-x-1/2 top-full mt-1 w-full max-w-2xl bg-[#FFFFFF] rounded-2xl border border-[#D8E1EB] shadow-2xl p-5 z-[100]"
            >
              <div className="grid grid-cols-12 gap-5 items-stretch">
                <div className="col-span-6 space-y-1">
                  {currentMega.items.map((item, idx) => (
                    <motion.div
                      key={item.to}
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.025 }}
                    >
                      <Link
                        to={item.to}
                        onClick={() => setActiveMega(null)}
                        className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-[#273746] hover:bg-[#F4F7FA] hover:text-[#102B46] transition group"
                      >
                        <span className="text-[#246B9E] group-hover:text-[#D4AF70] transition">
                          {item.icon}
                        </span>
                        {item.label}
                      </Link>
                    </motion.div>
                  ))}
                </div>

                <Link
                  to={currentMega.featuredTo}
                  onClick={() => setActiveMega(null)}
                  className="col-span-6 relative rounded-xl overflow-hidden bg-[#102B46] flex flex-col justify-end min-h-[210px] group"
                >
                  <img
                    src={currentMega.featuredImage}
                    alt={currentMega.featuredCaption}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#102B46] via-[#102B46]/40 to-transparent" />
                  <p className="relative z-10 p-4 text-xs font-bold text-white leading-snug">
                    {currentMega.featuredCaption}
                  </p>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="xl:hidden bg-white border-t border-[#E4EAF0] px-4 py-4 max-h-[75vh] overflow-y-auto space-y-2">
            <Link to="/" onClick={() => setMobileOpen(false)} className="block py-2 text-sm font-bold text-[#102B46]">
              Home
            </Link>
            {MEGA_MENUS.map((m) => (
              <div key={m.key} className="border-t border-[#E4EAF0] pt-2">
                <button
                  onClick={() => setMobileAccordion(mobileAccordion === m.key ? null : m.key)}
                  className="w-full flex items-center justify-between py-2 text-sm font-bold text-[#102B46]"
                >
                  {m.label}
                  <ChevronDown className={`w-4 h-4 transition ${mobileAccordion === m.key ? 'rotate-180' : ''}`} />
                </button>
                {mobileAccordion === m.key && (
                  <div className="pl-3 pb-2 space-y-1.5">
                    {m.items.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={() => setMobileOpen(false)}
                        className="block py-1 text-xs font-medium text-[#273746]"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-3 grid grid-cols-2 gap-2">
              <Link to="/student/login" className="text-center py-2.5 rounded-xl bg-[#102B46] text-white text-xs font-bold">
                Student Portal
              </Link>
              <Link to="/login" className="text-center py-2.5 rounded-xl bg-[#D4AF70] text-[#102B46] text-xs font-extrabold">
                ERP Login
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      {/* ADVANCED STYLISH MULTI-COLUMN FOOTER */}
      <footer className="relative bg-[#0B1E32] text-slate-300 overflow-hidden">
        {/* Radial Navy/Teal/Gold Mesh & Crest Watermark */}
        <div
          className="absolute inset-0 pointer-events-none opacity-45"
          style={{
            background:
              'radial-gradient(circle at 12% 15%, #173C5A 0%, transparent 45%), radial-gradient(circle at 88% 75%, #246B9E 0%, transparent 50%)',
          }}
        />
        <div className="absolute -right-10 bottom-10 opacity-[0.06] pointer-events-none">
          <CollegeCrest className="w-72 h-72" />
        </div>

        {/* Gold Top Accent Line */}
        <div className="h-1 w-full bg-gradient-to-r from-[#102B46] via-[#D4AF70] to-[#102B46]" />

        <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 pt-12 pb-10 space-y-10">
          {/* Glassmorphic Pre-Footer Quick Info Bar */}
          <div className="grid md:grid-cols-3 gap-4 p-5 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#D4AF70]/15 text-[#D4AF70] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-white">Campus Location</p>
                <p className="text-[11px] text-slate-300">Nayagarh, Odisha</p>
              </div>
            </div>
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#D4AF70]/15 text-[#D4AF70] flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-white">Admission &amp; Office Helpline</p>
                <p className="text-[11px] text-slate-300">{COLLEGE_INFO.phone} &bull; Mon–Sat, 10 AM–4:30 PM</p>
              </div>
            </div>
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#D4AF70]/15 text-[#D4AF70] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">Official Email</p>
                  <p className="text-[11px] text-slate-300">{COLLEGE_INFO.email}</p>
                </div>
              </div>
              <a
                href="https://maps.google.com/?q=3MM+X7M+Nayagarh+Nayagarh+Odisha+752085"
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-2 rounded-xl bg-[#D4AF70] hover:bg-[#c59f5e] text-[#102B46] text-[11px] font-extrabold shrink-0 transition"
              >
                Directions
              </a>
            </div>
          </div>

          {/* 4-Column Main Footer */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
            {/* Col 1: Identity & Socials */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-3">
                <CollegeCrest className="w-12 h-12 shrink-0" />
                <div>
                  <h3 className="text-white font-extrabold text-sm leading-snug">
                    RCCSM College of Managements
                  </h3>
                  <p className="font-serif-accent italic text-xs text-[#D4AF70] mt-0.5">
                    Shaping Knowledge. Inspiring Futures.
                  </p>
                </div>
              </div>
              <p className="text-xs text-slate-300/90 leading-relaxed max-w-sm">
                Empowering undergraduate learners across Science, Arts, and Commerce in
                Nayagarh, Odisha with modern laboratories, library resources, and
                transparent digital governance.
              </p>
              <div className="flex items-center gap-2 pt-1">
                {[
                  { label: 'FB', title: 'Facebook' },
                  { label: 'YT', title: 'YouTube' },
                  { label: 'IG', title: 'Instagram' },
                  { label: 'IN', title: 'LinkedIn' },
                ].map((s) => (
                  <a
                    key={s.label}
                    href="#contact"
                    title={s.title}
                    className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#D4AF70] text-white hover:text-[#102B46] flex items-center justify-center text-[10px] font-extrabold transition hover:-translate-y-0.5"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Col 2: About & Academics */}
            <div className="lg:col-span-2">
              <h4 className="text-white font-extrabold text-xs uppercase tracking-wider pb-2 border-b-2 border-[#D4AF70] inline-block">
                Academics
              </h4>
              <ul className="mt-4 space-y-2.5 text-xs">
                <li><Link to="/about" className="hover:text-[#D4AF70] hover:translate-x-1 inline-block transition">About College</Link></li>
                <li><Link to="/courses" className="hover:text-[#D4AF70] hover:translate-x-1 inline-block transition">Courses &amp; Streams</Link></li>
                <li><Link to="/departments" className="hover:text-[#D4AF70] hover:translate-x-1 inline-block transition">Departments</Link></li>
                <li><Link to="/faculty-directory" className="hover:text-[#D4AF70] hover:translate-x-1 inline-block transition">Faculty Directory</Link></li>
                <li><Link to="/academic-calendar" className="hover:text-[#D4AF70] hover:translate-x-1 inline-block transition">Academic Calendar</Link></li>
              </ul>
            </div>

            {/* Col 3: Student & ERP Portals */}
            <div className="lg:col-span-3">
              <h4 className="text-white font-extrabold text-xs uppercase tracking-wider pb-2 border-b-2 border-[#D4AF70] inline-block">
                Student &amp; ERP Portals
              </h4>
              <ul className="mt-4 space-y-2.5 text-xs">
                <li><Link to="/student/login" className="hover:text-[#D4AF70] hover:translate-x-1 inline-block transition">Student Portal Login</Link></li>
                <li><Link to="/login" className="hover:text-[#D4AF70] hover:translate-x-1 inline-block transition">Faculty &amp; Department ERP</Link></li>
                <li><Link to="/super-admin/login" className="hover:text-[#D4AF70] hover:translate-x-1 inline-block transition">Super Admin Master Control</Link></li>
                <li><Link to="/results-notices" className="hover:text-[#D4AF70] hover:translate-x-1 inline-block transition">Notices &amp; Circulars</Link></li>
                <li><Link to="/iqac" className="hover:text-[#D4AF70] hover:translate-x-1 inline-block transition">IQAC &amp; NAAC Cell</Link></li>
              </ul>
            </div>

            {/* Col 4: Notice Alerts Subscribe */}
            <div className="lg:col-span-3 space-y-3">
              <h4 className="text-white font-extrabold text-xs uppercase tracking-wider pb-2 border-b-2 border-[#D4AF70] inline-block">
                Campus Circular Alerts
              </h4>
              <p className="text-xs text-slate-300/90 leading-relaxed">
                Receive academic calendar updates, admission notices, and event alerts (Preview).
              </p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setFooterSubscribed(true);
                  setFooterEmail('');
                }}
                className="flex gap-2"
              >
                <input
                  type="email"
                  required
                  value={footerEmail}
                  onChange={(e) => setFooterEmail(e.target.value)}
                  placeholder="Enter your email..."
                  className="flex-1 min-w-0 px-3 py-2 rounded-xl bg-white/10 border border-white/15 text-xs text-white placeholder:text-slate-400 focus:outline-none focus:border-[#D4AF70]"
                />
                <button
                  type="submit"
                  className="px-3.5 py-2 rounded-xl bg-[#D4AF70] hover:bg-[#c59f5e] text-[#102B46] text-xs font-extrabold shrink-0 transition"
                >
                  Join
                </button>
              </form>
              {footerSubscribed && (
                <p className="text-[11px] text-[#D4AF70] font-semibold">
                  Subscribed in frontend preview mode!
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="relative bg-[#071422] border-t border-white/10 py-4 px-4">
          <div className="max-w-[1400px] mx-auto flex flex-wrap items-center justify-between gap-3 text-[11px] text-slate-400">
            <span>
              &copy; {new Date().getFullYear()} RCCSM College of Managements. All Rights Reserved.
            </span>
            <div className="flex flex-wrap items-center gap-4">
              <Link to="/mandatory-disclosures" className="hover:text-[#D4AF70] transition">Privacy Policy</Link>
              <Link to="/mandatory-disclosures" className="hover:text-[#D4AF70] transition">Terms &amp; Conditions</Link>
              <Link to="/mandatory-disclosures" className="hover:text-[#D4AF70] transition">Accessibility</Link>
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="inline-flex items-center gap-1 text-[#D4AF70] font-bold hover:underline"
              >
                Top <ArrowUp className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      </footer>

      {showBackToTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 z-40 w-10 h-10 rounded-full bg-[#D4AF70] hover:bg-[#c59f5e] text-[#102B46] shadow-lg flex items-center justify-center transition"
          aria-label="Back to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
