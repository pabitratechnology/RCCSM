export function CollegeCrest({ className = 'w-12 h-12' }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="goldGrad" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5DC9B" />
          <stop offset="50%" stopColor="#D4AF70" />
          <stop offset="100%" stopColor="#A8823E" />
        </linearGradient>
        <linearGradient id="navyGrad" x1="12" y1="8" x2="68" y2="72" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#173C5A" />
          <stop offset="100%" stopColor="#0A1E33" />
        </linearGradient>
      </defs>

      {/* Outer Ornamental Ring */}
      <circle cx="40" cy="40" r="37" stroke="url(#goldGrad)" strokeWidth="1.5" strokeOpacity="0.45" strokeDasharray="3 3" />

      {/* Royal Shield */}
      <path
        d="M40 7L67 17.5V37C67 54.5 55.2 66.8 40 73C24.8 66.8 13 54.5 13 37V17.5L40 7Z"
        fill="url(#navyGrad)"
        stroke="url(#goldGrad)"
        strokeWidth="2.5"
      />
      <path
        d="M40 12L62 20.5V36.8C62 51.2 52.4 61.5 40 67C27.6 61.5 18 51.2 18 36.8V20.5L40 12Z"
        stroke="url(#goldGrad)"
        strokeWidth="0.9"
        strokeOpacity="0.5"
      />

      {/* Rising Sun Rays */}
      <path d="M29 29C31.5 24 35.5 21.5 40 21.5C44.5 21.5 48.5 24 51 29" stroke="url(#goldGrad)" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M40 16V18.5M32.5 18L34 20M47.5 18L46 20" stroke="url(#goldGrad)" strokeWidth="1.5" strokeLinecap="round" />

      {/* Graduation Cap */}
      <path d="M25 32L40 25L55 32L40 39L25 32Z" fill="url(#goldGrad)" />
      <path d="M31 35.5V41C31 41 35 43.5 40 43.5C45 43.5 49 41 49 41V35.5" stroke="#FFFFFF" strokeWidth="1.6" strokeLinejoin="round" />

      {/* Open Book */}
      <path
        d="M24 47.5C24 47.5 31 45 40 48.5C49 45 56 47.5 56 47.5V56.5C56 56.5 49 54 40 57.5C31 54 24 56.5 24 56.5V47.5Z"
        fill="#FFFFFF"
        fillOpacity="0.12"
        stroke="url(#goldGrad)"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M40 48.5V57.5" stroke="url(#goldGrad)" strokeWidth="1.5" />

      {/* Laurel Accents */}
      <path d="M18 46C15 52 18 60 24 64" stroke="url(#goldGrad)" strokeWidth="1.4" strokeLinecap="round" strokeOpacity="0.7" />
      <path d="M62 46C65 52 62 60 56 64" stroke="url(#goldGrad)" strokeWidth="1.4" strokeLinecap="round" strokeOpacity="0.7" />
    </svg>
  );
}

export function HeroCurvedDivider() {
  return (
    <svg
      viewBox="0 0 1440 80"
      fill="none"
      preserveAspectRatio="none"
      className="w-full h-10 sm:h-16 block"
      aria-hidden="true"
    >
      <path
        d="M0 40C320 85 680 0 1080 38C1240 53 1360 55 1440 42V80H0V40Z"
        fill="#102B46"
      />
    </svg>
  );
}
