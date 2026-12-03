export type Language = 'fr' | 'ar' | 'en';

export type ReservationStatus =
  | 'Pending'
  | 'Confirmed'
  | 'In Progress'
  | 'Completed'
  | 'Cancelled';

export type PackageTier = 'essential' | 'prestige' | 'royal';

export type ServiceId =
  | 'wedding'
  | 'birthday'
  | 'corporate'
  | 'conference'
  | 'engagement'
  | 'private_party'
  | 'graduation'
  | 'concert'
  | 'baby_shower'
  | 'luxury_vip';

export type OptionalServiceId =
  | 'catering'
  | 'photography'
  | 'videography'
  | 'dj_music'
  | 'decoration'
  | 'lighting'
  | 'sound_system'
  | 'security'
  | 'transportation'
  | 'hostesses'
  | 'furniture';

export type TimeSlotId = 'morning' | 'afternoon' | 'evening' | 'full_day';

export type VenueId =
  | 'anfa_palace'
  | 'ain_diab_terrace'
  | 'villa_californie'
  | 'tour_blanche_ballroom'
  | 'bouskoura_oasis'
  | 'client_venue';

export interface LocalizedText {
  fr: string;
  ar: string;
  en: string;
}

export interface UserPublic {
  id: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  city?: string;
  role: 'customer' | 'admin';
  createdAt: string;
}

export interface PaymentRecord {
  id: string;
  reservationId: string;
  amountMad: number;
  method: string;
  label: string;
  paidAt: string;
}

export interface Reservation {
  id: string;
  reference: string;
  userId: string | null;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  serviceId: ServiceId;
  packageTier: PackageTier;
  date: string; // YYYY-MM-DD
  timeSlot: TimeSlotId;
  venueId: VenueId;
  customAddress?: string;
  guests: number;
  optionalServices: OptionalServiceId[];
  budgetMad: number;
  estimatedTotalMad: number;
  paidAmountMad: number;
  notes: string;
  status: ReservationStatus;
  adminNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface BlockedSlot {
  id: string;
  date: string;
  timeSlot: TimeSlotId;
  venueId: VenueId;
  reason: string;
  createdAt: string;
}

export interface SupportMessage {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  reservationRef?: string;
  subject: string;
  message: string;
  reply?: string;
  status: 'Open' | 'Resolved';
  createdAt: string;
  repliedAt?: string;
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  eventType: string;
  message: string;
  status: 'New' | 'Contacted' | 'Closed';
  createdAt: string;
}

export interface UpcomingEventItem {
  id: string;
  title: LocalizedText;
  category: ServiceId;
  date: string;
  timeLabel: string;
  venueLabel: LocalizedText;
  capacity: number;
  ticketOrStartingMad: number;
  description: LocalizedText;
  imageKey: 'hero' | 'wedding' | 'corporate' | 'private' | 'concert' | 'table';
}
