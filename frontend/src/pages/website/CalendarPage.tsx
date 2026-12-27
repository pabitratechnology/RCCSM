import { useState } from 'react';
import { Calendar } from 'lucide-react';

const CALENDAR_ITEMS = [
  { id: '1', term: 'ODD', date: 'Jul 15, 2025', title: 'Induction & Orientation for Sem I', type: 'Academic' },
  { id: '2', term: 'ODD', date: 'Oct 08, 2025', title: 'Internal Assessment — Odd Semesters', type: 'Examination' },
  { id: '3', term: 'ODD', date: 'Dec 04, 2025', title: 'Practical Examinations (Science Wing)', type: 'Practical' },
  { id: '4', term: 'EVEN', date: 'Jan 12, 2026', title: 'Commencement of Even Semester Classes', type: 'Academic' },
  { id: '5', term: 'EVEN', date: 'Feb 18, 2026', title: 'Annual Athletic Meet & Cultural Week', type: 'Co-Curricular' },
  { id: '6', term: 'EVEN', date: 'Apr 20, 2026', title: 'End-Semester University Examinations', type: 'Examination' },
];

export function CalendarPage() {
  const [term, setTerm] = useState('ALL');
  const items = CALENDAR_ITEMS.filter((i) => term === 'ALL' || i.term === term);

  return (
    <div className="max-w-5xl mx-auto px-4 py-12 space-y-6">
      <div className="bg-white rounded-3xl p-8 border border-slate-200 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#218C8D]">2025–2026 Session</p>
          <h1 className="text-3xl font-extrabold text-[#173C5A] mt-1">Academic Calendar</h1>
        </div>
        <div className="flex gap-2">
          {['ALL', 'ODD', 'EVEN'].map((t) => (
            <button
              key={t}
              onClick={() => setTerm(t)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold ${
                term === t ? 'bg-[#173C5A] text-white' : 'bg-[#F4F7FA] text-[#273746]'
              }`}
            >
              {t === 'ALL' ? 'Full Year' : `${t} Semester`}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.id} className="bg-white rounded-2xl p-5 border border-slate-200 flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#173C5A]/10 text-[#173C5A] flex items-center justify-center">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-bold text-sm text-[#173C5A]">{item.title}</h2>
                <p className="text-xs text-slate-500">{item.date} &bull; {item.term} Semester</p>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#218C8D]/10 text-[#218C8D]">
              {item.type}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
