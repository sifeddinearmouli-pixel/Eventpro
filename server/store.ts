import fs from 'node:fs';
import path from 'node:path';
import type {
  BlockedSlot,
  ContactInquiry,
  PaymentRecord,
  Reservation,
  SupportMessage,
  UpcomingEventItem,
  UserPublic,
} from '../src/types/eventpro.ts';

export interface StoredUser extends UserPublic {
  passwordHash: string;
}

export interface DatabaseState {
  adminPasswordHash: string | null;
  users: StoredUser[];
  reservations: Reservation[];
  payments: PaymentRecord[];
  blockedSlots: BlockedSlot[];
  supportMessages: SupportMessage[];
  inquiries: ContactInquiry[];
  upcomingEvents: UpcomingEventItem[];
}

const DATA_DIR = path.resolve(process.cwd(), 'data');
const DB_PATH = path.resolve(DATA_DIR, 'eventpro-db.json');

function createSeedState(): DatabaseState {
  const now = new Date().toISOString();
  return {
    adminPasswordHash: null,
    users: [],
    reservations: [
      {
        id: 'res_seed_01',
        reference: 'EVP-2026-8410',
        userId: null,
        customerName: 'Salma Bennani & Karim Tazi',
        customerEmail: 'salma.bennani@example.ma',
        customerPhone: '+212 6 61 44 82 19',
        serviceId: 'wedding',
        packageTier: 'royal',
        date: '2026-12-19',
        timeSlot: 'evening',
        venueId: 'anfa_palace',
        guests: 220,
        optionalServices: ['catering', 'photography', 'videography', 'decoration', 'lighting', 'dj_music'],
        budgetMad: 380000,
        estimatedTotalMad: 374900,
        paidAmountMad: 112470,
        notes: 'Cérémonie traditionnelle et réception moderne avec orchestre andalou.',
        status: 'Confirmed',
        adminNotes: 'Acompte de 30% validé. Coordination florale confirmée.',
        createdAt: now,
        updatedAt: now,
      },
      {
        id: 'res_seed_02',
        reference: 'EVP-2026-8411',
        userId: null,
        customerName: 'Atlas Finance Partners',
        customerEmail: 'events@atlasfinance.ma',
        customerPhone: '+212 5 22 95 10 40',
        serviceId: 'conference',
        packageTier: 'prestige',
        date: '2026-12-12',
        timeSlot: 'full_day',
        venueId: 'tour_blanche_ballroom',
        guests: 160,
        optionalServices: ['catering', 'sound_system', 'lighting', 'hostesses', 'photography'],
        budgetMad: 220000,
        estimatedTotalMad: 211480,
        paidAmountMad: 105740,
        notes: 'Forum annuel des investisseurs à Casablanca avec traduction simultanée.',
        status: 'In Progress',
        adminNotes: 'Équipe technique et hôtesses assignées.',
        createdAt: now,
        updatedAt: now,
      },
      {
        id: 'res_seed_03',
        reference: 'EVP-2026-8412',
        userId: null,
        customerName: 'Nadia Chraibi',
        customerEmail: 'nadia.chraibi@example.ma',
        customerPhone: '+212 6 63 18 77 05',
        serviceId: 'engagement',
        packageTier: 'prestige',
        date: '2026-12-26',
        timeSlot: 'evening',
        venueId: 'ain_diab_terrace',
        guests: 80,
        optionalServices: ['catering', 'decoration', 'photography'],
        budgetMad: 120000,
        estimatedTotalMad: 122200,
        paidAmountMad: 0,
        notes: 'Vue océan au coucher du soleil, thème blanc et or.',
        status: 'Pending',
        createdAt: now,
        updatedAt: now,
      },
    ],
    payments: [
      {
        id: 'pay_seed_01',
        reservationId: 'res_seed_01',
        amountMad: 112470,
        method: 'Virement Bancaire (CMI)',
        label: 'Acompte de réservation (30%)',
        paidAt: now,
      },
      {
        id: 'pay_seed_02',
        reservationId: 'res_seed_02',
        amountMad: 105740,
        method: 'Virement Entreprise',
        label: 'Acompte initial (50%)',
        paidAt: now,
      },
    ],
    blockedSlots: [
      {
        id: 'blk_seed_01',
        date: '2026-12-31',
        timeSlot: 'full_day',
        venueId: 'anfa_palace',
        reason: 'Gala Privé Saint-Sylvestre EVENT PRO',
        createdAt: now,
      },
    ],
    supportMessages: [],
    inquiries: [
      {
        id: 'inq_seed_01',
        name: 'Youssef El Amrani',
        email: 'y.elamrani@maghrebtech.ma',
        phone: '+212 6 61 09 32 11',
        eventType: 'corporate',
        message: 'Souhaite organiser le lancement de notre nouvelle filiale à Casablanca pour 180 invités en janvier.',
        status: 'New',
        createdAt: now,
      },
    ],
    upcomingEvents: [
      {
        id: 'evt_casa_01',
        title: {
          fr: 'Gala Prestige — Nuit d’Anfa',
          ar: 'حفل بريستيج — ليلة أنفا',
          en: 'Prestige Gala — Anfa Night',
        },
        category: 'luxury_vip',
        date: '2026-12-18',
        timeLabel: '20:00 — 01:00',
        venueLabel: {
          fr: 'Pavillon Anfa Palace, Casablanca',
          ar: 'جناح قصر أنفا، الدار البيضاء',
          en: 'Anfa Palace Pavilion, Casablanca',
        },
        capacity: 250,
        ticketOrStartingMad: 2500,
        description: {
          fr: 'Dîner gastronomique aux chandelles, orchestre symphonique et scénographie architecturale face à l’océan.',
          ar: 'عشاء فاخر على ضوء الشموع مع أوركسترا سيمفونية وإخراج فني مطل على المحيط.',
          en: 'Candlelit gastronomic gala dinner, symphonic ensemble, and architectural lighting overlooking the Atlantic.',
        },
        imageKey: 'hero',
      },
      {
        id: 'evt_casa_02',
        title: {
          fr: 'Sommet Leadership & Innovation Casablanca',
          ar: 'قمة القيادة والابتكار الدار البيضاء',
          en: 'Casablanca Leadership & Innovation Summit',
        },
        category: 'conference',
        date: '2026-12-22',
        timeLabel: '09:00 — 18:00',
        venueLabel: {
          fr: 'Grand Auditorium Tour Blanche, Casablanca',
          ar: 'قاعة البرج الأبيض الكبرى، الدار البيضاء',
          en: 'Tour Blanche Grand Ballroom, Casablanca',
        },
        capacity: 320,
        ticketOrStartingMad: 1800,
        description: {
          fr: 'Conférence exécutive réunissant dirigeants, investisseurs et partenaires institutionnels du Maroc.',
          ar: 'مؤتمر تنفيذي يجمع القادة والمستثمرين والشركاء المؤسسيين في المغرب.',
          en: 'Executive conference bringing together business leaders, investors, and institutional partners across Morocco.',
        },
        imageKey: 'corporate',
      },
      {
        id: 'evt_casa_03',
        title: {
          fr: 'Salon Privé des Mariages Royaux',
          ar: 'معرض الأعراس الملكية الخاص',
          en: 'Private Royal Wedding Showcase',
        },
        category: 'wedding',
        date: '2027-01-09',
        timeLabel: '16:00 — 21:30',
        venueLabel: {
          fr: 'Domaine Villa Californie, Casablanca',
          ar: 'فيلا كاليفورنيا، الدار البيضاء',
          en: 'Villa Californie Estate, Casablanca',
        },
        capacity: 120,
        ticketOrStartingMad: 950,
        description: {
          fr: 'Présentation privée de nos collections florales, arts de la table or & obsidienne et dégustations traiteur.',
          ar: 'عرض خاص لتنسيقات الزهور وفنون المائدة الذهبية وتذوق أشهى الأطباق.',
          en: 'Private curation of floral installations, black-and-gold table artistry, and bespoke catering tastings.',
        },
        imageKey: 'wedding',
      },
      {
        id: 'evt_casa_04',
        title: {
          fr: 'Soirée Symphonique & Lounge VIP',
          ar: 'أمسية سيمفونية وصالة كبار الشخصيات',
          en: 'Symphonic Evening & VIP Lounge',
        },
        category: 'concert',
        date: '2027-01-16',
        timeLabel: '20:30 — 23:45',
        venueLabel: {
          fr: 'Terrasse Corniche Ain Diab, Casablanca',
          ar: 'تراس كورنيش عين الذئاب، الدار البيضاء',
          en: 'Ain Diab Corniche Terrace, Casablanca',
        },
        capacity: 180,
        ticketOrStartingMad: 1400,
        description: {
          fr: 'Récital live sous éclairage architectural ambre et espace hospitalité VIP sur mesure.',
          ar: 'حفل موسيقي حي بإضاءة معمارية دافئة ومساحة ضيافة خاصة لكبار الشخصيات.',
          en: 'Live orchestral performance under warm architectural lighting with tailored VIP hospitality suites.',
        },
        imageKey: 'concert',
      },
    ],
  };
}

function ensureLoaded(): DatabaseState {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_PATH)) {
    const seed = createSeedState();
    fs.writeFileSync(DB_PATH, JSON.stringify(seed, null, 2), 'utf8');
    return seed;
  }
  const raw = fs.readFileSync(DB_PATH, 'utf8');
  return JSON.parse(raw) as DatabaseState;
}

let cachedState: DatabaseState = ensureLoaded();
let writeQueue: Promise<void> = Promise.resolve();

export function readDb(): DatabaseState {
  return cachedState;
}

export async function mutateDb<T>(fn: (state: DatabaseState) => T | Promise<T>): Promise<T> {
  let result!: T;
  const task = writeQueue.then(async () => {
    const draft = structuredClone(cachedState);
    result = await fn(draft);
    const tmpPath = `${DB_PATH}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify(draft, null, 2), 'utf8');
    fs.renameSync(tmpPath, DB_PATH);
    cachedState = draft;
  });
  writeQueue = task.then(
    () => undefined,
    () => undefined,
  );
  await task;
  return result;
}
