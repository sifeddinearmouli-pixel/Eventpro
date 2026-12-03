import crypto from 'node:crypto';
import path from 'node:path';
import express from 'express';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import {
  hashPassword,
  optionalAuth,
  requireAdmin,
  requireAuth,
  signToken,
  verifyPassword,
  verifyTimingSafeString,
  type AuthenticatedRequest,
} from './server/auth.ts';
import { calculatePriceBreakdown } from './server/pricing.ts';
import { mutateDb, readDb, type StoredUser } from './server/store.ts';
import type {
  OptionalServiceId,
  PackageTier,
  Reservation,
  ReservationStatus,
  ServiceId,
  TimeSlotId,
  VenueId,
} from './src/types/eventpro.ts';

dotenv.config();

const SERVICE_IDS: ServiceId[] = [
  'wedding',
  'birthday',
  'corporate',
  'conference',
  'engagement',
  'private_party',
  'graduation',
  'concert',
  'baby_shower',
  'luxury_vip',
];

const PACKAGE_TIERS: PackageTier[] = ['essential', 'prestige', 'royal'];

const TIME_SLOTS: TimeSlotId[] = ['morning', 'afternoon', 'evening', 'full_day'];

const VENUE_IDS: VenueId[] = [
  'anfa_palace',
  'ain_diab_terrace',
  'villa_californie',
  'tour_blanche_ballroom',
  'bouskoura_oasis',
  'client_venue',
];

const OPTIONAL_SERVICE_IDS: OptionalServiceId[] = [
  'catering',
  'photography',
  'videography',
  'dj_music',
  'decoration',
  'lighting',
  'sound_system',
  'security',
  'transportation',
  'hostesses',
  'furniture',
];

const STATUSES: ReservationStatus[] = [
  'Pending',
  'Confirmed',
  'In Progress',
  'Completed',
  'Cancelled',
];

function cleanStr(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 140;
}

function isValidDate(dateStr: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(dateStr);
}

function toPublicUser(user: StoredUser) {
  const { passwordHash: _ignored, ...pub } = user;
  return pub;
}

function slotsConflict(a: TimeSlotId, b: TimeSlotId): boolean {
  if (a === 'full_day' || b === 'full_day') return true;
  return a === b;
}

function hasVenueSlotConflict(params: {
  reservations: Reservation[];
  blockedSlots: { date: string; timeSlot: TimeSlotId; venueId: VenueId }[];
  date: string;
  timeSlot: TimeSlotId;
  venueId: VenueId;
  ignoreReservationId?: string;
}): boolean {
  // Custom client venues don't lock a shared partner venue, though identical customer/venue collisions are still prevented on partner venues
  if (params.venueId === 'client_venue') {
    return false;
  }

  const blocked = params.blockedSlots.some(
    (b) =>
      b.date === params.date &&
      b.venueId === params.venueId &&
      slotsConflict(b.timeSlot, params.timeSlot),
  );
  if (blocked) return true;

  return params.reservations.some(
    (r) =>
      r.id !== params.ignoreReservationId &&
      r.status !== 'Cancelled' &&
      r.date === params.date &&
      r.venueId === params.venueId &&
      slotsConflict(r.timeSlot, params.timeSlot),
  );
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '512kb' }));

  // Health
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', brand: 'EVENT PRO', city: 'Casablanca' });
  });

  // Public catalog (Upcoming Events & non-PII availability info)
  app.get('/api/public/catalog', (_req, res) => {
    const db = readDb();
    res.json({
      upcomingEvents: db.upcomingEvents,
    });
  });

  // Real-time availability check for a given date & venue
  app.get('/api/availability', (req, res) => {
    const date = cleanStr(req.query.date, 20);
    const venueId = cleanStr(req.query.venueId, 40) as VenueId;
    if (!isValidDate(date) || !VENUE_IDS.includes(venueId)) {
      res.status(400).json({ error: 'Invalid date or venue parameter' });
      return;
    }

    const db = readDb();
    const unavailableSlots: TimeSlotId[] = TIME_SLOTS.filter((slot) =>
      hasVenueSlotConflict({
        reservations: db.reservations,
        blockedSlots: db.blockedSlots,
        date,
        timeSlot: slot,
        venueId,
      }),
    );

    res.json({ date, venueId, unavailableSlots });
  });

  // Customer Registration
  app.post('/api/auth/register', async (req, res) => {
    const name = cleanStr(req.body?.name, 100);
    const email = cleanStr(req.body?.email, 140).toLowerCase();
    const phone = cleanStr(req.body?.phone, 40);
    const company = cleanStr(req.body?.company, 100);
    const city = cleanStr(req.body?.city, 80) || 'Casablanca';
    const password = typeof req.body?.password === 'string' ? req.body.password : '';

    if (name.length < 2 || !isValidEmail(email) || phone.length < 6 || password.length < 6 || password.length > 128) {
      res.status(400).json({
        error: 'Please provide a valid name, email, phone number, and password (at least 6 characters).',
      });
      return;
    }

    try {
      const result = await mutateDb((db) => {
        if (db.users.some((u) => u.email === email)) {
          return { conflict: true as const };
        }
        const now = new Date().toISOString();
        const user: StoredUser = {
          id: `usr_${crypto.randomUUID().slice(0, 8)}`,
          name,
          email,
          phone,
          company: company || undefined,
          city,
          role: 'customer',
          passwordHash: hashPassword(password),
          createdAt: now,
        };
        db.users.push(user);

        // Link any prior reservations submitted with the exact same email
        for (const r of db.reservations) {
          if (!r.userId && r.customerEmail.toLowerCase() === email) {
            r.userId = user.id;
          }
        }

        const token = signToken({ sub: user.id, email: user.email, role: 'customer' });
        return { conflict: false as const, user: toPublicUser(user), token };
      });

      if (result.conflict) {
        res.status(409).json({ error: 'An account with this email already exists.' });
        return;
      }

      res.status(201).json({ user: result.user, token: result.token });
    } catch {
      res.status(500).json({ error: 'Failed to create account.' });
    }
  });

  // Customer Login
  app.post('/api/auth/login', (req, res) => {
    const email = cleanStr(req.body?.email, 140).toLowerCase();
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    if (!isValidEmail(email) || !password) {
      res.status(400).json({ error: 'Email and password are required.' });
      return;
    }

    const db = readDb();
    const user = db.users.find((u) => u.email === email);
    if (!user || !verifyPassword(password, user.passwordHash)) {
      res.status(401).json({ error: 'Invalid email or password.' });
      return;
    }

    const token = signToken({ sub: user.id, email: user.email, role: user.role });
    res.json({ user: toPublicUser(user), token });
  });

  // Current user profile
  app.get('/api/auth/me', requireAuth, (req: AuthenticatedRequest, res) => {
    if (req.auth?.role === 'admin') {
      res.json({
        user: {
          id: 'admin',
          name: 'Administrateur EVENT PRO',
          email: req.auth.email,
          phone: '+212 5 22 00 00 00',
          city: 'Casablanca',
          role: 'admin',
          createdAt: new Date().toISOString(),
        },
      });
      return;
    }
    const db = readDb();
    const user = db.users.find((u) => u.id === req.auth?.sub);
    if (!user) {
      res.status(404).json({ error: 'User not found' });
      return;
    }
    res.json({ user: toPublicUser(user) });
  });

  // Update customer profile
  app.patch('/api/auth/profile', requireAuth, async (req: AuthenticatedRequest, res) => {
    if (req.auth?.role !== 'customer') {
      res.status(403).json({ error: 'Customer account required' });
      return;
    }
    const name = cleanStr(req.body?.name, 100);
    const phone = cleanStr(req.body?.phone, 40);
    const company = cleanStr(req.body?.company, 100);
    const city = cleanStr(req.body?.city, 80);

    if (name.length < 2 || phone.length < 6) {
      res.status(400).json({ error: 'Name and valid phone number are required.' });
      return;
    }

    const updated = await mutateDb((db) => {
      const user = db.users.find((u) => u.id === req.auth?.sub);
      if (!user) return null;
      user.name = name;
      user.phone = phone;
      user.company = company || undefined;
      user.city = city || 'Casablanca';
      return toPublicUser(user);
    });

    if (!updated) {
      res.status(404).json({ error: 'User not found' });
      return;
    }
    res.json({ user: updated });
  });

  // Create Online Reservation (with server-side double-booking prevention & MAD computation)
  app.post('/api/reservations', optionalAuth, async (req: AuthenticatedRequest, res) => {
    const serviceId = cleanStr(req.body?.serviceId, 40) as ServiceId;
    const packageTier = cleanStr(req.body?.packageTier, 20) as PackageTier;
    const date = cleanStr(req.body?.date, 20);
    const timeSlot = cleanStr(req.body?.timeSlot, 20) as TimeSlotId;
    const venueId = cleanStr(req.body?.venueId, 40) as VenueId;
    const customAddress = cleanStr(req.body?.customAddress, 200);
    const guests = Number(req.body?.guests);
    const budgetMad = Number(req.body?.budgetMad || 0);
    const notes = cleanStr(req.body?.notes, 1000);
    const customerName = cleanStr(req.body?.customerName, 100);
    const customerEmail = cleanStr(req.body?.customerEmail, 140).toLowerCase();
    const customerPhone = cleanStr(req.body?.customerPhone, 40);

    const rawOpts = Array.isArray(req.body?.optionalServices) ? req.body.optionalServices : [];
    const optionalServices = rawOpts.filter(
      (id: unknown): id is OptionalServiceId =>
        typeof id === 'string' && OPTIONAL_SERVICE_IDS.includes(id as OptionalServiceId),
    );

    if (
      !SERVICE_IDS.includes(serviceId) ||
      !PACKAGE_TIERS.includes(packageTier) ||
      !isValidDate(date) ||
      !TIME_SLOTS.includes(timeSlot) ||
      !VENUE_IDS.includes(venueId) ||
      !Number.isFinite(guests) ||
      guests < 10 ||
      guests > 2000 ||
      customerName.length < 2 ||
      !isValidEmail(customerEmail) ||
      customerPhone.length < 6
    ) {
      res.status(400).json({ error: 'Invalid reservation fields. Please check all required inputs.' });
      return;
    }

    const todayStr = new Date().toISOString().slice(0, 10);
    if (date < todayStr) {
      res.status(400).json({ error: 'Event date cannot be in the past.' });
      return;
    }

    const pricing = calculatePriceBreakdown({
      serviceId,
      packageTier,
      venueId,
      guests,
      optionalServices,
    });

    const outcome = await mutateDb((db) => {
      const conflict = hasVenueSlotConflict({
        reservations: db.reservations,
        blockedSlots: db.blockedSlots,
        date,
        timeSlot,
        venueId,
      });

      if (conflict) {
        return { conflict: true as const };
      }

      const now = new Date().toISOString();
      const randNum = Math.floor(1000 + Math.random() * 9000);
      const year = date.slice(0, 4);
      const reference = `EVP-${year}-${randNum}`;

      // Link to logged in customer, or existing customer matching email
      let resolvedUserId: string | null = null;
      if (req.auth?.role === 'customer') {
        resolvedUserId = req.auth.sub;
      } else {
        const matched = db.users.find((u) => u.email === customerEmail);
        if (matched) resolvedUserId = matched.id;
      }

      const reservation: Reservation = {
        id: `res_${crypto.randomUUID().slice(0, 8)}`,
        reference,
        userId: resolvedUserId,
        customerName,
        customerEmail,
        customerPhone,
        serviceId,
        packageTier,
        date,
        timeSlot,
        venueId,
        customAddress: venueId === 'client_venue' ? customAddress || 'Casablanca' : undefined,
        guests: Math.round(guests),
        optionalServices: Array.from(new Set(optionalServices)),
        budgetMad: Number.isFinite(budgetMad) && budgetMad > 0 ? Math.round(budgetMad) : pricing.estimatedTotalMad,
        estimatedTotalMad: pricing.estimatedTotalMad,
        paidAmountMad: 0,
        notes,
        status: 'Pending',
        createdAt: now,
        updatedAt: now,
      };

      db.reservations.unshift(reservation);
      return { conflict: false as const, reservation };
    });

    if (outcome.conflict) {
      res.status(409).json({
        error: 'This venue and time slot is already reserved or blocked. Please select another slot.',
      });
      return;
    }

    res.status(201).json({ reservation: outcome.reservation });
  });

  // Customer Dashboard Data
  app.get('/api/reservations/my', requireAuth, (req: AuthenticatedRequest, res) => {
    const db = readDb();
    const userId = req.auth!.sub;
    const email = req.auth!.email.toLowerCase();

    const reservations = db.reservations.filter(
      (r) => r.userId === userId || r.customerEmail.toLowerCase() === email,
    );
    const resIds = new Set(reservations.map((r) => r.id));
    const payments = db.payments.filter((p) => resIds.has(p.reservationId));
    const supportMessages = db.supportMessages.filter(
      (m) => m.userId === userId || m.userEmail.toLowerCase() === email,
    );

    res.json({ reservations, payments, supportMessages });
  });

  // Customer Cancellation (enforces > 48h cancellation policy and ownership)
  app.post('/api/reservations/:id/cancel', requireAuth, async (req: AuthenticatedRequest, res) => {
    const id = cleanStr(req.params.id, 60);
    const userId = req.auth!.sub;
    const email = req.auth!.email.toLowerCase();

    const result = await mutateDb((db) => {
      const reservation = db.reservations.find((r) => r.id === id);
      if (!reservation) return { status: 404 as const, error: 'Reservation not found.' };

      const isOwner =
        reservation.userId === userId || reservation.customerEmail.toLowerCase() === email;
      if (!isOwner && req.auth?.role !== 'admin') {
        return { status: 403 as const, error: 'Unauthorized to cancel this reservation.' };
      }

      if (reservation.status === 'Completed' || reservation.status === 'Cancelled' || reservation.status === 'In Progress') {
        return {
          status: 400 as const,
          error: 'Only Pending or Confirmed reservations can be cancelled.',
        };
      }

      // Enforce 48h minimum notice before event date
      const eventStart = new Date(`${reservation.date}T09:00:00Z`).getTime();
      const hoursUntil = (eventStart - Date.now()) / (1000 * 60 * 60);
      if (hoursUntil < 48 && req.auth?.role !== 'admin') {
        return {
          status: 400 as const,
          error: 'Cancellations must be requested at least 48 hours prior to the event date.',
        };
      }

      reservation.status = 'Cancelled';
      reservation.updatedAt = new Date().toISOString();
      return { status: 200 as const, reservation };
    });

    if (result.status !== 200) {
      res.status(result.status).json({ error: result.error });
      return;
    }

    res.json({ reservation: result.reservation });
  });

  // Customer Support Ticket
  app.post('/api/support', requireAuth, async (req: AuthenticatedRequest, res) => {
    const subject = cleanStr(req.body?.subject, 140);
    const message = cleanStr(req.body?.message, 1500);
    const reservationRef = cleanStr(req.body?.reservationRef, 40);

    if (subject.length < 3 || message.length < 5) {
      res.status(400).json({ error: 'Please provide a subject and message.' });
      return;
    }

    const db = readDb();
    const user = db.users.find((u) => u.id === req.auth?.sub);
    const created = await mutateDb((draft) => {
      const item = {
        id: `sup_${crypto.randomUUID().slice(0, 8)}`,
        userId: req.auth!.sub,
        userName: user?.name || req.auth!.email,
        userEmail: req.auth!.email,
        reservationRef: reservationRef || undefined,
        subject,
        message,
        status: 'Open' as const,
        createdAt: new Date().toISOString(),
      };
      draft.supportMessages.unshift(item);
      return item;
    });

    res.status(201).json({ supportMessage: created });
  });

  // Public Contact Inquiry
  app.post('/api/inquiries', async (req, res) => {
    const name = cleanStr(req.body?.name, 100);
    const email = cleanStr(req.body?.email, 140).toLowerCase();
    const phone = cleanStr(req.body?.phone, 40);
    const eventType = cleanStr(req.body?.eventType, 60) || 'general';
    const message = cleanStr(req.body?.message, 1500);

    if (name.length < 2 || !isValidEmail(email) || message.length < 5) {
      res.status(400).json({ error: 'Please provide your name, valid email, and message.' });
      return;
    }

    const inquiry = await mutateDb((db) => {
      const item = {
        id: `inq_${crypto.randomUUID().slice(0, 8)}`,
        name,
        email,
        phone,
        eventType,
        message,
        status: 'New' as const,
        createdAt: new Date().toISOString(),
      };
      db.inquiries.unshift(item);
      return item;
    });

    res.status(201).json({ inquiry });
  });

  // --- ADMIN AUTH & DASHBOARD ROUTES ---

  // Check if ADMIN_PASSCODE env var or first-run admin hash is configured
  app.get('/api/admin/status', (_req, res) => {
    const envPasscode = process.env.ADMIN_PASSCODE?.trim() || '';
    const db = readDb();
    res.json({
      hasEnvPasscode: envPasscode.length > 0,
      hasClaimedAdmin: Boolean(db.adminPasswordHash),
    });
  });

  // One-time bootstrap claim when ADMIN_PASSCODE is unset and no admin credential exists yet
  app.post('/api/admin/bootstrap', async (req, res) => {
    const envPasscode = process.env.ADMIN_PASSCODE?.trim() || '';
    if (envPasscode.length > 0) {
      res.status(403).json({ error: 'Administrator passcode is managed via server environment.' });
      return;
    }
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    if (password.length < 8 || password.length > 128) {
      res.status(400).json({ error: 'Administrator passcode must be at least 8 characters.' });
      return;
    }

    const result = await mutateDb((db) => {
      if (db.adminPasswordHash) {
        return { locked: true as const };
      }
      db.adminPasswordHash = hashPassword(password);
      return { locked: false as const };
    });

    if (result.locked) {
      res.status(409).json({ error: 'Administrator access has already been claimed.' });
      return;
    }

    const token = signToken({ sub: 'admin', email: 'admin@eventpro.ma', role: 'admin' });
    res.status(201).json({ token });
  });

  // Admin Login
  app.post('/api/admin/login', (req, res) => {
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    if (!password) {
      res.status(400).json({ error: 'Administrator passcode is required.' });
      return;
    }

    const envPasscode = process.env.ADMIN_PASSCODE?.trim() || '';
    const db = readDb();

    let authorized = false;
    if (envPasscode.length > 0) {
      authorized = verifyTimingSafeString(password, envPasscode);
    } else if (db.adminPasswordHash) {
      authorized = verifyPassword(password, db.adminPasswordHash);
    } else {
      res.status(428).json({ error: 'Administrator passcode not yet initialized.' });
      return;
    }

    if (!authorized) {
      res.status(401).json({ error: 'Invalid administrator passcode.' });
      return;
    }

    const token = signToken({ sub: 'admin', email: 'admin@eventpro.ma', role: 'admin' });
    res.json({ token });
  });

  // Admin Overview Data
  app.get('/api/admin/overview', requireAdmin, (_req, res) => {
    const db = readDb();
    const activeReservations = db.reservations.filter((r) => r.status !== 'Cancelled');
    const totalRevenueMad = activeReservations.reduce((acc, r) => acc + r.estimatedTotalMad, 0);
    const collectedRevenueMad = db.reservations.reduce((acc, r) => acc + r.paidAmountMad, 0);
    const pendingCount = db.reservations.filter((r) => r.status === 'Pending').length;
    const confirmedCount = db.reservations.filter((r) => r.status === 'Confirmed').length;

    res.json({
      stats: {
        totalReservations: db.reservations.length,
        pendingCount,
        confirmedCount,
        totalRevenueMad,
        collectedRevenueMad,
        openSupportCount: db.supportMessages.filter((m) => m.status === 'Open').length,
        newInquiriesCount: db.inquiries.filter((i) => i.status === 'New').length,
        registeredCustomers: db.users.length,
      },
      reservations: db.reservations,
      payments: db.payments,
      blockedSlots: db.blockedSlots,
      supportMessages: db.supportMessages,
      inquiries: db.inquiries,
      upcomingEvents: db.upcomingEvents,
    });
  });

  // Admin Update Reservation Status / Payment / Notes
  app.patch('/api/admin/reservations/:id', requireAdmin, async (req, res) => {
    const id = cleanStr(req.params.id, 60);
    const nextStatus = req.body?.status ? (cleanStr(req.body.status, 30) as ReservationStatus) : undefined;
    const adminNotes = typeof req.body?.adminNotes === 'string' ? cleanStr(req.body.adminNotes, 1000) : undefined;
    const addPaymentMad = req.body?.addPaymentMad !== undefined ? Number(req.body.addPaymentMad) : 0;
    const paymentMethod = cleanStr(req.body?.paymentMethod, 80) || 'Virement Bancaire';
    const paymentLabel = cleanStr(req.body?.paymentLabel, 120) || 'Paiement reçu';

    if (nextStatus && !STATUSES.includes(nextStatus)) {
      res.status(400).json({ error: 'Invalid status' });
      return;
    }

    const result = await mutateDb((db) => {
      const reservation = db.reservations.find((r) => r.id === id);
      if (!reservation) return { status: 404 as const, error: 'Reservation not found' };

      // Prevent re-activating a cancelled reservation into an already-booked slot
      if (nextStatus && nextStatus !== 'Cancelled' && reservation.status === 'Cancelled') {
        const conflict = hasVenueSlotConflict({
          reservations: db.reservations,
          blockedSlots: db.blockedSlots,
          date: reservation.date,
          timeSlot: reservation.timeSlot,
          venueId: reservation.venueId,
          ignoreReservationId: reservation.id,
        });
        if (conflict) {
          return {
            status: 409 as const,
            error: 'Cannot reactivate: venue and time slot is already booked or blocked.',
          };
        }
      }

      if (nextStatus) reservation.status = nextStatus;
      if (adminNotes !== undefined) reservation.adminNotes = adminNotes;

      if (Number.isFinite(addPaymentMad) && addPaymentMad > 0) {
        const rounded = Math.round(addPaymentMad);
        reservation.paidAmountMad += rounded;
        db.payments.unshift({
          id: `pay_${crypto.randomUUID().slice(0, 8)}`,
          reservationId: reservation.id,
          amountMad: rounded,
          method: paymentMethod,
          label: paymentLabel,
          paidAt: new Date().toISOString(),
        });
      }

      reservation.updatedAt = new Date().toISOString();
      return { status: 200 as const, reservation };
    });

    if (result.status !== 200) {
      res.status(result.status).json({ error: result.error });
      return;
    }

    res.json({ reservation: result.reservation });
  });

  // Admin Block / Unblock Venue Slots
  app.post('/api/admin/blocked-slots', requireAdmin, async (req, res) => {
    const date = cleanStr(req.body?.date, 20);
    const timeSlot = cleanStr(req.body?.timeSlot, 20) as TimeSlotId;
    const venueId = cleanStr(req.body?.venueId, 40) as VenueId;
    const reason = cleanStr(req.body?.reason, 160) || 'Maintenance / Privatisation';

    if (!isValidDate(date) || !TIME_SLOTS.includes(timeSlot) || !VENUE_IDS.includes(venueId)) {
      res.status(400).json({ error: 'Invalid date, time slot, or venue.' });
      return;
    }

    const blocked = await mutateDb((db) => {
      const slot = {
        id: `blk_${crypto.randomUUID().slice(0, 8)}`,
        date,
        timeSlot,
        venueId,
        reason,
        createdAt: new Date().toISOString(),
      };
      db.blockedSlots.unshift(slot);
      return slot;
    });

    res.status(201).json({ blockedSlot: blocked });
  });

  app.delete('/api/admin/blocked-slots/:id', requireAdmin, async (req, res) => {
    const id = cleanStr(req.params.id, 60);
    await mutateDb((db) => {
      db.blockedSlots = db.blockedSlots.filter((b) => b.id !== id);
    });
    res.json({ ok: true });
  });

  // Admin Reply to Support & Update Inquiries
  app.post('/api/admin/support/:id/reply', requireAdmin, async (req, res) => {
    const id = cleanStr(req.params.id, 60);
    const reply = cleanStr(req.body?.reply, 1500);
    if (reply.length < 2) {
      res.status(400).json({ error: 'Reply message is required.' });
      return;
    }

    const updated = await mutateDb((db) => {
      const item = db.supportMessages.find((m) => m.id === id);
      if (!item) return null;
      item.reply = reply;
      item.status = 'Resolved';
      item.repliedAt = new Date().toISOString();
      return item;
    });

    if (!updated) {
      res.status(404).json({ error: 'Support message not found' });
      return;
    }
    res.json({ supportMessage: updated });
  });

  app.patch('/api/admin/inquiries/:id', requireAdmin, async (req, res) => {
    const id = cleanStr(req.params.id, 60);
    const status = cleanStr(req.body?.status, 20) as 'New' | 'Contacted' | 'Closed';
    if (!['New', 'Contacted', 'Closed'].includes(status)) {
      res.status(400).json({ error: 'Invalid inquiry status' });
      return;
    }
    const updated = await mutateDb((db) => {
      const item = db.inquiries.find((i) => i.id === id);
      if (!item) return null;
      item.status = status;
      return item;
    });
    if (!updated) {
      res.status(404).json({ error: 'Inquiry not found' });
      return;
    }
    res.json({ inquiry: updated });
  });

  // Admin Manage Upcoming Events Showcase
  app.post('/api/admin/events', requireAdmin, async (req, res) => {
    const titleFr = cleanStr(req.body?.titleFr, 120);
    const titleAr = cleanStr(req.body?.titleAr, 120) || titleFr;
    const titleEn = cleanStr(req.body?.titleEn, 120) || titleFr;
    const category = cleanStr(req.body?.category, 40) as ServiceId;
    const date = cleanStr(req.body?.date, 20);
    const timeLabel = cleanStr(req.body?.timeLabel, 40) || '19:30 — 23:30';
    const venueLabel = cleanStr(req.body?.venueLabel, 120) || 'Casablanca';
    const capacity = Number(req.body?.capacity || 150);
    const ticketOrStartingMad = Number(req.body?.ticketOrStartingMad || 1500);
    const descriptionFr = cleanStr(req.body?.descriptionFr, 400);

    if (titleFr.length < 3 || !SERVICE_IDS.includes(category) || !isValidDate(date)) {
      res.status(400).json({ error: 'Valid title, category, and date are required.' });
      return;
    }

    const created = await mutateDb((db) => {
      const evt = {
        id: `evt_${crypto.randomUUID().slice(0, 8)}`,
        title: { fr: titleFr, ar: titleAr, en: titleEn },
        category,
        date,
        timeLabel,
        venueLabel: { fr: venueLabel, ar: venueLabel, en: venueLabel },
        capacity: Math.max(10, Math.round(capacity)),
        ticketOrStartingMad: Math.max(0, Math.round(ticketOrStartingMad)),
        description: {
          fr: descriptionFr || titleFr,
          ar: descriptionFr || titleAr,
          en: descriptionFr || titleEn,
        },
        imageKey: 'corporate' as const,
      };
      db.upcomingEvents.unshift(evt);
      return evt;
    });

    res.status(201).json({ event: created });
  });

  app.delete('/api/admin/events/:id', requireAdmin, async (req, res) => {
    const id = cleanStr(req.params.id, 60);
    await mutateDb((db) => {
      db.upcomingEvents = db.upcomingEvents.filter((e) => e.id !== id);
    });
    res.json({ ok: true });
  });

  // Vite middleware in dev, static serving in production
  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  const PORT = 3000;
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`EVENT PRO server running on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start EVENT PRO server:', err);
  process.exit(1);
});
