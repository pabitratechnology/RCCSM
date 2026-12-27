import { useState } from 'react';
import { Image } from 'lucide-react';
import { MOCK_GALLERY } from '../../data/mockData';
import { Modal } from '../../components/ui/Modal';

export function GalleryPage() {
  const [cat, setCat] = useState('ALL');
  const [selected, setSelected] = useState<(typeof MOCK_GALLERY)[0] | null>(null);

  const items = MOCK_GALLERY.filter((g) => cat === 'ALL' || g.category === cat);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-8">
      <div className="bg-white rounded-3xl p-8 border border-slate-200 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#218C8D]">Campus Visuals</p>
          <h1 className="text-3xl font-extrabold text-[#173C5A] mt-1">Photo Gallery</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          {['ALL', 'Campus', 'Laboratories', 'Library', 'Student Life', 'NSS'].map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold ${
                cat === c ? 'bg-[#173C5A] text-white' : 'bg-[#F4F7FA] text-[#273746]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => setSelected(item)}
            className="text-left bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-[#246B9E] shadow-xs transition group"
          >
            <div className="h-44 bg-gradient-to-br from-[#173C5A] to-[#218C8D] flex items-center justify-center text-[#D4AF70]">
              <Image className="w-10 h-10 opacity-80 group-hover:scale-110 transition" />
            </div>
            <div className="p-5">
              <span className="text-[11px] font-bold text-[#218C8D]">{item.category}</span>
              <h2 className="font-bold text-base text-[#173C5A] mt-1">{item.title}</h2>
              <p className="text-xs text-slate-500 mt-1">{item.caption}</p>
            </div>
          </button>
        ))}
      </div>

      <Modal
        open={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.title || ''}
        subtitle={selected?.category}
      >
        <div className="space-y-4">
          <div className="h-56 rounded-xl bg-gradient-to-br from-[#173C5A] to-[#246B9E] flex items-center justify-center text-[#D4AF70]">
            <Image className="w-14 h-14" />
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-200">{selected?.caption}</p>
        </div>
      </Modal>
    </div>
  );
}
