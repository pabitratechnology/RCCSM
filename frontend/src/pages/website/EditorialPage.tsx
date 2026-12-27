import { Link } from 'react-router-dom';
import { ArrowRight, Award, BookOpen, CheckCircle2, FileText, GraduationCap, ShieldCheck } from 'lucide-react';
import { PageHero } from '../../components/website/PageHero';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import {
  DownloadCard,
  FAQAccordion,
  FaqItem,
  StatisticsPanel,
  Timeline,
} from '../../components/website/InteractiveWidgets';

export interface EditorialSection {
  heading: string;
  body: string;
  bullets?: string[];
}

export interface EditorialPageConfig {
  badge: string;
  title: string;
  subtitle: string;
  sections: EditorialSection[];
  timeline?: Array<{ yearOrStep: string; title: string; desc: string }>;
  faqs?: FaqItem[];
  downloads?: Array<{ title: string; category: string; sizeLabel: string }>;
  ctaLabel?: string;
  ctaTo?: string;
}

const DEFAULT_FAQS: FaqItem[] = [
  {
    q: 'How are official academic updates and notices published?',
    a: 'All college notices, calendars, and academic circulars are reviewed by administration and published on the official Notice Board and Student Portal.',
  },
  {
    q: 'Who can students contact for guidance on this section?',
    a: 'Students and parents can reach the college office at 6370584682 (Mon–Sat, 10:00 AM – 4:30 PM) or visit Nayagarh Campus, Nayagarh.',
  },
];

export function EditorialPage({ config }: { config: EditorialPageConfig }) {
  useDocumentTitle(config.title, config.subtitle);

  return (
    <div className="bg-[#F4F7FA]">
      {/* SECTION 1: PAGE HERO + BREADCRUMBS */}
      <PageHero
        badge={config.badge}
        title={config.title}
        subtitle={config.subtitle}
      />

      <div className="max-w-[1400px] mx-auto px-4 py-12 space-y-12">
        {/* SECTION 2: KEY INSTITUTIONAL HIGHLIGHTS */}
        <div className="grid sm:grid-cols-3 gap-5">
          {[
            { icon: GraduationCap, title: 'Undergraduate Focus', desc: 'B.A., B.Sc., and B.Com. programmes under NEP-UGCF & CBCS.', accent: 'border-t-[#102B46]' },
            { icon: BookOpen, title: 'Structured Governance', desc: 'Transparent academic calendar, assessments, and department oversight.', accent: 'border-t-[#246B9E]' },
            { icon: ShieldCheck, title: 'Student Support', desc: 'Dedicated mentoring, library access, and digital ERP portals.', accent: 'border-t-[#D4AF70]' },
          ].map((h) => (
            <div key={h.title} className={`bg-white rounded-2xl p-6 border border-[#D8E1EB] border-t-4 ${h.accent} shadow-xs`}>
              <h.icon className="w-6 h-6 text-[#246B9E] mb-3" />
              <h2 className="font-bold text-base text-[#102B46]">{h.title}</h2>
              <p className="text-xs text-[#718096] mt-1.5 leading-relaxed">{h.desc}</p>
            </div>
          ))}
        </div>

        {/* SECTION 3: EDITORIAL CONTENT CARDS */}
        <div className="grid md:grid-cols-2 gap-6">
          {config.sections.map((sec) => (
            <div
              key={sec.heading}
              className="bg-white rounded-2xl p-7 border border-[#D8E1EB] border-l-4 border-l-[#246B9E] shadow-xs space-y-3"
            >
              <h2 className="text-lg font-bold text-[#102B46] flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#D4AF70]" />
                {sec.heading}
              </h2>
              <p className="text-sm text-[#273746] leading-relaxed">{sec.body}</p>
              {sec.bullets && (
                <ul className="space-y-2 pt-2">
                  {sec.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-xs text-[#4A5A6E]">
                      <CheckCircle2 className="w-4 h-4 text-[#218C8D] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        {/* SECTION 4: TIMELINE OR COLLEGE AT A GLANCE */}
        {config.timeline ? (
          <div className="bg-white rounded-2xl p-8 border border-[#D8E1EB] shadow-xs space-y-6">
            <h2 className="text-xl font-extrabold text-[#102B46]">Milestones &amp; Process</h2>
            <Timeline items={config.timeline} />
          </div>
        ) : (
          <div className="space-y-4">
            <h2 className="text-xl font-extrabold text-[#102B46]">College at a Glance</h2>
            <StatisticsPanel />
          </div>
        )}

        {/* SECTION 5: CAMPUS VISUALS & RESOURCES */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl overflow-hidden border border-[#D8E1EB] shadow-xs">
            <img src="/images/campus-courtyard.jpg" alt="Illustrative college campus courtyard" loading="lazy" className="w-full h-52 object-cover" />
            <div className="p-5 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-sm text-[#102B46]">Nayagarh Academic Campus</h3>
                <p className="text-xs text-[#718096] mt-0.5">Nayagarh, Odisha</p>
              </div>
              <Award className="w-5 h-5 text-[#D4AF70]" />
            </div>
          </div>
          <div className="bg-white rounded-2xl overflow-hidden border border-[#D8E1EB] shadow-xs">
            <img src="/images/science-lab.jpg" alt="Illustrative undergraduate laboratory" loading="lazy" className="w-full h-52 object-cover" />
            <div className="p-5 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-sm text-[#102B46]">Academic &amp; Laboratory Facilities</h3>
                <p className="text-xs text-[#718096] mt-0.5">Practical training &amp; learning resources</p>
              </div>
              <BookOpen className="w-5 h-5 text-[#246B9E]" />
            </div>
          </div>
        </div>

        {/* SECTION 6: DOWNLOADS & FAQS */}
        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="text-xl font-extrabold text-[#102B46]">Related Documents</h2>
            {(config.downloads || [
              { title: `${config.title} — Information Sheet`, category: config.badge, sizeLabel: 'PDF • 380 KB' },
              { title: 'Academic Calendar 2025–26', category: 'Academics', sizeLabel: 'PDF • 420 KB' },
            ]).map((d) => (
              <DownloadCard key={d.title} {...d} />
            ))}
          </div>

          <div className="lg:col-span-6 space-y-4">
            <h2 className="text-xl font-extrabold text-[#102B46]">Frequently Asked Questions</h2>
            <FAQAccordion items={config.faqs || DEFAULT_FAQS} />
          </div>
        </div>

        {/* SECTION 7: ACTION CTA BANNER */}
        <div className="bg-gradient-to-r from-[#102B46] via-[#173C5A] to-[#246B9E] text-white rounded-2xl p-7 flex flex-wrap items-center justify-between gap-4 shadow-md">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#D4AF70]">RCCSM College of Managements</p>
            <p className="text-base font-bold mt-1">
              Need official assistance, admission guidance, or portal access?
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to={config.ctaTo || '/contact'}
              className="px-5 py-2.5 rounded-xl bg-[#D4AF70] hover:bg-[#c59f5e] text-[#102B46] text-xs font-extrabold inline-flex items-center gap-2 transition"
            >
              {config.ctaLabel || 'Contact College Office'} <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/student/login"
              className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs font-bold transition"
            >
              Student Portal
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
