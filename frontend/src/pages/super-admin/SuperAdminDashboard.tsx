import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  Award,
  Bell,
  BookOpen,
  Building2,
  Bus,
  CreditCard,
  ExternalLink,
  FileText,
  GraduationCap,
  Home,
  LayoutDashboard,
  Plus,
  Settings,
  ShieldAlert,
  UserPlus,
  Users,
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { DashboardLayout, SidebarNavItem } from '../../layouts/DashboardLayout';
import {
  MOCK_AUDIT_LOGS,
  MOCK_DEPARTMENTS,
  MOCK_FACULTY,
  MOCK_MODULE_RECORDS,
  MOCK_STUDENTS,
  MockDepartment,
} from '../../data/mockData';
import { ErpModuleWorkspace } from '../../components/erp/ErpModuleWorkspace';
import { DataTable } from '../../components/ui/DataTable';
import { useToast } from '../../contexts/ToastContext';

type SuperAdminTab =
  | 'overview'
  | 'departments'
  | 'students'
  | 'faculty'
  | 'admissions'
  | 'examinations'
  | 'finance'
  | 'hr'
  | 'library'
  | 'hostel'
  | 'transport'
  | 'iqac'
  | 'cms'
  | 'audit'
  | 'settings';

export function SuperAdminDashboard() {
  const { showToast } = useToast();
  const [tab, setTab] = useState<SuperAdminTab>('overview');
  const [departments, setDepartments] = useState<MockDepartment[]>(MOCK_DEPARTMENTS);
  const [deptForm, setDeptForm] = useState({
    name: '',
    code: '',
    type: 'SCIENCE' as MockDepartment['type'],
    hodName: '',
  });
  const [adminForm, setAdminForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    departmentId: '',
  });

  const handleCreateDepartment = (e: React.FormEvent) => {
    e.preventDefault();
    const slug = deptForm.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const created: MockDepartment = {
      id: `d-${Date.now()}`,
      name: deptForm.name,
      slug,
      code: deptForm.code.toUpperCase(),
      type: deptForm.type,
      hodName: deptForm.hodName || 'To Be Assigned',
      studentsCount: 0,
      facultyCount: 0,
      subjectsCount: 0,
      isActive: true,
      description: `Department of ${deptForm.name}`,
    };
    setDepartments((prev) => [created, ...prev]);
    setDeptForm({ name: '', code: '', type: 'SCIENCE', hodName: '' });
    showToast(`Department "${created.name}" created & dynamic panel provisioned!`, 'success');
  };

  const handleCreateDeptAdmin = (e: React.FormEvent) => {
    e.preventDefault();
    showToast(`Scoped admin ${adminForm.email} assigned!`, 'success');
    setAdminForm({ firstName: '', lastName: '', email: '', departmentId: '' });
  };

  const toggleDept = (id: string) => {
    setDepartments((prev) =>
      prev.map((d) => (d.id === id ? { ...d, isActive: !d.isActive } : d))
    );
    showToast('Department status updated', 'info');
  };

  const navItems: SidebarNavItem[] = [
    { label: 'Master Overview', icon: <LayoutDashboard className="w-4 h-4" />, active: tab === 'overview', onClick: () => setTab('overview') },
    { label: 'Departments & Admins', icon: <Building2 className="w-4 h-4" />, active: tab === 'departments', onClick: () => setTab('departments') },
    { label: 'Students', icon: <GraduationCap className="w-4 h-4" />, active: tab === 'students', onClick: () => setTab('students') },
    { label: 'Faculty & Staff', icon: <Users className="w-4 h-4" />, active: tab === 'faculty', onClick: () => setTab('faculty') },
    { label: 'Admissions', icon: <UserPlus className="w-4 h-4" />, active: tab === 'admissions', onClick: () => setTab('admissions') },
    { label: 'Exams & Results', icon: <Award className="w-4 h-4" />, active: tab === 'examinations', onClick: () => setTab('examinations') },
    { label: 'Finance & Fees', icon: <CreditCard className="w-4 h-4" />, active: tab === 'finance', onClick: () => setTab('finance') },
    { label: 'HR & Payroll', icon: <Activity className="w-4 h-4" />, active: tab === 'hr', onClick: () => setTab('hr') },
    { label: 'Library', icon: <BookOpen className="w-4 h-4" />, active: tab === 'library', onClick: () => setTab('library') },
    { label: 'Hostel', icon: <Home className="w-4 h-4" />, active: tab === 'hostel', onClick: () => setTab('hostel') },
    { label: 'Transport', icon: <Bus className="w-4 h-4" />, active: tab === 'transport', onClick: () => setTab('transport') },
    { label: 'IQAC & NAAC', icon: <FileText className="w-4 h-4" />, active: tab === 'iqac', onClick: () => setTab('iqac') },
    { label: 'Website CMS & Notices', icon: <Bell className="w-4 h-4" />, active: tab === 'cms', onClick: () => setTab('cms') },
    { label: 'Audit Logs', icon: <ShieldAlert className="w-4 h-4" />, active: tab === 'audit', onClick: () => setTab('audit') },
    { label: 'System Settings', icon: <Settings className="w-4 h-4" />, active: tab === 'settings', onClick: () => setTab('settings') },
  ];

  const chartData = departments.slice(0, 8).map((d) => ({
    name: d.code,
    Students: d.studentsCount,
    Faculty: d.facultyCount * 10,
  }));

  return (
    <DashboardLayout
      title="Super Admin Master Control"
      subtitle="RCCSM College of Managements — Centralized ERP"
      navItems={navItems}
    >
      {tab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Total Students', value: '1,260', icon: GraduationCap },
              { label: 'Total Faculty', value: '48', icon: Users },
              { label: 'Active Departments', value: `${departments.filter((d) => d.isActive).length} / ${departments.length}`, icon: Building2 },
              { label: 'Fee Collection (YTD)', value: '₹18.4L', icon: CreditCard },
            ].map((kpi) => (
              <div
                key={kpi.label}
                className="bg-white dark:bg-[#173C5A] rounded-2xl p-5 border border-slate-200 dark:border-white/10"
              >
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-300">
                  <span>{kpi.label}</span>
                  <kpi.icon className="w-4 h-4 text-[#218C8D]" />
                </div>
                <p className="text-2xl font-extrabold mt-2">{kpi.value}</p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-white dark:bg-[#173C5A] rounded-2xl p-6 border border-slate-200 dark:border-white/10">
              <h2 className="text-base font-bold mb-4">Department Enrollment Overview</h2>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <XAxis dataKey="name" fontSize={11} />
                    <YAxis fontSize={11} />
                    <Tooltip />
                    <Bar dataKey="Students" fill="#246B9E" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="Faculty" fill="#D4AF70" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white dark:bg-[#173C5A] rounded-2xl p-6 border border-slate-200 dark:border-white/10">
              <h2 className="text-base font-bold flex items-center gap-2 mb-4">
                <ShieldAlert className="w-4 h-4 text-[#D4AF70]" /> Recent Audit Logs
              </h2>
              <div className="space-y-2.5">
                {MOCK_AUDIT_LOGS.map((l) => (
                  <div key={l.id} className="p-3 rounded-xl bg-[#F4F7FA] dark:bg-white/5 text-xs">
                    <p className="font-bold">{l.action}</p>
                    <p className="text-slate-500 dark:text-slate-300">{l.entity} &bull; {l.timestamp}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'departments' && (
        <div className="space-y-6">
          <div className="grid lg:grid-cols-2 gap-6">
            <form
              onSubmit={handleCreateDepartment}
              className="bg-white dark:bg-[#173C5A] rounded-2xl p-6 border border-slate-200 dark:border-white/10 space-y-4"
            >
              <h2 className="text-base font-bold flex items-center gap-2">
                <Plus className="w-4 h-4 text-[#218C8D]" /> Dynamic Department Generator
              </h2>
              <div className="grid sm:grid-cols-2 gap-3 text-xs">
                <input
                  required
                  placeholder="Department Name (e.g. Geography)"
                  value={deptForm.name}
                  onChange={(e) => setDeptForm({ ...deptForm, name: e.target.value })}
                  className="px-3 py-2.5 rounded-xl border border-slate-300 dark:border-white/20 bg-transparent"
                />
                <input
                  required
                  placeholder="Code (e.g. GEOG)"
                  value={deptForm.code}
                  onChange={(e) => setDeptForm({ ...deptForm, code: e.target.value })}
                  className="px-3 py-2.5 rounded-xl border border-slate-300 dark:border-white/20 bg-transparent"
                />
                <select
                  value={deptForm.type}
                  onChange={(e) => setDeptForm({ ...deptForm, type: e.target.value as MockDepartment['type'] })}
                  className="px-3 py-2.5 rounded-xl border border-slate-300 dark:border-white/20 bg-transparent"
                >
                  <option value="SCIENCE">Science</option>
                  <option value="ARTS">Arts</option>
                  <option value="COMMERCE">Commerce</option>
                  <option value="COMPUTER_APPLICATIONS">Computer Applications</option>
                </select>
                <input
                  placeholder="HOD Name"
                  value={deptForm.hodName}
                  onChange={(e) => setDeptForm({ ...deptForm, hodName: e.target.value })}
                  className="px-3 py-2.5 rounded-xl border border-slate-300 dark:border-white/20 bg-transparent"
                />
              </div>
              <button type="submit" className="px-5 py-2.5 rounded-xl bg-[#246B9E] text-white text-xs font-bold">
                Create Department &amp; Provision Panel
              </button>
            </form>

            <form
              onSubmit={handleCreateDeptAdmin}
              className="bg-white dark:bg-[#173C5A] rounded-2xl p-6 border border-slate-200 dark:border-white/10 space-y-4"
            >
              <h2 className="text-base font-bold flex items-center gap-2">
                <UserPlus className="w-4 h-4 text-[#218C8D]" /> Assign Scoped Department Admin
              </h2>
              <div className="grid sm:grid-cols-2 gap-3 text-xs">
                <input required placeholder="First Name" value={adminForm.firstName} onChange={(e) => setAdminForm({ ...adminForm, firstName: e.target.value })} className="px-3 py-2.5 rounded-xl border border-slate-300 dark:border-white/20 bg-transparent" />
                <input required placeholder="Last Name" value={adminForm.lastName} onChange={(e) => setAdminForm({ ...adminForm, lastName: e.target.value })} className="px-3 py-2.5 rounded-xl border border-slate-300 dark:border-white/20 bg-transparent" />
                <input type="email" required placeholder="Admin Email" value={adminForm.email} onChange={(e) => setAdminForm({ ...adminForm, email: e.target.value })} className="px-3 py-2.5 rounded-xl border border-slate-300 dark:border-white/20 bg-transparent" />
                <select required value={adminForm.departmentId} onChange={(e) => setAdminForm({ ...adminForm, departmentId: e.target.value })} className="px-3 py-2.5 rounded-xl border border-slate-300 dark:border-white/20 bg-transparent">
                  <option value="">Select Department...</option>
                  {departments.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
                </select>
              </div>
              <button type="submit" className="px-5 py-2.5 rounded-xl bg-[#173C5A] text-white text-xs font-bold">
                Assign Department Admin
              </button>
            </form>
          </div>

          <div className="bg-white dark:bg-[#173C5A] rounded-2xl p-6 border border-slate-200 dark:border-white/10">
            <DataTable
              data={departments}
              columns={[
                { key: 'name', label: 'Department', render: (d) => <span className="font-bold">{d.name} ({d.code})</span> },
                { key: 'type', label: 'Stream' },
                { key: 'hodName', label: 'HOD' },
                { key: 'studentsCount', label: 'Students' },
                {
                  key: 'isActive',
                  label: 'Status',
                  render: (d) => (
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${d.isActive ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'}`}>
                      {d.isActive ? 'ACTIVE' : 'INACTIVE'}
                    </span>
                  ),
                },
              ]}
              actions={(d) => (
                <div className="inline-flex items-center gap-3">
                  <Link to={`/department/${d.slug}/dashboard`} className="text-xs font-bold text-[#246B9E] inline-flex items-center gap-1">
                    Open <ExternalLink className="w-3 h-3" />
                  </Link>
                  <button onClick={() => toggleDept(d.id)} className="text-xs text-slate-500 hover:text-red-600">
                    {d.isActive ? 'Deactivate' : 'Activate'}
                  </button>
                </div>
              )}
            />
          </div>
        </div>
      )}

      {tab === 'students' && (
        <div className="bg-white dark:bg-[#173C5A] rounded-2xl p-6 border border-slate-200 dark:border-white/10">
          <h2 className="text-lg font-bold mb-4">Central Student Directory</h2>
          <DataTable
            data={MOCK_STUDENTS}
            columns={[
              { key: 'registrationNo', label: 'Reg No' },
              { key: 'name', label: 'Student Name' },
              { key: 'department', label: 'Department' },
              { key: 'course', label: 'Course' },
              { key: 'attendancePct', label: 'Attendance %', render: (s) => `${s.attendancePct}%` },
              { key: 'feeStatus', label: 'Fees' },
            ]}
            filterKey="department"
            filterOptions={['Physics', 'Botany', 'Chemistry', 'History', 'Commerce', 'Odia']}
          />
        </div>
      )}

      {tab === 'faculty' && (
        <div className="bg-white dark:bg-[#173C5A] rounded-2xl p-6 border border-slate-200 dark:border-white/10">
          <h2 className="text-lg font-bold mb-4">Faculty &amp; Teaching Staff Directory</h2>
          <DataTable
            data={MOCK_FACULTY}
            columns={[
              { key: 'employeeCode', label: 'Emp Code' },
              { key: 'name', label: 'Name' },
              { key: 'department', label: 'Department' },
              { key: 'designation', label: 'Designation' },
              { key: 'qualification', label: 'Qualification' },
            ]}
          />
        </div>
      )}

      {['admissions', 'examinations', 'finance', 'hr', 'library', 'hostel', 'transport', 'iqac', 'cms'].includes(tab) && (
        <ErpModuleWorkspace
          moduleTitle={`${tab.toUpperCase()} Management`}
          description={`Centralized Super Admin control for ${tab} records (Dev Mock State).`}
          initialRecords={MOCK_MODULE_RECORDS[tab] || MOCK_MODULE_RECORDS.admissions}
          categories={['General', 'Science', 'Arts', 'Commerce']}
        />
      )}

      {tab === 'audit' && (
        <div className="bg-white dark:bg-[#173C5A] rounded-2xl p-6 border border-slate-200 dark:border-white/10">
          <h2 className="text-lg font-bold mb-4">System-Wide Audit Logs</h2>
          <DataTable
            data={MOCK_AUDIT_LOGS}
            columns={[
              { key: 'action', label: 'Action' },
              { key: 'entity', label: 'Target Entity' },
              { key: 'actor', label: 'Performed By' },
              { key: 'timestamp', label: 'Timestamp' },
            ]}
          />
        </div>
      )}

      {tab === 'settings' && (
        <div className="bg-white dark:bg-[#173C5A] rounded-2xl p-6 border border-slate-200 dark:border-white/10 space-y-4">
          <h2 className="text-lg font-bold">Institutional Settings &amp; Academic Session</h2>
          <p className="text-xs text-slate-500 dark:text-slate-300">
            Configure active session (2025–2026), NEP-UGCF / CBCS frameworks, and backup policies.
          </p>
          <button
            onClick={() => showToast('System settings saved (Dev Mode)', 'success')}
            className="px-5 py-2.5 rounded-xl bg-[#246B9E] text-white text-xs font-bold"
          >
            Save Institutional Configuration
          </button>
        </div>
      )}
    </DashboardLayout>
  );
}
