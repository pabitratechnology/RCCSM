import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Bell,
  BookOpen,
  FlaskConical,
  GraduationCap,
  Users,
} from 'lucide-react';
import {
  MOCK_DEPARTMENTS,
  MOCK_FACULTY,
  MOCK_NOTICES,
} from '../../data/mockData';
import { PageHero } from '../../components/website/PageHero';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

const CURRICULUM_TABS = [
  {
    key: 'MAJOR',
    label: 'Major / Honours Papers',
    items: [
      { code: 'MJ-101', title: 'Core Foundation & Principles', sem: 'Semester I', credits: 4 },
      { code: 'MJ-201', title: 'Intermediate Theory & Methods', sem: 'Semester II', credits: 4 },
      { code: 'MJ-301', title: 'Advanced Analytical Studies', sem: 'Semester III', credits: 4 },
      { code: 'MJ-501', title: 'Specialization & Project Work', sem: 'Semester V', credits: 6 },
    ],
  },
  {
    key: 'MINOR',
    label: 'Minor & Generic Electives',
    items: [
      { code: 'MN-101', title: 'Interdisciplinary Minor Track I', sem: 'Semester I', credits: 4 },
      { code: 'GE-201', title: 'Generic Elective — Applied Concepts', sem: 'Semester II', credits: 4 },
    ],
  },
  {
    key: 'SKILL',
    label: 'AEC / SEC & Practicals',
    items: [
      { code: 'SEC-101', title: 'Skill Enhancement & Lab Techniques', sem: 'Semester I', credits: 2 },
      { code: 'AEC-201', title: 'Academic Writing & Communication', sem: 'Semester II', credits: 2 },
    ],
  },
];

export function DepartmentPublicPage() {
  const { slug } = useParams();
  const dept = MOCK_DEPARTMENTS.find((d) => d.slug === slug);
  const [currTab, setCurrTab] = useState('MAJOR');

  useDocumentTitle(
    dept ? `Department of ${dept.name}` : 'Department',
    dept?.description
  );

  if (!dept) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-[#102B46]">Department not found</h2>
        <Link to="/departments" className="inline-flex items-center gap-2 mt-4 text-sm text-[#246B9E] font-semibold">
          <ArrowLeft className="w-4 h-4" /> Back to Departments
        </Link>
      </div>
    );
  }

  const faculty = MOCK_FACULTY.filter((f) => f.departmentSlug === dept.slug);
  const activeCurr = CURRICULUM_TABS.find((t) => t.key === currTab) || CURRICULUM_TABS[0];
  const relatedDepts = MOCK_DEPARTMENTS.filter((d) => d.slug !== dept.slug && d.type === dept.type).slice(0, 3);

  return (
    <div>
      <PageHero
        badge={`${dept.type.replace('_', ' ')} • ${dept.code}`}
        title={`Department of ${dept.name}`}
        subtitle={dept.description}
        breadcrumbLabel={dept.name}
      />

      <div className="max-w-7xl mx-auto px-4 py-12 space-y-10">
        {/* 1. HOD Profile & Department Snapshot */}
        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-gradient-to-br from-[#102B46] to-[#173C5A] text-white rounded-2xl p-7 flex flex-col justify-between border border-[#D4AF70]/30">
            <div className="space-y-3">
              <span className="px-3 py-1 rounded-full bg-[#D4AF70] text-[#102B46] text-[10px] font-extrabold uppercase">
                Head of Department
              </span>
              <h2 className="text-2xl font-extrabold">{dept.hodName}</h2>
              <p className="text-xs text-slate-300 leading-relaxed">
                Leading undergraduate instruction, practical mentoring, internal assessments,
                and academic seminars in the Department of {dept.name}.
              </p>
            </div>
            <Link
              to={`/department/${dept.slug}/dashboard`}
              className="mt-6 inline-flex items-center gap-2 text-xs font-bold text-[#D4AF70] hover:underline"
            >
              Open Department Admin ERP <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="lg:col-span-7 bg-white rounded-2xl p-7 border border-[#E4EAF0] grid grid-cols-2 sm:grid-cols-4 gap-4 items-center">
            {[
              { label: 'Enrolled Students', value: dept.studentsCount, icon: GraduationCap, color: 'text-[#246B9E]' },
              { label: 'Teaching Faculty', value: dept.facultyCount, icon: Users, color: 'text-[#218C8D]' },
              { label: 'Courses & Papers', value: dept.subjectsCount, icon: BookOpen, color: 'text-[#102B46]' },
              { label: 'Labs & Seminars', value: 'Active', icon: FlaskConical, color: 'text-[#D4AF70]' },
            ].map((s) => (
              <div key={s.label} className="p-4 rounded-xl bg-[#F4F7FA] text-center space-y-1.5">
                <s.icon className={`w-6 h-6 mx-auto ${s.color}`} />
                <p className="text-2xl font-extrabold text-[#102B46]">{s.value}</p>
                <p className="text-[11px] font-semibold text-[#718096]">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Curriculum & Subject Structure */}
        <div className="bg-white rounded-2xl p-7 border border-[#E4EAF0] space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-extrabold text-[#102B46]">Curriculum &amp; Paper Structure</h2>
              <p className="text-xs text-[#718096]">Sample NEP-UGCF / CBCS paper structure (configurable per session).</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {CURRICULUM_TABS.map((t) => (
                <button
                  key={t.key}
                  onClick={() => setCurrTab(t.key)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition ${
                    currTab === t.key ? 'bg-[#102B46] text-white' : 'bg-[#F4F7FA] text-[#273746]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {activeCurr.items.map((item) => (
              <div key={item.code} className="p-4 rounded-xl bg-[#F4F7FA] border border-[#E4EAF0] flex items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] font-extrabold text-[#246B9E]">{dept.code}-{item.code} &bull; {item.sem}</span>
                  <p className="text-sm font-bold text-[#102B46] mt-0.5">{item.title}</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-white border border-[#E4EAF0] text-xs font-extrabold text-[#102B46] shrink-0">
                  {item.credits} Cr
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Faculty & Laboratories / Activities */}
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-7 border border-[#E4EAF0] space-y-4">
            <h2 className="text-lg font-extrabold text-[#102B46] flex items-center gap-2">
              <Users className="w-5 h-5 text-[#246B9E]" /> Department Faculty
            </h2>
            {faculty.length > 0 ? (
              <div className="space-y-3">
                {faculty.map((f) => (
                  <Link
                    key={f.id}
                    to={`/faculty-directory/${f.id}`}
                    className="block p-4 rounded-xl bg-[#F4F7FA] hover:border-[#D4AF70] border border-transparent transition"
                  >
                    <div className="flex justify-between items-center">
                      <p className="font-bold text-sm text-[#102B46]">{f.name}</p>
                      <span className="text-[10px] font-bold text-[#218C8D]">{f.experienceYrs} yrs exp</span>
                    </div>
                    <p className="text-xs text-[#718096] mt-0.5">{f.designation} &bull; {f.qualification}</p>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-xs text-[#718096]">Faculty profiles for {dept.name} are managed by the department administrator.</p>
            )}
          </div>

          <div className="bg-white rounded-2xl p-7 border border-[#E4EAF0] space-y-4">
            <h2 className="text-lg font-extrabold text-[#102B46] flex items-center gap-2">
              <Award className="w-5 h-5 text-[#D4AF70]" /> Academic Activities &amp; Facilities
            </h2>
            <div className="space-y-3 text-xs text-[#273746]">
              <div className="p-4 rounded-xl bg-[#F4F7FA]">
                <p className="font-bold text-[#102B46]">Practical &amp; Laboratory Sessions</p>
                <p className="text-[#718096] mt-1">Structured weekly practical batches, lab journals, and hands-on instrument training.</p>
              </div>
              <div className="p-4 rounded-xl bg-[#F4F7FA]">
                <p className="font-bold text-[#102B46]">Student Seminars &amp; Field Projects</p>
                <p className="text-[#718096] mt-1">Departmental wall magazines, paper presentations, and final-year project supervision.</p>
              </div>
            </div>
          </div>
        </div>

        {/* 4. Department Notices & Related Departments */}
        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 bg-white rounded-2xl p-7 border border-[#E4EAF0] space-y-3">
            <h2 className="text-base font-extrabold text-[#102B46] flex items-center gap-2">
              <Bell className="w-4 h-4 text-[#D4AF70]" /> Recent Notices
            </h2>
            {MOCK_NOTICES.slice(0, 3).map((n) => (
              <div key={n.id} className="p-3.5 rounded-xl bg-[#F4F7FA] text-xs">
                <p className="font-bold text-[#102B46]">{n.title}</p>
                <p className="text-[#718096] mt-0.5">{n.date} &bull; {n.scope}</p>
              </div>
            ))}
          </div>

          <div className="lg:col-span-6 bg-white rounded-2xl p-7 border border-[#E4EAF0] space-y-3">
            <h2 className="text-base font-extrabold text-[#102B46]">Related Departments</h2>
            <div className="grid sm:grid-cols-3 gap-3">
              {relatedDepts.map((rd) => (
                <Link
                  key={rd.id}
                  to={`/departments/${rd.slug}`}
                  className="p-4 rounded-xl bg-[#F4F7FA] hover:bg-[#102B46] hover:text-white transition"
                >
                  <p className="text-[10px] font-bold text-[#D4AF70]">{rd.code}</p>
                  <p className="text-xs font-bold mt-1">{rd.name}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
