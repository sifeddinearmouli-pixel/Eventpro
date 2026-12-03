import { Download, Printer, X } from 'lucide-react';
import { calculatePriceBreakdown } from '../../server/pricing';
import { useApp } from '../context/AppContext';
import {
  formatMad,
  OPTIONAL_SERVICES_CATALOG,
  SERVICES_CATALOG,
  TIME_SLOTS_CATALOG,
  VENUES_CATALOG,
} from '../data/catalog';
import type { Reservation } from '../types/eventpro';

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function InvoiceModal({
  reservation,
  onClose,
}: {
  reservation: Reservation;
  onClose: () => void;
}) {
  const { lang, t } = useApp();

  const service = SERVICES_CATALOG.find((s) => s.id === reservation.serviceId);
  const venue = VENUES_CATALOG.find((v) => v.id === reservation.venueId);
  const slot = TIME_SLOTS_CATALOG.find((ts) => ts.id === reservation.timeSlot);
  const pricing = calculatePriceBreakdown({
    serviceId: reservation.serviceId,
    packageTier: reservation.packageTier,
    venueId: reservation.venueId,
    guests: reservation.guests,
    optionalServices: reservation.optionalServices,
  });

  const balanceDue = Math.max(0, reservation.estimatedTotalMad - reservation.paidAmountMad);

  const handleDownloadHtml = () => {
    const html = `<!doctype html>
<html lang="${escapeHtml(lang)}">
<head>
  <meta charset="utf-8" />
  <title>EVENT PRO - ${escapeHtml(reservation.reference)}</title>
  <style>
    body { font-family: Arial, sans-serif; color: #111; max-width: 800px; margin: 40px auto; padding: 24px; }
    .header { display: flex; justify-content: space-between; border-bottom: 2px solid #0A0A0A; padding-bottom: 16px; }
    .brand { font-size: 24px; font-weight: bold; letter-spacing: 2px; }
    .gold { color: #B88B32; }
    table { width: 100%; border-collapse: collapse; margin-top: 24px; }
    th, td { border-bottom: 1px solid #E5DFD3; padding: 10px 8px; text-align: left; font-size: 14px; }
    .num { text-align: right; font-family: monospace; }
    .totals { margin-top: 24px; border-top: 2px solid #0A0A0A; padding-top: 12px; }
  </style>
</head>
<body>
  <div class="header">
    <div>
      <div class="brand">EVENT <span class="gold">PRO</span></div>
      <div>Casablanca, Maroc · Boulevard d'Anfa</div>
      <div>ICE: 002948175000042 · concierge@eventpro.ma</div>
    </div>
    <div style="text-align:right">
      <div><strong>${escapeHtml(t.customer.invoiceTitle)}</strong></div>
      <div>Ref: ${escapeHtml(reservation.reference)}</div>
      <div>Date: ${escapeHtml(reservation.createdAt.slice(0, 10))}</div>
    </div>
  </div>
  <div style="margin-top:20px; font-size:14px;">
    <strong>Client:</strong> ${escapeHtml(reservation.customerName)}<br/>
    <strong>Email:</strong> ${escapeHtml(reservation.customerEmail)} · <strong>Tel:</strong> ${escapeHtml(reservation.customerPhone)}<br/>
    <strong>Event:</strong> ${escapeHtml(service?.title[lang] ?? reservation.serviceId)} (${escapeHtml(reservation.packageTier)}) — ${escapeHtml(reservation.date)} (${escapeHtml(slot?.hours ?? '')})<br/>
    <strong>Venue:</strong> ${escapeHtml(venue?.name[lang] ?? reservation.venueId)} · ${reservation.guests} ${escapeHtml(t.common.guests)}
  </div>
  <table>
    <thead>
      <tr><th>Description</th><th class="num">Amount (MAD)</th></tr>
    </thead>
    <tbody>
      <tr><td>${escapeHtml(t.booking.packageBase)} (${escapeHtml(reservation.packageTier)})</td><td class="num">${escapeHtml(formatMad(pricing.packageBaseMad, lang))}</td></tr>
      <tr><td>${escapeHtml(t.booking.venueFee)}</td><td class="num">${escapeHtml(formatMad(pricing.venueFeeMad, lang))}</td></tr>
      <tr><td>${escapeHtml(t.booking.guestLogistics)} (${reservation.guests})</td><td class="num">${escapeHtml(formatMad(pricing.guestScalingMad, lang))}</td></tr>
      ${pricing.optionBreakdown
        .map((opt) => {
          const optName = OPTIONAL_SERVICES_CATALOG.find((o) => o.id === opt.id)?.name[lang] ?? opt.id;
          return `<tr><td>${escapeHtml(optName)}</td><td class="num">${escapeHtml(formatMad(opt.amountMad, lang))}</td></tr>`;
        })
        .join('')}
    </tbody>
  </table>
  <div class="totals">
    <p><strong>${escapeHtml(t.booking.estimatedTotal)}:</strong> ${escapeHtml(formatMad(reservation.estimatedTotalMad, lang))}</p>
    <p><strong>Paid:</strong> ${escapeHtml(formatMad(reservation.paidAmountMad, lang))}</p>
    <p><strong>${escapeHtml(t.customer.balanceDue)}:</strong> ${escapeHtml(formatMad(balanceDue, lang))}</p>
  </div>
</body>
</html>`;

    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `EVENT-PRO-${reservation.reference}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-[#0A0A0A] bg-white p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="no-print mb-6 flex items-center justify-between border-b border-[#E5DFD3] pb-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadHtml}
              className="inline-flex cursor-pointer items-center gap-2 bg-[#0A0A0A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#C9A24D] hover:text-[#0A0A0A]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{t.customer.downloadInvoice}</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex cursor-pointer items-center gap-2 border border-[#D8D1C5] px-4 py-2 text-xs font-semibold text-[#0A0A0A] hover:border-[#0A0A0A]"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>{t.customer.printInvoice}</span>
            </button>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.common.close}
            className="cursor-pointer p-1 text-[#525252] hover:text-[#0A0A0A]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Printable Invoice Body */}
        <div className="space-y-6 text-sm text-[#0A0A0A]">
          <div className="flex flex-wrap justify-between gap-4 border-b-2 border-[#0A0A0A] pb-5">
            <div>
              <div className="font-serif text-2xl font-bold tracking-[0.15em]">
                EVENT <span className="text-[#B88B32]">PRO</span>
              </div>
              <div className="mt-1 text-xs text-[#525252]">
                Boulevard d’Anfa, Triangle d’Or, Casablanca, Maroc
              </div>
              <div className="text-xs text-[#525252]">ICE 002948175000042 · +212 5 22 39 84 10</div>
            </div>
            <div className="text-start sm:text-end">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#9E7822]">
                {t.customer.invoiceTitle}
              </div>
              <div className="mt-1 font-mono text-base font-bold tabular-nums">
                {reservation.reference}
              </div>
              <div className="font-mono text-xs text-[#525252] tabular-nums">
                {reservation.createdAt.slice(0, 10)}
              </div>
            </div>
          </div>

          <div className="grid gap-4 bg-[#FAF9F6] p-4 sm:grid-cols-2">
            <div>
              <div className="text-xs text-[#737373]">{t.booking.fullName}</div>
              <div className="font-semibold">{reservation.customerName}</div>
              <div className="text-xs text-[#525252]">{reservation.customerEmail}</div>
              <div className="text-xs text-[#525252]">{reservation.customerPhone}</div>
            </div>
            <div>
              <div className="text-xs text-[#737373]">{t.booking.eventType}</div>
              <div className="font-semibold">
                {service?.title[lang]} ({reservation.packageTier})
              </div>
              <div className="font-mono text-xs text-[#525252] tabular-nums">
                {reservation.date} · {slot?.hours}
              </div>
              <div className="text-xs text-[#525252]">
                {venue?.name[lang]} · {reservation.guests} {t.common.guests}
              </div>
            </div>
          </div>

          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#0A0A0A] text-xs uppercase text-[#525252]">
                <th className="py-2 text-start font-medium">Description</th>
                <th className="py-2 text-end font-medium">{t.common.mad}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFECE4]">
              <tr>
                <td className="py-2.5">
                  {t.booking.packageBase} ({reservation.packageTier})
                </td>
                <td className="py-2.5 text-end font-mono tabular-nums">
                  {formatMad(pricing.packageBaseMad, lang)}
                </td>
              </tr>
              <tr>
                <td className="py-2.5">{t.booking.venueFee}</td>
                <td className="py-2.5 text-end font-mono tabular-nums">
                  {formatMad(pricing.venueFeeMad, lang)}
                </td>
              </tr>
              <tr>
                <td className="py-2.5">
                  {t.booking.guestLogistics} ({reservation.guests})
                </td>
                <td className="py-2.5 text-end font-mono tabular-nums">
                  {formatMad(pricing.guestScalingMad, lang)}
                </td>
              </tr>
              {pricing.optionBreakdown.map((opt) => {
                const label =
                  OPTIONAL_SERVICES_CATALOG.find((o) => o.id === opt.id)?.name[lang] ?? opt.id;
                return (
                  <tr key={opt.id}>
                    <td className="py-2.5">{label}</td>
                    <td className="py-2.5 text-end font-mono tabular-nums">
                      {formatMad(opt.amountMad, lang)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <div className="space-y-2 border-t-2 border-[#0A0A0A] pt-4 text-sm">
            <div className="flex justify-between font-semibold">
              <span>{t.booking.estimatedTotal}</span>
              <span className="font-mono text-base tabular-nums">
                {formatMad(reservation.estimatedTotalMad, lang)}
              </span>
            </div>
            <div className="flex justify-between text-[#166534]">
              <span>{t.customer.paidOf}</span>
              <span className="font-mono tabular-nums">
                {formatMad(reservation.paidAmountMad, lang)}
              </span>
            </div>
            <div className="flex justify-between border-t border-[#E5DFD3] pt-2 font-bold">
              <span>{t.customer.balanceDue}</span>
              <span className="font-mono text-base tabular-nums">
                {formatMad(balanceDue, lang)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
