import { useState } from 'react';
import { CalendarHeart, Crown, Sparkles } from 'lucide-react';
import type { ServiceCatalogItem } from '../data/catalog';
import { useApp } from '../context/AppContext';

export function EventProLogo({ dark = false }: { dark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width="28"
        height="28"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1.5"
          y="1.5"
          width="29"
          height="29"
          rx="2"
          stroke="#C9A24D"
          strokeWidth="1.5"
          fill={dark ? '#0A0A0A' : '#111111'}
        />
        <path
          d="M9 10H23M9 16H19M9 22H23"
          stroke="#C9A24D"
          strokeWidth="1.75"
          strokeLinecap="square"
        />
        <circle cx="23" cy="16" r="1.75" fill="#FAF9F6" />
      </svg>
      <span
        className={`font-serif text-xl font-semibold tracking-[0.14em] uppercase ${
          dark ? 'text-white' : 'text-[#0A0A0A]'
        }`}
      >
        EVENT <span className="text-[#B88B32]">PRO</span>
      </span>
    </span>
  );
}

export function ServiceVisual({
  service,
  aspectClass = 'aspect-[4/3]',
}: {
  service: ServiceCatalogItem;
  aspectClass?: string;
}) {
  const { lang } = useApp();
  const [imgError, setImgError] = useState(false);

  if (service.imageUrl && !imgError) {
    return (
      <div className={`relative overflow-hidden bg-[#141414] ${aspectClass}`}>
        <img
          src={service.imageUrl}
          alt={service.title[lang]}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
      </div>
    );
  }

  // Bespoke architectural gold-on-obsidian editorial visual for secondary categories
  const Icon =
    service.categoryGroup === 'weddings'
      ? CalendarHeart
      : service.id === 'luxury_vip'
        ? Crown
        : Sparkles;

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden bg-[#0E0E0E] p-6 text-white ${aspectClass}`}
    >
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
        viewBox="0 0 400 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect x="24" y="24" width="352" height="252" stroke="#C9A24D" strokeWidth="1" />
        <circle cx="200" cy="150" r="88" stroke="#C9A24D" strokeWidth="0.8" />
        <path d="M200 24V276M24 150H376" stroke="#C9A24D" strokeWidth="0.5" strokeDasharray="4 4" />
      </svg>
      <div className="relative z-10 flex items-center justify-between text-xs tracking-widest text-[#C9A24D]">
        <span className="font-mono">{service.indexLabel}</span>
        <span>{service.motifLabel[lang]}</span>
      </div>
      <div className="relative z-10 flex items-end justify-between gap-4">
        <p className="font-serif text-2xl font-medium text-[#FAF9F6]">{service.title[lang]}</p>
        <Icon className="h-5 w-5 shrink-0 text-[#C9A24D]" strokeWidth={1.5} />
      </div>
    </div>
  );
}
