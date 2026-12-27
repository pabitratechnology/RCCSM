import React, { useState } from 'react';
import {
  Award,
  Bell,
  BookOpen,
  Calendar,
  CalendarCheck,
  Clock,
  CreditCard,
  FileText,
  GraduationCap,
  Library,
  MessageSquare,
  Settings,
  User,
} from 'lucide-react';
import { DashboardLayout, SidebarNavItem } from '../../layouts/DashboardLayout';
import { MOCK_NOTICES } from '../../data/mockData';
import { useToast } from '../../contexts/ToastContext';

type StudentTab =
  | 'dashboard'
  | 'profile'
  | 'subjects'
  | 'timetable'
  | 'attendance'
  | 'assignments'
  | 'exams'
  | 'fees'
  | 'library'
  | 'services'
  | 'notices'
  | 'settings';

export function StudentDashboard() {
  const { showToast } = useToast();
  const [tab, setTab] = useState<StudentTab>('dashboard');
  const [grievance, setGrievance] = useState('');

  const navItems: SidebarNavItem[] = [
    { label: 'Dashboard', icon: <GraduationCap className="w-4 h-4" />, active: tab === 'dashboard', onClick: () => setTab('dashboard') },
    { label: 'My Profile & Academics', icon: <User className="w-4 h-4" />, active: tab === 'profile', onClick: () => setTab('profile') },
    { label: 'Subjects & Syllabus', icon: <BookOpen className="w-4 h-4" />, active: tab === 'subjects', onClick: () => setTab('subjects') },
    { label: 'Timetable', icon: <Calendar className="w-4 h-4" />, active: tab === 'timetable', onClick: () => setTab('timetable') },
    { label: 'Attendance', icon: <CalendarCheck className="w-4 h-4" />, active: tab === 'attendance', onClick: () => setTab('attendance') },
    { label: 'Assignments & Materials', icon: <FileText className="w-4 h-4" />, active: tab === 'assignments', onClick: () => setTab('assignments') },
    { label: 'Exams & Results', icon: <Award className="w-4 h-4" />, active: tab === 'exams', onClick: () => setTab('exams') },
    { label: 'Fees & Scholarships', icon: <CreditCard className="w-4 h-4" />, active: tab === 'fees', onClick: () => setTab('fees') },
    { label: 'Library, Hostel & Bus', icon: <Library className="w-4 h-4" />, active: tab === 'library', onClick: () => setTab('library') },
    { label: 'Leave, Certs & Grievance', icon: <MessageSquare className="w-4 h-4" />, active: tab === 'services', onClick: () => setTab('services') },
    { label: 'Notices & Events', icon: <Bell className="w-4 h-4" />, active: tab === 'notices', onClick: () => setTab('notices') },
    { label: 'Settings', icon: <Settings className="w-4 h-4" />, active: tab === 'settings', onClick: () => setTab('settings') },
  ];

  const handleSubmitGrievance = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Request / Grievance submitted (Dev Preview)', 'success');
    setGrievance('');
  };

  return (
    <DashboardLayout
      title="Student Portal"
      subtitle="RCCSM-BSC-2025-001 • B.Sc. Physics (Honours) • Semester I"
      navItems={navItems}
    >
      {tab === 'dashboard' && (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-[#102B46] via-[#173C5A] to-[#218C8D] text-white rounded-2xl p-6 shadow-md">
            <p className="text-xs text-[#D4AF70] font-bold uppercase tracking-wider">Welcome back</p>
            <h2 className="text-2xl font-extrabold mt-1">Subham Nayak</h2>
            <p className="text-xs text-slate-200 mt-1">
              Department of Physics &bull; Batch 2025–28 &bull; Reg No: RCCSM-BSC-2025-001
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Overall Attendance', value: '88%', sub: '44 / 50 Sessions', border: 'border-t-[#218C8D]' },
              { label: 'Current CGPA / Grade', value: '8.4 (A+)', sub: 'Internal Assessment', border: 'border-t-[#246B9E]' },
              { label: 'Fee Status', value: 'Paid', sub: 'Receipt #2025-001', border: 'border-t-[#D4AF70]' },
              { label: 'Library Books', value: '2 Issued', sub: 'Due in 10 days', border: 'border-t-[#102B46]' },
            ].map((k) => (
              <div
                key={k.label}
                className={`bg-white dark:bg-[#173C5A] rounded-2xl p-5 border border-[#E4EAF0] dark:border-white/10 border-t-4 ${k.border} shadow-xs`}
              >
                <p className="text-xs font-semibold text-[#718096] dark:text-slate-300">{k.label}</p>
                <p className="text-2xl font-extrabold text-[#102B46] dark:text-white mt-2">{k.value}</p>
                <p className="text-[11px] text-[#718096] dark:text-slate-300 mt-1">{k.sub}</p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-12 gap-6">
            {/* Subject Attendance Progress */}
            <div className="lg:col-span-6 bg-white dark:bg-[#173C5A] rounded-2xl p-6 border border-[#E4EAF0] dark:border-white/10 space-y-4">
              <h3 className="text-base font-bold text-[#102B46] dark:text-white flex items-center gap-2">
                <CalendarCheck className="w-4 h-4 text-[#218C8D]" /> Subject-Wise Attendance
              </h3>
              {[
                { name: 'PHY-MJ-101: Mathematical Physics & Mechanics', pct: 90 },
                { name: 'PHY-MJ-102: Electricity & Magnetism (Practical)', pct: 86 },
                { name: 'MATH-MN-101: Calculus & Differential Equations', pct: 88 },
                { name: 'AEC-101: Communicative English', pct: 92 },
              ].map((s) => (
                <div key={s.name} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold text-[#273746] dark:text-slate-200">
                    <span className="truncate pr-2">{s.name}</span>
                    <span className="text-[#218C8D] font-bold">{s.pct}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-[#F4F7FA] dark:bg-white/10 overflow-hidden">
                    <div className="h-full rounded-full bg-gradient-to-r from-[#246B9E] to-[#218C8D]" style={{ width: `${s.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>

            {/* Today's Classes & Deadlines */}
            <div className="lg:col-span-6 bg-white dark:bg-[#173C5A] rounded-2xl p-6 border border-[#E4EAF0] dark:border-white/10 space-y-4">
              <h3 className="text-base font-bold text-[#102B46] dark:text-white flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#D4AF70]" /> Upcoming Classes &amp; Deadlines
              </h3>
              <div className="space-y-2.5 text-xs">
                {[
                  { time: '10:30 AM', title: 'Mechanics Lecture — Room 204', tag: 'Lecture' },
                  { time: '12:00 PM', title: 'Optics & Laser Lab — Physics Lab I', tag: 'Practical' },
                  { time: 'Due Tomorrow', title: 'Assignment 2: Vector Calculus Problems', tag: 'Assignment' },
                ].map((c) => (
                  <div key={c.title} className="p-3 rounded-xl bg-[#F4F7FA] dark:bg-white/5 flex items-center justify-between gap-3">
                    <div>
                      <p className="font-bold text-[#102B46] dark:text-white">{c.title}</p>
                      <p className="text-[#718096] dark:text-slate-300 mt-0.5">{c.time}</p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-[#102B46] text-[#D4AF70] text-[10px] font-bold shrink-0">
                      {c.tag}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-[#173C5A] rounded-2xl p-6 border border-[#E4EAF0] dark:border-white/10">
            <h3 className="text-base font-bold text-[#102B46] dark:text-white mb-3">Latest College &amp; Department Notices</h3>
            <div className="space-y-2.5">
              {MOCK_NOTICES.map((n) => (
                <div key={n.id} className="p-3.5 rounded-xl bg-[#F4F7FA] dark:bg-white/5 text-xs">
                  <p className="font-bold text-[#102B46] dark:text-white">{n.title}</p>
                  <p className="text-[#718096] dark:text-slate-300 mt-1">{n.content}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'services' && (
        <form onSubmit={handleSubmitGrievance} className="bg-white dark:bg-[#173C5A] rounded-2xl p-6 border border-[#E4EAF0] dark:border-white/10 space-y-4 max-w-xl">
          <h2 className="text-base font-bold text-[#102B46] dark:text-white">Leave Application, Certificate Request &amp; Grievance</h2>
          <textarea
            required
            rows={4}
            placeholder="Describe your leave request, bonafide certificate request, or grievance..."
            value={grievance}
            onChange={(e) => setGrievance(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-white/20 bg-transparent text-xs"
          />
          <button type="submit" className="px-5 py-2.5 rounded-xl bg-[#246B9E] text-white text-xs font-bold">
            Submit Request
          </button>
        </form>
      )}

      {tab !== 'dashboard' && tab !== 'services' && (
        <div className="bg-white dark:bg-[#173C5A] rounded-2xl p-6 border border-[#E4EAF0] dark:border-white/10 space-y-4">
          <h2 className="text-lg font-bold capitalize text-[#102B46] dark:text-white">Student {tab}</h2>
          <p className="text-xs text-[#718096] dark:text-slate-300">
            Viewing authorized student records for <strong>Subham Nayak (RCCSM-BSC-2025-001)</strong>.
          </p>
          <button
            onClick={() => showToast(`Downloaded ${tab} summary (Dev Preview)`, 'info')}
            className="px-4 py-2 rounded-xl bg-[#102B46] text-white text-xs font-bold"
          >
            Download / Refresh {tab}
          </button>
        </div>
      )}
    </DashboardLayout>
  );
}
