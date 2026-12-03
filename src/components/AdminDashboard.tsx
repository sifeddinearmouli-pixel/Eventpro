import React, { useCallback, useEffect, useState } from 'react';
import {
  CalendarX2,
  CheckCircle2,
  LogOut,
  Plus,
  Search,
  Trash2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  formatMad,
  SERVICES_CATALOG,
  TIME_SLOTS_CATALOG,
  VENUES_CATALOG,
} from '../data/catalog';
import type {
  BlockedSlot,
  ContactInquiry,
  Reservation,
  ReservationStatus,
  ServiceId,
  SupportMessage,
  TimeSlotId,
  UpcomingEventItem,
  VenueId,
} from '../types/eventpro';

interface AdminOverviewData {
  stats: {
    totalReservations: number;
    pendingCount: number;
    confirmedCount: number;
    totalRevenueMad: number;
    collectedRevenueMad: number;
    openSupportCount: number;
    newInquiriesCount: number;
    registeredCustomers: number;
  };
  reservations: Reservation[];
  blockedSlots: BlockedSlot[];
  supportMessages: SupportMessage[];
  inquiries: ContactInquiry[];
  upcomingEvents: UpcomingEventItem[];
}

export function AdminDashboard() {
  const { lang, t, adminToken, logoutAdmin, openAuthModal, refreshPublicCatalog } = useApp();
  const [data, setData] = useState<AdminOverviewData | null>(null);
  const [tab, setTab] = useState<'reservations' | 'availability' | 'inquiries' | 'events'>(
    'reservations',
  );
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | ReservationStatus>('all');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  // Payment / Notes drawer state
  const [activeResId, setActiveResId] = useState<string | null>(null);
  const [payAmount, setPayAmount] = useState('');
  const [payMethod, setPayMethod] = useState('Virement Bancaire');
  const [noteDraft, setNoteDraft] = useState('');

  // Block Slot form
  const [blkDate, setBlkDate] = useState(new Date().toISOString().slice(0, 10));
  const [blkVenue, setBlkVenue] = useState<VenueId>('anfa_palace');
  const [blkSlot, setBlkSlot] = useState<TimeSlotId>('evening');
  const [blkReason, setBlkReason] = useState('');

  // Support replies
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});

  // New Upcoming Event form
  const [evtTitle, setEvtTitle] = useState('');
  const [evtCategory, setEvtCategory] = useState<ServiceId>('corporate');
  const [evtDate, setEvtDate] = useState(new Date().toISOString().slice(0, 10));
  const [evtTime, setEvtTime] = useState('19:30 — 23:30');
  const [evtVenue, setEvtVenue] = useState('Pavillon Anfa Palace, Casablanca');
  const [evtPrice, setEvtPrice] = useState('1800');
  const [evtDesc, setEvtDesc] = useState('');

  const loadOverview = useCallback(async () => {
    if (!adminToken) return;
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/admin/overview', {
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      if (!res.ok) throw new Error(t.common.errorGeneric);
      const json = (await res.json()) as AdminOverviewData;
      setData(json);
    } catch (err) {
      setError(err instanceof Error ? err.message : t.common.errorGeneric);
    } finally {
      setLoading(false);
    }
  }, [adminToken, t.common.errorGeneric]);

  useEffect(() => {
    void loadOverview();
  }, [loadOverview]);

  if (!adminToken) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="font-serif text-3xl font-semibold text-[#0A0A0A]">{t.admin.title}</h1>
        <p className="mt-2 text-sm text-[#525252]">{t.auth.adminPortal}</p>
        <button
          type="button"
          onClick={() => openAuthModal('admin')}
          className="mt-6 cursor-pointer bg-[#0A0A0A] px-6 py-3 text-sm font-semibold text-[#C9A24D]"
        >
          {t.auth.adminLoginBtn}
        </button>
      </div>
    );
  }

  const updateReservation = async (
    id: string,
    payload: {
      status?: ReservationStatus;
      adminNotes?: string;
      addPaymentMad?: number;
      paymentMethod?: string;
    },
  ) => {
    setError('');
    try {
      const res = await fetch(`/api/admin/reservations/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(json.error || t.common.errorGeneric);
      await loadOverview();
    } catch (err) {
      setError(err instanceof Error ? err.message : t.common.errorGeneric);
    }
  };

  const handleBlockSlot = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch('/api/admin/blocked-slots', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({
          date: blkDate,
          venueId: blkVenue,
          timeSlot: blkSlot,
          reason: blkReason,
        }),
      });
      if (!res.ok) throw new Error(t.common.errorGeneric);
      setBlkReason('');
      await loadOverview();
    } catch (err) {
      setError(err instanceof Error ? err.message : t.common.errorGeneric);
    }
  };

  const handleUnblockSlot = async (id: string) => {
    await fetch(`/api/admin/blocked-slots/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    await loadOverview();
  };

  const handleReplySupport = async (id: string) => {
    const reply = replyDrafts[id]?.trim();
    if (!reply) return;
    await fetch(`/api/admin/support/${id}/reply`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ reply }),
    });
    setReplyDrafts((prev) => ({ ...prev, [id]: '' }));
    await loadOverview();
  };

  const handleInquiryStatus = async (id: string, status: 'New' | 'Contacted' | 'Closed') => {
    await fetch(`/api/admin/inquiries/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ status }),
    });
    await loadOverview();
  };

  const handleCreateEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch('/api/admin/events', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({
        titleFr: evtTitle,
        category: evtCategory,
        date: evtDate,
        timeLabel: evtTime,
        venueLabel: evtVenue,
        ticketOrStartingMad: Number(evtPrice) || 1500,
        descriptionFr: evtDesc,
      }),
    });
    setEvtTitle('');
    setEvtDesc('');
    await Promise.all([loadOverview(), refreshPublicCatalog()]);
  };

  const handleDeleteEvent = async (id: string) => {
    await fetch(`/api/admin/events/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    await Promise.all([loadOverview(), refreshPublicCatalog()]);
  };

  const filteredReservations = (data?.reservations ?? []).filter((r) => {
    const matchesStatus = statusFilter === 'all' || r.status === statusFilter;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      r.reference.toLowerCase().includes(q) ||
      r.customerName.toLowerCase().includes(q) ||
      r.customerEmail.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  return (
    <section className="bg-[#FAF9F6] py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E5DFD3] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9E7822]">
              {t.brand.name} · Casablanca Admin
            </p>
            <h1 className="mt-1 font-serif text-3xl font-semibold text-[#0A0A0A] sm:text-4xl">
              {t.admin.title}
            </h1>
            <p className="mt-1 text-sm text-[#525252]">{t.admin.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={logoutAdmin}
            className="inline-flex cursor-pointer items-center gap-1.5 border border-[#0A0A0A] bg-white px-4 py-2.5 text-xs font-semibold text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>{t.nav.logout}</span>
          </button>
        </div>

        {/* KPI Statistics Row */}
        {data && (
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="border border-[#E5DFD3] bg-white p-5">
              <div className="text-xs text-[#737373]">{t.admin.stats.totalReservations}</div>
              <div className="mt-2 font-mono text-3xl font-semibold text-[#0A0A0A] tabular-nums">
                {data.stats.totalReservations}
              </div>
            </div>
            <div className="border border-[#E5DFD3] bg-white p-5">
              <div className="text-xs text-[#737373]">{t.admin.stats.pipelineRevenue}</div>
              <div className="mt-2 font-mono text-2xl font-semibold text-[#0A0A0A] tabular-nums">
                {formatMad(data.stats.totalRevenueMad, lang)}
              </div>
            </div>
            <div className="border border-[#E5DFD3] bg-white p-5">
              <div className="text-xs text-[#737373]">{t.admin.stats.collectedRevenue}</div>
              <div className="mt-2 font-mono text-2xl font-semibold text-[#9E7822] tabular-nums">
                {formatMad(data.stats.collectedRevenueMad, lang)}
              </div>
            </div>
            <div className="border border-[#0A0A0A] bg-[#0A0A0A] p-5 text-white">
              <div className="text-xs text-[#C7C1B5]">{t.admin.stats.pendingApprovals}</div>
              <div className="mt-2 font-mono text-3xl font-semibold text-[#C9A24D] tabular-nums">
                {data.stats.pendingCount}
              </div>
            </div>
          </div>
        )}

        {/* Admin Tabs */}
        <div className="mt-8 flex flex-wrap gap-1 border-b border-[#E5DFD3]">
          {(
            [
              { id: 'reservations', label: t.admin.tabs.reservations },
              { id: 'availability', label: t.admin.tabs.availability },
              { id: 'inquiries', label: t.admin.tabs.inquiries },
              { id: 'events', label: t.admin.tabs.events },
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

        {loading && !data ? (
          <div className="mt-8 border border-[#E5DFD3] bg-white p-10 text-center text-sm text-[#666666]">
            {t.common.loading}
          </div>
        ) : (
          data && (
            <>
              {/* TAB 1: Reservations */}
              {tab === 'reservations' && (
                <div className="mt-6 space-y-5">
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <div className="relative flex-1">
                      <Search className="pointer-events-none absolute start-3 top-3 h-4 w-4 text-[#737373]" />
                      <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder={t.admin.searchPlaceholder}
                        className="w-full border border-[#D8D1C5] bg-white py-2.5 pe-4 ps-9 text-sm focus:border-[#0A0A0A] focus:outline-none"
                      />
                    </div>
                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value as 'all' | ReservationStatus)}
                      className="border border-[#D8D1C5] bg-white px-3.5 py-2.5 text-sm focus:border-[#0A0A0A] focus:outline-none"
                    >
                      <option value="all">{t.admin.allStatuses}</option>
                      {(['Pending', 'Confirmed', 'In Progress', 'Completed', 'Cancelled'] as const).map(
                        (st) => (
                          <option key={st} value={st}>
                            {t.statuses[st]}
                          </option>
                        ),
                      )}
                    </select>
                  </div>

                  <div className="space-y-3">
                    {filteredReservations.map((r) => {
                      const srv = SERVICES_CATALOG.find((s) => s.id === r.serviceId);
                      const venue = VENUES_CATALOG.find((v) => v.id === r.venueId);
                      const slot = TIME_SLOTS_CATALOG.find((ts) => ts.id === r.timeSlot);
                      const expanded = activeResId === r.id;

                      return (
                        <div key={r.id} className="border border-[#E5DFD3] bg-white p-5">
                          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                            <div>
                              <div className="flex flex-wrap items-center gap-2 text-xs text-[#737373]">
                                <span className="font-mono font-bold text-[#0A0A0A] tabular-nums">
                                  {r.reference}
                                </span>
                                <span aria-hidden="true">·</span>
                                <span className="font-mono tabular-nums">{r.date}</span>
                                <span aria-hidden="true">·</span>
                                <span>{slot?.hours}</span>
                                <span aria-hidden="true">·</span>
                                <span>
                                  {r.guests} {t.common.guests}
                                </span>
                              </div>
                              <div className="mt-1.5 font-serif text-xl font-semibold text-[#0A0A0A]">
                                {r.customerName} — {srv?.title[lang]}
                              </div>
                              <div className="mt-0.5 text-xs text-[#525252]">
                                {r.customerEmail} · {r.customerPhone} · {venue?.name[lang]}
                              </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-3">
                              <div className="text-end">
                                <div className="font-mono text-sm font-bold text-[#0A0A0A] tabular-nums">
                                  {formatMad(r.estimatedTotalMad, lang)}
                                </div>
                                <div className="font-mono text-xs text-[#9E7822] tabular-nums">
                                  Paid: {formatMad(r.paidAmountMad, lang)}
                                </div>
                              </div>

                              <select
                                value={r.status}
                                onChange={(e) =>
                                  void updateReservation(r.id, {
                                    status: e.target.value as ReservationStatus,
                                  })
                                }
                                className="border border-[#0A0A0A] bg-[#FAF9F6] px-3 py-2 text-xs font-semibold text-[#0A0A0A]"
                              >
                                {(
                                  ['Pending', 'Confirmed', 'In Progress', 'Completed', 'Cancelled'] as const
                                ).map((st) => (
                                  <option key={st} value={st}>
                                    {t.statuses[st]}
                                  </option>
                                ))}
                              </select>

                              <button
                                type="button"
                                onClick={() => {
                                  if (expanded) {
                                    setActiveResId(null);
                                  } else {
                                    setActiveResId(r.id);
                                    setNoteDraft(r.adminNotes ?? '');
                                    setPayAmount('');
                                  }
                                }}
                                className="cursor-pointer border border-[#D8D1C5] px-3 py-2 text-xs font-semibold text-[#0A0A0A] hover:border-[#0A0A0A]"
                              >
                                {expanded ? t.common.close : 'Manage'}
                              </button>
                            </div>
                          </div>

                          {expanded && (
                            <div className="mt-5 grid gap-6 border-t border-[#EFECE4] pt-5 md:grid-cols-2">
                              <div className="space-y-3">
                                <div className="text-xs font-semibold uppercase text-[#333333]">
                                  {t.admin.recordPayment}
                                </div>
                                <div className="flex gap-2">
                                  <input
                                    type="number"
                                    min={100}
                                    placeholder={t.admin.paymentAmount}
                                    value={payAmount}
                                    onChange={(e) => setPayAmount(e.target.value)}
                                    className="w-36 border border-[#D8D1C5] px-3 py-2 font-mono text-xs"
                                  />
                                  <input
                                    value={payMethod}
                                    onChange={(e) => setPayMethod(e.target.value)}
                                    placeholder={t.admin.paymentMethod}
                                    className="flex-1 border border-[#D8D1C5] px-3 py-2 text-xs"
                                  />
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const amt = Number(payAmount);
                                      if (amt > 0) {
                                        void updateReservation(r.id, {
                                          addPaymentMad: amt,
                                          paymentMethod: payMethod,
                                        });
                                        setPayAmount('');
                                      }
                                    }}
                                    className="cursor-pointer bg-[#0A0A0A] px-3.5 py-2 text-xs font-semibold text-white"
                                  >
                                    {t.admin.addPaymentBtn}
                                  </button>
                                </div>
                                {r.notes && (
                                  <p className="text-xs text-[#525252]">Client note: {r.notes}</p>
                                )}
                              </div>

                              <div className="space-y-2">
                                <div className="text-xs font-semibold uppercase text-[#333333]">
                                  {t.admin.internalNotes}
                                </div>
                                <div className="flex gap-2">
                                  <input
                                    value={noteDraft}
                                    onChange={(e) => setNoteDraft(e.target.value)}
                                    className="flex-1 border border-[#D8D1C5] px-3 py-2 text-xs"
                                  />
                                  <button
                                    type="button"
                                    onClick={() =>
                                      void updateReservation(r.id, { adminNotes: noteDraft })
                                    }
                                    className="cursor-pointer border border-[#0A0A0A] px-3.5 py-2 text-xs font-semibold text-[#0A0A0A]"
                                  >
                                    {t.admin.saveNotes}
                                  </button>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* TAB 2: Availability & Blocked Slots */}
              {tab === 'availability' && (
                <div className="mt-6 grid gap-8 lg:grid-cols-12">
                  <form
                    onSubmit={handleBlockSlot}
                    className="space-y-4 border border-[#E5DFD3] bg-white p-6 lg:col-span-5"
                  >
                    <h3 className="font-serif text-xl font-semibold text-[#0A0A0A]">
                      {t.admin.blockSlotTitle}
                    </h3>
                    <div>
                      <label className="mb-1 block text-xs font-medium">{t.booking.eventDate}</label>
                      <input
                        type="date"
                        required
                        value={blkDate}
                        onChange={(e) => setBlkDate(e.target.value)}
                        className="w-full border border-[#D8D1C5] px-3 py-2 font-mono text-sm"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium">
                        {t.booking.venueLocation}
                      </label>
                      <select
                        value={blkVenue}
                        onChange={(e) => setBlkVenue(e.target.value as VenueId)}
                        className="w-full border border-[#D8D1C5] px-3 py-2 text-sm"
                      >
                        {VENUES_CATALOG.filter((v) => v.id !== 'client_venue').map((v) => (
                          <option key={v.id} value={v.id}>
                            {v.name[lang]}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium">{t.booking.timeSlot}</label>
                      <select
                        value={blkSlot}
                        onChange={(e) => setBlkSlot(e.target.value as TimeSlotId)}
                        className="w-full border border-[#D8D1C5] px-3 py-2 text-sm"
                      >
                        {TIME_SLOTS_CATALOG.map((ts) => (
                          <option key={ts.id} value={ts.id}>
                            {ts.label[lang]} ({ts.hours})
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium">{t.admin.blockReason}</label>
                      <input
                        required
                        value={blkReason}
                        onChange={(e) => setBlkReason(e.target.value)}
                        className="w-full border border-[#D8D1C5] px-3 py-2 text-sm"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full cursor-pointer bg-[#0A0A0A] py-2.5 text-xs font-semibold text-white"
                    >
                      {t.admin.blockBtn}
                    </button>
                  </form>

                  <div className="space-y-3 lg:col-span-7">
                    {data.blockedSlots.map((blk) => {
                      const venue = VENUES_CATALOG.find((v) => v.id === blk.venueId);
                      const slot = TIME_SLOTS_CATALOG.find((ts) => ts.id === blk.timeSlot);
                      return (
                        <div
                          key={blk.id}
                          className="flex items-center justify-between gap-4 border border-[#E5DFD3] bg-white p-4"
                        >
                          <div className="flex items-start gap-3">
                            <CalendarX2 className="mt-0.5 h-4 w-4 text-[#9E7822]" />
                            <div>
                              <div className="font-mono text-xs font-semibold text-[#0A0A0A] tabular-nums">
                                {blk.date} · {slot?.hours}
                              </div>
                              <div className="text-sm font-medium">{venue?.name[lang]}</div>
                              <div className="text-xs text-[#525252]">{blk.reason}</div>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => void handleUnblockSlot(blk.id)}
                            className="cursor-pointer border border-[#D8D1C5] px-3 py-1.5 text-xs font-semibold text-[#0A0A0A] hover:border-red-600 hover:text-red-700"
                          >
                            {t.admin.unblockBtn}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* TAB 3: Support & Contact Inquiries */}
              {tab === 'inquiries' && (
                <div className="mt-6 grid gap-8 lg:grid-cols-2">
                  <div className="space-y-4">
                    <h3 className="font-serif text-xl font-semibold text-[#0A0A0A]">
                      {t.customer.tabs.support} ({data.supportMessages.length})
                    </h3>
                    {data.supportMessages.map((msg) => (
                      <div key={msg.id} className="border border-[#E5DFD3] bg-white p-5">
                        <div className="flex justify-between text-xs text-[#737373]">
                          <span>
                            {msg.userName} · {msg.userEmail}
                          </span>
                          <span className="font-semibold text-[#0A0A0A]">{msg.status}</span>
                        </div>
                        <div className="mt-1 font-semibold text-[#0A0A0A]">{msg.subject}</div>
                        <p className="mt-2 text-sm text-[#404040]">{msg.message}</p>
                        {msg.reply ? (
                          <div className="mt-3 bg-[#FAF7EF] p-3 text-xs text-[#0A0A0A]">
                            <CheckCircle2 className="me-1 inline h-3.5 w-3.5 text-emerald-700" />
                            {msg.reply}
                          </div>
                        ) : (
                          <div className="mt-3 flex gap-2">
                            <input
                              value={replyDrafts[msg.id] ?? ''}
                              onChange={(e) =>
                                setReplyDrafts((prev) => ({ ...prev, [msg.id]: e.target.value }))
                              }
                              placeholder={t.admin.replySupportPlaceholder}
                              className="flex-1 border border-[#D8D1C5] px-3 py-2 text-xs"
                            />
                            <button
                              type="button"
                              onClick={() => void handleReplySupport(msg.id)}
                              className="cursor-pointer bg-[#0A0A0A] px-3.5 py-2 text-xs font-semibold text-white"
                            >
                              {t.admin.sendReply}
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-serif text-xl font-semibold text-[#0A0A0A]">
                      {t.nav.contact} ({data.inquiries.length})
                    </h3>
                    {data.inquiries.map((inq) => (
                      <div key={inq.id} className="border border-[#E5DFD3] bg-white p-5">
                        <div className="flex items-center justify-between gap-2">
                          <div className="font-semibold text-[#0A0A0A]">{inq.name}</div>
                          <select
                            value={inq.status}
                            onChange={(e) =>
                              void handleInquiryStatus(
                                inq.id,
                                e.target.value as 'New' | 'Contacted' | 'Closed',
                              )
                            }
                            className="border border-[#D8D1C5] px-2.5 py-1 text-xs font-medium"
                          >
                            <option value="New">New</option>
                            <option value="Contacted">Contacted</option>
                            <option value="Closed">Closed</option>
                          </select>
                        </div>
                        <div className="mt-1 text-xs text-[#525252]">
                          {inq.email} · {inq.phone} · {inq.eventType}
                        </div>
                        <p className="mt-2 text-sm text-[#333333]">{inq.message}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 4: Upcoming Events Showcase */}
              {tab === 'events' && (
                <div className="mt-6 grid gap-8 lg:grid-cols-12">
                  <form
                    onSubmit={handleCreateEvent}
                    className="space-y-3.5 border border-[#E5DFD3] bg-white p-6 lg:col-span-5"
                  >
                    <h3 className="font-serif text-xl font-semibold text-[#0A0A0A]">
                      {t.admin.addEventTitle}
                    </h3>
                    <input
                      required
                      placeholder="Titre (ex: Gala d’Hiver Anfa)"
                      value={evtTitle}
                      onChange={(e) => setEvtTitle(e.target.value)}
                      className="w-full border border-[#D8D1C5] px-3 py-2 text-sm"
                    />
                    <div className="grid gap-3 sm:grid-cols-2">
                      <select
                        value={evtCategory}
                        onChange={(e) => setEvtCategory(e.target.value as ServiceId)}
                        className="border border-[#D8D1C5] px-3 py-2 text-sm"
                      >
                        {SERVICES_CATALOG.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.title[lang]}
                          </option>
                        ))}
                      </select>
                      <input
                        type="date"
                        required
                        value={evtDate}
                        onChange={(e) => setEvtDate(e.target.value)}
                        className="border border-[#D8D1C5] px-3 py-2 font-mono text-sm"
                      />
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <input
                        value={evtTime}
                        onChange={(e) => setEvtTime(e.target.value)}
                        placeholder="19:30 — 23:30"
                        className="border border-[#D8D1C5] px-3 py-2 text-sm"
                      />
                      <input
                        type="number"
                        value={evtPrice}
                        onChange={(e) => setEvtPrice(e.target.value)}
                        placeholder="MAD"
                        className="border border-[#D8D1C5] px-3 py-2 font-mono text-sm"
                      />
                    </div>
                    <input
                      value={evtVenue}
                      onChange={(e) => setEvtVenue(e.target.value)}
                      className="w-full border border-[#D8D1C5] px-3 py-2 text-sm"
                    />
                    <textarea
                      rows={3}
                      value={evtDesc}
                      onChange={(e) => setEvtDesc(e.target.value)}
                      placeholder="Description..."
                      className="w-full border border-[#D8D1C5] px-3 py-2 text-sm"
                    />
                    <button
                      type="submit"
                      className="inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-[#0A0A0A] py-2.5 text-xs font-semibold text-white"
                    >
                      <Plus className="h-4 w-4" />
                      <span>{t.admin.createEventBtn}</span>
                    </button>
                  </form>

                  <div className="space-y-3 lg:col-span-7">
                    {data.upcomingEvents.map((evt) => (
                      <div
                        key={evt.id}
                        className="flex items-center justify-between gap-4 border border-[#E5DFD3] bg-white p-4"
                      >
                        <div>
                          <div className="font-mono text-xs text-[#9E7822] tabular-nums">
                            {evt.date} · {evt.timeLabel} · {formatMad(evt.ticketOrStartingMad, lang)}
                          </div>
                          <div className="mt-1 font-serif text-lg font-semibold text-[#0A0A0A]">
                            {evt.title[lang]}
                          </div>
                          <div className="text-xs text-[#525252]">{evt.venueLabel[lang]}</div>
                        </div>
                        <button
                          type="button"
                          onClick={() => void handleDeleteEvent(evt.id)}
                          aria-label="Delete"
                          className="cursor-pointer p-2 text-[#737373] hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )
        )}
      </div>
    </section>
  );
}
