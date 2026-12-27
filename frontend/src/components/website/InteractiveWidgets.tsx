import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronLeft, ChevronRight, Download, FileText, Quote } from 'lucide-react';
import { useToast } from '../../contexts/ToastContext';

export function StatisticsPanel() {
  const stats = [
    { value: '3', label: 'Undergraduate Streams', sub: 'Arts, Science & Commerce' },
    { value: '12+', label: 'Academic Departments', sub: 'Configurable in ERP' },
    { value: 'NEP / CBCS', label: 'Curriculum Framework', sub: 'Major, Minor & Electives' },
    { value: '100%', label: 'Digital ERP Portals', sub: 'Student, Faculty & Admin' },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((s, i) => (
        <motion.div
          key={s.label}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: i * 0.08 }}
          className="bg-white rounded-2xl p-6 border border-[#E4EAF0] shadow-xs text-center"
        >
          <p className="text-2xl sm:text-3xl font-extrabold text-[#102B46]">{s.value}</p>
          <p className="text-xs font-bold text-[#246B9E] mt-1">{s.label}</p>
          <p className="text-[11px] text-[#718096] mt-0.5">{s.sub}</p>
        </motion.div>
      ))}
    </div>
  );
}

const TESTIMONIALS = [
  {
    quote:
      'The Science laboratories and regular faculty guidance at RCCSM College of Managements helped build a strong foundation for my undergraduate physics studies.',
    name: 'Sample Student Testimonial (Editable)',
    program: 'B.Sc. Physics Honours',
  },
  {
    quote:
      'Access to the central library, NSS activities, and structured semester schedules makes campus life both disciplined and enriching.',
    name: 'Sample Alumni Feedback (Editable)',
    program: 'B.A. Honours Graduate',
  },
  {
    quote:
      'The new digital student portal makes checking notices, attendance, and internal assessment updates simple from any mobile phone.',
    name: 'Sample Commerce Student (Editable)',
    program: 'B.Com. Honours',
  },
];

export function TestimonialCarousel() {
  const [idx, setIdx] = useState(0);
  const current = TESTIMONIALS[idx];

  return (
    <div className="bg-[#102B46] text-white rounded-3xl p-8 sm:p-10 border border-[#D4AF70]/30 relative overflow-hidden">
      <div className="flex items-start justify-between gap-4">
        <Quote className="w-10 h-10 text-[#D4AF70] shrink-0" />
        <div className="flex gap-2">
          <button
            onClick={() => setIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => setIdx((i) => (i + 1) % TESTIMONIALS.length)}
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="mt-4 space-y-3"
        >
          <p className="text-base sm:text-lg font-medium leading-relaxed text-slate-100">
            &ldquo;{current.quote}&rdquo;
          </p>
          <div>
            <p className="text-sm font-bold text-[#D4AF70]">{current.name}</p>
            <p className="text-xs text-slate-300">{current.program}</p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export interface FaqItem {
  q: string;
  a: string;
}

export function FAQAccordion({ items }: { items: FaqItem[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, i) => {
        const isOpen = openIdx === i;
        return (
          <div
            key={item.q}
            className="bg-white rounded-2xl border border-[#E4EAF0] overflow-hidden"
          >
            <button
              onClick={() => setOpenIdx(isOpen ? null : i)}
              className="w-full px-5 py-4 flex items-center justify-between text-left text-sm font-bold text-[#102B46]"
            >
              <span>{item.q}</span>
              <ChevronDown
                className={`w-4 h-4 text-[#246B9E] transition-transform ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-5 pb-4 text-xs text-[#718096] leading-relaxed border-t border-[#E4EAF0] pt-3">
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function Timeline({
  items,
}: {
  items: Array<{ yearOrStep: string; title: string; desc: string }>;
}) {
  return (
    <div className="relative pl-6 border-l-2 border-[#D4AF70]/50 space-y-6">
      {items.map((item) => (
        <div key={item.title} className="relative">
          <span className="w-3.5 h-3.5 rounded-full bg-[#102B46] border-2 border-[#D4AF70] absolute -left-[31px] top-1" />
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#246B9E]">
            {item.yearOrStep}
          </span>
          <h3 className="text-base font-bold text-[#102B46] mt-0.5">{item.title}</h3>
          <p className="text-xs text-[#718096] mt-1 leading-relaxed">{item.desc}</p>
        </div>
      ))}
    </div>
  );
}

export function DownloadCard({
  title,
  category,
  sizeLabel,
}: {
  title: string;
  category: string;
  sizeLabel: string;
}) {
  const { showToast } = useToast();

  return (
    <div className="bg-white rounded-2xl p-5 border border-[#E4EAF0] flex items-center justify-between gap-4 hover:border-[#D4AF70] transition">
      <div className="flex items-center gap-3.5">
        <div className="w-10 h-10 rounded-xl bg-[#F4F7FA] text-[#173C5A] flex items-center justify-center shrink-0">
          <FileText className="w-5 h-5" />
        </div>
        <div>
          <span className="text-[10px] font-bold uppercase text-[#246B9E]">{category}</span>
          <h3 className="text-sm font-bold text-[#102B46]">{title}</h3>
          <p className="text-[11px] text-[#718096]">{sizeLabel} &bull; Placeholder PDF</p>
        </div>
      </div>
      <button
        onClick={() =>
          showToast(`"${title}" is a frontend placeholder until official PDF is uploaded.`, 'info')
        }
        className="p-2.5 rounded-xl bg-[#102B46] hover:bg-[#246B9E] text-[#D4AF70] transition shrink-0"
        title="Download PDF"
      >
        <Download className="w-4 h-4" />
      </button>
    </div>
  );
}
