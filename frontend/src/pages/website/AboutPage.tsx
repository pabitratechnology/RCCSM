import { Award, BookOpen, Compass, ShieldCheck, Users } from 'lucide-react';
import { PageHero } from '../../components/website/PageHero';
import { Timeline } from '../../components/website/InteractiveWidgets';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export function AboutPage() {
  useDocumentTitle('About Us', 'Institutional overview, history, vision, mission, and governance of RCCSM College of Managements.');

  return (
    <div>
      <PageHero
        badge="About the Institution"
        title="RCCSM College of Managements"
        subtitle="Situated at Nayagarh, Nayagarh in Nayagarh district, Odisha, providing accessible undergraduate education across Arts, Science, and Commerce."
        breadcrumbLabel="About Us"
      />

      <div className="max-w-7xl mx-auto px-4 py-12 space-y-10">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-8 border border-[#E4EAF0] space-y-3">
            <h2 className="text-xl font-bold text-[#102B46] flex items-center gap-2">
              <Compass className="w-5 h-5 text-[#218C8D]" /> Vision
            </h2>
            <p className="text-sm text-[#273746] leading-relaxed">
              To nurture intellectually curious, socially responsible, and skill-ready
              graduates by bringing quality higher education to Nayagarh and neighbouring regions
              of Odisha.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 border border-[#E4EAF0] space-y-3">
            <h2 className="text-xl font-bold text-[#102B46] flex items-center gap-2">
              <Award className="w-5 h-5 text-[#D4AF70]" /> Mission
            </h2>
            <p className="text-sm text-[#273746] leading-relaxed">
              To deliver structured NEP/UGCF and CBCS curricula supported by well-equipped
              laboratories, library resources, student mentoring, and transparent academic
              governance.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 border border-[#E4EAF0] space-y-6">
          <h2 className="text-xl font-bold text-[#102B46]">Institutional Milestones</h2>
          <Timeline
            items={[
              { yearOrStep: 'Foundation', title: 'Establishment at Nayagarh, Nayagarh', desc: 'Created to serve undergraduate aspirants across Nayagarh district.' },
              { yearOrStep: 'Expansion', title: 'Science, Arts & Commerce Streams', desc: 'Expanded with dedicated laboratories, library, and 12+ academic departments.' },
              { yearOrStep: 'Modernization', title: 'NEP-UGCF & Digital Campus Portal', desc: 'Integrated academic calendar, digital notice board, and student/faculty portals.' },
            ]}
          />
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          {[
            { icon: Users, title: 'Governance & Administration', desc: 'Managed through the Governing Body, Principal, Academic Council, and Department Heads.' },
            { icon: ShieldCheck, title: 'IQAC & Quality Assurance', desc: 'Continuous academic audit, criteria-wise documentation, and quality enhancement initiatives.' },
            { icon: BookOpen, title: 'Student-Centric Support', desc: 'Dedicated Student Portal, grievance redressal, scholarships, and NSS/cultural engagement.' },
          ].map((item) => (
            <div key={item.title} className="bg-white rounded-2xl p-6 border border-[#E4EAF0]">
              <item.icon className="w-6 h-6 text-[#246B9E] mb-3" />
              <h3 className="font-bold text-base text-[#102B46]">{item.title}</h3>
              <p className="text-xs text-[#718096] mt-2 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Campus Visuals Showcase */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl overflow-hidden border border-[#E4EAF0]">
            <img src="/images/hero-campus.jpg" alt="Illustrative main campus building" loading="lazy" className="w-full h-56 object-cover" />
            <div className="p-5">
              <h3 className="font-bold text-sm text-[#102B46]">Nayagarh Academic Campus</h3>
              <p className="text-xs text-[#718096] mt-1">Spacious classrooms, administrative block, and green surroundings in Nayagarh.</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl overflow-hidden border border-[#E4EAF0]">
            <img src="/images/library-study.jpg" alt="Illustrative college central library" loading="lazy" className="w-full h-56 object-cover" />
            <div className="p-5">
              <h3 className="font-bold text-sm text-[#102B46]">Library &amp; Learning Environment</h3>
              <p className="text-xs text-[#718096] mt-1">Dedicated study hall, textbooks, and reference resources across streams.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
