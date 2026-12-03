import { useState } from 'react';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatMad, SERVICES_CATALOG, type ServiceCategoryGroup } from '../data/catalog';
import { ServiceVisual } from './BrandMark';
import { GoldTextReveal } from './GoldTextReveal';

export function ServicesSection({ showAllByDefault = false }: { showAllByDefault?: boolean }) {
  const { lang, t, isRtl, openServiceDetail, openBooking, navigate } = useApp();
  const [filter, setFilter] = useState<'all' | ServiceCategoryGroup>('all');
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const filtered =
    filter === 'all'
      ? SERVICES_CATALOG
      : SERVICES_CATALOG.filter((s) => s.categoryGroup === filter);

  const displayed = showAllByDefault ? filtered : filtered.slice(0, 6);

  return (
    <section id="services-section" className="bg-[#FAF9F6] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#E5DFD3] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#9E7822]">
              {t.sections.servicesKicker}
            </p>
            <GoldTextReveal
              text={t.sections.servicesTitle}
              tone="light"
              className="mt-2 font-serif text-3xl font-semibold text-[#0A0A0A] sm:text-4xl"
            />
            <p className="mt-3 text-base text-[#525252]">{t.sections.servicesSubtitle}</p>
          </div>

          {/* Interactive Filter Controls */}
          <div className="flex flex-wrap items-center gap-1 border border-[#E2DDD2] bg-white p-1">
            {(
              [
                { key: 'all', label: t.sections.allCategories },
                { key: 'weddings', label: t.sections.catWeddings },
                { key: 'corporate', label: t.sections.catCorporate },
                { key: 'private', label: t.sections.catPrivate },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={`cursor-pointer px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  filter === tab.key
                    ? 'bg-[#0A0A0A] text-[#FAF9F6]'
                    : 'text-[#525252] hover:text-[#0A0A0A]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Service Cards Grid */}
        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {displayed.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col border border-[#E5DFD3] bg-white transition-colors hover:border-[#C9A24D]"
            >
              <button
                type="button"
                onClick={() => openServiceDetail(service.id)}
                className="cursor-pointer text-start focus:outline-none"
              >
                <ServiceVisual service={service} />
              </button>

              <div className="flex flex-1 flex-col p-6">
                {/* Zero-pill unboxed metadata line */}
                <div className="flex items-center gap-2 text-xs text-[#737373]">
                  <span className="font-mono font-medium text-[#9E7822]">{service.indexLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{service.motifLabel[lang]}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    {t.sections.startingFrom} {formatMad(service.startingPriceMad, lang)}
                  </span>
                </div>

                <h3 className="mt-2.5 font-serif text-2xl font-semibold text-[#0A0A0A]">
                  {service.title[lang]}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#525252]">
                  {service.tagline[lang]}
                </p>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#EFECE4] pt-4">
                  <button
                    type="button"
                    onClick={() => openServiceDetail(service.id)}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#0A0A0A] transition-colors hover:text-[#9E7822] whitespace-nowrap shrink-0"
                  >
                    <span>{t.sections.viewDetails}</span>
                    <ArrowIcon className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => openBooking({ serviceId: service.id, packageTier: 'prestige' })}
                    className="cursor-pointer bg-[#0A0A0A] px-4 py-2 text-xs font-semibold text-[#FAF9F6] transition-colors hover:bg-[#C9A24D] hover:text-[#0A0A0A] whitespace-nowrap shrink-0"
                  >
                    {t.sections.bookService}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {!showAllByDefault && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => navigate('services')}
              className="inline-flex cursor-pointer items-center gap-2 border border-[#0A0A0A] bg-transparent px-6 py-3 text-sm font-semibold text-[#0A0A0A] transition-colors hover:bg-[#0A0A0A] hover:text-white whitespace-nowrap shrink-0"
            >
              <span>
                {lang === 'fr'
                  ? 'Voir les 10 services complets'
                  : lang === 'ar'
                    ? 'عرض جميع الخدمات العشر'
                    : 'View All 10 Event Services'}
              </span>
              <ArrowIcon className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
