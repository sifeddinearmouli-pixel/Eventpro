import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  formatMad,
  OPTIONAL_SERVICES_CATALOG,
  SERVICES_CATALOG,
} from '../data/catalog';
import type { OptionalServiceId, PackageTier } from '../types/eventpro';
import { calculatePriceBreakdown } from '../../server/pricing';
import { ServiceVisual } from './BrandMark';

export function ServiceDetailView() {
  const { lang, t, isRtl, selectedServiceId, navigate, openBooking } = useApp();
  const service = SERVICES_CATALOG.find((s) => s.id === selectedServiceId) ?? SERVICES_CATALOG[0];

  const [selectedTier, setSelectedTier] = useState<PackageTier>('prestige');
  const [selectedOptions, setSelectedOptions] = useState<OptionalServiceId[]>(service.recommendedOptions);
  const BackIcon = isRtl ? ArrowRight : ArrowLeft;

  const toggleOption = (optId: OptionalServiceId) => {
    setSelectedOptions((prev) =>
      prev.includes(optId) ? prev.filter((id) => id !== optId) : [...prev, optId],
    );
  };

  const previewBreakdown = useMemo(
    () =>
      calculatePriceBreakdown({
        serviceId: service.id,
        packageTier: selectedTier,
        venueId: 'client_venue',
        guests: 80,
        optionalServices: selectedOptions,
      }),
    [service.id, selectedTier, selectedOptions],
  );

  return (
    <div className="bg-[#FAF9F6] pb-20 pt-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => navigate('services')}
          className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-[#525252] transition-colors hover:text-[#0A0A0A]"
        >
          <BackIcon className="h-4 w-4" />
          <span>{t.serviceDetail.backToServices}</span>
        </button>

        {/* Top Split Header */}
        <div className="mt-8 grid items-stretch gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="h-full overflow-hidden border border-[#E5DFD3] bg-white">
              <ServiceVisual service={service} aspectClass="aspect-[4/3] lg:h-full" />
            </div>
          </div>

          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#737373]">
                <span className="font-mono font-semibold text-[#9E7822]">{service.indexLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{service.motifLabel[lang]}</span>
                <span aria-hidden="true">·</span>
                <span>Casablanca</span>
              </div>

              <h1 className="mt-3 font-serif text-4xl font-semibold text-[#0A0A0A] sm:text-5xl">
                {service.title[lang]}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#404040]">
                {service.description[lang]}
              </p>

              {/* Included Services */}
              <div className="mt-8 border-t border-[#E5DFD3] pt-6">
                <h2 className="font-serif text-xl font-semibold text-[#0A0A0A]">
                  {t.serviceDetail.includedTitle}
                </h2>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {service.includedServices.map((inc, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-[#333333]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#B88B32]" />
                      <span>{inc[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border border-[#E5DFD3] bg-white p-5">
              <div>
                <div className="text-xs text-[#737373]">{t.sections.startingFrom}</div>
                <div className="font-serif text-3xl font-semibold text-[#0A0A0A] tabular-nums">
                  {formatMad(service.startingPriceMad, lang)}
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  openBooking({
                    serviceId: service.id,
                    packageTier: selectedTier,
                    optionalServices: selectedOptions,
                  })
                }
                className="cursor-pointer bg-[#0A0A0A] px-6 py-3.5 text-sm font-semibold text-[#FAF9F6] transition-colors hover:bg-[#C9A24D] hover:text-[#0A0A0A] whitespace-nowrap shrink-0"
              >
                {t.serviceDetail.bookWithConfig}
              </button>
            </div>
          </div>
        </div>

        {/* Packages Selection */}
        <div className="mt-16">
          <h2 className="font-serif text-3xl font-semibold text-[#0A0A0A]">
            {t.serviceDetail.packagesTitle}
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {service.packages.map((pkg) => {
              const active = selectedTier === pkg.tier;
              return (
                <button
                  key={pkg.tier}
                  type="button"
                  onClick={() => setSelectedTier(pkg.tier)}
                  className={`flex cursor-pointer flex-col justify-between border p-6 text-start transition-colors ${
                    active
                      ? 'border-[#0A0A0A] bg-[#0A0A0A] text-[#FAF9F6]'
                      : 'border-[#E5DFD3] bg-white text-[#0A0A0A] hover:border-[#C9A24D]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className={active ? 'text-[#C9A24D]' : 'text-[#737373]'}>
                        {t.serviceDetail.guestsUpTo} {pkg.maxGuests} {t.common.guests}
                      </span>
                      {active && <Check className="h-4 w-4 text-[#C9A24D]" />}
                    </div>
                    <h3 className="mt-2 font-serif text-2xl font-semibold">{pkg.name[lang]}</h3>
                    <div className="mt-2 font-mono text-2xl font-semibold tabular-nums text-[#C9A24D]">
                      {formatMad(pkg.priceMad, lang)}
                    </div>
                    <ul className="mt-5 space-y-2.5 text-sm">
                      {pkg.highlights.map((hl, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A24D]" />
                          <span className={active ? 'text-[#E5E0D5]' : 'text-[#404040]'}>
                            {hl[lang]}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Customization Options Preview */}
        <div className="mt-16 border border-[#E5DFD3] bg-white p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#EFECE4] pb-6 md:flex-row md:items-end">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#0A0A0A]">
                {t.serviceDetail.customizationTitle}
              </h2>
              <p className="mt-1 text-sm text-[#525252]">{t.serviceDetail.customHint}</p>
            </div>
            <div className="text-start md:text-end">
              <div className="text-xs text-[#737373]">
                {t.serviceDetail.selectedEst} (80 {t.common.guests})
              </div>
              <div className="font-mono text-2xl font-semibold text-[#0A0A0A] tabular-nums">
                {formatMad(previewBreakdown.estimatedTotalMad, lang)}
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {OPTIONAL_SERVICES_CATALOG.map((opt) => {
              const checked = selectedOptions.includes(opt.id);
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => toggleOption(opt.id)}
                  className={`flex cursor-pointer items-start justify-between gap-3 border p-4 text-start transition-colors ${
                    checked
                      ? 'border-[#0A0A0A] bg-[#FAF7EF]'
                      : 'border-[#E5DFD3] bg-white hover:border-[#C9A24D]'
                  }`}
                >
                  <div>
                    <div className="text-sm font-semibold text-[#0A0A0A]">{opt.name[lang]}</div>
                    <div className="mt-1 text-xs text-[#666666]">{opt.priceHint[lang]}</div>
                  </div>
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border ${
                      checked
                        ? 'border-[#0A0A0A] bg-[#0A0A0A] text-[#C9A24D]'
                        : 'border-[#CCCCCC] bg-white'
                    }`}
                  >
                    {checked && <Check className="h-3.5 w-3.5" />}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-8 flex justify-end">
            <button
              type="button"
              onClick={() =>
                openBooking({
                  serviceId: service.id,
                  packageTier: selectedTier,
                  optionalServices: selectedOptions,
                })
              }
              className="cursor-pointer bg-[#0A0A0A] px-7 py-3.5 text-sm font-semibold text-[#FAF9F6] transition-colors hover:bg-[#C9A24D] hover:text-[#0A0A0A]"
            >
              {t.serviceDetail.bookWithConfig}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
