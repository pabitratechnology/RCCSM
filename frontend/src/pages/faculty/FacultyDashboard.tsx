import { useState } from 'react';
import {
  Award,
  Bell,
  BookOpen,
  Calendar,
  CalendarCheck,
  FileText,
  LayoutDashboard,
  Settings,
  User,
  Users,
} from 'lucide-react';
import { DashboardLayout, SidebarNavItem } from '../../layouts/DashboardLayout';
import { MOCK_NOTICES, MOCK_STUDENTS } from '../../data/mockData';
import { DataTable } from '../../components/ui/DataTable';
import { useToast } from '../../contexts/ToastContext';

type FacultyTab =
  | 'dashboard'
  | 'profile'
  | 'subjects'
  | 'students'
  | 'attendance'
  | 'assignments'
  | 'marks'
  | 'notices'
  | 'settings';

export function FacultyDashboard() {
  const { showToast } = useToast();
  const [tab, setTab] = useState<FacultyTab>('dashboard');

  const navItems: SidebarNavItem[] = [
    { label: 'Faculty Overview', icon: <LayoutDashboard className="w-4 h-4" />, active: tab === 'dashboard', onClick: () => setTab('dashboard') },
    { label: 'My Profile', icon: <User className="w-4 h-4" />, active: tab === 'profile', onClick: () => setTab('profile') },
    { label: 'Subjects & Timetable', icon: <BookOpen className="w-4 h-4" />, active: tab === 'subjects', onClick: () => setTab('subjects') },
    { label: 'Student List', icon: <Users className="w-4 h-4" />, active: tab === 'students', onClick: () => setTab('students') },
    { label: 'Attendance Entry', icon: <CalendarCheck className="w-4 h-4" />, active: tab === 'attendance', onClick: () => setTab('attendance') },
    { label: 'Assignments & Materials', icon: <FileText className="w-4 h-4" />, active: tab === 'assignments', onClick: () => setTab('assignments') },
    { label: 'Internal & Practical Marks', icon: <Award className="w-4 h-4" />, active: tab === 'marks', onClick: () => setTab('marks') },
    { label: 'Notices & Research', icon: <Bell className="w-4 h-4" />, active: tab === 'notices', onClick: () => setTab('notices') },
    { label: 'Leave & Settings', icon: <Settings className="w-4 h-4" />, active: tab === 'settings', onClick: () => setTab('settings') },
  ];

  return (
    <DashboardLayout
      title="Faculty Portal"
      subtitle="Prof. Satyajit Behera • Head & Lecturer in Physics"
      navItems={navItems}
    >
      {tab === 'dashboard' && (
        <div className="space-y-6">
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { label: 'Assigned Subjects', value: '3', icon: BookOpen },
              { label: 'Classes Today', value: '4', icon: Calendar },
              { label: 'Pending Evaluations', value: '12', icon: Award },
            ].map((k) => (
              <div key={k.label} className="bg-white dark:bg-[#173C5A] rounded-2xl p-5 border border-slate-200 dark:border-white/10">
                <div className="flex justify-between text-xs text-slate-500 dark:text-slate-300">
                  <span>{k.label}</span>
                  <k.icon className="w-4 h-4 text-[#218C8D]" />
                </div>
                <p className="text-2xl font-extrabold mt-2">{k.value}</p>
              </div>
            ))}
          </div>

          <div className="bg-white dark:bg-[#173C5A] rounded-2xl p-6 border border-slate-200 dark:border-white/10">
            <h2 className="text-base font-bold mb-3">Department Notices</h2>
            <div className="space-y-2">
              {MOCK_NOTICES.map((n) => (
                <div key={n.id} className="p-3 rounded-xl bg-[#F4F7FA] dark:bg-white/5 text-xs">
                  <p className="font-bold">{n.title}</p>
                  <p className="text-slate-600 dark:text-slate-300 mt-1">{n.content}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'students' && (
        <div className="bg-white dark:bg-[#173C5A] rounded-2xl p-6 border border-slate-200 dark:border-white/10">
          <h2 className="text-base font-bold mb-4">Assigned Class Students</h2>
          <DataTable
            data={MOCK_STUDENTS}
            columns={[
              { key: 'registrationNo', label: 'Reg No' },
              { key: 'name', label: 'Name' },
              { key: 'semester', label: 'Semester' },
              { key: 'attendancePct', label: 'Attendance %', render: (s) => `${s.attendancePct}%` },
            ]}
          />
        </div>
      )}

      {tab !== 'dashboard' && tab !== 'students' && (
        <div className="bg-white dark:bg-[#173C5A] rounded-2xl p-6 border border-slate-200 dark:border-white/10 space-y-4">
          <h2 className="text-base font-bold capitalize">Faculty {tab}</h2>
          <p className="text-xs text-slate-500 dark:text-slate-300">
            Manage {tab} for Department of Physics. Changes require HOD/Exam approval before final publication.
          </p>
          <button
            onClick={() => showToast(`Saved ${tab} entry (Dev Preview)`, 'success')}
            className="px-4 py-2 rounded-xl bg-[#246B9E] text-white text-xs font-bold"
          >
            Submit {tab}
          </button>
        </div>
      )}
    </DashboardLayout>
  );
}
