import React, { useCallback, useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  FileText,
  LogOut,
  MessageSquare,
  PlayCircle,
  XCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  formatMad,
  SERVICES_CATALOG,
  TIME_SLOTS_CATALOG,
  VENUES_CATALOG,
} from '../data/catalog';
import type {
  PaymentRecord,
  Reservation,
  ReservationStatus,
  SupportMessage,
  UserPublic,
} from '../types/eventpro';
import { InvoiceModal } from './InvoiceModal';

function StatusDisplay({ status, label }: { status: ReservationStatus; label: string }) {
  const icon =
    status === 'Confirmed' || status === 'Completed' ? (
      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" />
    ) : status === 'Cancelled' ? (
      <XCircle className="h-3.5 w-3.5 text-red-700" />
    ) : status === 'In Progress' ? (
      <PlayCircle className="h-3.5 w-3.5 text-sky-700" />
    ) : (
      <Clock className="h-3.5 w-3.5 text-amber-700" />
    );

  const colorClass =
    status === 'Confirmed' || status === 'Completed'
      ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
      : status === 'Cancelled'
        ? 'border-red-200 bg-red-50 text-red-900'
        : status === 'In Progress'
          ? 'border-sky-200 bg-sky-50 text-sky-900'
          : 'border-amber-200 bg-amber-50 text-amber-900';

  return (
    <span className={`inline-flex items-center gap-1.5 border px-2.5 py-1 text-xs font-semibold ${colorClass}`}>
      {icon}
      <span>{label}</span>
    </span>
  );
}

export function CustomerDashboard() {
  const {
    lang,
    t,
    customerToken,
    customerUser,
    setCustomerSession,
    logoutCustomer,
    openBooking,
    openAuthModal,
  } = useApp();

  const [tab, setTab] = useState<'reservations' | 'payments' | 'profile' | 'support'>('reservations');
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [supportMessages, setSupportMessages] = useState<SupportMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [invoiceTarget, setInvoiceTarget] = useState<Reservation | null>(null);
  const [cancelTarget, setCancelTarget] = useState<Reservation | null>(null);

  // Profile form
  const [profileName, setProfileName] = useState(customerUser?.name ?? '');
  const [profilePhone, setProfilePhone] = useState(customerUser?.phone ?? '');
  const [profileCompany, setProfileCompany] = useState(customerUser?.company ?? '');
  const [profileCity, setProfileCity] = useState(customerUser?.city ?? 'Casablanca');
  const [profileSaved, setProfileSaved] = useState(false);

  // Support form
  const [supSubject, setSupSubject] = useState('');
  const [supRef, setSupRef] = useState('');
  const [supMessage, setSupMessage] = useState('');
  const [supSent, setSupSent] = useState(false);

  const loadData = useCallback(async () => {
    if (!customerToken) return;
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/reservations/my', {
        headers: { Authorization: `Bearer ${customerToken}` },
      });
      if (!res.ok) throw new Error(t.common.errorGeneric);
      const data = (await res.json()) as {
        reservations: Reservation[];
        payments: PaymentRecord[];
        supportMessages: SupportMessage[];
      };
      setReservations(data.reservations || []);
      setPayments(data.payments || []);
      setSupportMessages(data.supportMessages || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : t.common.errorGeneric);
    } finally {
      setLoading(false);
    }
  }, [customerToken, t.common.errorGeneric]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  useEffect(() => {
    if (customerUser) {
      setProfileName(customerUser.name);
      setProfilePhone(customerUser.phone);
      setProfileCompany(customerUser.company ?? '');
      setProfileCity(customerUser.city ?? 'Casablanca');
    }
  }, [customerUser]);

  if (!customerToken || !customerUser) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="font-serif text-3xl font-semibold text-[#0A0A0A]">{t.customer.title}</h1>
        <p className="mt-2 text-sm text-[#525252]">{t.auth.welcomeBack}</p>
        <button
          type="button"
          onClick={() => openAuthModal('login')}
          className="mt-6 cursor-pointer bg-[#0A0A0A] px-6 py-3 text-sm font-semibold text-white"
        >
          {t.nav.login}
        </button>
      </div>
    );
  }

  const handleConfirmCancel = async () => {
    if (!cancelTarget) return;
    setError('');
    try {
      const res = await fetch(`/api/reservations/${cancelTarget.id}/cancel`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${customerToken}` },
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(data.error || t.common.errorGeneric);
      setCancelTarget(null);
      await loadData();
    } catch (err) {
      setCancelTarget(null);
      setError(err instanceof Error ? err.message : t.common.errorGeneric);
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileSaved(false);
    setError('');
    try {
      const res = await fetch('/api/auth/profile', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${customerToken}`,
        },
        body: JSON.stringify({
          name: profileName,
          phone: profilePhone,
          company: profileCompany,
          city: profileCity,
        }),
      });
      const data = (await res.json()) as { user?: UserPublic; error?: string };
      if (!res.ok || !data.user) throw new Error(data.error || t.common.errorGeneric);
      setCustomerSession(customerToken, data.user);
      setProfileSaved(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : t.common.errorGeneric);
    }
  };

  const handleSendSupport = async (e: React.FormEvent) => {
    e.preventDefault();
    setSupSent(false);
    setError('');
    try {
      const res = await fetch('/api/support', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${customerToken}`,
        },
        body: JSON.stringify({
          subject: supSubject,
          reservationRef: supRef || undefined,
          message: supMessage,
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(data.error || t.common.errorGeneric);
      setSupSubject('');
      setSupRef('');
      setSupMessage('');
      setSupSent(true);
      await loadData();
    } catch (err) {
      setError(err instanceof Error ? err.message : t.common.errorGeneric);
    }
  };

  return (
    <section className="bg-[#FAF9F6] py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E5DFD3] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9E7822]">
              {customerUser.email}
            </p>
            <h1 className="mt-1 font-serif text-3xl font-semibold text-[#0A0A0A] sm:text-4xl">
              {t.customer.title}
            </h1>
            <p className="mt-1 text-sm text-[#525252]">{t.customer.subtitle}</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => openBooking()}
              className="cursor-pointer bg-[#0A0A0A] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#C9A24D] hover:text-[#0A0A0A]"
            >
              {t.customer.newReservation}
            </button>
            <button
              type="button"
              onClick={logoutCustomer}
              className="inline-flex cursor-pointer items-center gap-1.5 border border-[#D8D1C5] bg-white px-4 py-2.5 text-xs font-semibold text-[#0A0A0A] hover:border-[#0A0A0A]"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>{t.nav.logout}</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mt-6 flex flex-wrap gap-1 border-b border-[#E5DFD3]">
          {(
            [
              { id: 'reservations', label: t.customer.tabs.reservations },
              { id: 'payments', label: t.customer.tabs.payments },
              { id: 'profile', label: t.customer.tabs.profile },
              { id: 'support', label: t.customer.tabs.support },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`cursor-pointer border-b-2 px-4 py-3 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                tab === item.id
                  ? 'border-[#0A0A0A] text-[#0A0A0A]'
                  : 'border-transparent text-[#666666] hover:text-[#0A0A0A]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {error && (
          <div className="mt-6 border border-red-300 bg-red-50 px-4 py-3 text-xs text-red-900">
            {error}
          </div>
        )}

        {/* TAB 1: My Reservations */}
        {tab === 'reservations' && (
          <div className="mt-8 space-y-4">
            <p className="text-xs text-[#666666]">{t.customer.cancelPolicyNote}</p>

            {loading ? (
              <div className="border border-[#E5DFD3] bg-white p-10 text-center text-sm text-[#666666]">
                {t.common.loading}
              </div>
            ) : reservations.length === 0 ? (
              <div className="border border-[#E5DFD3] bg-white p-10 text-center">
                <p className="text-sm text-[#525252]">{t.customer.noReservations}</p>
                <button
                  type="button"
                  onClick={() => openBooking()}
                  className="mt-4 cursor-pointer bg-[#0A0A0A] px-5 py-2.5 text-xs font-semibold text-white"
                >
                  {t.customer.newReservation}
                </button>
              </div>
            ) : (
              reservations.map((resItem) => {
                const srv = SERVICES_CATALOG.find((s) => s.id === resItem.serviceId);
                const venue = VENUES_CATALOG.find((v) => v.id === resItem.venueId);
                const slot = TIME_SLOTS_CATALOG.find((ts) => ts.id === resItem.timeSlot);
                const canCancel = resItem.status === 'Pending' || resItem.status === 'Confirmed';

                return (
                  <div
                    key={resItem.id}
                    className="border border-[#E5DFD3] bg-white p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#737373]">
                          <span className="font-mono font-bold text-[#0A0A0A] tabular-nums">
                            {resItem.reference}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">{resItem.date}</span>
                          <span aria-hidden="true">·</span>
                          <span>{slot?.hours}</span>
                        </div>
                        <h3 className="mt-2 font-serif text-2xl font-semibold text-[#0A0A0A]">
                          {srv?.title[lang] ?? resItem.serviceId}
                        </h3>
                        <p className="mt-1 text-sm text-[#525252]">
                          {venue?.name[lang]} · {resItem.guests} {t.common.guests} ·{' '}
                          <span className="uppercase">{resItem.packageTier}</span>
                        </p>
                      </div>

                      <StatusDisplay
                        status={resItem.status}
                        label={t.statuses[resItem.status]}
                      />
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#EFECE4] pt-4">
                      <div className="text-sm">
                        <span className="font-mono font-semibold text-[#0A0A0A] tabular-nums">
                          {formatMad(resItem.estimatedTotalMad, lang)}
                        </span>
                        <span className="mx-2 text-xs text-[#737373]">
                          ({t.customer.paidOf}:{' '}
                          <span className="font-mono tabular-nums">
                            {formatMad(resItem.paidAmountMad, lang)}
                          </span>
                          )
                        </span>
                      </div>

                      <div className="flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => setInvoiceTarget(resItem)}
                          className="inline-flex cursor-pointer items-center gap-1.5 border border-[#D8D1C5] px-3.5 py-2 text-xs font-semibold text-[#0A0A0A] hover:border-[#0A0A0A]"
                        >
                          <FileText className="h-3.5 w-3.5" />
                          <span>{t.customer.viewInvoice}</span>
                        </button>
                        {canCancel && (
                          <button
                            type="button"
                            onClick={() => setCancelTarget(resItem)}
                            className="cursor-pointer border border-red-200 px-3.5 py-2 text-xs font-semibold text-red-800 hover:bg-red-50"
                          >
                            {t.customer.cancelBooking}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* TAB 2: Payment History */}
        {tab === 'payments' && (
          <div className="mt-8 border border-[#E5DFD3] bg-white p-6">
            {payments.length === 0 ? (
              <p className="py-6 text-center text-sm text-[#525252]">{t.customer.noPayments}</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-[#E5DFD3] text-xs uppercase text-[#737373]">
                      <th className="py-3 text-start">Date</th>
                      <th className="py-3 text-start">Reference</th>
                      <th className="py-3 text-start">Description</th>
                      <th className="py-3 text-start">Method</th>
                      <th className="py-3 text-end">{t.common.mad}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFECE4]">
                    {payments.map((pay) => {
                      const resRef =
                        reservations.find((r) => r.id === pay.reservationId)?.reference ??
                        pay.reservationId;
                      return (
                        <tr key={pay.id}>
                          <td className="py-3 font-mono text-xs tabular-nums">
                            {pay.paidAt.slice(0, 10)}
                          </td>
                          <td className="py-3 font-mono text-xs font-semibold tabular-nums">
                            {resRef}
                          </td>
                          <td className="py-3">{pay.label}</td>
                          <td className="py-3 text-[#525252]">{pay.method}</td>
                          <td className="py-3 text-end font-mono font-semibold tabular-nums">
                            {formatMad(pay.amountMad, lang)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: Personal Profile */}
        {tab === 'profile' && (
          <form
            onSubmit={handleSaveProfile}
            className="mt-8 max-w-xl space-y-4 border border-[#E5DFD3] bg-white p-6 sm:p-8"
          >
            {profileSaved && (
              <div className="border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs text-emerald-900">
                {t.customer.profileSaved}
              </div>
            )}
            <div>
              <label className="mb-1 block text-xs font-medium text-[#333333]">
                {t.booking.fullName}
              </label>
              <input
                required
                value={profileName}
                onChange={(e) => setProfileName(e.target.value)}
                className="w-full border border-[#D8D1C5] bg-[#FAF9F6] px-3.5 py-2.5 text-sm focus:border-[#0A0A0A] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-[#333333]">
                {t.booking.phone}
              </label>
              <input
                required
                value={profilePhone}
                onChange={(e) => setProfilePhone(e.target.value)}
                className="w-full border border-[#D8D1C5] bg-[#FAF9F6] px-3.5 py-2.5 text-sm focus:border-[#0A0A0A] focus:outline-none"
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-[#333333]">
                  {t.auth.companyOptional}
                </label>
                <input
                  value={profileCompany}
                  onChange={(e) => setProfileCompany(e.target.value)}
                  className="w-full border border-[#D8D1C5] bg-[#FAF9F6] px-3.5 py-2.5 text-sm focus:border-[#0A0A0A] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-[#333333]">
                  {t.auth.city}
                </label>
                <input
                  value={profileCity}
                  onChange={(e) => setProfileCity(e.target.value)}
                  className="w-full border border-[#D8D1C5] bg-[#FAF9F6] px-3.5 py-2.5 text-sm focus:border-[#0A0A0A] focus:outline-none"
                />
              </div>
            </div>
            <button
              type="submit"
              className="cursor-pointer bg-[#0A0A0A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#C9A24D] hover:text-[#0A0A0A]"
            >
              {t.customer.saveProfile}
            </button>
          </form>
        )}

        {/* TAB 4: Customer Support */}
        {tab === 'support' && (
          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleSendSupport}
              className="space-y-4 border border-[#E5DFD3] bg-white p-6 lg:col-span-5"
            >
              {supSent && (
                <div className="border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs text-emerald-900">
                  {t.customer.supportSent}
                </div>
              )}
              <div>
                <label className="mb-1 block text-xs font-medium text-[#333333]">
                  {t.customer.supportSubject}
                </label>
                <input
                  required
                  value={supSubject}
                  onChange={(e) => setSupSubject(e.target.value)}
                  className="w-full border border-[#D8D1C5] bg-[#FAF9F6] px-3.5 py-2.5 text-sm focus:border-[#0A0A0A] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-[#333333]">
                  {t.customer.supportRelatedRef}
                </label>
                <select
                  value={supRef}
                  onChange={(e) => setSupRef(e.target.value)}
                  className="w-full border border-[#D8D1C5] bg-[#FAF9F6] px-3.5 py-2.5 text-sm focus:border-[#0A0A0A] focus:outline-none"
                >
                  <option value="">—</option>
                  {reservations.map((r) => (
                    <option key={r.id} value={r.reference}>
                      {r.reference} ({r.date})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-[#333333]">
                  {t.customer.supportMessage}
                </label>
                <textarea
                  required
                  rows={4}
                  value={supMessage}
                  onChange={(e) => setSupMessage(e.target.value)}
                  className="w-full border border-[#D8D1C5] bg-[#FAF9F6] px-3.5 py-2.5 text-sm focus:border-[#0A0A0A] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="cursor-pointer bg-[#0A0A0A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#C9A24D] hover:text-[#0A0A0A]"
              >
                {t.customer.sendSupport}
              </button>
            </form>

            <div className="space-y-4 lg:col-span-7">
              {supportMessages.map((msg) => (
                <div key={msg.id} className="border border-[#E5DFD3] bg-white p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#0A0A0A]">
                      <MessageSquare className="h-4 w-4 text-[#9E7822]" />
                      <span>{msg.subject}</span>
                    </div>
                    <span className="font-mono text-xs text-[#737373] tabular-nums">
                      {msg.createdAt.slice(0, 10)} · {msg.status}
                    </span>
                  </div>
                  {msg.reservationRef && (
                    <div className="mt-1 font-mono text-xs text-[#9E7822]">
                      Ref: {msg.reservationRef}
                    </div>
                  )}
                  <p className="mt-2 text-sm text-[#404040]">{msg.message}</p>
                  {msg.reply && (
                    <div className="mt-4 border-t border-[#EFECE4] bg-[#FAF7EF] p-3.5 text-sm">
                      <div className="text-xs font-semibold text-[#9E7822]">
                        {t.customer.adminReplyLabel}
                      </div>
                      <p className="mt-1 text-[#0A0A0A]">{msg.reply}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Invoice Modal */}
      {invoiceTarget && (
        <InvoiceModal reservation={invoiceTarget} onClose={() => setInvoiceTarget(null)} />
      )}

      {/* Cancel Confirmation Modal */}
      {cancelTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={() => setCancelTarget(null)}
        >
          <div
            className="w-full max-w-md border border-[#0A0A0A] bg-white p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-serif text-2xl font-semibold text-[#0A0A0A]">
              {t.customer.cancelConfirmTitle}
            </h3>
            <p className="mt-2 text-sm text-[#525252]">{t.customer.cancelConfirmBody}</p>
            <div className="mt-4 font-mono text-xs text-[#737373]">
              {cancelTarget.reference} · {cancelTarget.date}
            </div>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setCancelTarget(null)}
                className="cursor-pointer border border-[#D8D1C5] px-4 py-2 text-xs font-semibold text-[#0A0A0A]"
              >
                {t.customer.keepBookingBtn}
              </button>
              <button
                type="button"
                onClick={handleConfirmCancel}
                className="cursor-pointer bg-red-700 px-4 py-2 text-xs font-semibold text-white hover:bg-red-800"
              >
                {t.customer.confirmCancelBtn}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
