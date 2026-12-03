import type {
  Language,
  LocalizedText,
  OptionalServiceId,
  PackageTier,
  ServiceId,
  TimeSlotId,
  VenueId,
} from '../types/eventpro';

export const EVENT_IMAGES = {
  hero: '/src/assets/images/hero_casablanca_gala_1796308668222.jpg',
  wedding: '/src/assets/images/service_luxury_wedding_1796308669452.jpg',
  corporate: '/src/assets/images/service_corporate_summit_1796308668408.jpg',
  private: '/src/assets/images/service_private_celebration_1796308668968.jpg',
  concert: '/src/assets/images/service_concert_vip_1796308668857.jpg',
  table: '/src/assets/images/gallery_table_scent_1796308669352.jpg',
  masonryWeddingArch: '/src/assets/images/masonry_wedding_arch_1796310026361.jpg',
  masonryFloralDecor: '/src/assets/images/masonry_floral_decor_1796310027220.jpg',
  masonryEveningSoiree: '/src/assets/images/masonry_evening_soiree_1796310027452.jpg',
  masonryCorporateGala: '/src/assets/images/masonry_corporate_gala_1796310026894.jpg',
  venueAnfaPalace: '/src/assets/images/venue_anfa_palace_1796310357416.jpg',
  venueAinDiabTerrace: '/src/assets/images/venue_ain_diab_terrace_1796310358955.jpg',
  venueVillaCalifornie: '/src/assets/images/venue_villa_californie_1796310358743.jpg',
  venueTourBlanche: '/src/assets/images/venue_tour_blanche_ballroom_1796310358859.jpg',
  venueBouskouraOasis: '/src/assets/images/venue_bouskoura_oasis_1796310359545.jpg',
  beforeAnfaHall: '/src/assets/images/before_anfa_hall_1796310690854.jpg',
  afterAnfaHall: '/src/assets/images/after_anfa_hall_1796310690824.jpg',
  beforeCorporateHall: '/src/assets/images/before_corporate_hall_1796310691263.jpg',
  afterCorporateHall: '/src/assets/images/after_corporate_hall_1796310691725.jpg',
} as const;

export type GalleryCategory = 'weddings' | 'decorations' | 'soirees' | 'corporate';

export type ServiceCategoryGroup = 'weddings' | 'corporate' | 'private';

export interface ServiceCatalogItem {
  id: ServiceId;
  indexLabel: string;
  categoryGroup: ServiceCategoryGroup;
  title: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  startingPriceMad: number;
  imageUrl?: string;
  motifLabel: LocalizedText;
  includedServices: LocalizedText[];
  recommendedOptions: OptionalServiceId[];
  packages: {
    tier: PackageTier;
    name: LocalizedText;
    priceMad: number;
    maxGuests: number;
    highlights: LocalizedText[];
  }[];
}

export const SERVICES_CATALOG: ServiceCatalogItem[] = [
  {
    id: 'wedding',
    indexLabel: '01',
    categoryGroup: 'weddings',
    title: {
      fr: 'Organisation de Mariage',
      ar: 'تنظيم حفلات الزفاف',
      en: 'Wedding Organization',
    },
    tagline: {
      fr: 'Cérémonies contemporaines & réceptions royales à Casablanca',
      ar: 'حفلات زفاف معاصرة واستقبالات ملكية في الدار البيضاء',
      en: 'Contemporary ceremonies & royal receptions in Casablanca',
    },
    description: {
      fr: 'Direction artistique complète, coordination des négafas, orchestre traditionnel ou philharmonique, scénographie florale et accueil protocolaire pour un mariage inoubliable.',
      ar: 'إدارة فنية شاملة، تنسيق الإطلالات والفرقة الموسيقية، ديكور الزهور الفاخر واستقبال الضيوف بأعلى معايير الضيافة المغربية.',
      en: 'End-to-end artistic direction, ceremonial coordination, floral architecture, and white-glove guest hospitality tailored to Moroccan and international traditions.',
    },
    startingPriceMad: 45000,
    imageUrl: EVENT_IMAGES.wedding,
    motifLabel: { fr: 'Collection Nuptiale', ar: 'مجموعة الأعراس', en: 'Bridal Collection' },
    includedServices: [
      { fr: 'Directeur de mariage dédié & régie jour J', ar: 'مدير حفل مخصص وطاقم تنسيق ليوم الزفاف', en: 'Dedicated wedding director & day-of production team' },
      { fr: 'Scénographie table d’honneur or & ivoire', ar: 'تصميم طاولة الشرف باللونين الذهبي والعاجي', en: 'Signature gold & ivory head table scenography' },
      { fr: 'Coordination traiteur, négafa & artistes', ar: 'تنسيق المطعم والفرقة الموسيقية والفنانين', en: 'Vendor synchronization across catering, music & protocol' },
      { fr: 'Plan de salle architectural 3D', ar: 'مخطط معماري ثلاثي الأبعاد للقاعة', en: 'Architectural 3D seating & flow blueprint' },
    ],
    recommendedOptions: ['catering', 'photography', 'videography', 'decoration', 'lighting'],
    packages: [
      {
        tier: 'essential',
        name: { fr: 'Essentiel', ar: 'الباقة الأساسية', en: 'Essential' },
        priceMad: 45000,
        maxGuests: 120,
        highlights: [
          { fr: 'Coordination complète & rétroplanning', ar: 'تنسيق كامل وجدول زمني دقيق', en: 'Full planning & timeline management' },
          { fr: 'Décoration florale de cérémonie', ar: 'تزيين بالزهور لمراسم الاستقبال', en: 'Signature floral ceremony staging' },
        ],
      },
      {
        tier: 'prestige',
        name: { fr: 'Prestige', ar: 'باقة بريستيج', en: 'Prestige' },
        priceMad: 95000,
        maxGuests: 250,
        highlights: [
          { fr: 'Scénographie sur mesure & luminaires laiton', ar: 'سينوغرافيا مخصصة وفوانيس نحاسية', en: 'Custom scenography & brass lighting design' },
          { fr: 'Équipe d’accueil bilingue & logistique VIP', ar: 'فريق استقبال ولوجستيك كبار الشخصيات', en: 'Bilingual hospitality & VIP guest coordination' },
        ],
      },
      {
        tier: 'royal',
        name: { fr: 'Royal Casablanca', ar: 'الباقة الملكية', en: 'Royal Casablanca' },
        priceMad: 185000,
        maxGuests: 500,
        highlights: [
          { fr: 'Production grand format & structures architecturales', ar: 'إنتاج ضخم وهياكل ديكور معمارية', en: 'Full estate transformation & architectural structures' },
          { fr: 'Conciergerie privée 7j/7 & suite nuptiale', ar: 'خدمة كونسيرج خاصة على مدار الأسبوع', en: '24/7 private concierge & multi-day celebration management' },
        ],
      },
    ],
  },
  {
    id: 'birthday',
    indexLabel: '02',
    categoryGroup: 'private',
    title: {
      fr: 'Anniversaires sur Mesure',
      ar: 'حفلات أعياد الميلاد',
      en: 'Birthday Parties',
    },
    tagline: {
      fr: 'Réceptions privées élégantes pour petits et grands jalons',
      ar: 'حفلات خاصة أنيقة لجميع الأعمار والمناسبات',
      en: 'Tailored private celebrations for milestone birthdays',
    },
    description: {
      fr: 'Des dîners intimistes sur rooftop à Ain Diab aux soirées thématiques spectaculaires en villa privée, nous créons une atmosphère mémorable et fluide.',
      ar: 'من حفلات العشاء الحميمية على أسطح عين الذئاب إلى السهرات الفاخرة في الفيلات الخاصة، نبتكر أجواء لا تُنسى.',
      en: 'From sunset rooftop dinners along Ain Diab to bespoke private villa soirées, we craft celebratory atmospheres with zero stress.',
    },
    startingPriceMad: 12000,
    imageUrl: EVENT_IMAGES.private,
    motifLabel: { fr: 'Célébration Privée', ar: 'احتفال خاص', en: 'Milestone Soirée' },
    includedServices: [
      { fr: 'Concept créatif & identité visuelle', ar: 'فكرة إبداعية وهوية بصرية للحفل', en: 'Bespoke theme concept & visual styling' },
      { fr: 'Gâteau signature & bar à desserts', ar: 'كعكة فاخرة وركن حلويات', en: 'Custom centerpiece cake & pastry styling' },
      { fr: 'Animation musicale & éclairage d’ambiance', ar: 'تنشيط موسيقي وإضاءة دافئة', en: 'Curated music programming & warm ambient lighting' },
    ],
    recommendedOptions: ['dj_music', 'photography', 'decoration', 'catering'],
    packages: [
      {
        tier: 'essential',
        name: { fr: 'Essentiel', ar: 'الأساسية', en: 'Essential' },
        priceMad: 12000,
        maxGuests: 40,
        highlights: [
          { fr: 'Décoration table & ballonnerie chic', ar: 'تزيين الطاولات بأسلوب راقٍ', en: 'Elevated table styling & backdrop' },
          { fr: 'Régisseur présent sur place', ar: 'مشرف تنسيق طوال الحفل', en: 'On-site event coordinator' },
        ],
      },
      {
        tier: 'prestige',
        name: { fr: 'Prestige', ar: 'بريستيج', en: 'Prestige' },
        priceMad: 26000,
        maxGuests: 90,
        highlights: [
          { fr: 'Photocall architectural & DJ set', ar: 'منصة تصوير معمارية ودي جي', en: 'Architectural photo backdrop & DJ set' },
          { fr: 'Cocktail dînatoire signature', ar: 'كوكتيل عشاء فاخر', en: 'Curated cocktail reception setup' },
        ],
      },
      {
        tier: 'royal',
        name: { fr: 'Royal', ar: 'الملكية', en: 'Royal' },
        priceMad: 52000,
        maxGuests: 180,
        highlights: [
          { fr: 'Privatisation villa & scénographie totale', ar: 'تجهيز شامل لفيلا خاصة', en: 'Full villa transformation & custom lighting' },
          { fr: 'Artistes live & sécurité discrète', ar: 'عروض حية وأمن خاص', en: 'Live entertainment & discreet security' },
        ],
      },
    ],
  },
  {
    id: 'corporate',
    indexLabel: '03',
    categoryGroup: 'corporate',
    title: {
      fr: 'Événements d’Entreprise',
      ar: 'فعاليات الشركات',
      en: 'Corporate Events',
    },
    tagline: {
      fr: 'Lancements de produits, dîners de gala & soirées corporate',
      ar: 'إطلاق المنتجات، حفلات العشاء الرسمية ولقاءات الشركات',
      en: 'Product launches, executive galas & brand showcases',
    },
    description: {
      fr: 'Valorisez l’image de votre entreprise à Casablanca grâce à une production scénique millimétrée, un accueil protocolaire irréprochable et des solutions audiovisuelles haute fidélité.',
      ar: 'عزز صورة مؤسستك في الدار البيضاء بإنتاج مسرحي دقيق، استقبال بروتوكولي راقٍ وحلول سمعية بصرية عالية الدقة.',
      en: 'Elevate corporate brand equity in Casablanca with precision stage architecture, executive protocol, and broadcast-grade AV production.',
    },
    startingPriceMad: 28000,
    imageUrl: EVENT_IMAGES.hero,
    motifLabel: { fr: 'Production Corporate', ar: 'إنتاج الشركات', en: 'Executive Production' },
    includedServices: [
      { fr: 'Scénographie aux couleurs de votre marque', ar: 'تصميم مسرحي وفق الهوية البصرية للشركة', en: 'Brand-aligned stage & spatial branding' },
      { fr: 'Gestion des invitations & accréditations', ar: 'إدارة الدعوات وبطاقات الدخول', en: 'Guest accreditation & VIP check-in desk' },
      { fr: 'Régie audiovisuelle & timing strict', ar: 'إدارة سمعية بصرية وجدولة دقيقة', en: 'Dedicated AV technical director & cue-to-cue timing' },
    ],
    recommendedOptions: ['sound_system', 'lighting', 'hostesses', 'catering', 'videography'],
    packages: [
      {
        tier: 'essential',
        name: { fr: 'Business', ar: 'أعمال', en: 'Business' },
        priceMad: 28000,
        maxGuests: 80,
        highlights: [
          { fr: 'Cocktail networking & sonorisation', ar: 'كوكتيل تواصل ونظام صوتي', en: 'Networking reception & speech audio' },
          { fr: 'Signalétique & accueil', ar: 'لافتات إرشادية واستقبال', en: 'Branded signage & welcome desk' },
        ],
      },
      {
        tier: 'prestige',
        name: { fr: 'Executive', ar: 'تنفيذي', en: 'Executive' },
        priceMad: 62000,
        maxGuests: 220,
        highlights: [
          { fr: 'Mur LED, éclairage architectural & hôtesses', ar: 'شاشات عرض وإضاءة معمارية ومضيفات', en: 'LED backdrop, architectural lighting & hostesses' },
          { fr: 'Dîner assis ou lancement immersif', ar: 'عشاء رسمي أو حفل إطلاق متكامل', en: 'Formal gala dinner or product reveal' },
        ],
      },
      {
        tier: 'royal',
        name: { fr: 'Summit Flagship', ar: 'القمة الكبرى', en: 'Summit Flagship' },
        priceMad: 125000,
        maxGuests: 500,
        highlights: [
          { fr: 'Production multi-salles & presse', ar: 'إنتاج متعدد القاعات وتغطية إعلامية', en: 'Multi-zone production & press coordination' },
          { fr: 'Transport VIP & sécurité renforcée', ar: 'نقل كبار الشخصيات وحماية أمنية', en: 'Chauffeur fleet & executive security' },
        ],
      },
    ],
  },
  {
    id: 'conference',
    indexLabel: '04',
    categoryGroup: 'corporate',
    title: {
      fr: 'Conférences & Séminaires',
      ar: 'المؤتمرات والندوات',
      en: 'Conferences & Seminars',
    },
    tagline: {
      fr: 'Forums économiques, colloques & journées d’études',
      ar: 'المنتديات الاقتصادية والملتقيات العلمية والمهنية',
      en: 'Economic forums, executive symposiums & leadership summits',
    },
    description: {
      fr: 'Configuration d’auditoriums, cabines de traduction simultanée, pauses café gastronomiques et captation multicaméra pour vos conférences nationales et internationales.',
      ar: 'تجهيز القاعات الكبرى، الترجمة الفورية، استراحات القهوة الراقية والتصوير الاحترافي لمؤتمراتكم الوطنية والدولية.',
      en: 'Auditorium staging, simultaneous interpretation booths, executive catering breaks, and multi-camera capture for summits in Casablanca.',
    },
    startingPriceMad: 32000,
    imageUrl: EVENT_IMAGES.corporate,
    motifLabel: { fr: 'Forum & Congrès', ar: 'منتدى ومؤتمر', en: 'Summit & Forum' },
    includedServices: [
      { fr: 'Scène plénière, pupitre & écrans de rappel', ar: 'منصة رئيسية وشاشات عرض للمتحدثين', en: 'Plenary stage, lectern & confidence monitors' },
      { fr: 'Gestion intervenants & badges participants', ar: 'إدارة المتحدثين وبطاقات المشاركين', en: 'Speaker greenroom & delegate badging' },
      { fr: 'Sonorisation conférence haute clarté', ar: 'نظام صوتي عالي الوضوح للمؤتمرات', en: 'Crystal-clear conference microphone array' },
    ],
    recommendedOptions: ['sound_system', 'lighting', 'hostesses', 'catering', 'videography'],
    packages: [
      {
        tier: 'essential',
        name: { fr: 'Séminaire', ar: 'ندوة', en: 'Seminar' },
        priceMad: 32000,
        maxGuests: 100,
        highlights: [
          { fr: 'Salle équipée & projection HD', ar: 'قاعة مجهزة وعرض عالي الدقة', en: 'Equipped conference room & HD projection' },
          { fr: '2 pauses café & accueil', ar: 'استراحتا قهوة واستقبال', en: 'Two coffee breaks & welcome desk' },
        ],
      },
      {
        tier: 'prestige',
        name: { fr: 'Congrès', ar: 'مؤتمر', en: 'Congress' },
        priceMad: 70000,
        maxGuests: 280,
        highlights: [
          { fr: 'Scène design & traduction simultanée prête', ar: 'منصة مصممة وتجهيز للترجمة الفورية', en: 'Custom stage & interpretation readiness' },
          { fr: 'Déjeuner d’affaires & captation vidéo', ar: 'غداء عمل وتصوير فيديو احترافي', en: 'Executive luncheon & video recording' },
        ],
      },
      {
        tier: 'royal',
        name: { fr: 'Forum International', ar: 'منتدى دولي', en: 'International Forum' },
        priceMad: 140000,
        maxGuests: 600,
        highlights: [
          { fr: 'Auditorium complet + ateliers parallèles', ar: 'قاعة كبرى مع ورشات موازية', en: 'Main auditorium + breakout workshop rooms' },
          { fr: 'Protocole VIP, presse & diffusion live', ar: 'بروتوكول كبار الشخصيات وبث مباشر', en: 'VIP protocol, press lounge & livestreaming' },
        ],
      },
    ],
  },
  {
    id: 'engagement',
    indexLabel: '05',
    categoryGroup: 'weddings',
    title: {
      fr: 'Fiançailles & Drib Sdak',
      ar: 'حفلات الخطوبة وعقد القران',
      en: 'Engagement Parties',
    },
    tagline: {
      fr: 'L’élégance intime d’une promesse célébrée avec raffinement',
      ar: 'أناقة حميمية للاحتفاء ببداية المشوار بأرقى التفاصيل',
      en: 'Intimate elegance celebrating the beginning of your journey',
    },
    description: {
      fr: 'Mise en scène florale raffinée, coin photo lumineux, accueil thé à la menthe et pâtisseries fines pour réunir vos deux familles dans un cadre harmonieux.',
      ar: 'تنسيق زهور راقٍ، ركن تصوير أنيق، ضيافة الشاي المغربي والحلويات الفاخرة لجمع العائلتين في أجواء متناغمة.',
      en: 'Refined floral framing, luminous photo lounges, and elevated Moroccan hospitality uniting both families in timeless style.',
    },
    startingPriceMad: 18000,
    imageUrl: EVENT_IMAGES.table,
    motifLabel: { fr: 'Union & Famille', ar: 'خطوبة وعائلة', en: 'Family Union' },
    includedServices: [
      { fr: 'Arche florale & salon des mariés', ar: 'قوس زهور وركن العروسين', en: 'Floral arch & ceremonial seating vignette' },
      { fr: 'Art de la table porcelaine noire & or', ar: 'فنون المائدة بالبورسلين الأسود والذهب', en: 'Black & brushed gold table styling' },
      { fr: 'Coordination musique traditionnelle ou acoustique', ar: 'تنسيق الموسيقى التقليدية أو الهادئة', en: 'Traditional or acoustic ensemble coordination' },
    ],
    recommendedOptions: ['decoration', 'photography', 'catering', 'lighting'],
    packages: [
      {
        tier: 'essential',
        name: { fr: 'Intime', ar: 'حميمية', en: 'Intimate' },
        priceMad: 18000,
        maxGuests: 50,
        highlights: [
          { fr: 'Salon d’honneur & compositions florales', ar: 'جلسة الشرف وتنسيقات الزهور', en: 'Ceremonial lounge & fresh florals' },
          { fr: 'Coordination complète de la soirée', ar: 'تنسيق كامل للأمسية', en: 'Evening flow coordination' },
        ],
      },
      {
        tier: 'prestige',
        name: { fr: 'Prestige', ar: 'بريستيج', en: 'Prestige' },
        priceMad: 38000,
        maxGuests: 120,
        highlights: [
          { fr: 'Dîner de gala familial & éclairage bougies', ar: 'عشاء عائلي فاخر وإضاءة الشموع', en: 'Seated family dinner & candlelit design' },
          { fr: 'Reportage photo & vidéo court métrage', ar: 'تغطية تصوير وفيديو قصير', en: 'Editorial photography & highlight reel' },
        ],
      },
      {
        tier: 'royal',
        name: { fr: 'Signature', ar: 'سيجنتشر', en: 'Signature' },
        priceMad: 78000,
        maxGuests: 220,
        highlights: [
          { fr: 'Privatisation palais ou jardin d’Anfa', ar: 'حجز حديقة أو قصر خاص بأنفا', en: 'Private Anfa estate & full floral ceiling' },
          { fr: 'Orchestre & service majordome', ar: 'أوركسترا وخدمة ضيافة خاصة', en: 'Live orchestra & dedicated butler service' },
        ],
      },
    ],
  },
  {
    id: 'concert',
    indexLabel: '08',
    categoryGroup: 'private',
    title: {
      fr: 'Concerts & Spectacles',
      ar: 'الحفلات الموسيقية والترفيه',
      en: 'Concerts & Entertainment',
    },
    tagline: {
      fr: 'Production scénique, acoustique & hospitalité backstage VIP',
      ar: 'إنتاج مسرحي، هندسة صوتية وضيافة كبار الشخصيات',
      en: 'Live concert production, acoustics & backstage VIP hospitality',
    },
    description: {
      fr: 'Conception de scènes architecturales, ingénierie son et lumière grand format, loges artistes et gestion complète des flux spectateurs à Casablanca.',
      ar: 'تصميم المسارح المعمارية، هندسة الصوت والإضاءة الاحترافية، غرف الفنانين وإدارة تدفق الجمهور بالدار البيضاء.',
      en: 'Concert-grade stage engineering, acoustic arrays, architectural light shows, artist hospitality, and crowd security management.',
    },
    startingPriceMad: 55000,
    imageUrl: EVENT_IMAGES.concert,
    motifLabel: { fr: 'Scène & Acoustique', ar: 'المسرح والصوت', en: 'Live Stage' },
    includedServices: [
      { fr: 'Ingénierie acoustique & scène modulaire', ar: 'هندسة صوتية ومسرح معياري', en: 'Acoustic engineering & modular staging' },
      { fr: 'Show lumière synchronisé', ar: 'عرض ضوئي متزامن', en: 'Time-coded architectural light show' },
      { fr: 'Gestion loges artistes & sécurité périmétrique', ar: 'إدارة كواليس الفنانين والأمن', en: 'Artist greenrooms & perimeter security' },
    ],
    recommendedOptions: ['sound_system', 'lighting', 'security', 'hostesses', 'videography'],
    packages: [
      {
        tier: 'essential',
        name: { fr: 'Showcase', ar: 'شوكيس', en: 'Showcase' },
        priceMad: 55000,
        maxGuests: 200,
        highlights: [
          { fr: 'Scène concert intime & façade son', ar: 'مسرح حميمي ونظام صوتي متكامل', en: 'Intimate showcase stage & line-array sound' },
          { fr: 'Éclairage scénique ambre & or', ar: 'إضاءة مسرحية ذهبية ودافئة', en: 'Warm amber stage lighting rig' },
        ],
      },
      {
        tier: 'prestige',
        name: { fr: 'Grand Concert', ar: 'حفل كبير', en: 'Grand Concert' },
        priceMad: 120000,
        maxGuests: 600,
        highlights: [
          { fr: 'Espace loges VIP & bars lounge', ar: 'مقصورات كبار الشخصيات وصالات ضيافة', en: 'VIP balcony lounges & hospitality bars' },
          { fr: 'Régie lumière DMX & captation multi-cam', ar: 'إدارة إضاءة متقدمة وتصوير متعدد الكاميرات', en: 'Full DMX show & multi-cam recording' },
        ],
      },
      {
        tier: 'royal',
        name: { fr: 'Festival Arena', ar: 'مهرجان كبرى', en: 'Festival Arena' },
        priceMad: 260000,
        maxGuests: 1500,
        highlights: [
          { fr: 'Production grand spectacle clé en main', ar: 'إنتاج مهرجان متكامل من الألف إلى الياء', en: 'Turnkey arena-scale live entertainment production' },
          { fr: 'Contrôle d’accès VIP & transport artistes', ar: 'تنظيم الدخول ونقل الفنانين', en: 'Full crowd control & artist chauffeur fleet' },
        ],
      },
    ],
  },
  {
    id: 'private_party',
    indexLabel: '06',
    categoryGroup: 'private',
    title: {
      fr: 'Soirées Privées',
      ar: 'الحفلات الخاصة',
      en: 'Private Parties',
    },
    tagline: {
      fr: 'Afterworks exclusifs, vernissages & dîners confidentiels',
      ar: 'سهرات حصرية، حفلات افتتاح وعشاء خاص',
      en: 'Exclusive soirées, gallery previews & confidential dinners',
    },
    description: {
      fr: 'Une ambiance feutrée et contemporaine pour vos réceptions privées à Casablanca : mobilier design noir et or, mixologie créative et programmation musicale sur mesure.',
      ar: 'أجواء راقية ومعاصرة لحفلاتكم الخاصة في الدار البيضاء مع أثاث مصمم، ضيافة فاخرة وموسيقى مختارة.',
      en: 'Curated private parties in Casablanca featuring bespoke black-and-gold lounge architecture, signature mixology, and discreet hospitality.',
    },
    startingPriceMad: 15000,
    motifLabel: { fr: 'Salon Nocturne', ar: 'سهرة خاصة', en: 'Nocturnal Lounge' },
    includedServices: [
      { fr: 'Aménagement salon lounge & éclairage tamisé', ar: 'تجهيز جلسات لاونج وإضاءة خافتة', en: 'Designer lounge layout & mood lighting' },
      { fr: 'Sélection musicale & sonorisation discrète', ar: 'اختيارات موسيقية ونظام صوتي نقي', en: 'Curated soundscape & discreet audio' },
      { fr: 'Service bar & accueil personnalisé', ar: 'خدمة ضيافة واستقبال شخصي', en: 'Bespoke beverage service & host greeting' },
    ],
    recommendedOptions: ['dj_music', 'furniture', 'lighting', 'catering', 'security'],
    packages: [
      {
        tier: 'essential',
        name: { fr: 'Lounge', ar: 'لاونج', en: 'Lounge' },
        priceMad: 15000,
        maxGuests: 50,
        highlights: [
          { fr: 'Mobilier contemporain & bougies', ar: 'أثاث عصري وشموع فاخرة', en: 'Contemporary lounge furniture & candlelight' },
          { fr: 'Coordinateur de soirée', ar: 'منسق سهرة متخصص', en: 'Evening production host' },
        ],
      },
      {
        tier: 'prestige',
        name: { fr: 'Soirée Or', ar: 'السهرة الذهبية', en: 'Golden Soirée' },
        priceMad: 34000,
        maxGuests: 130,
        highlights: [
          { fr: 'DJ résident, saxophoniste & bar signature', ar: 'دي جي وعازف ساكسفون وركن مشروبات', en: 'Resident DJ, live sax & signature bar' },
          { fr: 'Éclairage architectural terrasse', ar: 'إضاءة معمارية للتراس', en: 'Architectural terrace illumination' },
        ],
      },
      {
        tier: 'royal',
        name: { fr: 'Cercle Privé', ar: 'النخبة الخاصة', en: 'Private Circle' },
        priceMad: 68000,
        maxGuests: 250,
        highlights: [
          { fr: 'Privatisation complète de domaine', ar: 'حجز كامل لقصر أو فيلا فاخرة', en: 'Full private estate buyout & bespoke decor' },
          { fr: 'Sécurité VIP & voiturier', ar: 'أمن خاص وخدمة ركن السيارات', en: 'Discreet VIP security & valet service' },
        ],
      },
    ],
  },
  {
    id: 'graduation',
    indexLabel: '07',
    categoryGroup: 'weddings',
    title: {
      fr: 'Remises de Diplômes',
      ar: 'حفلات التخرج',
      en: 'Graduation Celebrations',
    },
    tagline: {
      fr: 'Cérémonies académiques & bals de promotion mémorables',
      ar: 'مراسم التخرج الأكاديمية وحفلات التكريم الراقية',
      en: 'Academic ceremonies & memorable commencement galas',
    },
    description: {
      fr: 'Pour écoles supérieures, universités ou célébrations familiales : estrade cérémonielle, projection souvenir, studio portrait et réception festive.',
      ar: 'للمدارس العليا والجامعات أو الاحتفالات العائلية: منصة تكريم، عروض بصرية، استوديو صور واستقبال احتفالي.',
      en: 'Designed for universities, business schools, and proud families: ceremonial staging, portrait studios, and commencement gala dinners.',
    },
    startingPriceMad: 14000,
    motifLabel: { fr: 'Honneur & Promotion', ar: 'التفوق والتخرج', en: 'Commencement' },
    includedServices: [
      { fr: 'Scène de remise officielle & pupitre', ar: 'منصة تسليم الشهادات والخطابة', en: 'Commencement stage & ceremonial podium' },
      { fr: 'Espace studio photo diplômés', ar: 'ركن تصوير احترافي للخريجين', en: 'Editorial graduation portrait corner' },
      { fr: 'Sonorisation discours & playlist gala', ar: 'صوتيات للخطابات وحفل التخرج', en: 'Speech audio & gala celebration playlist' },
    ],
    recommendedOptions: ['photography', 'videography', 'sound_system', 'catering', 'hostesses'],
    packages: [
      {
        tier: 'essential',
        name: { fr: 'Lauréat', ar: 'المتفوق', en: 'Laureate' },
        priceMad: 14000,
        maxGuests: 70,
        highlights: [
          { fr: 'Décor académique & cocktail', ar: 'ديكور أكاديمي وكوكتيل استقبال', en: 'Academic backdrop & reception toast' },
          { fr: 'Photographe dédié', ar: 'مصور فوتوغرافي مخصص', en: 'Dedicated portrait photographer' },
        ],
      },
      {
        tier: 'prestige',
        name: { fr: 'Promotion', ar: 'الدفعة', en: 'Class Gala' },
        priceMad: 29000,
        maxGuests: 180,
        highlights: [
          { fr: 'Dîner de gala & projection rétrospective', ar: 'عشاء احتفالي وعرض ذكريات الدفعة', en: 'Gala dinner & tribute projection' },
          { fr: 'DJ & remise des distinctions', ar: 'دي جي ومراسم توزيع الجوائز', en: 'Awards flow & celebration DJ' },
        ],
      },
      {
        tier: 'royal',
        name: { fr: 'Campus Prestige', ar: 'الحفل الجامعي الكبير', en: 'Grand Commencement' },
        priceMad: 58000,
        maxGuests: 400,
        highlights: [
          { fr: 'Production grand auditorium & hôtesses', ar: 'تجهيز قاعة كبرى ومضيفات استقبال', en: 'Full auditorium production & hostesses' },
          { fr: 'Aftermovie 4K & mobilier complet', ar: 'فيلم توثيقي 4K وتجهيز الأثاث', en: '4K highlight film & full banquet furniture' },
        ],
      },
    ],
  },
  {
    id: 'baby_shower',
    indexLabel: '09',
    categoryGroup: 'weddings',
    title: {
      fr: 'Baby Showers & Naissances',
      ar: 'حفلات استقبال المولود',
      en: 'Baby Showers',
    },
    tagline: {
      fr: 'Douceur, poésie florale et accueil chaleureux en famille',
      ar: 'لمسة ناعمة وتنسيق زهري لاستقبال المولود الجديد',
      en: 'Gentle floral artistry & refined family welcomes',
    },
    description: {
      fr: 'Tables sucrées artisanales, arches pastel et dorées, ateliers souvenirs et goûter raffiné dans un salon ou jardin ensoleillé de Casablanca.',
      ar: 'موائد حلويات راقية، أقواس زهور ذهبية، أنشطة تذكارية وضيافة دافئة في صالون أو حديقة بالدار البيضاء.',
      en: 'Artisanal sweet tables, ivory-and-gold botanical arches, and warm afternoon tea hospitality in Casablanca gardens or salons.',
    },
    startingPriceMad: 9500,
    motifLabel: { fr: 'Nouvelle Vie', ar: 'مولود جديد', en: 'Botanical Welcome' },
    includedServices: [
      { fr: 'Sweet table & composition florale douce', ar: 'ركن حلويات وتنسيق زهور ناعم', en: 'Bespoke sweet table & soft floral styling' },
      { fr: 'Coin accueil cadeaux & livre d’or', ar: 'ركن الهدايا وسجل الذكريات', en: 'Gift display & keepsake guestbook station' },
      { fr: 'Coordination complète de l’après-midi', ar: 'تنظيم كامل للحفل', en: 'Seamless afternoon host coordination' },
    ],
    recommendedOptions: ['decoration', 'photography', 'catering', 'furniture'],
    packages: [
      {
        tier: 'essential',
        name: { fr: 'Douceur', ar: 'الناعمة', en: 'Gentle' },
        priceMad: 9500,
        maxGuests: 35,
        highlights: [
          { fr: 'Décoration table & arche photo', ar: 'تزيين الطاولة وقوس التصوير', en: 'Styled tea table & photo arch' },
          { fr: 'Pâtisseries & rafraîchissements', ar: 'حلويات فاخرة ومشروبات', en: 'Fine pastries & refreshments' },
        ],
      },
      {
        tier: 'prestige',
        name: { fr: 'Jardin Blanc', ar: 'الحديقة البيضاء', en: 'Ivory Garden' },
        priceMad: 21000,
        maxGuests: 75,
        highlights: [
          { fr: 'Brunch ou goûter gastronomique complet', ar: 'بوفيه غداء أو شاي متكامل', en: 'Full gourmet afternoon reception' },
          { fr: 'Photographe & papeterie personnalisée', ar: 'مصور فوتوغرافي وبطاقات مخصصة', en: 'Photographer & custom stationery' },
        ],
      },
      {
        tier: 'royal',
        name: { fr: 'Berceau d’Or', ar: 'المهد الذهبي', en: 'Golden Cradle' },
        priceMad: 42000,
        maxGuests: 140,
        highlights: [
          { fr: 'Privatisation jardin + violoniste live', ar: 'حجز حديقة خاصة مع عازف كمان', en: 'Private garden venue & live string soloist' },
          { fr: 'Cadeaux invités sur mesure', ar: 'هدايا تذكارية فاخرة للضيوف', en: 'Bespoke keepsake favors for every guest' },
        ],
      },
    ],
  },
  {
    id: 'luxury_vip',
    indexLabel: '10',
    categoryGroup: 'private',
    title: {
      fr: 'Événements Luxe & VIP',
      ar: 'الفعاليات الفاخرة وكبار الشخصيات',
      en: 'Luxury & VIP Events',
    },
    tagline: {
      fr: 'Production haute couture, confidentialité absolue & protocole royal',
      ar: 'إنتاج فاخر للغاية، سرية تامة وبروتوكول رفيع المستوى',
      en: 'Haute-couture production, absolute discretion & royal protocol',
    },
    description: {
      fr: 'Service sur mesure dédié aux personnalités, maisons de haute joaillerie, ambassades et familles exigeantes. Chaque projet fait l’objet d’une direction créative unique.',
      ar: 'خدمة مخصصة للشخصيات الرفيعة ودور المجوهرات والسفارات والعائلات المرموقة بإخراج إبداعي فريد.',
      en: 'Bespoke direction for dignitaries, luxury maisons, embassies, and discerning private hosts requiring unmatched craftsmanship and discretion.',
    },
    startingPriceMad: 75000,
    motifLabel: { fr: 'Haute Production', ar: 'الفخامة المطلقة', en: 'Haute Production' },
    includedServices: [
      { fr: 'Direction artistique exclusive & NDA strict', ar: 'إدارة فنية حصرية وسرية تامة', en: 'Exclusive creative direction & strict NDA' },
      { fr: 'Protocole VIP, chauffeurs & sécurité privée', ar: 'بروتوكول كبار الشخصيات وسائقون وحماية', en: 'Diplomatic/VIP protocol, chauffeurs & security' },
      { fr: 'Menu gastronomique signé par chef privé', ar: 'قائمة طعام راقية بإشراف شيف خاص', en: 'Private chef tasting menu & sommelier pairings' },
    ],
    recommendedOptions: ['catering', 'decoration', 'lighting', 'security', 'transportation', 'hostesses'],
    packages: [
      {
        tier: 'essential',
        name: { fr: 'Privé VIP', ar: 'كبار الشخصيات', en: 'VIP Salon' },
        priceMad: 75000,
        maxGuests: 60,
        highlights: [
          { fr: 'Dîner confidentiel haute gastronomie', ar: 'عشاء سري فاخر', en: 'Confidential haute-gastronomy dinner' },
          { fr: 'Accueil voiturier & majordomes', ar: 'استقبال خاص وخدمة فندقية راقية', en: 'Valet arrival & dedicated butlers' },
        ],
      },
      {
        tier: 'prestige',
        name: { fr: 'Maison Prestige', ar: 'دار بريستيج', en: 'Maison Prestige' },
        priceMad: 165000,
        maxGuests: 160,
        highlights: [
          { fr: 'Scénographie architecturale complète', ar: 'سينوغرافيا معمارية متكاملة', en: 'Full architectural stage & floral couture' },
          { fr: 'Flotte berlines de luxe & sécurité', ar: 'أسطول سيارات فاخرة وأمن محترف', en: 'Luxury fleet & diplomatic security team' },
        ],
      },
      {
        tier: 'royal',
        name: { fr: 'Impérial Casablanca', ar: 'إمبريال الدار البيضاء', en: 'Imperial Casablanca' },
        priceMad: 340000,
        maxGuests: 400,
        highlights: [
          { fr: 'Production grand gala sur plusieurs jours', ar: 'إنتاج احتفالي ضخم على عدة أيام', en: 'Multi-day grand gala & international talent' },
          { fr: 'Équipe de production 25+ spécialistes', ar: 'فريق إنتاج يضم أكثر من 25 خبيراً', en: '25+ dedicated senior producers & artisans' },
        ],
      },
    ],
  },
];

export const OPTIONAL_SERVICES_CATALOG: {
  id: OptionalServiceId;
  name: LocalizedText;
  description: LocalizedText;
  priceHint: LocalizedText;
}[] = [
  {
    id: 'catering',
    name: { fr: 'Traiteur Gastronomique', ar: 'خدمات التموين والضيافة الفاخرة', en: 'Gastronomic Catering' },
    description: { fr: 'Cuisine marocaine royale & gastronomie internationale', ar: 'مأكولات مغربية ملكية ومطبخ عالمي راقٍ', en: 'Royal Moroccan & contemporary international menu' },
    priceHint: { fr: '480 MAD / invité', ar: '480 درهم / ضيف', en: '480 MAD / guest' },
  },
  {
    id: 'photography',
    name: { fr: 'Photographie Professionnelle', ar: 'التصوير الفوتوغرافي الاحترافي', en: 'Editorial Photography' },
    description: { fr: 'Reportage complet, portraits & galerie HD livrée sous 7 jours', ar: 'تغطية شاملة وبورتريه وتسليم خلال 7 أيام', en: 'Full coverage, portraits & curated HD gallery' },
    priceHint: { fr: '7 500 MAD forfait', ar: '7,500 درهم', en: '7,500 MAD flat' },
  },
  {
    id: 'videography',
    name: { fr: 'Vidéographie & Drone 4K', ar: 'تصوير الفيديو والدرون 4K', en: '4K Videography & Drone' },
    description: { fr: 'Film cinématographique 4K avec prise de vue aérienne', ar: 'فيلم سينمائي 4K مع تصوير جوي', en: 'Cinema-grade 4K film with aerial sequences' },
    priceHint: { fr: '9 500 MAD forfait', ar: '9,500 درهم', en: '9,500 MAD flat' },
  },
  {
    id: 'dj_music',
    name: { fr: 'DJ & Musique Live', ar: 'دي جي وموسيقى حية', en: 'DJ & Live Music' },
    description: { fr: 'DJ résident, set lounge ou ensemble musical sur mesure', ar: 'دي جي محترف أو فرقة موسيقية حسب الطلب', en: 'Resident DJ, cocktail set, or live musicians' },
    priceHint: { fr: '8 000 MAD forfait', ar: '8,000 درهم', en: '8,000 MAD flat' },
  },
  {
    id: 'decoration',
    name: { fr: 'Décoration & Art Floral', ar: 'الديكور وتنسيق الزهور', en: 'Decoration & Floral Art' },
    description: { fr: 'Compositions florales fraîches, centres de table or & bougies', ar: 'تنسيقات زهور طبيعية وشموع وإكسسوارات ذهبية', en: 'Fresh florals, gold centerpieces & tablescapes' },
    priceHint: { fr: '12 000 MAD + 65 MAD / invité', ar: '12,000 درهم + 65 / ضيف', en: '12,000 MAD + 65 / guest' },
  },
  {
    id: 'lighting',
    name: { fr: 'Éclairage Architectural', ar: 'الإضاءة المعمارية', en: 'Architectural Lighting' },
    description: { fr: 'Projecteurs LED chauds, lustres cristal & mise en lumière façade', ar: 'إضاءة دافئة وثريات وإبراز الواجهات', en: 'Warm DMX uplighting, chandeliers & facade washes' },
    priceHint: { fr: '6 500 MAD forfait', ar: '6,500 درهم', en: '6,500 MAD flat' },
  },
  {
    id: 'sound_system',
    name: { fr: 'Sonorisation Haute Fidélité', ar: 'نظام صوتي عالي الجودة', en: 'Pro Sound System' },
    description: { fr: 'Enceintes Line-Array, micros HF & ingénieur du son dédié', ar: 'سماعات احترافية وميكروفونات ومهندس صوت', en: 'Line-array PA, wireless mics & audio engineer' },
    priceHint: { fr: '7 000 MAD forfait', ar: '7,000 درهم', en: '7,000 MAD flat' },
  },
  {
    id: 'security',
    name: { fr: 'Sécurité & Contrôle VIP', ar: 'الأمن وتنظيم الدخول VIP', en: 'VIP Security' },
    description: { fr: 'Agents certifiés en costume pour accueil et sérénité totale', ar: 'عناصر أمن محترفة بلباس رسمي', en: 'Certified suited security & access control' },
    priceHint: { fr: '4 500 MAD + 25 MAD / invité', ar: '4,500 درهم + 25 / ضيف', en: '4,500 MAD + 25 / guest' },
  },
  {
    id: 'transportation',
    name: { fr: 'Transport & Voitures de Prestige', ar: 'النقل والسيارات الفاخرة', en: 'Luxury Transportation' },
    description: { fr: 'Berlines avec chauffeur & navettes invités à Casablanca', ar: 'سيارات فاخرة مع سائق وحافلات للضيوف', en: 'Chauffeured sedans & executive guest shuttles' },
    priceHint: { fr: '6 000 MAD forfait', ar: '6,000 درهم', en: '6,000 MAD flat' },
  },
  {
    id: 'hostesses',
    name: { fr: 'Hôtesses d’Accueil', ar: 'مضيفات الاستقبال', en: 'Protocol Hostesses' },
    description: { fr: 'Équipe multilingue FR / AR / EN pour accueil et placement', ar: 'فريق استقبال متعدد اللغات لتوجيه الضيوف', en: 'Multilingual FR / AR / EN welcome & seating team' },
    priceHint: { fr: '3 800 MAD + 18 MAD / invité', ar: '3,800 درهم + 18 / ضيف', en: '3,800 MAD + 18 / guest' },
  },
  {
    id: 'furniture',
    name: { fr: 'Mobilier & Équipement', ar: 'الأثاث والتجهيزات', en: 'Furniture & Equipment' },
    description: { fr: 'Chaises Napoléon dorées, tables marbre noir & salons lounge', ar: 'كراسي فاخرة، طاولات أنيقة وأثاث لاونج', en: 'Gold Napoleon chairs, banquet tables & velvet lounges' },
    priceHint: { fr: '5 000 MAD + 85 MAD / invité', ar: '5,000 درهم + 85 / ضيف', en: '5,000 MAD + 85 / guest' },
  },
];

export const VENUES_CATALOG: {
  id: VenueId;
  name: LocalizedText;
  district: LocalizedText;
  description?: LocalizedText;
  imageUrl?: string;
  capacityLabel: string;
  feeMad: number;
}[] = [
  {
    id: 'anfa_palace',
    name: { fr: 'Pavillon Anfa Palace', ar: 'جناح قصر أنفا', en: 'Anfa Palace Pavilion' },
    district: { fr: 'Anfa Supérieur, Casablanca', ar: 'أنفا العليا، الدار البيضاء', en: 'Upper Anfa, Casablanca' },
    description: {
      fr: 'Coupoles sculptées, lustres en cristal de Bohême et sols en marbre noir pour des réceptions royales et galas d’envergure.',
      ar: 'قباب منحوتة، ثريات كريستال فاخرة وأرضيات من الرخام الأسود لاستقبال الأعراس الملكية والحفلات الكبرى.',
      en: 'Vaulted Moroccan arches, crystal chandeliers, and polished black-and-ivory marble built for royal receptions.',
    },
    imageUrl: EVENT_IMAGES.venueAnfaPalace,
    capacityLabel: '80 – 500',
    feeMad: 18000,
  },
  {
    id: 'ain_diab_terrace',
    name: { fr: 'Terrasse Corniche Ain Diab', ar: 'تراس كورنيش عين الذئاب', en: 'Ain Diab Corniche Terrace' },
    district: { fr: 'Boulevard de la Corniche, Casablanca', ar: 'كورنيش عين الذئاب، الدار البيضاء', en: 'La Corniche, Casablanca' },
    description: {
      fr: 'Panorama ouvert sur l’Atlantique au coucher du soleil, pergolas architecturales dorées et salons lounge en plein air.',
      ar: 'إطلالة بانورامية على المحيط الأطلسي عند الغروب مع برجولات ذهبية وجلسات لاونج راقية.',
      en: 'Sunset Atlantic oceanfront panorama featuring warm architectural pergolas and designer open-air lounges.',
    },
    imageUrl: EVENT_IMAGES.venueAinDiabTerrace,
    capacityLabel: '40 – 220',
    feeMad: 14000,
  },
  {
    id: 'villa_californie',
    name: { fr: 'Domaine Villa Californie', ar: 'ضيعة فيلا كاليفورنيا', en: 'Villa Californie Estate' },
    district: { fr: 'Quartier Californie, Casablanca', ar: 'حي كاليفورنيا، الدار البيضاء', en: 'Californie District, Casablanca' },
    description: {
      fr: 'Pavillon en zellige traditionnel entouré de palmiers illuminés et d’un miroir d’eau bordé de lanternes en laiton.',
      ar: 'جناح تقليدي بالزليج المغربي محاط بأشجار النخيل المضاءة وحوض مائي تزينه الفوانيس النحاسية.',
      en: 'Private zellige pavilion framed by illuminated palm groves and a lantern-lined reflecting pool.',
    },
    imageUrl: EVENT_IMAGES.venueVillaCalifornie,
    capacityLabel: '60 – 380',
    feeMad: 22000,
  },
  {
    id: 'tour_blanche_ballroom',
    name: { fr: 'Grand Auditorium Tour Blanche', ar: 'قاعة البرج الأبيض الكبرى', en: 'Tour Blanche Grand Ballroom' },
    district: { fr: 'Centre Ville / Marina, Casablanca', ar: 'وسط المدينة / المارينا، الدار البيضاء', en: 'City Center / Marina, Casablanca' },
    description: {
      fr: 'Salle de bal cinq étoiles à l’acoustique traitée noir et or, scène plénière intégrée et loges VIP en mezzanine.',
      ar: 'قاعة احتفالات خمس نجوم بتصميم صوتي أسود وذهبي مع منصة متكاملة ومقصورات كبار الشخصيات.',
      en: 'Five-star acoustic black-and-gold ballroom equipped with a built-in gala stage and mezzanine VIP balconies.',
    },
    imageUrl: EVENT_IMAGES.venueTourBlanche,
    capacityLabel: '100 – 650',
    feeMad: 25000,
  },
  {
    id: 'bouskoura_oasis',
    name: { fr: 'Jardins Oasis Bouskoura', ar: 'حدائق واحة بوسكورة', en: 'Bouskoura Oasis Gardens' },
    district: { fr: 'Bouskoura Ville Verte, Casablanca', ar: 'بوسكورة المدينة الخضراء، الدار البيضاء', en: 'Bouskoura Green City, Casablanca' },
    description: {
      fr: 'Verrière contemporaine nichée au cœur d’oliviers centenaires pour des dîners botaniques sous les étoiles.',
      ar: 'قاعة زجاجية معاصرة وسط أشجار الزيتون المعمرة لحفلات عشاء ساحرة تحت النجوم.',
      en: 'Glass conservatory pavilion nestled amid century-old olive groves for luminous botanical banquets.',
    },
    imageUrl: EVENT_IMAGES.venueBouskouraOasis,
    capacityLabel: '70 – 450',
    feeMad: 16000,
  },
  {
    id: 'client_venue',
    name: { fr: 'Lieu Privé du Client (Domicile / Entreprise)', ar: 'مكان خاص بالعميل (منزل / شركة)', en: 'Client Private Venue' },
    district: { fr: 'Casablanca & Région', ar: 'الدار البيضاء والنواحي', en: 'Casablanca & Surroundings' },
    capacityLabel: '10 – 1000+',
    feeMad: 0,
  },
];

export const TIME_SLOTS_CATALOG: { id: TimeSlotId; label: LocalizedText; hours: string }[] = [
  { id: 'morning', label: { fr: 'Matinée', ar: 'الفترة الصباحية', en: 'Morning' }, hours: '09:00 – 13:00' },
  { id: 'afternoon', label: { fr: 'Après-midi', ar: 'بعد الزوال', en: 'Afternoon' }, hours: '14:00 – 18:00' },
  { id: 'evening', label: { fr: 'Soirée Gala', ar: 'الفترة المسائية', en: 'Evening Gala' }, hours: '19:00 – 00:00' },
  { id: 'full_day', label: { fr: 'Journée Complète', ar: 'اليوم الكامل', en: 'Full Day' }, hours: '09:00 – 00:00' },
];

export const WHY_CHOOSE_PILLARS: {
  number: string;
  title: LocalizedText;
  description: LocalizedText;
  metric: LocalizedText;
}[] = [
  {
    number: '01',
    title: {
      fr: 'Direction Artistique & Scénographie Unique',
      ar: 'إخراج فني وسينوغرافيا متفردة',
      en: 'Bespoke Creative Direction',
    },
    description: {
      fr: 'Chaque événement est conçu à partir d’une feuille blanche avec plans d’implantation, palette chromatique et éclairage architectural.',
      ar: 'نصمم كل فعالية من الصفر عبر مخططات هندسية، تنسيق لوني وإضاءة معمارية خاصة.',
      en: 'Every production begins with custom spatial floorplans, curated material palettes, and architectural lighting.',
    },
    metric: { fr: '100% sur mesure', ar: 'تصميم خاص 100%', en: '100% bespoke' },
  },
  {
    number: '02',
    title: {
      fr: 'Tarification Transparente en Dirhams (MAD)',
      ar: 'تسعير شفاف بالدرهم المغربي',
      en: 'Transparent MAD Pricing',
    },
    description: {
      fr: 'Notre calculateur en ligne détaille instantanément votre estimation selon le forfait, le lieu et les options retenues, sans frais cachés.',
      ar: 'يحسب نظامنا الإلكتروني التكلفة التقديرية فوراً حسب الباقة والمكان والخدمات المختارة دون رسوم خفية.',
      en: 'Our live estimator itemizes package base, venue allocation, guest scaling, and add-ons with zero hidden surcharges.',
    },
    metric: { fr: 'Devis immédiat', ar: 'تقدير فوري', en: 'Instant breakdown' },
  },
  {
    number: '03',
    title: {
      fr: 'Contrôle des Disponibilités Sans Doublon',
      ar: 'التحقق من التوفر دون تضارب المواعيد',
      en: 'Conflict-Free Slot Locking',
    },
    description: {
      fr: 'Notre système vérifie en temps réel la disponibilité de chaque lieu partenaire à Casablanca afin de garantir l’exclusivité de votre créneau.',
      ar: 'يتحقق نظامنا لحظياً من توفر القاعات الشريكة بالدار البيضاء لضمان حصرية موعدكم.',
      en: 'Real-time availability locks ensure partner estates in Casablanca are never double-booked across overlapping slots.',
    },
    metric: { fr: '0 double réservation', ar: 'دون حجز مكرر', en: 'Zero double-booking' },
  },
  {
    number: '04',
    title: {
      fr: 'Suivi Digital & Conciergerie Dédiée',
      ar: 'تتبع رقمي وخدمة كونسيرج خاصة',
      en: 'Digital Portal & Concierge',
    },
    description: {
      fr: 'Accédez à tout moment à votre espace client pour suivre l’avancement, consulter vos paiements et télécharger vos factures officielles.',
      ar: 'تابع حالة حجزك، سجل مدفوعاتك وحمّل فواتيرك الرسمية في أي وقت عبر حسابك.',
      en: 'Track production milestones, view payment ledgers, and download official invoices from your private account.',
    },
    metric: { fr: 'Espace client 24/7', ar: 'متاح 24/7', en: '24/7 portal access' },
  },
];

export const TESTIMONIALS: {
  id: string;
  name: string;
  role: LocalizedText;
  eventLabel: LocalizedText;
  quote: LocalizedText;
  outcome: LocalizedText;
}[] = [
  {
    id: 'test_1',
    name: 'Salma Bennani & Karim Tazi',
    role: {
      fr: 'Mariage Royal · Anfa Palace, Casablanca',
      ar: 'زفاف ملكي · قصر أنفا، الدار البيضاء',
      en: 'Royal Wedding · Anfa Palace, Casablanca',
    },
    eventLabel: { fr: '220 invités', ar: '220 ضيفاً', en: '220 guests' },
    quote: {
      fr: 'Nous craignions la coordination de dix prestataires différents depuis l’étranger. EVENT PRO a centralisé la scénographie, le traiteur et le protocole avec une précision remarquable.',
      ar: 'كنا نقلق من تنسيق عدة مزودين عن بعد. تكفلت EVENT PRO بالديكور والضيافة والبروتوكول بدقة متناهية.',
      en: 'Coordinating ten vendors from abroad felt daunting. EVENT PRO unified scenography, catering, and guest protocol effortlessly.',
    },
    outcome: {
      fr: 'Zéro retard le jour J · Budget maîtrisé à 1% près',
      ar: 'التزام تام بالتوقيت · ميزانية مضبوطة بدقة',
      en: 'Zero timeline delays · Final cost within 1% of estimate',
    },
  },
  {
    id: 'test_2',
    name: 'Mehdi Benjelloun',
    role: {
      fr: 'Directeur Général · Atlas Finance Partners',
      ar: 'المدير العام · أطلس فاينانس بارتنرز',
      en: 'Managing Director · Atlas Finance Partners',
    },
    eventLabel: { fr: '160 dirigeants', ar: '160 مسؤولاً', en: '160 executives' },
    quote: {
      fr: 'Pour notre sommet annuel à Casablanca, il nous fallait une acoustique irréprochable et un accueil bilingue fluide. Tout a été livré la veille avec répétition complète.',
      ar: 'لقمتنا السنوية بالدار البيضاء احتجنا لصوتيات مثالية واستقبال متعدد اللغات. تم تجهيز كل شيء مسبقاً باحترافية.',
      en: 'Our annual Casablanca investor forum required flawless acoustics and bilingual protocol. Everything was rehearsal-ready a full day ahead.',
    },
    outcome: {
      fr: '97% de satisfaction participants · Renouvellement 2027 signé',
      ar: 'نسبة رضا 97% · تجديد الشراكة لعام 2027',
      en: '97% delegate satisfaction · Renewed for 2027 summit',
    },
  },
  {
    id: 'test_3',
    name: 'Kenza El Fassi',
    role: {
      fr: 'Fondatrice · Maison Kenza Joaillerie',
      ar: 'مؤسسة دار كنزة للمجوهرات',
      en: 'Founder · Maison Kenza Haute Joaillerie',
    },
    eventLabel: { fr: '85 invités VIP', ar: '85 شخصية VIP', en: '85 VIP guests' },
    quote: {
      fr: 'Le lancement de notre collection privée demandait discrétion, lumière architecturale et sécurité VIP. La mise en scène noir et or a sublimé chaque pièce.',
      ar: 'إطلاق مجموعتنا الخاصة تطلب سرية تامة وإضاءة معمارية وأمناً احترافياً. التصميم بالأسود والذهب كان مبهراً.',
      en: 'Our private jewelry reveal demanded discretion, gallery-grade lighting, and VIP security. The black-and-gold staging elevated every piece.',
    },
    outcome: {
      fr: '100% des pièces présentées réservées lors de la soirée',
      ar: 'حجز كافة القطع المعروضة خلال الأمسية',
      en: '100% of showcase pieces reserved during the evening',
    },
  },
];

export const GALLERY_ITEMS: {
  id: string;
  imageUrl: string;
  title: LocalizedText;
  categoryLabel: LocalizedText;
  location: string;
  category: GalleryCategory;
  serviceId: ServiceId;
  orientation: 'portrait' | 'landscape' | 'wide';
}[] = [
  {
    id: 'gal_1',
    imageUrl: EVENT_IMAGES.masonryWeddingArch,
    title: {
      fr: 'Arche Florale d’Orchidées & Lanternes',
      ar: 'قوس الأوركيد والفوانيس الذهبية',
      en: 'Orchid Arch & Golden Lantern Aisle',
    },
    categoryLabel: { fr: 'Mariages', ar: 'حفلات الزفاف', en: 'Weddings' },
    location: 'Villa Californie, Casablanca',
    category: 'weddings',
    serviceId: 'wedding',
    orientation: 'portrait',
  },
  {
    id: 'gal_2',
    imageUrl: EVENT_IMAGES.masonryCorporateGala,
    title: {
      fr: 'Pavillon Forum & Réseautage Exécutif',
      ar: 'جناح المنتدى التنفيذي والتواصل',
      en: 'Executive Networking Pavilion',
    },
    categoryLabel: { fr: 'Événements professionnels', ar: 'الفعاليات المهنية', en: 'Corporate Events' },
    location: 'Marina & Corniche, Casablanca',
    category: 'corporate',
    serviceId: 'corporate',
    orientation: 'wide',
  },
  {
    id: 'gal_3',
    imageUrl: EVENT_IMAGES.masonryFloralDecor,
    title: {
      fr: 'Lustres Cristal & Cascades Florales',
      ar: 'ثريات الكريستال وشلالات الزهور',
      en: 'Suspended Chandeliers & Floral Cascade',
    },
    categoryLabel: { fr: 'Décorations', ar: 'الديكورات', en: 'Decorations' },
    location: 'Anfa Palace, Casablanca',
    category: 'decorations',
    serviceId: 'luxury_vip',
    orientation: 'portrait',
  },
  {
    id: 'gal_4',
    imageUrl: EVENT_IMAGES.private,
    title: {
      fr: 'Soirée Crépuscule sur Rooftop',
      ar: 'سهرة غروب على التراس',
      en: 'Twilight Rooftop Soirée',
    },
    categoryLabel: { fr: 'Soirées', ar: 'السهرات', en: 'Soirées' },
    location: 'Ain Diab, Casablanca',
    category: 'soirees',
    serviceId: 'private_party',
    orientation: 'landscape',
  },
  {
    id: 'gal_5',
    imageUrl: EVENT_IMAGES.masonryEveningSoiree,
    title: {
      fr: 'Cocktail Black-Tie & Bar Laiton',
      ar: 'حفل كوكتيل مسائي وركن ضيافة نحاسي',
      en: 'Black-Tie Cocktail & Brass Lounge',
    },
    categoryLabel: { fr: 'Soirées', ar: 'السهرات', en: 'Soirées' },
    location: 'Triangle d’Or, Casablanca',
    category: 'soirees',
    serviceId: 'private_party',
    orientation: 'portrait',
  },
  {
    id: 'gal_6',
    imageUrl: EVENT_IMAGES.wedding,
    title: {
      fr: 'Réception Nuptiale sous les Palmiers',
      ar: 'استقبال زفاف تحت أضواء النخيل',
      en: 'Garden Lantern Wedding Reception',
    },
    categoryLabel: { fr: 'Mariages', ar: 'حفلات الزفاف', en: 'Weddings' },
    location: 'Bouskoura, Casablanca',
    category: 'weddings',
    serviceId: 'wedding',
    orientation: 'landscape',
  },
  {
    id: 'gal_7',
    imageUrl: EVENT_IMAGES.table,
    title: {
      fr: 'Art de la Table Obsidienne & Or',
      ar: 'فن المائدة الأسود والذهبي',
      en: 'Obsidian & Gold Table Artistry',
    },
    categoryLabel: { fr: 'Décorations', ar: 'الديكورات', en: 'Decorations' },
    location: 'Anfa Supérieur, Casablanca',
    category: 'decorations',
    serviceId: 'engagement',
    orientation: 'landscape',
  },
  {
    id: 'gal_8',
    imageUrl: EVENT_IMAGES.corporate,
    title: {
      fr: 'Scène Leadership Awards',
      ar: 'منصة جوائز القيادة',
      en: 'Casablanca Business Leadership Stage',
    },
    categoryLabel: { fr: 'Événements professionnels', ar: 'الفعاليات المهنية', en: 'Corporate Events' },
    location: 'Tour Blanche, Casablanca',
    category: 'corporate',
    serviceId: 'conference',
    orientation: 'landscape',
  },
  {
    id: 'gal_9',
    imageUrl: EVENT_IMAGES.concert,
    title: {
      fr: 'Nuit Symphonique & Loges VIP',
      ar: 'ليلة سيمفونية ومقصورات VIP',
      en: 'Symphonic Night & VIP Suites',
    },
    categoryLabel: { fr: 'Soirées', ar: 'السهرات', en: 'Soirées' },
    location: 'Grand Théâtre, Casablanca',
    category: 'soirees',
    serviceId: 'concert',
    orientation: 'landscape',
  },
  {
    id: 'gal_10',
    imageUrl: EVENT_IMAGES.hero,
    title: {
      fr: 'Dîner de Gala Face à l’Atlantique',
      ar: 'عشاء رسمي مطل على المحيط الأطلسي',
      en: 'Atlantic Waterfront Corporate Gala',
    },
    categoryLabel: { fr: 'Événements professionnels', ar: 'الفعاليات المهنية', en: 'Corporate Events' },
    location: 'Corniche, Casablanca',
    category: 'corporate',
    serviceId: 'corporate',
    orientation: 'wide',
  },
];

export interface BeforeAfterTransform {
  id: string;
  indexLabel: string;
  title: LocalizedText;
  venueName: LocalizedText;
  district: LocalizedText;
  transformationTime: LocalizedText;
  summary: LocalizedText;
  highlights: LocalizedText[];
  beforeUrl: string;
  afterUrl: string;
  serviceId: ServiceId;
  venueId: VenueId;
}

export const BEFORE_AFTER_TRANSFORMS: BeforeAfterTransform[] = [
  {
    id: 'transform_anfa_wedding',
    indexLabel: '01',
    title: {
      fr: 'Métamorphose Nuptiale Royal d’Anfa',
      ar: 'تحول قاعة أنفا الملكية لحفل زفاف',
      en: 'Anfa Royal Wedding Hall Transformation',
    },
    venueName: {
      fr: 'Pavillon Royal d’Anfa',
      ar: 'قصر أنفا الملكي',
      en: 'Anfa Royal Pavilion',
    },
    district: {
      fr: 'Anfa Supérieur, Casablanca',
      ar: 'أنفا العليا، الدار البيضاء',
      en: 'Anfa Supérieur, Casablanca',
    },
    transformationTime: {
      fr: '18 heures de montage scénographique',
      ar: '18 ساعة من التجهيز الديكوري',
      en: '18-hour scenic build',
    },
    summary: {
      fr: 'D’une nef architecturale brute à une réception haute couture : suspensions de cristal, tables nappées noir et ivoire, compositions d’orchidées blanches et éclairage architectural chaleureux.',
      ar: 'من قاعة معمارية فارغة إلى استقبال فاخر: ثريات الكريستال، موائد بالأسود والعاجي، تنسيقات الأوركيد الأبيض وإضاءة معمارية دافئة.',
      en: 'From an empty architectural shell to an editorial wedding reception featuring crystal chandeliers, black-and-ivory drapery, white orchid centerpieces, and warm pin-spot lighting.',
    },
    highlights: [
      {
        fr: 'Lustres cristal & voilage céleste',
        ar: 'ثريات كريستال وستائر سقفية',
        en: 'Crystal chandeliers & ceiling draping',
      },
      {
        fr: 'Orchidées blanches & bougies dorées',
        ar: 'زهور الأوركيد وشموع ذهبية',
        en: 'White orchids & gilded candlelight',
      },
      {
        fr: 'Mobilier noir velours & vaisselle or',
        ar: 'أثاث مخملي أسود وأوانٍ ذهبية',
        en: 'Black velvet seating & gold tableware',
      },
    ],
    beforeUrl: EVENT_IMAGES.beforeAnfaHall,
    afterUrl: EVENT_IMAGES.afterAnfaHall,
    serviceId: 'wedding',
    venueId: 'anfa_palace',
  },
  {
    id: 'transform_tour_blanche_gala',
    indexLabel: '02',
    title: {
      fr: 'Scénographie Gala & Sommet Tour Blanche',
      ar: 'تحول قاعة البرج الأبيض لحفل عشاء رسمي',
      en: 'Tour Blanche Executive Gala Transformation',
    },
    venueName: {
      fr: 'Grand Ballroom Tour Blanche',
      ar: 'قاعة البرج الأبيض الكبرى',
      en: 'Tour Blanche Grand Ballroom',
    },
    district: {
      fr: 'Centre d’Affaires, Casablanca',
      ar: 'مركز الأعمال، الدار البيضاء',
      en: 'Business District, Casablanca',
    },
    transformationTime: {
      fr: '14 heures de production technique & florale',
      ar: '14 ساعة من الإنتاج التقني والزهري',
      en: '14-hour technical & floral production',
    },
    summary: {
      fr: 'Un espace contemporain nu métamorphosé pour un dîner de gala exécutif : scène centrale rétroéclairée en laiton, colonnes lumineuses dorées et tables rondes dressées avec précision.',
      ar: 'مساحة عصرية فارغة تحولت إلى عشاء رسمي مرموق: منصة مركزية مضاءة، أعمدة إضاءة ذهبية وموائد دائرية منسقة بعناية.',
      en: 'A clean contemporary ballroom transformed for a corporate gala with a backlit brass keynote stage, golden architectural uplighting, and precision-dressed banquet rounds.',
    },
    highlights: [
      {
        fr: 'Scène gala LED & pupitre sur mesure',
        ar: 'منصة شاشات LED ومنبر مخصص',
        en: 'LED keynote stage & custom lectern',
      },
      {
        fr: 'Mise en lumière architecturale or',
        ar: 'إضاءة معمارية باللون الذهبي',
        en: 'Architectural amber & gold uplighting',
      },
      {
        fr: 'Sonorisation line-array & arts de la table',
        ar: 'أنظمة صوتية متطورة وفن المائدة',
        en: 'Line-array acoustics & gala table styling',
      },
    ],
    beforeUrl: EVENT_IMAGES.beforeCorporateHall,
    afterUrl: EVENT_IMAGES.afterCorporateHall,
    serviceId: 'corporate',
    venueId: 'tour_blanche_ballroom',
  },
];

export function formatMad(amount: number, lang: Language): string {
  const formatted = new Intl.NumberFormat(lang === 'fr' ? 'fr-FR' : lang === 'ar' ? 'ar-MA' : 'en-US').format(
    Math.round(amount),
  );
  return `${formatted} ${lang === 'ar' ? 'درهم' : 'MAD'}`;
}
