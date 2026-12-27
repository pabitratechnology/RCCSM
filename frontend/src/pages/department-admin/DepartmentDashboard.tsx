import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  Award,
  Bell,
  BookOpen,
  Building2,
  Calendar,
  FileText,
  GraduationCap,
  LayoutDashboard,
  Settings,
  Users,
} from 'lucide-react';
import { DashboardLayout, SidebarNavItem } from '../../layouts/DashboardLayout';
import {
  MOCK_DEPARTMENTS,
  MOCK_FACULTY,
  MOCK_NOTICES,
  MOCK_STUDENTS,
} from '../../data/mockData';
import { DataTable } from '../../components/ui/DataTable';
import { useToast } from '../../contexts/ToastContext';

type DeptTab =
  | 'overview'
  | 'students'
  | 'faculty'
  | 'subjects'
  | 'timetable'
  | 'attendance'
  | 'assignments'
  | 'exams'
  | 'notices'
  | 'reports'
  | 'settings';

export function DepartmentDashboard() {
  const { slug } = useParams();
  const { showToast } = useToast();
  const [tab, setTab] = useState<DeptTab>('overview');
  const [notices, setNotices] = useState(MOCK_NOTICES);
  const [noticeForm, setNoticeForm] = useState({ title: '', content: '' });

  const dept =
    MOCK_DEPARTMENTS.find((d) => d.slug === slug) || MOCK_DEPARTMENTS[1];
  const deptStudents = MOCK_STUDENTS.filter(
    (s) => s.departmentSlug === dept.slug
  );
  const deptFaculty = MOCK_FACULTY.filter(
    (f) => f.departmentSlug === dept.slug
  );

  const handlePublishNotice = (e: React.FormEvent) => {
    e.preventDefault();
    setNotices((prev) => [
      {
        id: `n-${Date.now()}`,
        title: noticeForm.title,
        content: noticeForm.content,
        scope: 'DEPARTMENT',
        department: dept.name,
        date: new Date().toISOString().slice(0, 10),
      },
      ...prev,
    ]);
    setNoticeForm({ title: '', content: '' });
    showToast(`Notice published for Department of ${dept.name}`, 'success');
  };

  const navItems: SidebarNavItem[] = [
    { label: 'Department Overview', icon: <LayoutDashboard className="w-4 h-4" />, active: tab === 'overview', onClick: () => setTab('overview') },
    { label: 'Students', icon: <GraduationCap className="w-4 h-4" />, active: tab === 'students', onClick: () => setTab('students') },
    { label: 'Faculty', icon: <Users className="w-4 h-4" />, active: tab === 'faculty', onClick: () => setTab('faculty') },
    { label: 'Subjects & Syllabus', icon: <BookOpen className="w-4 h-4" />, active: tab === 'subjects', onClick: () => setTab('subjects') },
    { label: 'Timetable & Practicals', icon: <Calendar className="w-4 h-4" />, active: tab === 'timetable', onClick: () => setTab('timetable') },
    { label: 'Attendance', icon: <Building2 className="w-4 h-4" />, active: tab === 'attendance', onClick: () => setTab('attendance') },
    { label: 'Assignments & Materials', icon: <FileText className="w-4 h-4" />, active: tab === 'assignments', onClick: () => setTab('assignments') },
    { label: 'Internal Assessment', icon: <Award className="w-4 h-4" />, active: tab === 'exams', onClick: () => setTab('exams') },
    { label: 'Department Notices', icon: <Bell className="w-4 h-4" />, active: tab === 'notices', onClick: () => setTab('notices') },
    { label: 'Reports & Settings', icon: <Settings className="w-4 h-4" />, active: tab === 'settings', onClick: () => setTab('settings') },
  ];

  return (
    <DashboardLayout
      title={`Department of ${dept.name}`}
      subtitle={`${dept.code} • ${dept.hodName} • Dynamic Department Admin`}
      navItems={navItems}
    >
      {tab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Department Students', value: dept.studentsCount },
              { label: 'Department Faculty', value: dept.facultyCount },
              { label: 'Subjects Configured', value: dept.subjectsCount },
              { label: 'Avg Attendance', value: '88%' },
            ].map((k) => (
              <div
                key={k.label}
                className="bg-white dark:bg-[#173C5A] rounded-2xl p-5 border border-slate-200 dark:border-white/10"
              >
                <p className="text-xs text-slate-500 dark:text-slate-300">{k.label}</p>
                <p className="text-2xl font-extrabold mt-2">{k.value}</p>
              </div>
            ))}
          </div>

          <div className="bg-white dark:bg-[#173C5A] rounded-2xl p-6 border border-slate-200 dark:border-white/10">
            <h2 className="text-base font-bold mb-2">Department Profile</h2>
            <p className="text-xs text-slate-600 dark:text-slate-300">{dept.description}</p>
          </div>
        </div>
      )}

      {tab === 'students' && (
        <div className="bg-white dark:bg-[#173C5A] rounded-2xl p-6 border border-slate-200 dark:border-white/10">
          <h2 className="text-base font-bold mb-4">Department Students</h2>
          <DataTable
            data={deptStudents.length > 0 ? deptStudents : MOCK_STUDENTS.slice(0, 3)}
            columns={[
              { key: 'registrationNo', label: 'Reg No' },
              { key: 'name', label: 'Name' },
              { key: 'semester', label: 'Semester' },
              { key: 'attendancePct', label: 'Attendance %', render: (s) => `${s.attendancePct}%` },
            ]}
          />
        </div>
      )}

      {tab === 'faculty' && (
        <div className="bg-white dark:bg-[#173C5A] rounded-2xl p-6 border border-slate-200 dark:border-white/10">
          <h2 className="text-base font-bold mb-4">Department Faculty</h2>
          <DataTable
            data={deptFaculty.length > 0 ? deptFaculty : MOCK_FACULTY.slice(0, 2)}
            columns={[
              { key: 'employeeCode', label: 'Emp Code' },
              { key: 'name', label: 'Name' },
              { key: 'designation', label: 'Designation' },
              { key: 'qualification', label: 'Qualification' },
            ]}
          />
        </div>
      )}

      {tab === 'notices' && (
        <div className="grid lg:grid-cols-2 gap-6">
          <form onSubmit={handlePublishNotice} className="bg-white dark:bg-[#173C5A] rounded-2xl p-6 border border-slate-200 dark:border-white/10 space-y-3">
            <h2 className="text-base font-bold">Publish Department Notice</h2>
            <input required placeholder="Notice Title" value={noticeForm.title} onChange={(e) => setNoticeForm({ ...noticeForm, title: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-white/20 bg-transparent text-xs" />
            <textarea required rows={3} placeholder="Notice details..." value={noticeForm.content} onChange={(e) => setNoticeForm({ ...noticeForm, content: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-white/20 bg-transparent text-xs" />
            <button type="submit" className="px-4 py-2 rounded-xl bg-[#246B9E] text-white text-xs font-bold">Publish Notice</button>
          </form>
          <div className="bg-white dark:bg-[#173C5A] rounded-2xl p-6 border border-slate-200 dark:border-white/10 space-y-3">
            <h2 className="text-base font-bold">Published Notices</h2>
            {notices.map((n) => (
              <div key={n.id} className="p-3 rounded-xl bg-[#F4F7FA] dark:bg-white/5 text-xs">
                <p className="font-bold">{n.title}</p>
                <p className="text-slate-600 dark:text-slate-300 mt-1">{n.content}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {['subjects', 'timetable', 'attendance', 'assignments', 'exams', 'reports', 'settings'].includes(tab) && (
        <div className="bg-white dark:bg-[#173C5A] rounded-2xl p-6 border border-slate-200 dark:border-white/10 space-y-4">
          <h2 className="text-base font-bold capitalize">{tab} Management — {dept.name}</h2>
          <p className="text-xs text-slate-500 dark:text-slate-300">
            Department-isolated workspace for managing {tab} in {dept.name}. All updates are scoped strictly to {dept.code}.
          </p>
          <button
            onClick={() => showToast(`${tab} updated for ${dept.name}`, 'success')}
            className="px-4 py-2 rounded-xl bg-[#218C8D] text-white text-xs font-bold"
          >
            Save {tab} Changes
          </button>
        </div>
      )}
    </DashboardLayout>
  );
}
