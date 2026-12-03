import type { OptionalServiceId, PackageTier, ServiceId, VenueId } from '../src/types/eventpro.ts';

export const SERVICE_BASE_PRICES: Record<ServiceId, Record<PackageTier, number>> = {
  wedding: { essential: 45000, prestige: 95000, royal: 185000 },
  birthday: { essential: 12000, prestige: 26000, royal: 52000 },
  corporate: { essential: 28000, prestige: 62000, royal: 125000 },
  conference: { essential: 32000, prestige: 70000, royal: 140000 },
  engagement: { essential: 18000, prestige: 38000, royal: 78000 },
  private_party: { essential: 15000, prestige: 34000, royal: 68000 },
  graduation: { essential: 14000, prestige: 29000, royal: 58000 },
  concert: { essential: 55000, prestige: 120000, royal: 260000 },
  baby_shower: { essential: 9500, prestige: 21000, royal: 42000 },
  luxury_vip: { essential: 75000, prestige: 165000, royal: 340000 },
};

export const VENUE_FEES_MAD: Record<VenueId, number> = {
  anfa_palace: 18000,
  ain_diab_terrace: 14000,
  villa_californie: 22000,
  tour_blanche_ballroom: 25000,
  bouskoura_oasis: 16000,
  client_venue: 0,
};

export interface OptionalServicePricing {
  flatMad: number;
  perGuestMad: number;
}

export const OPTIONAL_SERVICE_PRICING: Record<OptionalServiceId, OptionalServicePricing> = {
  catering: { flatMad: 0, perGuestMad: 480 },
  photography: { flatMad: 7500, perGuestMad: 0 },
  videography: { flatMad: 9500, perGuestMad: 0 },
  dj_music: { flatMad: 8000, perGuestMad: 0 },
  decoration: { flatMad: 12000, perGuestMad: 65 },
  lighting: { flatMad: 6500, perGuestMad: 0 },
  sound_system: { flatMad: 7000, perGuestMad: 0 },
  security: { flatMad: 4500, perGuestMad: 25 },
  transportation: { flatMad: 6000, perGuestMad: 0 },
  hostesses: { flatMad: 3800, perGuestMad: 18 },
  furniture: { flatMad: 5000, perGuestMad: 85 },
};

export const INCLUDED_GUEST_BASELINE = 40;

export function calculatePriceBreakdown(params: {
  serviceId: ServiceId;
  packageTier: PackageTier;
  venueId: VenueId;
  guests: number;
  optionalServices: OptionalServiceId[];
}) {
  const safeGuests = Math.max(10, Math.min(2000, Math.round(params.guests || 50)));
  const packageBaseMad = SERVICE_BASE_PRICES[params.serviceId]?.[params.packageTier] ?? 25000;
  const venueFeeMad = VENUE_FEES_MAD[params.venueId] ?? 0;

  // Guests beyond included baseline add logistics & hospitality scaling
  const extraGuests = Math.max(0, safeGuests - INCLUDED_GUEST_BASELINE);
  const guestScalingMad = extraGuests * 140;

  let optionsTotalMad = 0;
  const optionBreakdown: { id: OptionalServiceId; amountMad: number }[] = [];
  const uniqueOptions = Array.from(new Set(params.optionalServices));

  for (const optId of uniqueOptions) {
    const rule = OPTIONAL_SERVICE_PRICING[optId];
    if (!rule) continue;
    const amountMad = rule.flatMad + rule.perGuestMad * safeGuests;
    optionsTotalMad += amountMad;
    optionBreakdown.push({ id: optId, amountMad });
  }

  const estimatedTotalMad = packageBaseMad + venueFeeMad + guestScalingMad + optionsTotalMad;
  const recommendedDepositMad = Math.round(estimatedTotalMad * 0.3);

  return {
    packageBaseMad,
    venueFeeMad,
    guestScalingMad,
    optionsTotalMad,
    optionBreakdown,
    estimatedTotalMad,
    recommendedDepositMad,
  };
}
