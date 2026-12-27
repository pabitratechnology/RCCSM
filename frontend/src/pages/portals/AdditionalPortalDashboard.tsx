import { useState } from 'react';
import {
  Award,
  BookOpen,
  Bus,
  CreditCard,
  FileCheck2,
  Home,
  LayoutDashboard,
  ShieldCheck,
  UserCheck,
  Users,
} from 'lucide-react';
import { DashboardLayout, SidebarNavItem } from '../../layouts/DashboardLayout';
import { ErpModuleWorkspace } from '../../components/erp/ErpModuleWorkspace';
import { MOCK_MODULE_RECORDS } from '../../data/mockData';

interface PortalMeta {
  title: string;
  subtitle: string;
  moduleKey: string;
  categories: string[];
  kpis: Array<{ label: string; value: string }>;
}

const PORTAL_CONFIGS: Record<string, PortalMeta> = {
  admission: {
    title: 'Admission Admin Portal',
    subtitle: 'Applications, document verification, merit lists & enrollment',
    moduleKey: 'admissions',
    categories: ['Science', 'Arts', 'Commerce'],
    kpis: [
      { label: 'Total Applications', value: '412' },
      { label: 'Verified', value: '348' },
      { label: 'Merit Listed', value: '290' },
      { label: 'Confirmed', value: '245' },
    ],
  },
  examination: {
    title: 'Examination Admin Portal',
    subtitle: 'Exam schedules, internal marks moderation & reports',
    moduleKey: 'examinations',
    categories: ['Internal', 'Practical', 'Theory'],
    kpis: [
      { label: 'Scheduled Exams', value: '14' },
      { label: 'Marks Verified', value: '92%' },
      { label: 'Results Published', value: '6' },
      { label: 'Pending Moderation', value: '2' },
    ],
  },
  finance: {
    title: 'Finance & Accounts Admin Portal',
    subtitle: 'Fee structures, invoices, receipts, dues & refunds',
    moduleKey: 'finance',
    categories: ['Tuition', 'Examination', 'Laboratory', 'Scholarship'],
    kpis: [
      { label: 'Total Collected', value: '₹18.4L' },
      { label: 'Pending Dues', value: '₹2.1L' },
      { label: 'Receipts Issued', value: '812' },
      { label: 'Scholarships', value: '46' },
    ],
  },
  hr: {
    title: 'HR & Payroll Admin Portal',
    subtitle: 'Employees, attendance, leave approvals & salary slips',
    moduleKey: 'hr',
    categories: ['Payroll', 'Leave', 'Recruitment'],
    kpis: [
      { label: 'Total Staff', value: '64' },
      { label: 'Present Today', value: '61' },
      { label: 'Pending Leaves', value: '3' },
      { label: 'Payroll Status', value: 'Processed' },
    ],
  },
  library: {
    title: 'Library Admin Portal',
    subtitle: 'Book catalogue, circulation, issue/return & fines',
    moduleKey: 'library',
    categories: ['Physics', 'Botany', 'Chemistry', 'Literature', 'Commerce'],
    kpis: [
      { label: 'Total Volumes', value: '14,250' },
      { label: 'Issued Books', value: '640' },
      { label: 'Overdue', value: '18' },
      { label: 'Active Members', value: '980' },
    ],
  },
  hostel: {
    title: 'Hostel Admin Portal',
    subtitle: 'Hostel blocks, room allocation, fees & maintenance requests',
    moduleKey: 'hostel',
    categories: ['Accommodation', 'Maintenance', 'Hostel Fee'],
    kpis: [
      { label: 'Total Rooms', value: '48' },
      { label: 'Occupied Beds', value: '86' },
      { label: 'Available Beds', value: '10' },
      { label: 'Open Tickets', value: '2' },
    ],
  },
  transport: {
    title: 'Transport Admin Portal',
    subtitle: 'Bus routes, vehicle schedules & student pass allocation',
    moduleKey: 'transport',
    categories: ['Bus Route', 'Vehicle Maintenance'],
    kpis: [
      { label: 'Active Routes', value: '6' },
      { label: 'Pass Holders', value: '184' },
      { label: 'Vehicles', value: '6' },
      { label: 'On-Time Rate', value: '98%' },
    ],
  },
  iqac: {
    title: 'IQAC Admin Portal',
    subtitle: 'Internal Quality Assurance Cell, AQAR & academic audits',
    moduleKey: 'iqac',
    categories: ['IQAC', 'Academic Audit', 'Minutes'],
    kpis: [
      { label: 'AQAR Criteria', value: '7 / 7' },
      { label: 'Meetings Held', value: '8' },
      { label: 'Audits Completed', value: '12' },
      { label: 'Status', value: 'Active' },
    ],
  },
  naac: {
    title: 'NAAC Admin Portal',
    subtitle: 'Criteria-wise SSR documentation & institutional metrics',
    moduleKey: 'iqac',
    categories: ['NAAC', 'Supporting Docs', 'DVV'],
    kpis: [
      { label: 'Criteria Ready', value: '7' },
      { label: 'Verified Docs', value: '124' },
      { label: 'Pending Review', value: '9' },
      { label: 'Readiness', value: '89%' },
    ],
  },
  cms: {
    title: 'Website CMS Admin Portal',
    subtitle: 'Pages, banners, notices, events, gallery & SEO metadata',
    moduleKey: 'cms',
    categories: ['Website Page', 'Banner', 'SEO'],
    kpis: [
      { label: 'Published Pages', value: '34' },
      { label: 'Active Notices', value: '12' },
      { label: 'Gallery Items', value: '24' },
      { label: 'SEO Health', value: '96%' },
    ],
  },
  parent: {
    title: 'Parent / Guardian Portal',
    subtitle: 'Authorized student attendance, notices, fee status & progress',
    moduleKey: 'examinations',
    categories: ['Attendance', 'Results', 'Fees'],
    kpis: [
      { label: 'Ward Attendance', value: '88%' },
      { label: 'Fee Status', value: 'Paid' },
      { label: 'Latest Grade', value: 'A+' },
      { label: 'Notices', value: '4' },
    ],
  },
};

export function AdditionalPortalDashboard({ portalType }: { portalType: string }) {
  const config = PORTAL_CONFIGS[portalType] || PORTAL_CONFIGS.admission;
  const [activeTab, setActiveTab] = useState<'overview' | 'records'>('overview');

  const navItems: SidebarNavItem[] = [
    {
      label: 'Portal Overview',
      icon: <LayoutDashboard className="w-4 h-4" />,
      active: activeTab === 'overview',
      onClick: () => setActiveTab('overview'),
    },
    {
      label: 'Manage Records',
      icon: <FileCheck2 className="w-4 h-4" />,
      active: activeTab === 'records',
      onClick: () => setActiveTab('records'),
    },
    { label: 'Admission Admin', to: '/portal/admission', icon: <UserCheck className="w-4 h-4" /> },
    { label: 'Exam Admin', to: '/portal/examination', icon: <Award className="w-4 h-4" /> },
    { label: 'Finance Admin', to: '/portal/finance', icon: <CreditCard className="w-4 h-4" /> },
    { label: 'HR Admin', to: '/portal/hr', icon: <Users className="w-4 h-4" /> },
    { label: 'Library Admin', to: '/portal/library', icon: <BookOpen className="w-4 h-4" /> },
    { label: 'Hostel Admin', to: '/portal/hostel', icon: <Home className="w-4 h-4" /> },
    { label: 'Transport Admin', to: '/portal/transport', icon: <Bus className="w-4 h-4" /> },
    { label: 'IQAC / NAAC', to: '/portal/iqac', icon: <ShieldCheck className="w-4 h-4" /> },
  ];

  return (
    <DashboardLayout title={config.title} subtitle={config.subtitle} navItems={navItems}>
      <div className="space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {config.kpis.map((k) => (
            <div
              key={k.label}
              className="bg-white dark:bg-[#173C5A] rounded-2xl p-5 border border-slate-200 dark:border-white/10"
            >
              <p className="text-xs text-slate-500 dark:text-slate-300">{k.label}</p>
              <p className="text-2xl font-extrabold mt-2">{k.value}</p>
            </div>
          ))}
        </div>

        <ErpModuleWorkspace
          moduleTitle={`${config.title} — Records`}
          description="Development mock data with full search, filter, sort, pagination, and CRUD modal."
          initialRecords={MOCK_MODULE_RECORDS[config.moduleKey] || MOCK_MODULE_RECORDS.admissions}
          categories={config.categories}
        />
      </div>
    </DashboardLayout>
  );
}
