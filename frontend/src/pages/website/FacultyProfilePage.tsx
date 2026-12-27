import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Award, BookOpen, Mail } from 'lucide-react';
import { MOCK_FACULTY } from '../../data/mockData';

export function FacultyProfilePage() {
  const { id } = useParams();
  const faculty = MOCK_FACULTY.find((f) => f.id === id) || MOCK_FACULTY[0];

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-6">
      <Link to="/faculty-directory" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#246B9E]">
        <ArrowLeft className="w-4 h-4" /> Back to Faculty Directory
      </Link>

      <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-xs space-y-4">
        <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#218C8D]/10 text-[#218C8D]">
          {faculty.department} &bull; {faculty.employeeCode}
        </span>
        <h1 className="text-3xl font-extrabold text-[#173C5A]">{faculty.name}</h1>
        <p className="text-sm font-semibold text-[#246B9E]">{faculty.designation}</p>
        <div className="grid sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100 text-xs">
          <div className="p-4 rounded-xl bg-[#F4F7FA]">
            <p className="font-bold text-[#173C5A] flex items-center gap-1.5"><Award className="w-4 h-4 text-[#D4AF70]" /> Qualification</p>
            <p className="mt-1 text-slate-600">{faculty.qualification}</p>
          </div>
          <div className="p-4 rounded-xl bg-[#F4F7FA]">
            <p className="font-bold text-[#173C5A] flex items-center gap-1.5"><BookOpen className="w-4 h-4 text-[#218C8D]" /> Specialization</p>
            <p className="mt-1 text-slate-600">{faculty.specialization}</p>
          </div>
          <div className="p-4 rounded-xl bg-[#F4F7FA]">
            <p className="font-bold text-[#173C5A] flex items-center gap-1.5"><Mail className="w-4 h-4 text-[#246B9E]" /> Contact</p>
            <p className="mt-1 text-slate-600">{faculty.email}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
