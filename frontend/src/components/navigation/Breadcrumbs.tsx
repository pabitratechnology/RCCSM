import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

const SEGMENT_LABELS: Record<string, string> = {
  about: 'About Us',
  history: 'College History',
  'vision-mission': 'Vision & Mission',
  'principal-message': "Principal's Message",
  management: 'Management',
  'governing-body': 'Governing Body',
  administration: 'Administration',
  'academic-council': 'Academic Council',
  courses: 'Courses & Programmes',
  departments: 'Departments',
  'faculty-directory': 'Faculty Directory',
  'academic-calendar': 'Academic Calendar',
  admissions: 'Admissions',
  'admission-guidelines': 'Admission Guidelines',
  eligibility: 'Eligibility Criteria',
  'admission-faqs': 'Admission FAQs',
  'fee-information': 'Fee Information',
  'required-documents': 'Required Documents',
  examination: 'Examination',
  'results-notices': 'Notices & Results Info',
  'syllabus-resources': 'Syllabus & Resources',
  'admit-card': 'Admit Card Info',
  'internal-assessment': 'Internal Assessment',
  infrastructure: 'Infrastructure',
  library: 'Central Library',
  laboratories: 'Laboratories',
  'sports-cultural': 'Sports & Cultural',
  'student-activities': 'Student Activities',
  nss: 'NSS & Outreach',
  gallery: 'Photo Gallery',
  events: 'Events',
  news: 'College News',
  achievements: 'Student Achievements',
  alumni: 'Alumni',
  research: 'Research & Publications',
  iqac: 'IQAC',
  naac: 'NAAC',
  'mandatory-disclosures': 'Mandatory Disclosures',
  downloads: 'Downloads',
  careers: 'Careers',
  contact: 'Contact Us',
};

export function Breadcrumbs({ currentLabel }: { currentLabel?: string }) {
  const { pathname } = useLocation();
  const segments = pathname.split('/').filter(Boolean);

  if (segments.length === 0) return null;

  const crumbs = segments.map((seg, idx) => {
    const to = '/' + segments.slice(0, idx + 1).join('/');
    const isLast = idx === segments.length - 1;
    const label =
      isLast && currentLabel
        ? currentLabel
        : SEGMENT_LABELS[seg] || seg.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    return { to, label, isLast };
  });

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: '/' },
      ...crumbs.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 2,
        name: c.label,
        item: c.to,
      })),
    ],
  };

  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ol className="flex flex-wrap items-center gap-1.5 text-xs text-slate-300">
        <li>
          <Link
            to="/"
            className="inline-flex items-center gap-1 hover:text-[#D4AF70] transition"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
        </li>
        {crumbs.map((c) => (
          <li key={c.to} className="inline-flex items-center gap-1.5">
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            {c.isLast ? (
              <span className="font-bold text-[#D4AF70]" aria-current="page">
                {c.label}
              </span>
            ) : (
              <Link to={c.to} className="hover:text-[#D4AF70] transition">
                {c.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
