import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Bell,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Eye,
  FileText,
  FlaskConical,
  GraduationCap,
  MapPin,
  Megaphone,
  Pause,
  Phone,
  Play,
  Quote,
  Users,
  X,
} from 'lucide-react';
import {
  COLLEGE_INFO,
  MOCK_EVENTS,
  MOCK_GALLERY,
  MOCK_NOTICES,
} from '../../data/mockData';
import {
  DownloadCard,
  FAQAccordion,
  StatisticsPanel,
  TestimonialCarousel,
} from '../../components/website/InteractiveWidgets';
import { Modal } from '../../components/ui/Modal';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { useToast } from '../../contexts/ToastContext';

const HOME_FAQS = [
  {
    q: 'Which undergraduate streams are offered at RCCSM College of Managements?',
    a: 'The college offers B.A., B.Sc., and B.Com. (Honours / Major) programmes across 12+ departments under NEP-UGCF and CBCS frameworks.',
  },
  {
    q: 'How can students access attendance, internal marks, and notices?',
    a: 'Students can sign in to the Student Portal from the top navigation or quick-access cards.',
  },
  {
    q: 'Where is the campus located and what are the office hours?',
    a: 'Nayagarh, Odisha. Office hours: Monday – Saturday, 10:00 AM – 4:30 PM.',
  },
];

const GALLERY_IMAGES = [
  '/images/hero-campus.jpg',
  '/images/library-study.jpg',
  '/images/campus-courtyard.jpg',
  '/images/science-lab.jpg',
  '/images/hero-campus.jpg',
];

const HERO_SLIDES = [
  {
    badge: 'Welcome to Our College',
    titleLead: 'Shaping Knowledge.',
    titleGold: 'Inspiring Futures.',
    subtitle:
      'An academic institution dedicated to learning, knowledge, and student development in Nayagarh, Odisha.',
    image: '/images/hero-campus.jpg',
  },
  {
    badge: 'Admissions Open 2025–26',
    titleLead: 'NEP-UGCF & CBCS',
    titleGold: 'Academic Excellence.',
    subtitle:
      'Structured Major, Minor, and Skill Enhancement tracks across Science, Arts, and Commerce.',
    image: '/images/library-study.jpg',
  },
  {
    badge: 'Vibrant Campus Life',
    titleLead: 'Dedicated Labs,',
    titleGold: 'Library & NSS.',
    subtitle:
      'Hands-on science laboratories, central reading hall, annual sports, and community outreach.',
    image: '/images/campus-courtyard.jpg',
  },
];

const STREAM_SHOWCASE = {
  Science: {
    tagline: 'B.Sc. (Honours / Major) • 3 Years',
    summary:
      'Practical-driven undergraduate education with dedicated laboratories in Physics, Chemistry, Botany, Zoology, Mathematics, and Computer Science.',
    departments: [
      { name: 'Physics', slug: 'physics' },
      { name: 'Chemistry', slug: 'chemistry' },
      { name: 'Botany', slug: 'botany' },
      { name: 'Zoology', slug: 'zoology' },
      { name: 'Mathematics', slug: 'mathematics' },
      { name: 'Computer Science', slug: 'computer-science' },
    ],
    image: '/images/science-lab.jpg',
  },
  Arts: {
    tagline: 'B.A. (Honours / Major) • 3 Years',
    summary:
      'Critical inquiry, literature, social sciences, and civil-service foundational studies across Odia, English, History, Political Science, and Economics.',
    departments: [
      { name: 'English', slug: 'english' },
      { name: 'Odia', slug: 'odia' },
      { name: 'History', slug: 'history' },
      { name: 'Political Science', slug: 'political-science' },
      { name: 'Economics', slug: 'economics' },
    ],
    image: '/images/library-study.jpg',
  },
  Commerce: {
    tagline: 'B.Com. (Honours / Major) • 3 Years',
    summary:
      'Accounting, corporate law, taxation, banking, and business analytics preparing graduates for finance and management careers.',
    departments: [{ name: 'Commerce & Accounting', slug: 'commerce' }],
    image: '/images/campus-courtyard.jpg',
  },
} as const;

export function HomePage() {
  useDocumentTitle(
    'Home',
    'Official frontend website for RCCSM College of Managements, Nayagarh, Odisha.'
  );
  const { showToast } = useToast();
  const [heroIdx, setHeroIdx] = useState(0);
  const [streamTab, setStreamTab] = useState<'Science' | 'Arts' | 'Commerce'>('Science');
  const [hubTab, setHubTab] = useState<'Notices' | 'Events' | 'Quick Links' | 'Time Table' | 'Syllabus' | 'IQAC'>('Notices');
  const [tickerPaused, setTickerPaused] = useState(false);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [enquiry, setEnquiry] = useState({
    fullName: '',
    email: '',
    phone: '',
    courseCode: 'BSC-HONS',
    previousPercentage: '',
    remarks: '',
  });
  const [enquiryStatus, setEnquiryStatus] = useState<string | null>(null);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight')
        setLightboxIdx((i) => (i === null ? null : (i + 1) % MOCK_GALLERY.length));
      if (e.key === 'ArrowLeft')
        setLightboxIdx((i) =>
          i === null ? null : (i - 1 + MOCK_GALLERY.length) % MOCK_GALLERY.length
        );
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx]);

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const refNo = `RCCSM-ENQ-${Date.now().toString().slice(-6)}`;
    setEnquiryStatus(`Enquiry recorded (Frontend Preview)! Reference: ${refNo}`);
    showToast(`Admission enquiry ${refNo} recorded in preview mode.`, 'success');
    setEnquiry({
      fullName: '',
      email: '',
      phone: '',
      courseCode: 'BSC-HONS',
      previousPercentage: '',
      remarks: '',
    });
  };

  const activeHero = HERO_SLIDES[heroIdx];
  const activeStream = STREAM_SHOWCASE[streamTab];

  return (
    <div className="bg-[#F4F7FA]">
      {/* 1. HERO BANNER WITH 3-SLIDE PHOTOGRAPHY & SWEEPING NAVY OVERLAY */}
      <section className="relative bg-[#102B46] text-white overflow-hidden min-h-[540px] lg:min-h-[600px] flex items-center">
        <motion.img
          key={activeHero.image}
          src={activeHero.image}
          alt="Illustrative college campus visual"
          initial={{ scale: 1.06, opacity: 0.6 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(100deg, rgba(16,43,70,0.97) 0%, rgba(16,43,70,0.92) 42%, rgba(23,60,90,0.65) 62%, rgba(16,43,70,0.18) 100%)',
          }}
        />
        <svg
          viewBox="0 0 120 480"
          fill="none"
          className="hidden md:block absolute left-0 top-0 h-full w-20 pointer-events-none opacity-80"
          aria-hidden="true"
        >
          <path d="M0 0C55 150 55 330 0 480" stroke="#D4AF70" strokeWidth="2.5" />
          <path d="M12 0C72 150 72 330 12 480" stroke="#D4AF70" strokeWidth="1" strokeOpacity="0.45" />
        </svg>

        <div className="relative z-10 max-w-[1400px] mx-auto px-6 py-14 w-full grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-block px-4 py-1 rounded-full bg-[#D4AF70] text-[#102B46] text-[11px] font-extrabold uppercase tracking-wider shadow-sm">
              {activeHero.badge}
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.08]">
              {activeHero.titleLead} <br />
              <span className="font-serif-accent italic text-[#D4AF70] font-semibold">
                {activeHero.titleGold}
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-xl">
              {activeHero.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/about"
                className="px-5 py-2.5 rounded-full bg-[#D4AF70] hover:bg-[#c59f5e] text-[#102B46] text-xs font-extrabold inline-flex items-center gap-1.5 shadow-md transition"
              >
                Explore Our College <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/admissions"
                className="px-5 py-2.5 rounded-full border border-white/50 hover:bg-white/15 text-white text-xs font-bold inline-flex items-center gap-1.5 transition"
              >
                Admissions Info <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <button
                onClick={() => setVideoModalOpen(true)}
                className="px-3 py-2 rounded-full text-white hover:text-[#D4AF70] text-xs font-bold inline-flex items-center gap-2 transition"
              >
                <span className="w-7 h-7 rounded-full bg-white text-[#102B46] flex items-center justify-center">
                  <Play className="w-3 h-3 fill-current" />
                </span>
                Watch Video
              </button>
            </div>

            <div className="flex items-center gap-2 pt-3">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.badge}
                  onClick={() => setHeroIdx(idx)}
                  aria-label={`Hero slide ${idx + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    heroIdx === idx ? 'w-8 bg-[#D4AF70]' : 'w-2.5 bg-white/40 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="hidden lg:flex lg:col-span-5 justify-end">
            <div className="bg-[#102B46]/75 backdrop-blur-md border border-[#D4AF70]/40 rounded-2xl p-5 max-w-xs space-y-2.5 shadow-2xl">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#D4AF70]">
                Nayagarh, Odisha • Odisha
              </span>
              <p className="text-sm font-bold text-white leading-snug">
                12+ Academic Departments across B.A., B.Sc. &amp; B.Com.
              </p>
              <Link to="/departments" className="inline-flex items-center gap-1 text-xs font-bold text-[#D4AF70] hover:underline">
                Browse Departments <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. LATEST UPDATES TICKER BAR */}
      <div
        className={`bg-[#102B46] text-white border-t border-white/10 py-2.5 px-4 ${
          tickerPaused ? 'marquee-manual-paused' : 'marquee-paused'
        }`}
      >
        <div className="max-w-[1400px] mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 shrink-0 text-[#D4AF70] text-xs font-extrabold">
            <Megaphone className="w-4 h-4" />
            <span>Latest Updates:</span>
          </div>
          <div className="flex-1 overflow-hidden">
            <div className="animate-marquee text-xs text-slate-200 gap-8">
              {[...MOCK_NOTICES, ...MOCK_NOTICES].map((n, i) => (
                <Link
                  key={`${n.id}-${i}`}
                  to="/results-notices"
                  className="hover:text-[#D4AF70] transition whitespace-nowrap"
                >
                  | &nbsp; {n.title}
                </Link>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setTickerPaused((p) => !p)}
              className="p-1 rounded bg-white/10 hover:bg-white/20 text-[#D4AF70]"
              aria-label="Toggle announcement ticker"
            >
              {tickerPaused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
            </button>
            <Link
              to="/results-notices"
              className="px-3.5 py-1.5 rounded-full bg-[#D4AF70] hover:bg-[#c59f5e] text-[#102B46] text-[11px] font-extrabold inline-flex items-center gap-1 transition"
            >
              View All Notices <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </div>
      </div>

      {/* 2B. 3-CARD BROCHURE / ADMISSIONS / PROCEDURE STRIP (GEC-STYLE) */}
      <div className="bg-white border-b border-[#E4EAF0] py-3 px-4">
        <div className="max-w-[1400px] mx-auto grid md:grid-cols-3 gap-4">
          {[
            { title: 'Information Brochure', to: '/downloads', tag: 'View all' },
            { title: 'Admissions Open 2025–26', to: '/admissions', tag: 'View all' },
            { title: 'Admission Procedure', to: '/admission-guidelines', tag: 'View all' },
          ].map((b) => (
            <Link
              key={b.title}
              to={b.to}
              className="flex items-center justify-between px-5 py-3 rounded-xl bg-[#F4F7FA] hover:bg-[#102B46] hover:text-white border border-[#E4EAF0] transition group"
            >
              <span className="text-xs font-extrabold text-[#102B46] group-hover:text-white">{b.title}</span>
              <span className="text-[11px] font-bold text-[#246B9E] group-hover:text-[#D4AF70] inline-flex items-center gap-1">
                {b.tag} <ArrowRight className="w-3 h-3" />
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* 3. 6-COLUMN QUICK ACCESS CARDS ROW */}
      <section className="max-w-[1400px] mx-auto px-4 pt-6 pb-2">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
          {[
            { title: 'Admissions', sub: 'Apply & Enroll', to: '/admissions', icon: GraduationCap, badge: 'bg-[#102B46] text-[#D4AF70]', ring: 'border-t-[#102B46]' },
            { title: 'Academics', sub: 'Courses & Streams', to: '/courses', icon: BookOpen, badge: 'bg-[#246B9E] text-white', ring: 'border-t-[#246B9E]' },
            { title: 'Latest Notices', sub: 'Stay Updated', to: '/results-notices', icon: Bell, badge: 'bg-[#218C8D] text-white', ring: 'border-t-[#218C8D]' },
            { title: 'Academic Calendar', sub: 'Important Dates', to: '/academic-calendar', icon: Calendar, badge: 'bg-[#D4AF70] text-[#102B46]', ring: 'border-t-[#D4AF70]' },
            { title: 'Examination', sub: 'Exam Info', to: '/examination', icon: FileText, badge: 'bg-[#173C5A] text-[#D4AF70]', ring: 'border-t-[#173C5A]' },
            { title: 'Student ERP', sub: 'Login Here', to: '/student/login', icon: Users, badge: 'bg-[#246B9E] text-white', ring: 'border-t-[#246B9E]' },
          ].map((c) => (
            <Link
              key={c.title}
              to={c.to}
              className={`group bg-white rounded-xl p-3.5 border border-[#D8E1EB] border-t-4 ${c.ring} shadow-sm hover:border-[#D4AF70] hover:-translate-y-1 hover:shadow-lg transition flex items-center justify-between gap-2`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className={`w-9 h-9 rounded-xl ${c.badge} group-hover:scale-110 flex items-center justify-center shrink-0 transition shadow-xs`}>
                  <c.icon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11.5px] font-extrabold text-[#102B46] leading-tight">{c.title}</p>
                  <p className="text-[10px] text-[#5A6A7E] truncate">{c.sub}</p>
                </div>
              </div>
              <span className="w-6 h-6 rounded-full bg-[#F4F7FA] text-[#102B46] group-hover:bg-[#102B46] group-hover:text-[#D4AF70] flex items-center justify-center shrink-0 transition">
                <ArrowRight className="w-3 h-3" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. EDITORIAL ABOUT + PRINCIPAL MESSAGE (UNIFIED VARIED COMPOSITION) */}
      <section className="max-w-[1400px] mx-auto px-4 py-12 grid lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5 relative pb-8 sm:pr-8">
          <div className="rounded-2xl overflow-hidden shadow-xl border border-[#E4EAF0] aspect-16/11 bg-[#102B46]">
            <img
              src="/images/library-study.jpg"
              alt="Illustrative college library and students"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="hidden sm:block absolute bottom-0 right-0 w-48 h-32 rounded-2xl overflow-hidden border-4 border-white shadow-2xl bg-[#173C5A]">
            <img
              src="/images/campus-courtyard.jpg"
              alt="Illustrative campus courtyard"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-4 space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#D93829]">
            About RCCSM College of Managements
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#102B46] leading-tight">
            RCCSM College of Managements
          </h2>
          <p className="text-xs sm:text-sm text-[#273746] leading-relaxed">
            Serving undergraduate learners across Nayagarh and Nayagarh district, Odisha,
            the college offers structured Science, Arts, and Commerce degree programmes
            under NEP-UGCF and CBCS academic frameworks.
          </p>
          <p className="text-xs sm:text-sm text-[#4A5A6E] leading-relaxed">
            Supported by dedicated lecturers, practical laboratories, a central library,
            and digital ERP portals, we focus on academic discipline and student growth.
          </p>
          <Link
            to="/about"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#246B9E] hover:bg-[#102B46] text-white text-xs font-bold shadow-sm transition"
          >
            Read more... <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Principal's Message Sidebar Card */}
        <div className="lg:col-span-3 bg-gradient-to-br from-white via-[#FFFDF8] to-[#F7F1E3]/70 rounded-2xl p-6 border border-[#E5D7B8] border-t-4 border-t-[#D4AF70] shadow-sm space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#102B46] to-[#246B9E] text-[#D4AF70] flex items-center justify-center shrink-0 border-2 border-[#D4AF70]">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-[#102B46]">Principal&apos;s Message</h3>
              <p className="text-[10px] text-[#5A6A7E]">RCCSM College of Managements</p>
            </div>
          </div>
          <Quote className="w-5 h-5 text-[#D4AF70]" />
          <p className="font-serif-accent italic text-xs text-[#273746] leading-relaxed">
            &ldquo;Education is the key to progress, and our college is dedicated to
            nurturing talent and building a better tomorrow.&rdquo;
          </p>
          <Link
            to="/principal-message"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#D4AF70] hover:bg-[#c59f5e] text-[#102B46] text-[11px] font-extrabold transition"
          >
            Read Full Message <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </section>

      {/* 5. 6-COLORED PORTAL TILES + RED-HEADER NOTICE BOARD OVER CAMPUS BACKDROP */}
      <section className="relative py-14 overflow-hidden bg-[#102B46]">
        <img
          src="/images/hero-campus.jpg"
          alt="Illustrative campus backdrop"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="relative max-w-[1400px] mx-auto px-4 grid lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-4">
            {[
              { label: 'ALUMNI', to: '/alumni', icon: GraduationCap, bg: 'bg-[#0F4C75]' },
              { label: 'CAREERS', to: '/careers', icon: Users, bg: 'bg-[#D9532F]' },
              { label: 'LIBRARY', to: '/library', icon: BookOpen, bg: 'bg-[#F05454]' },
              { label: 'HOSTEL', to: '/portal/hostel', icon: MapPin, bg: 'bg-[#0088CC]' },
              { label: 'FACULTY', to: '/faculty-directory', icon: GraduationCap, bg: 'bg-[#E69A28]' },
              { label: 'VISITORS', to: '/contact', icon: MapPin, bg: 'bg-[#0F8A2C]' },
            ].map((tile) => (
              <Link
                key={tile.label}
                to={tile.to}
                className={`${tile.bg} hover:brightness-110 text-white rounded-xl p-8 flex flex-col items-center justify-center gap-3 shadow-lg hover:-translate-y-1 transition`}
              >
                <tile.icon className="w-8 h-8" />
                <span className="text-xs font-extrabold tracking-wider">{tile.label}</span>
              </Link>
            ))}
          </div>

          <div className="lg:col-span-5 bg-white rounded-xl overflow-hidden shadow-2xl">
            <div className="bg-[#E51919] text-white py-3 px-5 text-center font-extrabold text-sm tracking-wider">
              NOTICE BOARD
            </div>
            <div className="divide-y divide-[#E4EAF0] p-4">
              {MOCK_NOTICES.slice(0, 3).map((n) => (
                <div key={n.id} className="py-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="px-1.5 py-0.5 rounded bg-[#E51919] text-white text-[9px] font-extrabold shrink-0">
                      NEW
                    </span>
                    <p className="text-xs font-semibold text-[#246B9E] truncate">{n.title}</p>
                  </div>
                  <Link
                    to="/results-notices"
                    className="px-3 py-1.5 rounded bg-[#1890FF] hover:bg-[#102B46] text-white text-[10px] font-bold shrink-0 transition"
                  >
                    Read more...
                  </Link>
                </div>
              ))}
            </div>
            <div className="px-4 pb-4">
              <Link
                to="/results-notices"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#1890FF] hover:bg-[#102B46] text-white text-xs font-bold transition"
              >
                View All <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5B. "I WANT TO..." INTERACTIVE QUICK-ACTION PANEL (GEC-STYLE) */}
      <section className="max-w-[1400px] mx-auto px-4 py-10">
        <div className="bg-white rounded-3xl p-7 sm:p-9 border border-[#D8E1EB] shadow-sm grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4 space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#E53935]">
              Quick Navigation
            </span>
            <h2 className="text-3xl font-extrabold text-[#102B46]">I Want to&hellip;</h2>
            <p className="text-xs text-[#718096] leading-relaxed">
              Jump directly to admissions, degree programmes, academic calendars, or the Student Portal.
            </p>
          </div>
          <div className="lg:col-span-8 grid sm:grid-cols-3 gap-3 text-xs font-bold">
            {[
              { label: 'Visit Campus on Open Day', to: '/contact' },
              { label: 'Inquire & Apply', to: '/admissions' },
              { label: '→ Available Programmes', to: '/courses' },
              { label: '→ Academic Departments', to: '/departments' },
              { label: '→ RCCSM Admission Info', to: '/admission-guidelines' },
              { label: '→ Examination & Results', to: '/examination' },
              { label: 'Download Prospectus', to: '/downloads' },
              { label: 'See Academic Calendar', to: '/academic-calendar' },
              { label: 'Admission Enquiry → Click Here', to: '/contact', highlight: true },
            ].map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className={`px-4 py-3 rounded-xl border transition flex items-center justify-between ${
                  item.highlight
                    ? 'bg-[#102B46] text-[#D4AF70] border-[#102B46] hover:bg-[#246B9E] hover:text-white'
                    : 'bg-[#F4F7FA] text-[#102B46] border-[#E4EAF0] hover:border-[#D4AF70] hover:bg-white'
                }`}
              >
                <span>{item.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. OUR COURSES OVER LAB PHOTO (TOP 4) */}
      <section className="relative py-14 overflow-hidden bg-[#102B46] text-white border-t border-white/10">
        <img
          src="/images/science-lab.jpg"
          alt="Illustrative college laboratory"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="relative max-w-[1400px] mx-auto px-4 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4 space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#F05454]">
              OUR COURSES
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold">Our Courses</h2>
            <p className="text-xs text-slate-200 leading-relaxed">
              Undergraduate honours and major degree streams under NEP-UGCF &amp; CBCS.
            </p>
          </div>
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-4">
            {[
              { label: 'B.SC. (HONS)', to: '/courses', grad: 'from-[#0088CC] to-[#0A2540]' },
              { label: 'B.A. (HONS)', to: '/courses', grad: 'from-[#E53935] to-[#2B0B0E]' },
              { label: 'B.COM. (HONS)', to: '/courses', grad: 'from-[#0088CC] to-[#0A2540]' },
              { label: 'SCIENCE', to: '/departments/physics', grad: 'from-[#0088CC] to-[#0A2540]' },
              { label: 'ARTS', to: '/departments/english', grad: 'from-[#E53935] to-[#2B0B0E]' },
              { label: 'COMMERCE', to: '/departments/commerce', grad: 'from-[#0088CC] to-[#0A2540]' },
            ].map((c) => (
              <Link
                key={c.label}
                to={c.to}
                className={`bg-gradient-to-b ${c.grad} rounded-xl h-28 flex items-center justify-center font-extrabold text-sm tracking-wider shadow-lg hover:scale-105 transition border border-white/15`}
              >
                {c.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. WHY RCCSM COLLEGE? WITH OVERLAPPING DASHED-RING CARDS (TOP 4) */}
      <section className="relative pb-14">
        <div className="bg-[#102B46] text-white pt-14 pb-28 px-4 relative overflow-hidden">
          <img
            src="/images/hero-campus.jpg"
            alt="Illustrative campus building"
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover opacity-20"
          />
          <div className="relative max-w-3xl mx-auto text-center space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#D4AF70]">
              MAKE CONNECTIONS
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold">Why RCCSM College of Managements ?</h2>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              Committed to quality undergraduate teaching, practical laboratories,
              and student-centered academic mentorship in Nayagarh, Nayagarh.
            </p>
          </div>
        </div>
        <div className="max-w-[1200px] mx-auto px-4 -mt-16 relative z-10 grid md:grid-cols-3 gap-6">
          {[
            { title: 'Exclusive Advisor', icon: BookOpen, ring: 'border-rose-500 text-rose-500' },
            { title: 'Achieve Academic Goals', icon: Compass, ring: 'border-emerald-500 text-emerald-500' },
            { title: 'Science & Digital Labs', icon: FlaskConical, ring: 'border-amber-500 text-amber-500' },
          ].map((card) => (
            <div
              key={card.title}
              className="bg-white rounded-2xl p-8 border border-[#E4EAF0] shadow-lg flex flex-col items-center text-center gap-4 hover:-translate-y-1 transition"
            >
              <div className={`w-16 h-16 rounded-full border-2 border-dashed ${card.ring} flex items-center justify-center`}>
                <card.icon className="w-7 h-7" />
              </div>
              <h3 className="font-extrabold text-base text-[#102B46]">{card.title}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* 8. COLLEGE EVENTS 3-COLUMN SHOWCASE */}
      <section className="max-w-[1400px] mx-auto px-4 pb-12 space-y-6">
        <div className="flex items-end justify-between">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#E53935]">
              EXPLORE NEWS
            </span>
            <h2 className="text-3xl font-extrabold text-[#102B46] mt-0.5">College Events</h2>
          </div>
          <Link to="/events" className="px-4 py-2 rounded-lg bg-[#1890FF] hover:bg-[#102B46] text-white text-xs font-bold transition">
            View all &rarr;
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {MOCK_EVENTS.map((ev, idx) => (
            <div key={ev.id} className="bg-white rounded-2xl overflow-hidden border border-[#E4EAF0] shadow-sm hover:shadow-lg transition flex flex-col justify-between">
              <div>
                <img
                  src={GALLERY_IMAGES[idx % GALLERY_IMAGES.length]}
                  alt={ev.title}
                  loading="lazy"
                  className="w-full h-48 object-cover"
                />
                <div className="p-5 space-y-2">
                  <h3 className="font-extrabold text-base text-[#102B46]">{ev.title}</h3>
                  <p className="text-xs text-[#718096] line-clamp-2">{ev.description}</p>
                </div>
              </div>
              <div className="px-5 pb-5">
                <Link to="/events" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1890FF] hover:bg-[#102B46] text-white text-xs font-bold transition">
                  Details <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8B. 4-TILE "KNOW RCCSM" INSTITUTIONAL STRIP */}
      <section className="max-w-[1400px] mx-auto px-4 pb-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { title: 'Know RCCSM College of Managements', to: '/about', bg: 'bg-[#102B46]' },
            { title: 'Academics & Pedagogy', to: '/courses', bg: 'bg-[#173C5A]' },
            { title: 'Leadership & Governance', to: '/governing-body', bg: 'bg-[#246B9E]' },
            { title: 'Awards & Achievements', to: '/achievements', bg: 'bg-[#218C8D]' },
          ].map((t) => (
            <Link
              key={t.title}
              to={t.to}
              className={`${t.bg} hover:brightness-110 text-white rounded-2xl p-6 flex items-center justify-between shadow-md transition group`}
            >
              <span className="font-extrabold text-sm">{t.title}</span>
              <ArrowRight className="w-4 h-4 text-[#D4AF70] group-hover:translate-x-1 transition" />
            </Link>
          ))}
        </div>
      </section>

      {/* 9. INTERACTIVE STREAM EXPLORER */}
      <section className="max-w-[1400px] mx-auto px-4 pb-12">
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#D8E1EB] shadow-sm space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#246B9E]">
                Interactive Academic Explorer
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#102B46] mt-1">
                Explore Our Degree Streams
              </h2>
            </div>
            <div className="flex gap-2 p-1 rounded-2xl bg-[#F4F7FA] border border-[#E4EAF0]">
              {(['Science', 'Arts', 'Commerce'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setStreamTab(tab)}
                  className={`px-4 py-2 rounded-xl text-xs font-extrabold transition ${
                    streamTab === tab
                      ? 'bg-[#102B46] text-[#D4AF70] shadow-xs'
                      : 'text-[#273746] hover:bg-white'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5 h-60 rounded-2xl overflow-hidden bg-[#102B46]">
              <img
                src={activeStream.image}
                alt={`Illustrative ${streamTab} stream visual`}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-7 space-y-4">
              <span className="px-3 py-1 rounded-full bg-[#D4AF70]/25 text-[#102B46] text-xs font-extrabold">
                {activeStream.tagline}
              </span>
              <p className="text-sm text-[#273746] leading-relaxed">{activeStream.summary}</p>
              <div className="flex flex-wrap gap-2">
                {activeStream.departments.map((d) => (
                  <Link
                    key={d.slug}
                    to={`/departments/${d.slug}`}
                    className="px-3.5 py-1.5 rounded-xl bg-[#F4F7FA] hover:bg-[#102B46] hover:text-[#D4AF70] border border-[#E4EAF0] text-xs font-bold text-[#102B46] transition"
                  >
                    {d.name} &rarr;
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9B. GITA-STYLE 4-PILLAR ECOSYSTEM + 6-TAB CAMPUS HUB + MESSAGE STRIP */}
      <section className="max-w-[1400px] mx-auto px-4 pb-12 space-y-10">
        {/* 4-Pillar Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              title: 'Skill & Certification Courses',
              desc: 'NEP-UGCF Skill Enhancement (SEC) and Ability Enhancement (AEC) tracks equipping degree students with practical capabilities.',
              to: '/syllabus-resources',
              border: 'border-t-[#102B46]',
            },
            {
              title: 'Student Support Services',
              desc: 'Inclusive student-centric mentoring, scholarship facilitation, grievance redressal, and academic counselling.',
              to: '/student-activities',
              border: 'border-t-[#246B9E]',
            },
            {
              title: 'Research & Seminar Initiatives',
              desc: 'Promoting undergraduate project work, field studies, and departmental seminars across Science, Arts, and Commerce.',
              to: '/research',
              border: 'border-t-[#218C8D]',
            },
            {
              title: 'Campus Life & Extracurriculars',
              desc: 'Balanced growth through NSS community drives, annual sports meets, literary clubs, and cultural celebrations.',
              to: '/sports-cultural',
              border: 'border-t-[#D4AF70]',
            },
          ].map((pillar) => (
            <div
              key={pillar.title}
              className={`bg-white rounded-2xl p-6 border border-[#D8E1EB] border-t-4 ${pillar.border} shadow-xs hover:shadow-lg transition flex flex-col justify-between space-y-4`}
            >
              <div className="space-y-2">
                <h3 className="font-extrabold text-base text-[#102B46]">{pillar.title}</h3>
                <p className="text-xs text-[#5A6A7E] leading-relaxed">{pillar.desc}</p>
              </div>
              <Link
                to={pillar.to}
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#246B9E] hover:text-[#102B46]"
              >
                View More <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>

        {/* 6-Tab Campus Hub (Notices | Events | Quick Links | Time Table | Syllabus | IQAC) */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#D8E1EB] shadow-sm space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E4EAF0] pb-4">
            <div className="flex flex-wrap gap-2">
              {(['Notices', 'Events', 'Quick Links', 'Time Table', 'Syllabus', 'IQAC'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setHubTab(t)}
                  className={`px-4 py-2 rounded-xl text-xs font-extrabold transition ${
                    hubTab === t
                      ? 'bg-[#102B46] text-[#D4AF70] shadow-xs'
                      : 'bg-[#F4F7FA] text-[#273746] hover:bg-[#E4EAF0]'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            <Link
              to={hubTab === 'Events' ? '/events' : hubTab === 'IQAC' ? '/iqac' : '/results-notices'}
              className="text-xs font-extrabold text-[#246B9E] hover:underline"
            >
              View All &rarr;
            </Link>
          </div>

          {hubTab === 'Notices' && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {MOCK_NOTICES.map((n) => (
                <Link
                  key={n.id}
                  to="/results-notices"
                  className="p-4 rounded-2xl bg-[#F4F7FA] hover:bg-white border border-[#E4EAF0] hover:border-[#D4AF70] transition space-y-2"
                >
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-lg bg-[#102B46] text-[#D4AF70] text-[10px] font-extrabold">
                      {n.date}
                    </span>
                    <span className="text-[10px] font-bold text-[#218C8D]">{n.scope}</span>
                  </div>
                  <p className="font-bold text-xs text-[#102B46] line-clamp-2">{n.title}</p>
                </Link>
              ))}
            </div>
          )}

          {hubTab === 'Events' && (
            <div className="grid sm:grid-cols-3 gap-4">
              {MOCK_EVENTS.map((ev) => (
                <Link
                  key={ev.id}
                  to="/events"
                  className="p-4 rounded-2xl bg-[#F4F7FA] hover:bg-white border border-[#E4EAF0] hover:border-[#D4AF70] transition space-y-1.5"
                >
                  <span className="text-[10px] font-extrabold text-[#246B9E]">{ev.date} &bull; {ev.category}</span>
                  <p className="font-bold text-sm text-[#102B46]">{ev.title}</p>
                  <p className="text-xs text-[#718096]">{ev.location}</p>
                </Link>
              ))}
            </div>
          )}

          {hubTab !== 'Notices' && hubTab !== 'Events' && (
            <div className="grid sm:grid-cols-3 gap-4 text-xs">
              {[
                { label: `${hubTab} — Science Wing (B.Sc.)`, to: '/departments/physics' },
                { label: `${hubTab} — Arts Wing (B.A.)`, to: '/departments/english' },
                { label: `${hubTab} — Commerce Wing (B.Com.)`, to: '/departments/commerce' },
              ].map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  className="p-4 rounded-2xl bg-[#F4F7FA] hover:bg-[#102B46] hover:text-[#D4AF70] border border-[#E4EAF0] font-bold text-[#102B46] flex items-center justify-between transition"
                >
                  <span>{item.label}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Message That Matters! Banner */}
        <div className="bg-gradient-to-r from-[#173C5A] to-[#218C8D] text-white rounded-3xl p-8 flex flex-wrap items-center justify-between gap-6 shadow-md">
          <div className="space-y-2 max-w-2xl">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#D4AF70]">
              Message That Matters!
            </span>
            <p className="font-serif-accent italic text-lg sm:text-xl leading-relaxed">
              &ldquo;Education is a mindset, not just facts — the beautiful thing about
              learning is that no one can take it away from you.&rdquo;
            </p>
          </div>
          <Link
            to="/principal-message"
            className="px-5 py-3 rounded-xl bg-[#D4AF70] hover:bg-[#c59f5e] text-[#102B46] text-xs font-extrabold shrink-0 transition"
          >
            Read Leadership Message &rarr;
          </Link>
        </div>
      </section>

      {/* 10. CAMPUS INFRASTRUCTURE, GALLERY & STUDENT DEVELOPMENT */}
      <section className="max-w-[1400px] mx-auto px-4 pb-12 space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#246B9E]">
              Campus Life &amp; Facilities
            </span>
            <h2 className="text-3xl font-extrabold text-[#102B46] mt-1">
              Libraries, Laboratories &amp; Gallery
            </h2>
          </div>
          <Link to="/gallery" className="text-xs font-bold text-[#246B9E] hover:underline">
            Open Full Gallery &rarr;
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: 'Central Library & Reading Hall', img: '/images/library-study.jpg', idx: 1, desc: 'Subject textbooks, reference encyclopedias, periodicals, and quiet study space.' },
            { title: 'Science & Computer Laboratories', img: '/images/science-lab.jpg', idx: 3, desc: 'Hands-on practical laboratories for Physics, Chemistry, Botany, Zoology & CS.' },
            { title: 'Campus Courtyard, Sports & NSS', img: '/images/campus-courtyard.jpg', idx: 2, desc: 'Green campus walkways, annual athletic meets, cultural fests, and NSS outreach.' },
          ].map((fac) => (
            <button
              key={fac.title}
              onClick={() => setLightboxIdx(fac.idx)}
              className="group text-left bg-white rounded-2xl overflow-hidden border border-[#E4EAF0] shadow-xs hover:shadow-xl hover:border-[#D4AF70] transition"
            >
              <div className="h-52 overflow-hidden bg-[#102B46] relative">
                <img src={fac.img} alt={`Illustrative ${fac.title}`} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                <Eye className="w-5 h-5 text-[#D4AF70] absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition" />
              </div>
              <div className="p-6 space-y-2">
                <h3 className="font-bold text-base text-[#102B46] group-hover:text-[#246B9E]">{fac.title}</h3>
                <p className="text-xs text-[#718096] leading-relaxed">{fac.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 11A. SECTION 1: STUDENT MENTORSHIP & NSS OUTREACH */}
      <section className="bg-white border-y border-[#E4EAF0] py-12">
        <div className="max-w-[1400px] mx-auto px-4 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#218C8D]">
              Student Mentorship &amp; Outreach
            </span>
            <h2 className="text-3xl font-extrabold text-[#102B46]">
              NSS, Sports &amp; Holistic Student Development
            </h2>
            <p className="text-sm text-[#4A5A6E] leading-relaxed">
              Beyond classroom lectures, students participate in National Service Scheme (NSS)
              camps, blood donation awareness, annual athletic meets, and literary debates.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link to="/nss" className="px-4 py-2 rounded-xl bg-[#218C8D] text-white text-xs font-bold">Explore NSS Unit</Link>
              <Link to="/sports-cultural" className="px-4 py-2 rounded-xl bg-[#F4F7FA] text-[#102B46] border border-[#E4EAF0] text-xs font-bold">Sports &amp; Cultural</Link>
            </div>
          </div>
          <div className="lg:col-span-6 grid sm:grid-cols-2 gap-4">
            {[
              { title: 'NSS Community Drives', desc: 'Tree plantation, literacy & civic outreach in Nayagarh.' },
              { title: 'Annual Athletic Meet', desc: 'Track, field, cricket & inter-departmental sports.' },
              { title: 'Literary & Debate Club', desc: 'Odia & English elocution and seminar presentations.' },
              { title: 'Scholarship Guidance', desc: 'Assistance for state and central student scholarships.' },
            ].map((item) => (
              <div key={item.title} className="p-5 rounded-2xl bg-[#F4F7FA] border border-[#E4EAF0] border-l-4 border-l-[#218C8D]">
                <h3 className="font-bold text-sm text-[#102B46]">{item.title}</h3>
                <p className="text-xs text-[#718096] mt-1">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11B. SECTION 2: RESEARCH, IQAC & CAREER READINESS HUB */}
      <section className="max-w-[1400px] mx-auto px-4 py-12 space-y-10">
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-[#102B46] to-[#173C5A] text-white rounded-3xl p-8 border border-[#D4AF70]/30 space-y-5 shadow-md">
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-full bg-[#D4AF70] text-[#102B46] text-[10px] font-extrabold uppercase">
                Research &amp; Quality Assurance
              </span>
              <Link to="/iqac" className="text-xs font-bold text-[#D4AF70] hover:underline">
                IQAC Cell &rarr;
              </Link>
            </div>
            <h2 className="text-2xl font-extrabold">Research, Seminars &amp; IQAC Excellence</h2>
            <p className="text-xs text-slate-200 leading-relaxed">
              Promoting undergraduate inquiry, faculty publications, departmental seminars,
              and continuous quality benchmarks through our Internal Quality Assurance Cell.
            </p>
            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              <Link to="/research" className="p-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 transition">
                <p className="font-bold text-[#D4AF70]">Faculty Research &amp; Papers</p>
                <p className="text-slate-300 mt-0.5">Publications &amp; seminar proceedings</p>
              </Link>
              <Link to="/naac" className="p-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 transition">
                <p className="font-bold text-[#D4AF70]">IQAC &amp; NAAC Records</p>
                <p className="text-slate-300 mt-0.5">AQAR criteria &amp; academic audits</p>
              </Link>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-[#D8E1EB] border-t-4 border-t-[#218C8D] space-y-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-full bg-[#218C8D]/15 text-[#218C8D] text-[10px] font-extrabold uppercase">
                Career &amp; Student Welfare
              </span>
              <Link to="/mandatory-disclosures" className="text-xs font-bold text-[#246B9E] hover:underline">
                Policies &rarr;
              </Link>
            </div>
            <h2 className="text-2xl font-extrabold text-[#102B46]">Career Guidance, Higher Studies &amp; Helpdesk</h2>
            <p className="text-xs text-[#4A5A6E] leading-relaxed">
              Supporting degree students with competitive exam orientation, postgraduate
              admission guidance, scholarships, and statutory welfare committees.
            </p>
            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              <Link to="/alumni" className="p-3.5 rounded-xl bg-[#F4F7FA] hover:border-[#D4AF70] border border-[#E4EAF0] transition">
                <p className="font-bold text-[#102B46]">Career &amp; Alumni Network</p>
                <p className="text-[#718096] mt-0.5">PG pathways &amp; skill enhancement</p>
              </Link>
              <Link to="/mandatory-disclosures" className="p-3.5 rounded-xl bg-[#F4F7FA] hover:border-[#D4AF70] border border-[#E4EAF0] transition">
                <p className="font-bold text-[#102B46]">Anti-Ragging &amp; Grievance</p>
                <p className="text-[#718096] mt-0.5">Student safety &amp; welfare cells</p>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 11C. SECTION 3: COLLEGE AT A GLANCE & STUDENT TESTIMONIALS */}
      <section className="max-w-[1400px] mx-auto px-4 pb-12 space-y-8">
        <StatisticsPanel />
        <TestimonialCarousel />
      </section>

      {/* 12. ADMISSION CTA BANNER */}
      <section className="bg-[#102B46] text-white py-8 px-4">
        <div className="max-w-[1400px] mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 text-[#D4AF70] flex items-center justify-center shrink-0">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-[#D4AF70]">
                Take the Next Step Towards Your Future.
              </h2>
              <p className="text-xs text-slate-300">
                Join our esteemed institution and be a part of our academic community.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link
              to="/admissions"
              className="px-4 py-2 rounded-full bg-[#D4AF70] hover:bg-[#c59f5e] text-[#102B46] text-xs font-extrabold inline-flex items-center gap-1.5 transition"
            >
              Admission Information <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to="/contact"
              className="px-4 py-2 rounded-full border border-white/40 hover:bg-white/10 text-white text-xs font-bold inline-flex items-center gap-1.5 transition"
            >
              Contact Us <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 13. DOWNLOADS, FAQS & ADMISSION ENQUIRY */}
      <section className="max-w-[1400px] mx-auto px-4 py-12 grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-3">
            <h2 className="text-xl font-extrabold text-[#102B46]">Latest Downloads</h2>
            <DownloadCard title="Academic Calendar 2025–26" category="Academic" sizeLabel="PDF • 420 KB" />
            <DownloadCard title="UG Admission Guidelines" category="Admissions" sizeLabel="PDF • 1.2 MB" />
          </div>
          <div className="space-y-3">
            <h2 className="text-xl font-extrabold text-[#102B46]">Frequently Asked Questions</h2>
            <FAQAccordion items={HOME_FAQS} />
          </div>
        </div>

        <div id="contact" className="lg:col-span-7 bg-white rounded-2xl p-7 border border-[#E4EAF0] shadow-xs space-y-5">
          <div>
            <h2 className="text-xl font-extrabold text-[#102B46]">Admission &amp; Campus Enquiry</h2>
            <p className="text-xs text-[#718096] mt-1">
              {COLLEGE_INFO.address} &bull; {COLLEGE_INFO.phone} (Frontend Preview Form)
            </p>
          </div>
          <form onSubmit={handleEnquirySubmit} className="space-y-3.5">
            <div className="grid sm:grid-cols-2 gap-3.5">
              <input type="text" required placeholder="Full Name" value={enquiry.fullName} onChange={(e) => setEnquiry({ ...enquiry, fullName: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4EAF0] text-sm" />
              <input type="email" required placeholder="Email Address" value={enquiry.email} onChange={(e) => setEnquiry({ ...enquiry, email: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4EAF0] text-sm" />
            </div>
            <div className="grid sm:grid-cols-3 gap-3.5">
              <input type="tel" required placeholder="Phone Number" value={enquiry.phone} onChange={(e) => setEnquiry({ ...enquiry, phone: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4EAF0] text-sm" />
              <select value={enquiry.courseCode} onChange={(e) => setEnquiry({ ...enquiry, courseCode: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4EAF0] text-sm">
                <option value="BSC-HONS">B.Sc. (Honours/Major)</option>
                <option value="BA-HONS">B.A. (Honours/Major)</option>
                <option value="BCOM-HONS">B.Com. (Honours/Major)</option>
              </select>
              <input type="number" step="0.01" placeholder="+2 Percentage (%)" value={enquiry.previousPercentage} onChange={(e) => setEnquiry({ ...enquiry, previousPercentage: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4EAF0] text-sm" />
            </div>
            <textarea rows={3} placeholder="Preferred Honours/Major subject or message..." value={enquiry.remarks} onChange={(e) => setEnquiry({ ...enquiry, remarks: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4EAF0] text-sm" />
            <button type="submit" className="w-full py-3 rounded-xl bg-[#102B46] hover:bg-[#246B9E] text-white font-bold text-sm transition">
              Submit Enquiry
            </button>
            {enquiryStatus && (
              <div className="flex items-center gap-2 text-xs font-medium text-[#173C5A] bg-[#F4F7FA] border border-[#D4AF70] p-3 rounded-xl">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF70] shrink-0" />
                {enquiryStatus}
              </div>
            )}
          </form>
          <div className="pt-2 flex items-center justify-between text-xs text-[#718096]">
            <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-[#D4AF70]" /> Nayagarh, Odisha</span>
            <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-[#D4AF70]" /> {COLLEGE_INFO.phone}</span>
          </div>
        </div>
      </section>

      {/* Gallery Lightbox */}
      {lightboxIdx !== null && (
        <div className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4">
          <button onClick={() => setLightboxIdx(null)} className="absolute top-6 right-6 p-2 rounded-full bg-white/10 text-white" aria-label="Close lightbox">
            <X className="w-6 h-6" />
          </button>
          <button onClick={() => setLightboxIdx((lightboxIdx - 1 + MOCK_GALLERY.length) % MOCK_GALLERY.length)} className="p-3 rounded-full bg-white/10 text-white mr-4" aria-label="Previous">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div className="max-w-2xl w-full bg-[#102B46] text-white rounded-3xl overflow-hidden border border-[#D4AF70]/40">
            <img src={GALLERY_IMAGES[lightboxIdx % GALLERY_IMAGES.length]} alt={MOCK_GALLERY[lightboxIdx].title} className="w-full h-72 object-cover" />
            <div className="p-6 text-center">
              <span className="text-xs font-bold text-[#D4AF70] uppercase">{MOCK_GALLERY[lightboxIdx].category}</span>
              <h3 className="text-xl font-extrabold mt-1">{MOCK_GALLERY[lightboxIdx].title}</h3>
              <p className="text-xs text-slate-300 mt-1">{MOCK_GALLERY[lightboxIdx].caption}</p>
            </div>
          </div>
          <button onClick={() => setLightboxIdx((lightboxIdx + 1) % MOCK_GALLERY.length)} className="p-3 rounded-full bg-white/10 text-white ml-4" aria-label="Next">
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}

      {/* Watch Video Modal */}
      <Modal
        open={videoModalOpen}
        onClose={() => setVideoModalOpen(false)}
        title="Campus Virtual Tour"
        subtitle="RCCSM College of Managements"
      >
        <div className="space-y-3 text-xs text-slate-600 dark:text-slate-200">
          <div className="rounded-xl overflow-hidden border border-[#E4EAF0]">
            <img src="/images/hero-campus.jpg" alt="Campus tour preview" className="w-full h-48 object-cover" />
          </div>
          <p>
            Official campus tour video will be embedded here once uploaded through the Website CMS.
          </p>
        </div>
      </Modal>

      {/* Floating Right-Edge Admission Enquiry Tab & Helpline Pill */}
      <a
        href="#contact"
        className="hidden sm:flex fixed right-0 top-1/3 z-40 bg-[#9C1C3E] hover:bg-[#102B46] text-white text-[10px] font-extrabold tracking-widest py-3 px-2 rounded-l-lg shadow-lg transition"
        style={{ writingMode: 'vertical-rl' }}
      >
        ADMISSION ENQUIRY
      </a>
      <a
        href="tel:6370584682"
        className="hidden md:flex fixed right-5 bottom-20 z-40 bg-[#E85C58] hover:bg-[#102B46] text-white px-4 py-2.5 rounded-lg shadow-xl flex-col items-end transition"
      >
        <span className="text-[10px] italic font-semibold">For admission enquiry</span>
        <span className="text-xs font-extrabold inline-flex items-center gap-1">
          <Phone className="w-3 h-3" /> {COLLEGE_INFO.phone}
        </span>
      </a>
    </div>
  );
}
