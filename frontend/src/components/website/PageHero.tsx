import { motion } from 'framer-motion';
import { Breadcrumbs } from '../navigation/Breadcrumbs';

interface PageHeroProps {
  badge: string;
  title: string;
  subtitle: string;
  breadcrumbLabel?: string;
}

export function PageHero({ badge, title, subtitle, breadcrumbLabel }: PageHeroProps) {
  return (
    <section className="relative bg-gradient-to-br from-[#102B46] via-[#173C5A] to-[#246B9E] text-white overflow-hidden py-12 sm:py-16 px-4">
      <div
        className="absolute -right-20 -top-20 w-72 h-72 rounded-full border border-[#D4AF70]/25 pointer-events-none"
        aria-hidden="true"
      />
      <div className="max-w-7xl mx-auto relative z-10">
        <Breadcrumbs currentLabel={breadcrumbLabel || title} />
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="space-y-3"
        >
          <span className="inline-block px-3 py-1 rounded-full bg-white/10 border border-[#D4AF70]/40 text-[#D4AF70] text-[11px] font-extrabold uppercase tracking-wider">
            {badge}
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">{title}</h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-3xl leading-relaxed">
            {subtitle}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
