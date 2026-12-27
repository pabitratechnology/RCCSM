import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bell, Calendar, Search, Users } from 'lucide-react';
import {
  MOCK_DEPARTMENTS,
  MOCK_EVENTS,
  MOCK_FACULTY,
  MOCK_NOTICES,
} from '../../data/mockData';
import { PageHero } from '../../components/website/PageHero';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export function DepartmentsDirectoryPage() {
  useDocumentTitle('Departments', 'Explore Science, Arts, Commerce, and Computer Science departments at RCCSM College of Managements.');
  const [filter, setFilter] = useState('ALL');
  const [query, setQuery] = useState('');

  const list = MOCK_DEPARTMENTS.filter((d) => {
    const matchesType = filter === 'ALL' || d.type === filter;
    const matchesQuery = d.name.toLowerCase().includes(query.toLowerCase());
    return matchesType && matchesQuery;
  });

  return (
    <div>
      <PageHero
        badge="Academic Wings"
        title="All Academic Departments"
        subtitle="Explore our 12+ undergraduate departments across Science, Arts, Commerce, and Computer Applications."
        breadcrumbLabel="Departments"
      />

      <div className="max-w-7xl mx-auto px-4 py-12 space-y-8">
        <div className="bg-white rounded-2xl p-5 border border-[#E4EAF0] flex flex-wrap items-center justify-between gap-4">
          <div className="relative flex-1 min-w-[220px] max-w-sm">
            <Search className="w-4 h-4 text-[#718096] absolute left-3 top-2.5" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search department..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#E4EAF0] text-xs"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {['ALL', 'SCIENCE', 'ARTS', 'COMMERCE', 'COMPUTER_APPLICATIONS'].map((t) => (
              <button
                key={t}
                onClick={() => setFilter(t)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                  filter === t ? 'bg-[#102B46] text-white' : 'bg-[#F4F7FA] text-[#273746]'
                }`}
              >
                {t === 'ALL' ? 'All Streams' : t.replace('_', ' ')}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {list.map((d) => (
            <Link
              key={d.id}
              to={`/departments/${d.slug}`}
              className="bg-white rounded-2xl p-6 border border-[#E4EAF0] border-t-4 border-t-[#246B9E] hover:border-[#D4AF70] shadow-xs hover:shadow-lg transition group flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-center mb-3">
                  <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-[#102B46] text-[#D4AF70]">
                    {d.type.replace('_', ' ')}
                  </span>
                  <span className="text-xs font-mono text-[#718096]">{d.code}</span>
                </div>
                <h2 className="text-lg font-extrabold text-[#102B46] group-hover:text-[#246B9E]">
                  Department of {d.name}
                </h2>
                <p className="text-xs text-[#218C8D] font-semibold mt-1">{d.hodName}</p>
                <p className="text-xs text-[#718096] mt-2 line-clamp-2">{d.description}</p>
              </div>
              <div className="pt-4 mt-4 border-t border-[#E4EAF0] flex items-center justify-between text-xs">
                <span className="text-[#718096]">{d.studentsCount} Students &bull; {d.facultyCount} Faculty</span>
                <span className="font-bold text-[#246B9E] inline-flex items-center gap-1">
                  Explore <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export function FacultyDirectoryPage() {
  useDocumentTitle('Faculty Directory', 'Meet our dedicated lecturers and department heads at RCCSM College of Managements.');
  const [query, setQuery] = useState('');
  const list = MOCK_FACULTY.filter(
    (f) =>
      f.name.toLowerCase().includes(query.toLowerCase()) ||
      f.department.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <PageHero
        badge="Teaching Staff"
        title="Faculty Directory"
        subtitle="Dedicated lecturers and department heads guiding students across Science, Arts, and Commerce."
        breadcrumbLabel="Faculty Directory"
      />
      <div className="max-w-7xl mx-auto px-4 py-12 space-y-8">
        <div className="relative max-w-sm">
          <Search className="w-4 h-4 text-[#718096] absolute left-3 top-2.5" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search faculty or department..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-[#E4EAF0] bg-white text-xs"
          />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {list.map((f) => (
            <Link
              key={f.id}
              to={`/faculty-directory/${f.id}`}
              className="bg-white rounded-2xl p-6 border border-[#E4EAF0] hover:border-[#D4AF70] shadow-xs transition"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-11 h-11 rounded-full bg-[#102B46] text-[#D4AF70] flex items-center justify-center font-bold text-sm">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-bold text-sm text-[#102B46]">{f.name}</h2>
                  <p className="text-xs text-[#218C8D] font-semibold">{f.department}</p>
                </div>
              </div>
              <p className="text-xs text-[#273746]">{f.designation}</p>
              <p className="text-xs text-[#718096] mt-1">{f.qualification} &bull; {f.experienceYrs} yrs exp</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ResultsNoticesPage() {
  useDocumentTitle('Notices & Results Info', 'Official college circulars, academic announcements, and examination updates.');
  const [scope, setScope] = useState('ALL');
  const list = MOCK_NOTICES.filter((n) => scope === 'ALL' || n.scope === scope);

  return (
    <div>
      <PageHero
        badge="Official Notice Board"
        title="Notices, Circulars & Results Information"
        subtitle="Stay updated with college notices, internal assessment schedules, and official university result links."
        breadcrumbLabel="Notices"
      />
      <div className="max-w-5xl mx-auto px-4 py-12 space-y-6">
        <div className="flex flex-wrap gap-2">
          {['ALL', 'PUBLIC', 'EXAMINATION', 'DEPARTMENT', 'COLLEGE_WIDE'].map((s) => (
            <button
              key={s}
              onClick={() => setScope(s)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold ${
                scope === s ? 'bg-[#102B46] text-white' : 'bg-white border border-[#E4EAF0] text-[#273746]'
              }`}
            >
              {s.replace('_', ' ')}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {list.map((n) => (
            <div key={n.id} className="bg-white rounded-2xl p-6 border border-[#E4EAF0] flex items-start gap-4">
              <Bell className="w-5 h-5 text-[#246B9E] shrink-0 mt-1" />
              <div className="flex-1">
                <div className="flex justify-between items-center gap-2">
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded bg-[#102B46] text-[#D4AF70]">
                    {n.scope}
                  </span>
                  <span className="text-xs text-[#718096]">{n.date}</span>
                </div>
                <h2 className="font-bold text-base text-[#102B46] mt-2">{n.title}</h2>
                <p className="text-xs text-[#718096] mt-1">{n.content}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function EventsPage() {
  useDocumentTitle('Events', 'Seminars, cultural fests, and athletic meets at RCCSM College of Managements.');
  return (
    <div>
      <PageHero
        badge="Campus Calendar"
        title="Upcoming & Recent Events"
        subtitle="Academic seminars, science exhibitions, cultural fests, and sports activities."
        breadcrumbLabel="Events"
      />
      <div className="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-3 gap-6">
        {MOCK_EVENTS.map((ev) => (
          <div key={ev.id} className="bg-white rounded-2xl p-6 border border-[#E4EAF0] space-y-3">
            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#D4AF70]/25 text-[#102B46]">
              {ev.category}
            </span>
            <h2 className="font-bold text-lg text-[#102B46]">{ev.title}</h2>
            <p className="text-xs text-[#718096] leading-relaxed">{ev.description}</p>
            <div className="pt-3 border-t border-[#E4EAF0] text-xs text-[#718096] flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#218C8D]" /> {ev.date} &bull; {ev.location}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
