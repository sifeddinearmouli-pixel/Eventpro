import React, { useEffect, useState } from 'react';
import {
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Maximize2,
  Phone,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  EVENT_IMAGES,
  formatMad,
  GALLERY_ITEMS,
  TESTIMONIALS,
  WHY_CHOOSE_PILLARS,
  type GalleryCategory,
} from '../data/catalog';
import { EventProLogo } from './BrandMark';
import { GoldTextReveal } from './GoldTextReveal';

export function UpcomingEventsSection() {
  const { lang, t, upcomingEvents, openBooking } = useApp();

  return (
    <section id="upcoming-events" className="border-t border-[#E5DFD3] bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#9E7822]">
            {t.sections.eventsKicker}
          </p>
          <GoldTextReveal
            text={t.sections.eventsTitle}
            tone="light"
            className="mt-2 font-serif text-3xl font-semibold text-[#0A0A0A] sm:text-4xl"
          />
          <p className="mt-3 text-base text-[#525252]">{t.sections.eventsSubtitle}</p>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {upcomingEvents.map((evt) => (
            <article
              key={evt.id}
              className="flex flex-col overflow-hidden border border-[#E5DFD3] bg-[#FAF9F6] sm:flex-row"
            >
              <div className="relative h-52 w-full shrink-0 bg-[#111111] sm:h-auto sm:w-52">
                <img
                  src={EVENT_IMAGES[evt.imageKey] ?? EVENT_IMAGES.corporate}
                  alt={evt.title[lang]}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#666666] tabular-nums">
                    <span className="font-mono font-medium text-[#9E7822]">{evt.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{evt.timeLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {evt.capacity} {t.common.guests}
                    </span>
                  </div>

                  <h3 className="mt-2 font-serif text-2xl font-semibold text-[#0A0A0A]">
                    {evt.title[lang]}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#525252]">{evt.venueLabel[lang]}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#525252]">
                    {evt.description[lang]}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#E5DFD3] pt-4">
                  <span className="font-mono text-sm font-semibold text-[#0A0A0A] tabular-nums">
                    {formatMad(evt.ticketOrStartingMad, lang)}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      openBooking({
                        serviceId: evt.category,
                        packageTier: 'prestige',
                        notes: `${evt.title[lang]} (${evt.date})`,
                      })
                    }
                    className="cursor-pointer border border-[#0A0A0A] px-4 py-2 text-xs font-semibold text-[#0A0A0A] transition-colors hover:bg-[#0A0A0A] hover:text-white whitespace-nowrap shrink-0"
                  >
                    {t.sections.inquireEvent}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PopularPackagesSection() {
  const { lang, t, openBooking } = useApp();

  const packages = [
    {
      tier: 'essential' as const,
      name: { fr: 'Essentiel Signature', ar: 'الباقة الأساسية', en: 'Essential Signature' },
      audience: {
        fr: 'Pour célébrations intimes & événements ciblés',
        ar: 'للاحتفالات الحميمية والفعاليات المركزة',
        en: 'For intimate celebrations & focused receptions',
      },
      priceMad: 18000,
      guests: '50 – 100',
      features: [
        { fr: 'Direction artistique & planning complet', ar: 'إشراف فني وجدول زمني متكامل', en: 'Creative direction & full planning' },
        { fr: 'Scénographie table & art floral choisi', ar: 'تنسيق الطاولات والزهور المختارة', en: 'Curated table styling & florals' },
        { fr: 'Régisseur sur site le jour J', ar: 'منسق ميداني طوال يوم الفعالية', en: 'Dedicated on-site producer' },
        { fr: 'Espace client & facture officielle', ar: 'حساب عميل وفاتورة رسمية', en: 'Digital portal & official invoice' },
      ],
      featured: false,
    },
    {
      tier: 'prestige' as const,
      name: { fr: 'Prestige Casablanca', ar: 'بريستيج الدار البيضاء', en: 'Casablanca Prestige' },
      audience: {
        fr: 'Notre formule phare pour mariages & galas corporate',
        ar: 'الباقة الأكثر طلباً للأعراس وحفلات الشركات',
        en: 'Our flagship tier for weddings & corporate galas',
      },
      priceMad: 62000,
      guests: '120 – 280',
      features: [
        { fr: 'Scénographie architecturale complète', ar: 'سينوغرافيا معمارية متكاملة', en: 'Full architectural stage & lighting' },
        { fr: 'Sonorisation haute fidélité & DJ / musique', ar: 'هندسة صوتية ودي جي / موسيقى', en: 'Pro sound system & curated music' },
        { fr: 'Hôtesses multilingues & accueil protocolaire', ar: 'مضيفات استقبال متعددات اللغات', en: 'Multilingual protocol hostesses' },
        { fr: 'Reportage photo & coordination traiteur', ar: 'تصوير احترافي وتنسيق الضيافة', en: 'Editorial photography & catering sync' },
      ],
      featured: true,
    },
    {
      tier: 'royal' as const,
      name: { fr: 'Royal & VIP Haute Couture', ar: 'الباقة الملكية وكبار الشخصيات', en: 'Royal & VIP Couture' },
      audience: {
        fr: 'Pour grands galas, sommets & réceptions d’exception',
        ar: 'للقمم الكبرى والسهرات الملكية الاستثنائية',
        en: 'For grand galas, summits & royal-scale estates',
      },
      priceMad: 165000,
      guests: '250 – 600+',
      features: [
        { fr: 'Privatisation palais / domaine partenaire', ar: 'حجز حصري لقصر أو ضيعة شريكة', en: 'Private estate or ballroom allocation' },
        { fr: 'Production 4K, drone & équipe de 20+ experts', ar: 'تصوير 4K ودرون وفريق من 20+ خبيراً', en: '4K cinema + drone & 20+ senior staff' },
        { fr: 'Flotte VIP avec chauffeurs & sécurité', ar: 'أسطول سيارات فاخرة وأمن خاص', en: 'Chauffeured VIP fleet & security' },
        { fr: 'Conciergerie privée dédiée 24/7', ar: 'خدمة كونسيرج خاصة على مدار الساعة', en: '24/7 private concierge desk' },
      ],
      featured: false,
    },
  ];

  return (
    <section className="border-t border-[#E5DFD3] bg-[#FAF9F6] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#9E7822]">
            {t.sections.packagesKicker}
          </p>
          <GoldTextReveal
            text={t.sections.packagesTitle}
            tone="light"
            className="mt-2 font-serif text-3xl font-semibold text-[#0A0A0A] sm:text-4xl"
          />
          <p className="mt-3 text-base text-[#525252]">{t.sections.packagesSubtitle}</p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          {packages.map((pkg) => (
            <div
              key={pkg.tier}
              className={`flex flex-col justify-between border p-8 ${
                pkg.featured
                  ? 'border-[#0A0A0A] bg-[#0A0A0A] text-[#FAF9F6]'
                  : 'border-[#E5DFD3] bg-white text-[#0A0A0A]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className={pkg.featured ? 'text-[#C9A24D]' : 'text-[#737373]'}>
                    {pkg.guests} {t.common.guests}
                  </span>
                  <span className="font-mono uppercase tracking-wider text-[#C9A24D]">
                    {pkg.tier}
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-2xl font-semibold">{pkg.name[lang]}</h3>
                <p className={`mt-2 text-sm ${pkg.featured ? 'text-[#C7C1B5]' : 'text-[#525252]'}`}>
                  {pkg.audience[lang]}
                </p>

                <div className="mt-6 border-y border-current/15 py-5">
                  <div className="text-xs opacity-70">{t.sections.startingFrom}</div>
                  <div className="mt-1 font-mono text-3xl font-semibold tabular-nums text-[#C9A24D]">
                    {formatMad(pkg.priceMad, lang)}
                  </div>
                </div>

                <ul className="mt-6 space-y-3 text-sm">
                  {pkg.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A24D]" />
                      <span className={pkg.featured ? 'text-[#E8E4DC]' : 'text-[#333333]'}>
                        {feat[lang]}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => openBooking({ packageTier: pkg.tier })}
                className={`mt-8 w-full cursor-pointer py-3.5 text-sm font-semibold transition-colors ${
                  pkg.featured
                    ? 'bg-[#C9A24D] text-[#0A0A0A] hover:bg-[#DFBC68]'
                    : 'bg-[#0A0A0A] text-[#FAF9F6] hover:bg-[#C9A24D] hover:text-[#0A0A0A]'
                }`}
              >
                {t.sections.choosePackage}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhyChooseSection() {
  const { lang, t } = useApp();

  return (
    <section id="why-event-pro" className="bg-[#0A0A0A] py-20 text-[#FAF9F6] lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#C9A24D]">
            {t.sections.whyKicker}
          </p>
          <GoldTextReveal
            text={t.sections.whyTitle}
            tone="dark"
            className="mt-2 font-serif text-3xl font-semibold text-white sm:text-4xl"
          />
          <p className="mt-3 text-base text-[#C7C1B5]">{t.sections.whySubtitle}</p>
        </div>

        <div className="mt-12 grid gap-px bg-white/10 md:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_PILLARS.map((pillar) => (
            <div key={pillar.number} className="flex flex-col justify-between bg-[#0E0E0E] p-7">
              <div>
                <div className="flex items-center justify-between text-xs text-[#C9A24D]">
                  <span className="font-mono text-sm">{pillar.number}.</span>
                  <span>{pillar.metric[lang]}</span>
                </div>
                <h3 className="mt-4 font-serif text-2xl font-medium text-white">
                  {pillar.title[lang]}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#B8B2A6]">
                  {pillar.description[lang]}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  const { lang, t } = useApp();

  return (
    <section className="border-t border-[#E5DFD3] bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#9E7822]">
            {t.sections.testimonialsKicker}
          </p>
          <GoldTextReveal
            text={t.sections.testimonialsTitle}
            tone="light"
            className="mt-2 font-serif text-3xl font-semibold text-[#0A0A0A] sm:text-4xl"
          />
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <blockquote
              key={item.id}
              className="flex flex-col justify-between border border-[#E5DFD3] bg-[#FAF9F6] p-7"
            >
              <div>
                <div className="text-xs font-medium text-[#9E7822]">{item.eventLabel[lang]}</div>
                <p className="mt-4 text-sm leading-relaxed text-[#262626]">“{item.quote[lang]}”</p>
              </div>

              <footer className="mt-6 border-t border-[#E5DFD3] pt-4">
                <div className="font-serif text-lg font-semibold text-[#0A0A0A]">{item.name}</div>
                <div className="text-xs text-[#525252]">{item.role[lang]}</div>
                <div className="mt-2 text-xs font-medium text-[#7A5B14]">{item.outcome[lang]}</div>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

export function GallerySection() {
  const { lang, t, openBooking } = useApp();
  const [cat, setCat] = useState<'all' | GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const items = cat === 'all' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((g) => g.category === cat);
  const activeItem = lightboxIndex !== null ? items[lightboxIndex] ?? null : null;

  useEffect(() => {
    setLightboxIndex(null);
  }, [cat]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length,
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, items.length]);

  const aspectByOrientation: Record<'portrait' | 'landscape' | 'wide', string> = {
    portrait: 'aspect-[3/4]',
    landscape: 'aspect-[4/3]',
    wide: 'aspect-[16/10]',
  };

  return (
    <section id="gallery" className="border-t border-[#E5DFD3] bg-[#FAF9F6] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#E5DFD3] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#9E7822]">
              {t.sections.galleryKicker}
            </p>
            <GoldTextReveal
              text={t.sections.galleryTitle}
              tone="light"
              className="mt-2 font-serif text-3xl font-semibold text-[#0A0A0A] sm:text-4xl"
            />
            <p className="mt-3 text-base text-[#525252]">{t.sections.gallerySubtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-1 border border-[#E2DDD2] bg-white p-1">
            {(
              [
                { key: 'all', label: t.sections.allCategories },
                { key: 'weddings', label: t.sections.catWeddings.split('&')[0].trim() },
                { key: 'decorations', label: t.sections.galleryCatDecorations },
                { key: 'soirees', label: t.sections.galleryCatSoirees },
                { key: 'corporate', label: t.sections.galleryCatCorporate },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setCat(tab.key)}
                className={`cursor-pointer px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  cat === tab.key
                    ? 'bg-[#0A0A0A] text-[#FAF9F6]'
                    : 'text-[#525252] hover:text-[#0A0A0A]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Staggered Editorial Masonry Columns */}
        <div className="mt-10 columns-1 gap-6 sm:columns-2 lg:columns-3">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group mb-6 block w-full break-inside-avoid cursor-pointer overflow-hidden border border-[#E5DFD3] bg-white text-start transition-colors hover:border-[#C9A24D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24D]"
            >
              <div className={`relative overflow-hidden bg-[#111111] ${aspectByOrientation[item.orientation]}`}>
                <img
                  src={item.imageUrl}
                  alt={item.title[lang]}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="pointer-events-none absolute end-3 top-3 flex h-8 w-8 items-center justify-center border border-white/25 bg-black/60 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5 text-[#C9A24D]" />
                </span>
              </div>
              <div className="border-t border-[#EFECE4] p-4">
                <div className="flex items-center gap-2 text-xs text-[#737373]">
                  <span className="font-medium text-[#9E7822]">{item.categoryLabel[lang]}</span>
                  <span aria-hidden="true">·</span>
                  <span className="truncate">{item.location}</span>
                </div>
                <div className="mt-1 font-serif text-xl font-semibold text-[#0A0A0A]">
                  {item.title[lang]}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal with Navigation */}
      {activeItem && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl border border-white/15 bg-[#0A0A0A] p-3 sm:p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label={t.common.close}
              className="absolute end-5 top-5 z-10 cursor-pointer border border-white/20 bg-black/75 p-2 text-white hover:text-[#C9A24D]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative flex items-center justify-center bg-black">
              {items.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex - 1 + items.length) % items.length)
                  }
                  aria-label="Previous"
                  className="absolute start-3 z-10 cursor-pointer border border-white/20 bg-black/75 p-2 text-white hover:border-[#C9A24D] hover:text-[#C9A24D]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
              )}

              <img
                src={activeItem.imageUrl}
                alt={activeItem.title[lang]}
                referrerPolicy="no-referrer"
                className="max-h-[72vh] w-full object-contain"
              />

              {items.length > 1 && (
                <button
                  type="button"
                  onClick={() => setLightboxIndex((lightboxIndex + 1) % items.length)}
                  aria-label="Next"
                  className="absolute end-3 z-10 cursor-pointer border border-white/20 bg-black/75 p-2 text-white hover:border-[#C9A24D] hover:text-[#C9A24D]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              )}
            </div>

            <div className="flex flex-col justify-between gap-4 px-2 pb-1 pt-4 text-white sm:flex-row sm:items-center">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#C9A24D]">
                  <span>{activeItem.categoryLabel[lang]}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeItem.location}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    {lightboxIndex + 1}/{items.length}
                  </span>
                </div>
                <div className="mt-1 font-serif text-xl font-semibold">
                  {activeItem.title[lang]}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  const srvId = activeItem.serviceId;
                  setLightboxIndex(null);
                  openBooking({ serviceId: srvId, packageTier: 'prestige' });
                }}
                className="cursor-pointer bg-[#C9A24D] px-4 py-2.5 text-xs font-semibold text-[#0A0A0A] transition-colors hover:bg-[#DFBC68] whitespace-nowrap shrink-0"
              >
                {t.sections.galleryBookSimilar}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export function ContactSection() {
  const { lang, t } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [eventType, setEventType] = useState('wedding');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSending(true);
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, eventType, message }),
      });
      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        throw new Error(data.error || t.common.errorGeneric);
      }
      setSent(true);
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
    } catch (err) {
      setError(err instanceof Error ? err.message : t.common.errorGeneric);
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="border-t border-[#E5DFD3] bg-white py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#9E7822]">
            {t.sections.contactKicker}
          </p>
          <GoldTextReveal
            text={t.sections.contactTitle}
            tone="light"
            className="mt-2 font-serif text-3xl font-semibold text-[#0A0A0A] sm:text-4xl"
          />
          <p className="mt-3 text-base text-[#525252]">{t.sections.contactSubtitle}</p>

          <div className="mt-8 space-y-5 border-t border-[#E5DFD3] pt-6 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B88B32]" />
              <div>
                <div className="font-semibold text-[#0A0A0A]">{t.contact.addressLabel}</div>
                <div className="text-[#525252]">{t.contact.addressVal}</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#B88B32]" />
              <div>
                <div className="font-semibold text-[#0A0A0A]">{t.contact.phoneLabel}</div>
                <div className="font-mono text-[#525252]" dir="ltr">
                  +212 5 22 39 84 10 · concierge@eventpro.ma
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#B88B32]" />
              <div>
                <div className="font-semibold text-[#0A0A0A]">{t.contact.hoursLabel}</div>
                <div className="text-[#525252]">{t.contact.hoursVal}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="border border-[#E5DFD3] bg-[#FAF9F6] p-6 sm:p-8 lg:col-span-7">
          {sent ? (
            <div className="py-10 text-center">
              <Calendar className="mx-auto h-8 w-8 text-[#B88B32]" />
              <h3 className="mt-3 font-serif text-2xl font-semibold text-[#0A0A0A]">
                {t.contact.sentTitle}
              </h3>
              <p className="mt-2 text-sm text-[#525252]">{t.contact.sentDesc}</p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="mt-6 cursor-pointer border border-[#0A0A0A] px-5 py-2.5 text-xs font-semibold text-[#0A0A0A]"
              >
                {lang === 'fr' ? 'Nouveau message' : lang === 'ar' ? 'رسالة جديدة' : 'Send Another'}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="border border-red-300 bg-red-50 px-4 py-2.5 text-xs text-red-800">
                  {error}
                </div>
              )}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#333333]">
                    {t.contact.name}
                  </label>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full border border-[#D8D1C5] bg-white px-3.5 py-2.5 text-sm focus:border-[#0A0A0A] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#333333]">
                    {t.contact.email}
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border border-[#D8D1C5] bg-white px-3.5 py-2.5 text-sm focus:border-[#0A0A0A] focus:outline-none"
                  />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#333333]">
                    {t.contact.phone}
                  </label>
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+212 6 ..."
                    className="w-full border border-[#D8D1C5] bg-white px-3.5 py-2.5 text-sm focus:border-[#0A0A0A] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#333333]">
                    {t.contact.eventType}
                  </label>
                  <select
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    className="w-full border border-[#D8D1C5] bg-white px-3.5 py-2.5 text-sm focus:border-[#0A0A0A] focus:outline-none"
                  >
                    <option value="wedding">Mariage / Wedding</option>
                    <option value="corporate">Entreprise / Corporate</option>
                    <option value="conference">Conférence / Seminar</option>
                    <option value="private">Soirée Privée / Private</option>
                    <option value="luxury_vip">Luxe & VIP</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#333333]">
                  {t.contact.message}
                </label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full border border-[#D8D1C5] bg-white px-3.5 py-2.5 text-sm focus:border-[#0A0A0A] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                disabled={sending}
                className="cursor-pointer bg-[#0A0A0A] px-6 py-3 text-sm font-semibold text-[#FAF9F6] transition-colors hover:bg-[#C9A24D] hover:text-[#0A0A0A] disabled:opacity-50"
              >
                {sending ? t.common.loading : t.contact.sendBtn}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const { t, navigate, openBooking, openAuthModal, adminToken } = useApp();

  return (
    <footer className="no-print border-t border-white/10 bg-[#0A0A0A] py-14 text-[#C7C1B5]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <EventProLogo dark />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A39E93]">
              {t.footer.tagline}
            </p>
            <p className="mt-3 text-xs text-[#C9A24D]">{t.brand.city}</p>
          </div>

          <div className="flex flex-wrap gap-8 text-sm md:col-span-7 md:justify-end">
            <div className="space-y-2.5">
              <div className="text-xs font-semibold uppercase tracking-wider text-white">
                Navigation
              </div>
              <button
                type="button"
                onClick={() => navigate('home')}
                className="block cursor-pointer hover:text-white"
              >
                {t.nav.home}
              </button>
              <button
                type="button"
                onClick={() => navigate('services')}
                className="block cursor-pointer hover:text-white"
              >
                {t.nav.services}
              </button>
              <button
                type="button"
                onClick={() => openBooking()}
                className="block cursor-pointer hover:text-white"
              >
                {t.nav.bookEvent}
              </button>
            </div>

            <div className="space-y-2.5">
              <div className="text-xs font-semibold uppercase tracking-wider text-white">
                Portals
              </div>
              <button
                type="button"
                onClick={() => openAuthModal('login')}
                className="block cursor-pointer hover:text-white"
              >
                {t.nav.login}
              </button>
              <button
                type="button"
                onClick={() => openAuthModal('register')}
                className="block cursor-pointer hover:text-white"
              >
                {t.nav.register}
              </button>
              <button
                type="button"
                onClick={() => (adminToken ? navigate('admin') : openAuthModal('admin'))}
                className="block cursor-pointer text-[#C9A24D] hover:underline"
              >
                {t.footer.adminAccess}
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#888278] sm:flex-row">
          <span>{t.footer.rights}</span>
          <span>{t.brand.slogan}</span>
        </div>
      </div>
    </footer>
  );
}
