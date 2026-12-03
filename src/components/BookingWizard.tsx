import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CalendarCheck2,
  Check,
  Lock,
  Printer,
  Users,
} from 'lucide-react';
import { calculatePriceBreakdown } from '../../server/pricing';
import { useApp } from '../context/AppContext';
import {
  formatMad,
  OPTIONAL_SERVICES_CATALOG,
  SERVICES_CATALOG,
  TIME_SLOTS_CATALOG,
  VENUES_CATALOG,
} from '../data/catalog';
import type {
  OptionalServiceId,
  PackageTier,
  Reservation,
  ServiceId,
  TimeSlotId,
  VenueId,
} from '../types/eventpro';

function defaultFutureDate(daysAhead = 14): string {
  const d = new Date();
  d.setDate(d.getDate() + daysAhead);
  return d.toISOString().slice(0, 10);
}

export function BookingWizard() {
  const {
    lang,
    t,
    isRtl,
    bookingPrefill,
    customerToken,
    customerUser,
    navigate,
    openAuthModal,
  } = useApp();

  const [step, setStep] = useState<0 | 1 | 2 | 3>(0);

  const [serviceId, setServiceId] = useState<ServiceId>(bookingPrefill?.serviceId ?? 'wedding');
  const [packageTier, setPackageTier] = useState<PackageTier>(
    bookingPrefill?.packageTier ?? 'prestige',
  );
  const [date, setDate] = useState<string>(defaultFutureDate(14));
  const [venueId, setVenueId] = useState<VenueId>(bookingPrefill?.venueId ?? 'anfa_palace');
  const [customAddress, setCustomAddress] = useState('');
  const [timeSlot, setTimeSlot] = useState<TimeSlotId>('evening');
  const [guests, setGuests] = useState<number>(120);
  const [optionalServices, setOptionalServices] = useState<OptionalServiceId[]>(
    (bookingPrefill?.optionalServices as OptionalServiceId[]) ?? ['catering', 'photography', 'decoration'],
  );
  const [budgetMad, setBudgetMad] = useState<string>('');
  const [notes, setNotes] = useState<string>(bookingPrefill?.notes ?? '');

  const [customerName, setCustomerName] = useState(customerUser?.name ?? '');
  const [customerEmail, setCustomerEmail] = useState(customerUser?.email ?? '');
  const [customerPhone, setCustomerPhone] = useState(customerUser?.phone ?? '');

  const [unavailableSlots, setUnavailableSlots] = useState<TimeSlotId[]>([]);
  const [checkingAvail, setCheckingAvail] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedReservation, setConfirmedReservation] = useState<Reservation | null>(null);

  useEffect(() => {
    if (customerUser) {
      setCustomerName((prev) => prev || customerUser.name);
      setCustomerEmail((prev) => prev || customerUser.email);
      setCustomerPhone((prev) => prev || customerUser.phone);
    }
  }, [customerUser]);

  useEffect(() => {
    if (bookingPrefill) {
      if (bookingPrefill.serviceId) setServiceId(bookingPrefill.serviceId);
      if (bookingPrefill.packageTier) setPackageTier(bookingPrefill.packageTier);
      if (bookingPrefill.venueId) setVenueId(bookingPrefill.venueId);
      if (bookingPrefill.optionalServices) {
        setOptionalServices(bookingPrefill.optionalServices as OptionalServiceId[]);
      }
      if (bookingPrefill.notes) setNotes(bookingPrefill.notes);
    }
  }, [bookingPrefill]);

  // Real-time double-booking check against server
  useEffect(() => {
    let active = true;
    const fetchAvailability = async () => {
      setCheckingAvail(true);
      try {
        const res = await fetch(
          `/api/availability?date=${encodeURIComponent(date)}&venueId=${encodeURIComponent(venueId)}`,
        );
        if (res.ok && active) {
          const data = (await res.json()) as { unavailableSlots: TimeSlotId[] };
          setUnavailableSlots(data.unavailableSlots || []);
        }
      } catch {
        // fallback gracefully
      } finally {
        if (active) setCheckingAvail(false);
      }
    };
    if (date && venueId) {
      void fetchAvailability();
    }
    return () => {
      active = false;
    };
  }, [date, venueId]);

  const currentSlotUnavailable = unavailableSlots.includes(timeSlot);

  const selectedService =
    SERVICES_CATALOG.find((s) => s.id === serviceId) ?? SERVICES_CATALOG[0];
  const selectedVenue = VENUES_CATALOG.find((v) => v.id === venueId) ?? VENUES_CATALOG[0];
  const selectedTimeSlotObj =
    TIME_SLOTS_CATALOG.find((ts) => ts.id === timeSlot) ?? TIME_SLOTS_CATALOG[2];

  const pricing = useMemo(
    () =>
      calculatePriceBreakdown({
        serviceId,
        packageTier,
        venueId,
        guests,
        optionalServices,
      }),
    [serviceId, packageTier, venueId, guests, optionalServices],
  );

  const toggleOptional = (id: OptionalServiceId) => {
    setOptionalServices((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleConfirm = async () => {
    setErrorMsg('');
    if (!customerName.trim() || !customerEmail.trim() || !customerPhone.trim()) {
      setErrorMsg(
        lang === 'fr'
          ? 'Veuillez renseigner votre nom, e-mail et téléphone.'
          : lang === 'ar'
            ? 'يرجى إدخال الاسم والبريد الإلكتروني ورقم الهاتف.'
            : 'Please complete your name, email, and phone number.',
      );
      return;
    }

    setSubmitting(true);
    try {
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (customerToken) {
        headers.Authorization = `Bearer ${customerToken}`;
      }

      const res = await fetch('/api/reservations', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          serviceId,
          packageTier,
          date,
          timeSlot,
          venueId,
          customAddress: venueId === 'client_venue' ? customAddress : undefined,
          guests,
          optionalServices,
          budgetMad: Number(budgetMad) || pricing.estimatedTotalMad,
          notes,
          customerName,
          customerEmail,
          customerPhone,
        }),
      });

      const data = (await res.json()) as { reservation?: Reservation; error?: string };
      if (!res.ok || !data.reservation) {
        throw new Error(data.error || t.common.errorGeneric);
      }

      setConfirmedReservation(data.reservation);
      setStep(3);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : t.common.errorGeneric);
    } finally {
      setSubmitting(false);
    }
  };

  const NextIcon = isRtl ? ArrowLeft : ArrowRight;
  const PrevIcon = isRtl ? ArrowRight : ArrowLeft;
  const todayMin = new Date().toISOString().slice(0, 10);

  return (
    <section className="bg-[#FAF9F6] py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Stepper */}
        <div className="border-b border-[#E5DFD3] pb-8">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#9E7822]">
            {t.brand.name} · {t.brand.city}
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold text-[#0A0A0A] sm:text-4xl">
            {t.booking.title}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#525252]">{t.booking.subtitle}</p>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {t.booking.steps.map((label, idx) => {
              const active = step === idx;
              const done = step > idx;
              return (
                <div
                  key={label}
                  className={`flex items-center gap-3 border px-4 py-3 text-xs font-medium ${
                    active
                      ? 'border-[#0A0A0A] bg-[#0A0A0A] text-white'
                      : done
                        ? 'border-[#C9A24D] bg-white text-[#0A0A0A]'
                        : 'border-[#E5DFD3] bg-white text-[#737373]'
                  }`}
                >
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center font-mono text-xs ${
                      active
                        ? 'bg-[#C9A24D] text-[#0A0A0A]'
                        : done
                          ? 'bg-[#0A0A0A] text-[#C9A24D]'
                          : 'bg-[#F1EEE7] text-[#525252]'
                    }`}
                  >
                    {done ? <Check className="h-3.5 w-3.5" /> : `0${idx + 1}`}
                  </span>
                  <span className="truncate">{label}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Main Grid: Form + Dynamic MAD Estimator */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {errorMsg && (
              <div className="mb-6 flex items-start gap-2.5 border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-900">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* STEP 0: Date, Venue, Service & Guests */}
            {step === 0 && (
              <div className="space-y-8 border border-[#E5DFD3] bg-white p-6 sm:p-8">
                {/* Event Type & Package */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#333333]">
                      {t.booking.eventType}
                    </label>
                    <select
                      value={serviceId}
                      onChange={(e) => setServiceId(e.target.value as ServiceId)}
                      className="w-full border border-[#D8D1C5] bg-[#FAF9F6] px-3.5 py-3 text-sm font-medium text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none"
                    >
                      {SERVICES_CATALOG.map((srv) => (
                        <option key={srv.id} value={srv.id}>
                          {srv.indexLabel}. {srv.title[lang]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#333333]">
                      {t.booking.packageTier}
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {selectedService.packages.map((pkg) => (
                        <button
                          key={pkg.tier}
                          type="button"
                          onClick={() => setPackageTier(pkg.tier)}
                          className={`cursor-pointer border px-2.5 py-2.5 text-center transition-colors ${
                            packageTier === pkg.tier
                              ? 'border-[#0A0A0A] bg-[#0A0A0A] text-white'
                              : 'border-[#D8D1C5] bg-white text-[#0A0A0A] hover:border-[#C9A24D]'
                          }`}
                        >
                          <div className="text-xs font-semibold">{pkg.name[lang]}</div>
                          <div className="mt-0.5 font-mono text-[11px] text-[#C9A24D] tabular-nums">
                            {formatMad(pkg.priceMad, lang)}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Date & Guests */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#333333]">
                      {t.booking.eventDate}
                    </label>
                    <input
                      type="date"
                      min={todayMin}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full border border-[#D8D1C5] bg-[#FAF9F6] px-3.5 py-3 font-mono text-sm text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-2 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#333333]">
                      <span>{t.booking.expectedGuests}</span>
                      <span className="inline-flex items-center gap-1 font-mono text-[#9E7822] tabular-nums">
                        <Users className="h-3.5 w-3.5" />
                        {guests}
                      </span>
                    </label>
                    <div className="flex items-center gap-3">
                      <input
                        type="range"
                        min={10}
                        max={800}
                        step={10}
                        value={Math.min(800, guests)}
                        onChange={(e) => setGuests(Number(e.target.value))}
                        className="flex-1 accent-[#0A0A0A]"
                      />
                      <input
                        type="number"
                        min={10}
                        max={2000}
                        value={guests}
                        onChange={(e) => setGuests(Math.max(10, Number(e.target.value) || 10))}
                        className="w-24 border border-[#D8D1C5] bg-[#FAF9F6] px-2.5 py-2 font-mono text-sm tabular-nums focus:border-[#0A0A0A] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Venue Selection */}
                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#333333]">
                    {t.booking.venueLocation}
                  </label>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {VENUES_CATALOG.map((venue) => {
                      const active = venueId === venue.id;
                      return (
                        <button
                          key={venue.id}
                          type="button"
                          onClick={() => setVenueId(venue.id)}
                          className={`flex cursor-pointer flex-col justify-between border p-4 text-start transition-colors ${
                            active
                              ? 'border-[#0A0A0A] bg-[#FAF7EF]'
                              : 'border-[#E5DFD3] bg-white hover:border-[#C9A24D]'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-sm font-semibold text-[#0A0A0A]">
                              {venue.name[lang]}
                            </span>
                            <span className="font-mono text-xs text-[#9E7822] tabular-nums whitespace-nowrap shrink-0">
                              {venue.feeMad > 0 ? formatMad(venue.feeMad, lang) : '0 MAD'}
                            </span>
                          </div>
                          <div className="mt-1.5 text-xs text-[#666666]">
                            {venue.district[lang]} · {venue.capacityLabel} {t.common.guests}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {venueId === 'client_venue' && (
                    <div className="mt-4">
                      <label className="mb-1.5 block text-xs font-medium text-[#333333]">
                        {t.booking.customAddress}
                      </label>
                      <input
                        value={customAddress}
                        onChange={(e) => setCustomAddress(e.target.value)}
                        placeholder={t.booking.customAddressPlaceholder}
                        className="w-full border border-[#D8D1C5] bg-[#FAF9F6] px-3.5 py-2.5 text-sm focus:border-[#0A0A0A] focus:outline-none"
                      />
                    </div>
                  )}
                </div>

                {/* Time Slots with Double-Booking Prevention */}
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <label className="text-xs font-semibold uppercase tracking-wider text-[#333333]">
                      {t.booking.timeSlot}
                    </label>
                    {checkingAvail && (
                      <span className="text-xs text-[#737373]">{t.common.loading}</span>
                    )}
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {TIME_SLOTS_CATALOG.map((slot) => {
                      const blocked = unavailableSlots.includes(slot.id);
                      const active = timeSlot === slot.id;
                      return (
                        <button
                          key={slot.id}
                          type="button"
                          disabled={blocked}
                          onClick={() => setTimeSlot(slot.id)}
                          className={`border p-3.5 text-start transition-colors ${
                            blocked
                              ? 'cursor-not-allowed border-[#E5DFD3] bg-[#F3F1EC] text-[#999999]'
                              : active
                                ? 'cursor-pointer border-[#0A0A0A] bg-[#0A0A0A] text-white'
                                : 'cursor-pointer border-[#D8D1C5] bg-white text-[#0A0A0A] hover:border-[#C9A24D]'
                          }`}
                        >
                          <div className="flex items-center justify-between text-xs font-semibold">
                            <span>{slot.label[lang]}</span>
                            {blocked && (
                              <span className="inline-flex items-center gap-1 text-[11px] text-red-700">
                                <Lock className="h-3 w-3" />
                                {t.booking.slotOccupied}
                              </span>
                            )}
                          </div>
                          <div
                            className={`mt-1 font-mono text-xs tabular-nums ${
                              active ? 'text-[#C9A24D]' : 'text-[#666666]'
                            }`}
                          >
                            {slot.hours}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {currentSlotUnavailable && (
                    <p className="mt-3 text-xs font-medium text-red-700">
                      {t.booking.doubleBookWarning}
                    </p>
                  )}
                </div>

                <div className="flex justify-end border-t border-[#EFECE4] pt-6">
                  <button
                    type="button"
                    disabled={currentSlotUnavailable || !date}
                    onClick={() => {
                      setErrorMsg('');
                      setStep(1);
                    }}
                    className="inline-flex cursor-pointer items-center gap-2 bg-[#0A0A0A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#C9A24D] hover:text-[#0A0A0A] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <span>{t.booking.nextStep}</span>
                    <NextIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 1: Optional Services, Budget & Notes */}
            {step === 1 && (
              <div className="space-y-8 border border-[#E5DFD3] bg-white p-6 sm:p-8">
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-[#0A0A0A]">
                    {t.booking.optionalServicesTitle}
                  </h2>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {OPTIONAL_SERVICES_CATALOG.map((opt) => {
                      const active = optionalServices.includes(opt.id);
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => toggleOptional(opt.id)}
                          className={`flex cursor-pointer items-start justify-between gap-3 border p-4 text-start transition-colors ${
                            active
                              ? 'border-[#0A0A0A] bg-[#FAF7EF]'
                              : 'border-[#E5DFD3] bg-white hover:border-[#C9A24D]'
                          }`}
                        >
                          <div>
                            <div className="text-sm font-semibold text-[#0A0A0A]">
                              {opt.name[lang]}
                            </div>
                            <div className="mt-0.5 text-xs text-[#666666]">
                              {opt.description[lang]}
                            </div>
                            <div className="mt-1.5 font-mono text-xs font-medium text-[#9E7822] tabular-nums">
                              {opt.priceHint[lang]}
                            </div>
                          </div>
                          <span
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border ${
                              active
                                ? 'border-[#0A0A0A] bg-[#0A0A0A] text-[#C9A24D]'
                                : 'border-[#CCCCCC] bg-white'
                            }`}
                          >
                            {active && <Check className="h-3.5 w-3.5" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#333333]">
                      {t.booking.budgetMad}
                    </label>
                    <input
                      type="number"
                      min={5000}
                      step={1000}
                      value={budgetMad}
                      onChange={(e) => setBudgetMad(e.target.value)}
                      placeholder={String(pricing.estimatedTotalMad)}
                      className="w-full border border-[#D8D1C5] bg-[#FAF9F6] px-3.5 py-2.5 font-mono text-sm tabular-nums focus:border-[#0A0A0A] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#333333]">
                    {t.booking.additionalNotes}
                  </label>
                  <textarea
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={t.booking.notesPlaceholder}
                    className="w-full border border-[#D8D1C5] bg-[#FAF9F6] px-3.5 py-2.5 text-sm focus:border-[#0A0A0A] focus:outline-none"
                  />
                </div>

                <div className="flex items-center justify-between border-t border-[#EFECE4] pt-6">
                  <button
                    type="button"
                    onClick={() => setStep(0)}
                    className="inline-flex cursor-pointer items-center gap-2 border border-[#D8D1C5] px-5 py-2.5 text-sm font-medium text-[#0A0A0A] hover:border-[#0A0A0A]"
                  >
                    <PrevIcon className="h-4 w-4" />
                    <span>{t.booking.prevStep}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex cursor-pointer items-center gap-2 bg-[#0A0A0A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#C9A24D] hover:text-[#0A0A0A]"
                  >
                    <span>{t.booking.nextStep}</span>
                    <NextIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: Contact Details & Complete Summary */}
            {step === 2 && (
              <div className="space-y-8 border border-[#E5DFD3] bg-white p-6 sm:p-8">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="font-serif text-2xl font-semibold text-[#0A0A0A]">
                      {t.booking.contactDetailsTitle}
                    </h2>
                    {!customerUser && (
                      <button
                        type="button"
                        onClick={() => openAuthModal('login')}
                        className="cursor-pointer text-xs font-semibold text-[#9E7822] underline underline-offset-4"
                      >
                        {t.nav.login} / {t.nav.register}
                      </button>
                    )}
                  </div>

                  <div className="mt-4 grid gap-4 sm:grid-cols-3">
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-[#333333]">
                        {t.booking.fullName}
                      </label>
                      <input
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full border border-[#D8D1C5] bg-[#FAF9F6] px-3.5 py-2.5 text-sm focus:border-[#0A0A0A] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-[#333333]">
                        {t.booking.email}
                      </label>
                      <input
                        type="email"
                        required
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        className="w-full border border-[#D8D1C5] bg-[#FAF9F6] px-3.5 py-2.5 text-sm focus:border-[#0A0A0A] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-[#333333]">
                        {t.booking.phone}
                      </label>
                      <input
                        required
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="+212 6 ..."
                        className="w-full border border-[#D8D1C5] bg-[#FAF9F6] px-3.5 py-2.5 text-sm focus:border-[#0A0A0A] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Complete Summary */}
                <div className="border-t border-[#EFECE4] pt-6">
                  <h2 className="font-serif text-2xl font-semibold text-[#0A0A0A]">
                    {t.booking.summaryTitle}
                  </h2>

                  <dl className="mt-4 grid gap-4 border border-[#E5DFD3] bg-[#FAF9F6] p-5 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs text-[#737373]">{t.booking.eventType}</dt>
                      <dd className="mt-0.5 font-semibold text-[#0A0A0A]">
                        {selectedService.title[lang]} ({packageTier.toUpperCase()})
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#737373]">{t.booking.eventDate}</dt>
                      <dd className="mt-0.5 font-mono font-semibold text-[#0A0A0A] tabular-nums">
                        {date} · {selectedTimeSlotObj.label[lang]} ({selectedTimeSlotObj.hours})
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#737373]">{t.booking.venueLocation}</dt>
                      <dd className="mt-0.5 font-semibold text-[#0A0A0A]">
                        {selectedVenue.name[lang]}
                        {venueId === 'client_venue' && customAddress ? ` — ${customAddress}` : ''}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#737373]">{t.booking.expectedGuests}</dt>
                      <dd className="mt-0.5 font-mono font-semibold text-[#0A0A0A] tabular-nums">
                        {guests} {t.common.guests}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-xs text-[#737373]">{t.booking.selectedOptions}</dt>
                      <dd className="mt-1 text-[#262626]">
                        {optionalServices.length > 0
                          ? optionalServices
                              .map(
                                (id) =>
                                  OPTIONAL_SERVICES_CATALOG.find((o) => o.id === id)?.name[lang] ?? id,
                              )
                              .join(' · ')
                          : '—'}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="flex items-center justify-between border-t border-[#EFECE4] pt-6">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex cursor-pointer items-center gap-2 border border-[#D8D1C5] px-5 py-2.5 text-sm font-medium text-[#0A0A0A] hover:border-[#0A0A0A]"
                  >
                    <PrevIcon className="h-4 w-4" />
                    <span>{t.booking.prevStep}</span>
                  </button>
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={handleConfirm}
                    className="cursor-pointer bg-[#C9A24D] px-7 py-3.5 text-sm font-semibold text-[#0A0A0A] transition-colors hover:bg-[#DFBC68] disabled:opacity-50"
                  >
                    {submitting ? t.booking.submitting : t.booking.confirmBooking}
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: Confirmation Page with Unique Booking Reference */}
            {step === 3 && confirmedReservation && (
              <div className="border border-[#0A0A0A] bg-white p-8 sm:p-10">
                <div className="flex items-center gap-3 text-[#9E7822]">
                  <CalendarCheck2 className="h-7 w-7" />
                  <span className="text-xs font-semibold uppercase tracking-widest">
                    {t.brand.name} · Casablanca
                  </span>
                </div>
                <h2 className="mt-3 font-serif text-3xl font-semibold text-[#0A0A0A]">
                  {t.booking.confirmedTitle}
                </h2>
                <p className="mt-2 text-sm text-[#525252]">{t.booking.confirmedSubtitle}</p>

                <div className="mt-8 grid gap-4 border border-[#E5DFD3] bg-[#FAF9F6] p-6 sm:grid-cols-3">
                  <div>
                    <div className="text-xs text-[#737373]">{t.booking.bookingRef}</div>
                    <div className="mt-1 font-mono text-xl font-bold text-[#0A0A0A] tabular-nums">
                      {confirmedReservation.reference}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-[#737373]">{t.booking.statusLabel}</div>
                    <div className="mt-1 text-sm font-semibold text-[#9E7822]">
                      {t.statuses[confirmedReservation.status]}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-[#737373]">{t.booking.estimatedTotal}</div>
                    <div className="mt-1 font-mono text-xl font-semibold text-[#0A0A0A] tabular-nums">
                      {formatMad(confirmedReservation.estimatedTotalMad, lang)}
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3 no-print">
                  {customerUser ? (
                    <button
                      type="button"
                      onClick={() => navigate('account')}
                      className="cursor-pointer bg-[#0A0A0A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#C9A24D] hover:text-[#0A0A0A]"
                    >
                      {t.booking.viewDashboard}
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => openAuthModal('register')}
                      className="cursor-pointer bg-[#0A0A0A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#C9A24D] hover:text-[#0A0A0A]"
                    >
                      {t.nav.register} · {t.booking.viewDashboard}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex cursor-pointer items-center gap-2 border border-[#D8D1C5] px-5 py-3 text-sm font-medium text-[#0A0A0A] hover:border-[#0A0A0A]"
                  >
                    <Printer className="h-4 w-4" />
                    <span>{t.booking.printSummary}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setConfirmedReservation(null);
                      setStep(0);
                    }}
                    className="cursor-pointer px-4 py-3 text-sm font-medium text-[#525252] hover:text-[#0A0A0A]"
                  >
                    {t.booking.bookAnother}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Live Dynamic Price Estimator in MAD */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 border border-[#0A0A0A] bg-[#0A0A0A] p-6 text-[#FAF9F6]">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#C9A24D]">
                {t.booking.estimateTitle}
              </p>
              <div className="mt-3 font-serif text-2xl font-medium text-white">
                {selectedService.title[lang]}
              </div>
              <div className="mt-1 text-xs text-[#B8B2A6]">
                {selectedVenue.name[lang]} · {date}
              </div>

              <div className="mt-6 space-y-3 border-t border-white/15 pt-5 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-[#C7C1B5]">
                    {t.booking.packageBase} ({packageTier})
                  </span>
                  <span className="font-mono tabular-nums">
                    {formatMad(pricing.packageBaseMad, lang)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#C7C1B5]">{t.booking.venueFee}</span>
                  <span className="font-mono tabular-nums">
                    {formatMad(pricing.venueFeeMad, lang)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#C7C1B5]">
                    {t.booking.guestLogistics} ({guests})
                  </span>
                  <span className="font-mono tabular-nums">
                    {formatMad(pricing.guestScalingMad, lang)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#C7C1B5]">
                    {t.booking.selectedOptions} ({optionalServices.length})
                  </span>
                  <span className="font-mono tabular-nums">
                    {formatMad(pricing.optionsTotalMad, lang)}
                  </span>
                </div>
              </div>

              <div className="mt-6 border-t border-white/20 pt-5">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm font-medium text-[#C9A24D]">
                    {t.booking.estimatedTotal}
                  </span>
                  <span className="font-mono text-2xl font-bold text-white tabular-nums">
                    {formatMad(pricing.estimatedTotalMad, lang)}
                  </span>
                </div>
                <div className="mt-2 flex items-center justify-between text-xs text-[#B8B2A6]">
                  <span>{t.booking.recommendedDeposit}</span>
                  <span className="font-mono tabular-nums text-[#C9A24D]">
                    {formatMad(pricing.recommendedDepositMad, lang)}
                  </span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
