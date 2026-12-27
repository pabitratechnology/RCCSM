import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, CheckCircle2 } from 'lucide-react';
import { MOCK_COURSES } from '../../data/mockData';
import { PageHero } from '../../components/website/PageHero';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export function CoursesPage() {
  useDocumentTitle('Courses & Programmes', 'B.A., B.Sc., and B.Com. undergraduate degree programmes at RCCSM College of Managements.');

  return (
    <div>
      <PageHero
        badge="Academic Programmes"
        title="Courses, Streams & Curriculum Structure"
        subtitle="Undergraduate degree programmes supporting Major, Minor, Generic Elective, Ability Enhancement (AEC), and Skill Enhancement (SEC) courses under NEP/UGCF & CBCS."
        breadcrumbLabel="Courses"
      />

      <div className="max-w-7xl mx-auto px-4 py-12 space-y-10">
        <div className="grid md:grid-cols-3 gap-6">
          {MOCK_COURSES.map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-2xl p-6 border border-[#E4EAF0] shadow-xs flex flex-col justify-between hover:border-[#D4AF70] transition"
            >
              <div>
                <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-[#246B9E]/10 text-[#246B9E]">
                  {course.code} &bull; {course.durationYears} Years
                </span>
                <h2 className="text-xl font-bold text-[#102B46] mt-3">{course.name}</h2>
                <p className="text-xs text-[#718096] mt-2 leading-relaxed">{course.description}</p>
              </div>
              <div className="pt-5 mt-5 border-t border-[#E4EAF0]">
                <Link
                  to="/admissions"
                  className="text-xs font-bold text-[#218C8D] inline-flex items-center gap-1 hover:underline"
                >
                  Admission Guidelines <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* NEP-UGCF / CBCS Credit Breakdown */}
        <div className="bg-white rounded-2xl p-7 border border-[#E4EAF0] space-y-4">
          <h2 className="text-xl font-extrabold text-[#102B46]">NEP-UGCF &amp; CBCS Course Components</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            {[
              { code: 'DSC / Major', title: 'Core Honours Papers', desc: 'Primary subject specialization across semesters.' },
              { code: 'Minor / GE', title: 'Interdisciplinary Track', desc: 'Complementary subjects from Science, Arts, or Commerce.' },
              { code: 'AEC', title: 'Ability Enhancement', desc: 'English, Odia, and Environmental Studies.' },
              { code: 'SEC / VAC', title: 'Skill & Value Courses', desc: 'Practical computing, communication, and ethics.' },
            ].map((item) => (
              <div key={item.code} className="p-4 rounded-xl bg-[#F4F7FA] border border-[#E4EAF0]">
                <span className="text-[10px] font-extrabold text-[#246B9E]">{item.code}</span>
                <p className="font-bold text-sm text-[#102B46] mt-1">{item.title}</p>
                <p className="text-[#718096] mt-1">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#102B46] text-white rounded-2xl p-8 grid md:grid-cols-2 gap-6 items-center">
          <div>
            <h2 className="text-xl font-bold flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#D4AF70]" /> Academic Framework Highlights
            </h2>
            <ul className="mt-4 space-y-2 text-xs text-slate-200">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF70]" /> Major / Honours &amp; Minor Subject Tracks
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF70]" /> Ability Enhancement (AEC) &amp; Skill Enhancement (SEC)
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF70]" /> Internal Assessments, Practicals &amp; Semester Exams
              </li>
            </ul>
          </div>
          <div className="md:text-right">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#D4AF70] text-[#102B46] font-bold text-sm"
            >
              Contact Admission Desk <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
