import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { PageHero } from '../../components/website/PageHero';
import { FAQAccordion } from '../../components/website/InteractiveWidgets';
import { COLLEGE_INFO } from '../../data/mockData';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { useToast } from '../../contexts/ToastContext';

export function ContactPage() {
  useDocumentTitle('Contact Us', 'Address, phone, office hours, and campus directions for RCCSM College of Managements.');
  const { showToast } = useToast();
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    showToast('Enquiry recorded in frontend preview mode.', 'success');
    setForm({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  return (
    <div className="bg-[#F4F7FA]">
      {/* 1. HERO */}
      <PageHero
        badge="Contact & Location"
        title="Reach RCCSM College of Managements"
        subtitle="For admissions, academic enquiries, or administrative support, connect with our campus office."
        breadcrumbLabel="Contact Us"
      />

      <div className="max-w-[1400px] mx-auto px-4 py-12 space-y-12">
        {/* 2. QUICK CONTACT CARDS */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { icon: MapPin, title: 'Campus Address', value: COLLEGE_INFO.address, border: 'border-t-[#102B46]' },
            { icon: Phone, title: 'Helpline Phone', value: COLLEGE_INFO.phone, border: 'border-t-[#246B9E]' },
            { icon: Mail, title: 'Email (Placeholder)', value: COLLEGE_INFO.email, border: 'border-t-[#218C8D]' },
            { icon: Clock, title: 'Office Hours', value: COLLEGE_INFO.officeHours, border: 'border-t-[#D4AF70]' },
          ].map((c) => (
            <div key={c.title} className={`bg-white rounded-2xl p-6 border border-[#D8E1EB] border-t-4 ${c.border} shadow-xs space-y-2`}>
              <c.icon className="w-5 h-5 text-[#246B9E]" />
              <h2 className="font-bold text-sm text-[#102B46]">{c.title}</h2>
              <p className="text-xs text-[#718096] leading-relaxed">{c.value}</p>
            </div>
          ))}
        </div>

        {/* 3. ENQUIRY FORM & DIRECTIONS */}
        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white rounded-2xl p-8 border border-[#D8E1EB] shadow-xs space-y-4">
            <h2 className="text-xl font-extrabold text-[#102B46]">Send a Message (Frontend Preview)</h2>
            <form onSubmit={handleSubmit} className="space-y-4 text-sm">
              <div className="grid sm:grid-cols-2 gap-4">
                <input required placeholder="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4EAF0]" />
                <input type="email" required placeholder="Email Address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4EAF0]" />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <input type="tel" required placeholder="Phone Number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4EAF0]" />
                <input required placeholder="Subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4EAF0]" />
              </div>
              <textarea required rows={4} placeholder="Your message..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4EAF0]" />
              <button type="submit" className="px-6 py-3 rounded-xl bg-[#102B46] hover:bg-[#246B9E] text-white text-xs font-bold transition">
                Submit Enquiry
              </button>
              {sent && (
                <p className="text-xs font-semibold text-[#218C8D] flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> Recorded in preview mode.
                </p>
              )}
            </form>
          </div>

          <div className="lg:col-span-5 bg-[#102B46] text-white rounded-2xl p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase text-[#D4AF70]">Directions</span>
              <h2 className="text-2xl font-extrabold">Nayagarh Campus, Nayagarh</h2>
              <p className="text-xs text-slate-300 leading-relaxed">
                Nayagarh, Nayagarh, Odisha 752085.
              </p>
              <img src="/images/hero-campus.jpg" alt="Illustrative college campus" className="w-full h-40 object-cover rounded-xl mt-2" />
            </div>
            <a
              href="https://maps.google.com/?q=3MM+X7M+Nayagarh+Nayagarh+Odisha+752085"
              target="_blank"
              rel="noreferrer"
              className="block text-center py-3 px-5 rounded-xl bg-[#D4AF70] text-[#102B46] font-extrabold text-xs hover:bg-[#c59f5e] transition"
            >
              Open in Google Maps
            </a>
          </div>
        </div>

        {/* 4. CAMPUS DESKS DIRECTORY */}
        <div className="bg-white rounded-2xl p-7 border border-[#D8E1EB] space-y-4">
          <h2 className="text-xl font-extrabold text-[#102B46]">Administrative &amp; Support Desks</h2>
          <div className="grid sm:grid-cols-3 gap-4 text-xs">
            {[
              { desk: 'Admission Desk', timing: '10:00 AM – 4:00 PM', note: 'New admissions, verification & merit lists' },
              { desk: 'Examination Cell', timing: '10:30 AM – 4:00 PM', note: 'Internal assessment, hall tickets & forms' },
              { desk: 'Accounts & Scholarship', timing: '10:30 AM – 3:30 PM', note: 'Fee receipts, scholarships & bonafide certs' },
            ].map((d) => (
              <div key={d.desk} className="p-4 rounded-xl bg-[#F4F7FA] border border-[#E4EAF0]">
                <p className="font-bold text-sm text-[#102B46]">{d.desk}</p>
                <p className="text-[#246B9E] font-semibold mt-0.5">{d.timing}</p>
                <p className="text-[#718096] mt-1">{d.note}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 5. FAQS */}
        <div className="space-y-4">
          <h2 className="text-xl font-extrabold text-[#102B46]">Visitor &amp; Contact FAQs</h2>
          <FAQAccordion
            items={[
              { q: 'Can prospective students visit the campus for admission counselling?', a: 'Yes, prospective students and parents are welcome during office hours (Monday – Saturday, 10:00 AM – 4:30 PM).' },
              { q: 'How do existing students request bonafide or transfer certificates?', a: 'Students can submit certificate requests directly through the Student Portal.' },
            ]}
          />
        </div>

        {/* 6. CTA */}
        <div className="bg-gradient-to-r from-[#102B46] to-[#246B9E] text-white rounded-2xl p-7 flex flex-wrap items-center justify-between gap-4">
          <p className="text-base font-bold">Looking for undergraduate admissions 2025–26?</p>
          <Link to="/admissions" className="px-5 py-2.5 rounded-xl bg-[#D4AF70] text-[#102B46] text-xs font-extrabold inline-flex items-center gap-1.5">
            Admission Guidelines <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

