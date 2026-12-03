import type { Language, ReservationStatus } from '../types/eventpro';

export interface Translations {
  brand: {
    name: string;
    slogan: string;
    city: string;
  };
  loader: {
    status: string;
    ariaLabel: string;
    skip: string;
  };
  welcomePromo: {
    kicker: string;
    title: string;
    subtitle: string;
    discountValue: string;
    discountLabel: string;
    perks: string[];
    codeLabel: string;
    copyCode: string;
    copied: string;
    claimCta: string;
    dismissCta: string;
    validityNote: string;
    closeAria: string;
    prefillNote: string;
  };
  nav: {
    home: string;
    services: string;
    events: string;
    gallery: string;
    about: string;
    contact: string;
    login: string;
    register: string;
    myAccount: string;
    admin: string;
    bookEvent: string;
    logout: string;
  };
  hero: {
    kicker: string;
    headline: string;
    subtitle: string;
    exploreCta: string;
    bookCta: string;
    metrics: { value: string; label: string }[];
  };
  sections: {
    servicesKicker: string;
    servicesTitle: string;
    servicesSubtitle: string;
    allCategories: string;
    catWeddings: string;
    catCorporate: string;
    catPrivate: string;
    startingFrom: string;
    viewDetails: string;
    bookService: string;
    eventsKicker: string;
    eventsTitle: string;
    eventsSubtitle: string;
    inquireEvent: string;
    packagesKicker: string;
    packagesTitle: string;
    packagesSubtitle: string;
    choosePackage: string;
    whyKicker: string;
    whyTitle: string;
    whySubtitle: string;
    testimonialsKicker: string;
    testimonialsTitle: string;
    galleryKicker: string;
    galleryTitle: string;
    gallerySubtitle: string;
    galleryCatDecorations: string;
    galleryCatSoirees: string;
    galleryCatCorporate: string;
    galleryBookSimilar: string;
    contactKicker: string;
    contactTitle: string;
    contactSubtitle: string;
  };
  venuesCarousel: {
    kicker: string;
    title: string;
    subtitle: string;
    bookVenue: string;
    prevVenue: string;
    nextVenue: string;
    allocationFee: string;
  };
  beforeAfter: {
    kicker: string;
    title: string;
    subtitle: string;
    beforeLabel: string;
    afterLabel: string;
    dragHint: string;
    sliderAriaLabel: string;
    presetBefore: string;
    presetSplit: string;
    presetAfter: string;
    bookTransform: string;
    revealPercent: string;
  };
  eventTimeline: {
    kicker: string;
    title: string;
    subtitle: string;
    deliverableLabel: string;
    footerTitle: string;
    footerSubtitle: string;
    startBookingCta: string;
    steps: {
      stepNumber: string;
      timing: string;
      title: string;
      description: string;
      deliverable: string;
    }[];
  };
  statsSection: {
    kicker: string;
    title: string;
    subtitle: string;
    items: {
      events: { label: string; caption: string };
      clients: { label: string; caption: string };
      partners: { label: string; caption: string };
      reservations: { label: string; caption: string };
    };
  };
  serviceDetail: {
    backToServices: string;
    includedTitle: string;
    packagesTitle: string;
    customizationTitle: string;
    customHint: string;
    selectedEst: string;
    bookWithConfig: string;
    guestsUpTo: string;
  };
  booking: {
    title: string;
    subtitle: string;
    steps: [string, string, string, string];
    eventType: string;
    packageTier: string;
    eventDate: string;
    venueLocation: string;
    customAddress: string;
    customAddressPlaceholder: string;
    timeSlot: string;
    slotOccupied: string;
    expectedGuests: string;
    optionalServicesTitle: string;
    budgetMad: string;
    additionalNotes: string;
    notesPlaceholder: string;
    contactDetailsTitle: string;
    fullName: string;
    email: string;
    phone: string;
    summaryTitle: string;
    estimateTitle: string;
    packageBase: string;
    venueFee: string;
    guestLogistics: string;
    selectedOptions: string;
    estimatedTotal: string;
    recommendedDeposit: string;
    nextStep: string;
    prevStep: string;
    confirmBooking: string;
    submitting: string;
    confirmedTitle: string;
    confirmedSubtitle: string;
    bookingRef: string;
    statusLabel: string;
    viewDashboard: string;
    bookAnother: string;
    printSummary: string;
    doubleBookWarning: string;
  };
  auth: {
    loginTab: string;
    registerTab: string;
    adminTab: string;
    welcomeBack: string;
    createAccount: string;
    adminPortal: string;
    adminClaimTitle: string;
    adminClaimDesc: string;
    adminPasscodeLabel: string;
    adminClaimBtn: string;
    adminLoginBtn: string;
    password: string;
    companyOptional: string;
    city: string;
    signInBtn: string;
    registerBtn: string;
    noAccountPrompt: string;
  };
  customer: {
    title: string;
    subtitle: string;
    tabs: {
      reservations: string;
      payments: string;
      profile: string;
      support: string;
    };
    noReservations: string;
    newReservation: string;
    viewInvoice: string;
    cancelBooking: string;
    cancelPolicyNote: string;
    cancelConfirmTitle: string;
    cancelConfirmBody: string;
    confirmCancelBtn: string;
    keepBookingBtn: string;
    paidOf: string;
    balanceDue: string;
    saveProfile: string;
    profileSaved: string;
    supportSubject: string;
    supportRelatedRef: string;
    supportMessage: string;
    sendSupport: string;
    supportSent: string;
    adminReplyLabel: string;
    noPayments: string;
    invoiceTitle: string;
    downloadInvoice: string;
    printInvoice: string;
  };
  admin: {
    title: string;
    subtitle: string;
    tabs: {
      reservations: string;
      availability: string;
      inquiries: string;
      events: string;
    };
    stats: {
      totalReservations: string;
      pipelineRevenue: string;
      collectedRevenue: string;
      pendingApprovals: string;
    };
    searchPlaceholder: string;
    allStatuses: string;
    updateStatus: string;
    recordPayment: string;
    paymentAmount: string;
    paymentMethod: string;
    addPaymentBtn: string;
    internalNotes: string;
    saveNotes: string;
    blockSlotTitle: string;
    blockReason: string;
    blockBtn: string;
    unblockBtn: string;
    replySupportPlaceholder: string;
    sendReply: string;
    addEventTitle: string;
    createEventBtn: string;
  };
  contact: {
    name: string;
    email: string;
    phone: string;
    eventType: string;
    message: string;
    sendBtn: string;
    sentTitle: string;
    sentDesc: string;
    addressLabel: string;
    addressVal: string;
    phoneLabel: string;
    hoursLabel: string;
    hoursVal: string;
  };
  statuses: Record<ReservationStatus, string>;
  common: {
    mad: string;
    guests: string;
    close: string;
    loading: string;
    errorGeneric: string;
    backHome: string;
  };
  footer: {
    tagline: string;
    rights: string;
    adminAccess: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  fr: {
    brand: {
      name: 'EVENT PRO',
      slogan: 'Votre Vision, Notre Événement.',
      city: 'Casablanca, Maroc',
    },
    loader: {
      status: 'Préparation de votre expérience',
      ariaLabel: 'Chargement de la plateforme EVENT PRO',
      skip: 'Passer',
    },
    welcomePromo: {
      kicker: 'Bienvenue chez EVENT PRO · Fin d’Année',
      title: 'Voici Notre Promotion de Fin d’Année',
      subtitle:
        'Célébrez vos moments d’exception à Casablanca avec notre privilège exclusif de fin de saison.',
      discountValue: '-15%',
      discountLabel: 'Sur les forfaits Prestige & Royal réservés avant le 31 décembre',
      perks: [
        'Mise en lumière architecturale offerte',
        'Consultation scénographique privée à Casablanca',
        'Priorité sur nos salles partenaires d’Anfa et Ain Diab',
      ],
      codeLabel: 'Code privilège',
      copyCode: 'Copier',
      copied: 'Copié',
      claimCta: 'Profiter de l’offre',
      dismissCta: 'Découvrir le site',
      validityNote: 'Valable pour toute nouvelle réservation confirmée jusqu’au 31 décembre 2026.',
      closeAria: 'Fermer l’offre de bienvenue',
      prefillNote: 'Promotion de fin d’année appliquée : code privilège EVENTPRO-2026 (-15% Prestige/Royal + éclairage architectural offert).',
    },
    nav: {
      home: 'Accueil',
      services: 'Services',
      events: 'Événements',
      gallery: 'Galerie',
      about: 'À propos',
      contact: 'Contact',
      login: 'Connexion',
      register: 'Inscription',
      myAccount: 'Mon Espace',
      admin: 'Admin',
      bookEvent: 'Réserver votre événement',
      logout: 'Déconnexion',
    },
    hero: {
      kicker: 'Agence d’Organisation & Scénographie · Casablanca',
      headline: 'Rendez Chaque Instant Inoubliable.',
      subtitle:
        'Votre Vision, Notre Événement. De la réception royale aux sommets d’entreprise à Casablanca, nous orchestrons chaque détail avec rigueur, élégance et transparence tarifaire en Dirhams.',
      exploreCta: 'Découvrir nos services',
      bookCta: 'Réserver maintenant',
      metrics: [
        { value: '450+', label: 'Événements orchestrés à Casablanca' },
        { value: '40+', label: 'Lieux & palais partenaires' },
        { value: '98.6%', label: 'Respect strict des délais' },
        { value: '24/7', label: 'Conciergerie dédiée' },
      ],
    },
    sections: {
      servicesKicker: 'Nos Domaines d’Expertise',
      servicesTitle: 'Dix Prestations d’Excellence',
      servicesSubtitle:
        'Chaque célébration bénéficie d’une direction artistique sur mesure, de forfaits structurés et d’options personnalisables.',
      allCategories: 'Tous les services',
      catWeddings: 'Mariages & Famille',
      catCorporate: 'Entreprise & Sommets',
      catPrivate: 'Privé & VIP',
      startingFrom: 'À partir de',
      viewDetails: 'Voir le détail',
      bookService: 'Réserver',
      eventsKicker: 'Calendrier Casablanca',
      eventsTitle: 'Événements à Venir',
      eventsSubtitle:
        'Découvrez nos prochaines productions signatures et galas privés organisés à Casablanca.',
      inquireEvent: 'Demander une place',
      packagesKicker: 'Formules Populaires',
      packagesTitle: 'Des Forfaits Pensés Pour Chaque Envergure',
      packagesSubtitle:
        'Trois niveaux d’accompagnement clés en main, ajustables selon votre lieu, le nombre d’invités et vos options techniques.',
      choosePackage: 'Configurer ce forfait',
      whyKicker: 'Notre Signature',
      whyTitle: 'Pourquoi Choisir EVENT PRO',
      whySubtitle:
        'Une méthodologie éprouvée qui allie l’hospitalité marocaine d’exception aux standards internationaux de production.',
      testimonialsKicker: 'Témoignages Clients',
      testimonialsTitle: 'La Confiance des Familles et Dirigeants',
      galleryKicker: 'Portfolio Scénographique',
      galleryTitle: 'Galerie des Réalisations',
      gallerySubtitle:
        'Explorez nos mariages, créations florales et décorations, soirées privées et événements professionnels à Casablanca.',
      galleryCatDecorations: 'Décorations',
      galleryCatSoirees: 'Soirées',
      galleryCatCorporate: 'Événements professionnels',
      galleryBookSimilar: 'Organiser un événement similaire',
      contactKicker: 'Parlons de Votre Projet',
      contactTitle: 'Contactez Notre Bureau à Casablanca',
      contactSubtitle:
        'Nos directeurs de production répondent sous 24 heures ouvrées pour toute demande sur mesure.',
    },
    venuesCarousel: {
      kicker: 'Lieux d’Exception · Casablanca',
      title: 'Salles de Réception & Domaines Partenaires',
      subtitle:
        'Parcourez nos pavillons privés, terrasses sur l’Atlantique et grands auditoriums à Casablanca.',
      bookVenue: 'Réserver cette salle',
      prevVenue: 'Salle précédente',
      nextVenue: 'Salle suivante',
      allocationFee: 'Privatisation à partir de',
    },
    beforeAfter: {
      kicker: 'Métamorphose Scénographique · Avant / Après',
      title: 'L’Art de Transformer Chaque Espace',
      subtitle:
        'Glissez le curseur interactif de gauche à droite pour comparer nos salles nues et leur mise en scène complète par EVENT PRO.',
      beforeLabel: 'Avant décoration',
      afterLabel: 'Après décoration',
      dragHint: 'Déplacez le curseur pour révéler',
      sliderAriaLabel: 'Curseur de comparaison avant et après décoration',
      presetBefore: 'Avant',
      presetSplit: '50 / 50',
      presetAfter: 'Après',
      bookTransform: 'Réserver cette métamorphose',
      revealPercent: 'Révélation décor',
    },
    eventTimeline: {
      kicker: 'Méthodologie · De la Réservation au Jour J',
      title: 'La Frise Chronologique de Votre Événement',
      subtitle:
        'Chaque réception suit un protocole structuré en six jalons maîtrisés, garantissant sérénité, transparence et précision d’exécution à Casablanca.',
      deliverableLabel: 'Livrable clé',
      footerTitle: 'Prêt à lancer la première étape ?',
      footerSubtitle:
        'Verrouillez votre date dès aujourd’hui et accédez à votre espace client dédié avec suivi en temps réel.',
      startBookingCta: 'Démarrer votre réservation',
      steps: [
        {
          stepNumber: '01',
          timing: 'Jour de réservation',
          title: 'Réservation & Verrouillage du Créneau',
          description:
            'Sélectionnez votre type d’événement, votre lieu à Casablanca et vos options sur mesure avec calcul instantané en dirhams et blocage anti-doublon.',
          deliverable: 'Confirmation de date & référence dossier unique',
        },
        {
          stepNumber: '02',
          timing: 'Semaine +1',
          title: 'Direction Artistique & Scénographie',
          description:
            'Nos directeurs créatifs élaborent la palette noir, blanc et or, les planches d’inspiration florale et le plan d’implantation des tables.',
          deliverable: 'Moodboard sur mesure & plan 2D validé',
        },
        {
          stepNumber: '03',
          timing: 'J - 30',
          title: 'Visite Technique & Dégustation Traiteur',
          description:
            'Repérage complet sur place (Anfa, Ain Diab ou Tour Blanche), dégustation gastronomique et validation de l’acoustique et de l’éclairage.',
          deliverable: 'Cahier technique & menu définitif approuvés',
        },
        {
          stepNumber: '04',
          timing: 'J - 10',
          title: 'Orchestration des Prestataires & Protocole',
          description:
            'Synchronisation des équipes photographie, DJ, sécurité, hôtesses multilingues et flotte VIP autour d’un conducteur minuté.',
          deliverable: 'Conducteur minute par minute & plans d’accès',
        },
        {
          stepNumber: '05',
          timing: 'J - 1 · Veille',
          title: 'Montage Scénographique & Répétition',
          description:
            'Déploiement des lustres, drapés, compositions florales, tests son line-array et calibration lumineuse pour un rendu irréprochable.',
          deliverable: 'Validation générale de la salle avant ouverture',
        },
        {
          stepNumber: '06',
          timing: 'Jour J',
          title: 'Régie Générale & Accueil des Invités',
          description:
            'Accueil protocolaire dès la première arrivée et supervision discrète de chaque temps fort jusqu’à la clôture de votre réception.',
          deliverable: 'Exécution millimétrée & souvenirs immortalisés',
        },
      ],
    },
    statsSection: {
      kicker: 'Chiffres Clés · Casablanca',
      title: 'L’Excellence Événementielle en Chiffres',
      subtitle:
        'Des indicateurs vérifiés qui reflètent notre engagement quotidien auprès des familles, institutions et maisons de prestige.',
      items: {
        events: {
          label: 'Événements organisés',
          caption: 'Mariages, galas, sommets & soirées privées',
        },
        clients: {
          label: 'Clients satisfaits',
          caption: 'Hôtes particuliers & directions d’entreprise',
        },
        partners: {
          label: 'Prestataires partenaires',
          caption: 'Lieux d’exception, traiteurs & techniciens certifiés',
        },
        reservations: {
          label: 'Réservations',
          caption: 'Créneaux confirmés via notre plateforme',
        },
      },
    },
    serviceDetail: {
      backToServices: 'Retour aux services',
      includedTitle: 'Prestations incluses',
      packagesTitle: 'Formules disponibles',
      customizationTitle: 'Options de personnalisation',
      customHint: 'Sélectionnez des options pour simuler votre budget avant de réserver.',
      selectedEst: 'Estimation indicative',
      bookWithConfig: 'Réserver avec cette configuration',
      guestsUpTo: 'Jusqu’à',
    },
    booking: {
      title: 'Système de Réservation en Ligne',
      subtitle: 'Configurez votre événement à Casablanca avec vérification des créneaux en temps réel et estimation en MAD.',
      steps: ['Date & Lieu', 'Options & Budget', 'Récapitulatif', 'Confirmation'],
      eventType: 'Type d’événement',
      packageTier: 'Forfait souhaité',
      eventDate: 'Date de l’événement',
      venueLocation: 'Lieu de réception à Casablanca',
      customAddress: 'Adresse du lieu privé',
      customAddressPlaceholder: 'Ex: Villa Boulevard d’Anfa, Casablanca',
      timeSlot: 'Créneau horaire disponible',
      slotOccupied: 'Indisponible',
      expectedGuests: 'Nombre d’invités prévu',
      optionalServicesTitle: 'Services optionnels sur mesure',
      budgetMad: 'Budget prévisionnel (MAD)',
      additionalNotes: 'Informations complémentaires & souhaits particuliers',
      notesPlaceholder: 'Thème souhaité, contraintes logistiques, exigences alimentaires...',
      contactDetailsTitle: 'Coordonnées du responsable',
      fullName: 'Nom complet',
      email: 'Adresse e-mail',
      phone: 'Téléphone',
      summaryTitle: 'Récapitulatif complet de la réservation',
      estimateTitle: 'Estimation tarifaire en temps réel',
      packageBase: 'Base forfait',
      venueFee: 'Mise à disposition lieu',
      guestLogistics: 'Logistique invités supplémentaires',
      selectedOptions: 'Services optionnels',
      estimatedTotal: 'Total estimé',
      recommendedDeposit: 'Acompte conseillé (30%)',
      nextStep: 'Continuer',
      prevStep: 'Étape précédente',
      confirmBooking: 'Confirmer la réservation',
      submitting: 'Validation en cours...',
      confirmedTitle: 'Réservation Enregistrée avec Succès',
      confirmedSubtitle:
        'Votre créneau est bloqué sous réserve de validation finale par notre équipe de Casablanca.',
      bookingRef: 'Référence unique',
      statusLabel: 'Statut actuel',
      viewDashboard: 'Accéder à mon espace client',
      bookAnother: 'Nouvelle réservation',
      printSummary: 'Imprimer le récapitulatif',
      doubleBookWarning:
        'Ce lieu et ce créneau sont déjà réservés ou bloqués. Veuillez choisir une autre heure ou un autre lieu.',
    },
    auth: {
      loginTab: 'Connexion',
      registerTab: 'Créer un compte',
      adminTab: 'Espace Admin',
      welcomeBack: 'Accédez à vos réservations, factures et suivi en temps réel.',
      createAccount: 'Créez votre compte client EVENT PRO à Casablanca.',
      adminPortal: 'Console d’administration réservée à la direction EVENT PRO.',
      adminClaimTitle: 'Initialisation du code Administrateur',
      adminClaimDesc:
        'Aucun code administrateur n’est encore configuré. Définissez le mot de passe maître (min. 8 caractères) pour sécuriser l’accès.',
      adminPasscodeLabel: 'Code d’accès Administrateur',
      adminClaimBtn: 'Initialiser et accéder',
      adminLoginBtn: 'Ouvrir le panneau Admin',
      password: 'Mot de passe',
      companyOptional: 'Entreprise / Organisation (optionnel)',
      city: 'Ville',
      signInBtn: 'Se connecter',
      registerBtn: 'Créer mon compte',
      noAccountPrompt: 'Pas encore de compte ?',
    },
    customer: {
      title: 'Espace Client EVENT PRO',
      subtitle: 'Suivez vos réservations, téléchargez vos factures et échangez avec votre concierge.',
      tabs: {
        reservations: 'Mes Réservations',
        payments: 'Paiements & Factures',
        profile: 'Mon Profil',
        support: 'Support Client',
      },
      noReservations: 'Aucune réservation enregistrée pour le moment.',
      newReservation: 'Planifier un événement',
      viewInvoice: 'Facture',
      cancelBooking: 'Annuler',
      cancelPolicyNote: 'Politique : annulation sans frais en ligne jusqu’à 48 heures avant la date de l’événement.',
      cancelConfirmTitle: 'Confirmer l’annulation',
      cancelConfirmBody: 'Souhaitez-vous vraiment annuler cette réservation ? Le créneau sera libéré immédiatement.',
      confirmCancelBtn: 'Oui, annuler la réservation',
      keepBookingBtn: 'Conserver la réservation',
      paidOf: 'Réglé sur',
      balanceDue: 'Reste à payer',
      saveProfile: 'Enregistrer les modifications',
      profileSaved: 'Profil mis à jour avec succès.',
      supportSubject: 'Objet de la demande',
      supportRelatedRef: 'Référence associée (optionnel)',
      supportMessage: 'Votre message à l’équipe EVENT PRO',
      sendSupport: 'Envoyer au support',
      supportSent: 'Message transmis à notre conciergerie.',
      adminReplyLabel: 'Réponse EVENT PRO',
      noPayments: 'Aucun paiement enregistré pour l’instant.',
      invoiceTitle: 'Facture Proforma / Reçu Officiel',
      downloadInvoice: 'Télécharger (.html)',
      printInvoice: 'Imprimer / PDF',
    },
    admin: {
      title: 'Console Administrateur EVENT PRO',
      subtitle: 'Pilotage global des réservations, disponibilités des lieux et demandes clients.',
      tabs: {
        reservations: 'Réservations',
        availability: 'Disponibilités & Lieux',
        inquiries: 'Demandes & Support',
        events: 'Événements vitrine',
      },
      stats: {
        totalReservations: 'Total réservations',
        pipelineRevenue: 'Volume actif (MAD)',
        collectedRevenue: 'Montant encaissé (MAD)',
        pendingApprovals: 'En attente de validation',
      },
      searchPlaceholder: 'Rechercher par référence, client ou e-mail...',
      allStatuses: 'Tous les statuts',
      updateStatus: 'Statut',
      recordPayment: 'Enregistrer un paiement',
      paymentAmount: 'Montant (MAD)',
      paymentMethod: 'Moyen de paiement',
      addPaymentBtn: 'Valider le paiement',
      internalNotes: 'Notes internes d’organisation',
      saveNotes: 'Enregistrer la note',
      blockSlotTitle: 'Bloquer un créneau / lieu',
      blockReason: 'Motif du blocage',
      blockBtn: 'Bloquer le créneau',
      unblockBtn: 'Libérer',
      replySupportPlaceholder: 'Saisir votre réponse officielle au client...',
      sendReply: 'Envoyer la réponse',
      addEventTitle: 'Publier un événement à venir',
      createEventBtn: 'Publier l’événement',
    },
    contact: {
      name: 'Nom complet',
      email: 'E-mail professionnel ou personnel',
      phone: 'Téléphone',
      eventType: 'Type d’événement',
      message: 'Décrivez votre projet',
      sendBtn: 'Envoyer la demande',
      sentTitle: 'Demande transmise',
      sentDesc: 'Un chef de projet EVENT PRO Casablanca vous contactera très rapidement.',
      addressLabel: 'Siège Casablanca',
      addressVal: 'Boulevard d’Anfa & Angle Rue Socrate, Triangle d’Or, Casablanca 20050',
      phoneLabel: 'Ligne Directe',
      hoursLabel: 'Horaires d’ouverture',
      hoursVal: 'Lundi – Samedi · 09:00 – 19:30',
    },
    statuses: {
      Pending: 'En attente',
      Confirmed: 'Confirmée',
      'In Progress': 'En cours',
      Completed: 'Terminée',
      Cancelled: 'Annulée',
    },
    common: {
      mad: 'MAD',
      guests: 'invités',
      close: 'Fermer',
      loading: 'Chargement...',
      errorGeneric: 'Une erreur est survenue. Veuillez réessayer.',
      backHome: 'Retour à l’accueil',
    },
    footer: {
      tagline: 'Votre Vision, Notre Événement. Direction artistique et production événementielle de prestige à Casablanca.',
      rights: '© 2026 EVENT PRO Casablanca. Tous droits réservés.',
      adminAccess: 'Accès Administrateur',
    },
  },
  ar: {
    brand: {
      name: 'EVENT PRO',
      slogan: 'رؤيتكم، حدثنا.',
      city: 'الدار البيضاء، المغرب',
    },
    loader: {
      status: 'جاري تهيئة تجربتكم الفاخرة',
      ariaLabel: 'جاري تحميل منصة EVENT PRO',
      skip: 'تخطي',
    },
    welcomePromo: {
      kicker: 'مرحباً بكم في EVENT PRO · نهاية السنة',
      title: 'إليكم عرضنا الخاص لنهاية السنة',
      subtitle:
        'احتفلوا بمناسباتكم الاستثنائية في الدار البيضاء مع امتياز حصري لنهاية الموسم.',
      discountValue: '15%-',
      discountLabel: 'على باقات بريستيج والملكية المحجوزة قبل 31 ديسمبر',
      perks: [
        'إضاءة معمارية للقاعة مهداة مجاناً',
        'استشارة ديكورية خاصة في الدار البيضاء',
        'أولوية الحجز في قصور أنفا وعين الذئاب الشريكة',
      ],
      codeLabel: 'رمز الامتياز',
      copyCode: 'نسخ',
      copied: 'تم النسخ',
      claimCta: 'الاستفادة من العرض',
      dismissCta: 'تصفح الموقع',
      validityNote: 'العرض ساري على جميع الحجوزات الجديدة المؤكدة حتى 31 ديسمبر 2026.',
      closeAria: 'إغلاق نافذة الترحيب',
      prefillNote: 'تم تطبيق عرض نهاية السنة: رمز الامتياز EVENTPRO-2026 (خصم 15% على باقة بريستيج/الملكية + إضاءة معمارية مجانية).',
    },
    nav: {
      home: 'الرئيسية',
      services: 'الخدمات',
      events: 'الفعاليات',
      gallery: 'المعرض',
      about: 'من نحن',
      contact: 'اتصل بنا',
      login: 'تسجيل الدخول',
      register: 'حساب جديد',
      myAccount: 'حسابي',
      admin: 'الإدارة',
      bookEvent: 'احجز حدثك',
      logout: 'تسجيل الخروج',
    },
    hero: {
      kicker: 'وكالة تنظيم الفعاليات والسينوغرافيا · الدار البيضاء',
      headline: 'اجعل كل لحظة لا تُنسى.',
      subtitle:
        'رؤيتكم، حدثنا. من حفلات الزفاف الملكية إلى قمم الشركات في الدار البيضاء، ندير كل التفاصيل بدقة وأناقة وشفافية كاملة بالدرهم المغربي.',
      exploreCta: 'استكشف خدماتنا',
      bookCta: 'احجز الآن',
      metrics: [
        { value: '+450', label: 'فعالية منظمة في الدار البيضاء' },
        { value: '+40', label: 'قاعة وقصر شريك' },
        { value: '98.6%', label: 'التزام تام بالمواعيد' },
        { value: '24/7', label: 'مرافقة وخدمة كونسيرج' },
      ],
    },
    sections: {
      servicesKicker: 'مجالات خبرتنا',
      servicesTitle: 'عشر خدمات متكاملة للتميز',
      servicesSubtitle:
        'كل مناسبة تحظى بإخراج فني خاص، باقات مدروسة وخيارات تخصيص متعددة.',
      allCategories: 'جميع الخدمات',
      catWeddings: 'الأعراس والعائلة',
      catCorporate: 'الشركات والمؤتمرات',
      catPrivate: 'الحفلات الخاصة وكبار الشخصيات',
      startingFrom: 'ابتداءً من',
      viewDetails: 'التفاصيل',
      bookService: 'احجز',
      eventsKicker: 'أجندة الدار البيضاء',
      eventsTitle: 'الفعاليات القادمة',
      eventsSubtitle:
        'اكتشف أبرز الحفلات والملتقيات الحصرية التي تنظمها EVENT PRO في الدار البيضاء.',
      inquireEvent: 'طلب دعوة',
      packagesKicker: 'الباقات الأكثر طلباً',
      packagesTitle: 'باقات مصممة لكل مناسبة',
      packagesSubtitle:
        'ثلاثة مستويات متكاملة قابلة للتعديل حسب المكان وعدد الضيوف والخدمات التقنية.',
      choosePackage: 'اختر هذه الباقة',
      whyKicker: 'بصمتنا الخاصة',
      whyTitle: 'لماذا تختار EVENT PRO',
      whySubtitle:
        'منهجية تجمع بين الضيافة المغربية الأصيلة وأعلى معايير الإنتاج الاحترافي العالمي.',
      testimonialsKicker: 'آراء عملائنا',
      testimonialsTitle: 'ثقة العائلات والمؤسسات الكبرى',
      galleryKicker: 'ألبوم الأعمال',
      galleryTitle: 'معرض الإنجازات',
      gallerySubtitle:
        'اكتشف حفلات الزفاف، الديكورات الفاخرة، السهرات الخاصة والفعاليات المهنية في الدار البيضاء.',
      galleryCatDecorations: 'الديكورات',
      galleryCatSoirees: 'السهرات',
      galleryCatCorporate: 'الفعاليات المهنية',
      galleryBookSimilar: 'تنظيم فعالية مماثلة',
      contactKicker: 'لنتحدث عن مشروعك',
      contactTitle: 'تواصل مع مكتبنا في الدار البيضاء',
      contactSubtitle:
        'يرد مدراء المشاريع لدينا خلال 24 ساعة عمل على جميع الاستفسارات الخاصة.',
    },
    venuesCarousel: {
      kicker: 'أماكن استثنائية · الدار البيضاء',
      title: 'قاعات الاستقبال والقصور الشريكة',
      subtitle:
        'تصفح قاعاتنا الخاصة، التراسات المطلة على المحيط الأطلسي والقاعات الكبرى في الدار البيضاء.',
      bookVenue: 'احجز هذه القاعة',
      prevVenue: 'القاعة السابقة',
      nextVenue: 'القاعة التالية',
      allocationFee: 'التخصيص ابتداءً من',
    },
    beforeAfter: {
      kicker: 'تحول الفضاءات · قبل وبعد',
      title: 'فن تحويل القاعات قبل وبعد التجهيز',
      subtitle:
        'حرّك المؤشر التفاعلي لمقارنة القاعة قبل الديكور وبعد التحول الكامل بتوقيع EVENT PRO في الدار البيضاء.',
      beforeLabel: 'قبل التجهيز',
      afterLabel: 'بعد التجهيز',
      dragHint: 'اسحب المؤشر للكشف عن الديكور',
      sliderAriaLabel: 'مؤشر المقارنة التفاعلي قبل وبعد الديكور',
      presetBefore: 'قبل',
      presetSplit: '50 / 50',
      presetAfter: 'بعد',
      bookTransform: 'احجز هذا التحول',
      revealPercent: 'نسبة الكشف',
    },
    eventTimeline: {
      kicker: 'منهجية العمل · من الحجز إلى يوم الحفل',
      title: 'المسار الزمني لتنظيم فعاليتكم',
      subtitle:
        'تخضع كل مناسبة لست مراحل دقيقة ومدروسة في الدار البيضاء لضمان التميز والالتزام التام بالجدول الزمني من اللحظة الأولى.',
      deliverableLabel: 'المخرج الأساسي',
      footerTitle: 'هل أنتم مستعدون لبدء الخطوة الأولى؟',
      footerSubtitle:
        'احجزوا تاريخ مناسبتكم اليوم واستفيدوا من متابعة رقمية فورية عبر حساب العميل الخاص بكم.',
      startBookingCta: 'ابدأ الحجز الآن',
      steps: [
        {
          stepNumber: '01',
          timing: 'يوم الحجز',
          title: 'الحجز وتثبيت الموعد الحصري',
          description:
            'اختيار نوع الفعالية والقاعة في الدار البيضاء مع احتساب فوري للتكلفة بالدرهم المغربي ومنع التداخل في المواعيد.',
          deliverable: 'تأكيد الموعد والرقم المرجعي الخاص بالملف',
        },
        {
          stepNumber: '02',
          timing: 'الأسبوع +1',
          title: 'التصور الفني وهندسة الديكور',
          description:
            'إعداد الهوية البصرية بالأسود والأبيض والذهب، تصاميم تنسيق الزهور ومخطط توزيع الطاولات والمنصة.',
          deliverable: 'ملف التصور الإبداعي والمخطط الهندسي المعتمد',
        },
        {
          stepNumber: '03',
          timing: 'قبل 30 يوماً',
          title: 'المعاينة التقنية وتذوق الضيافة',
          description:
            'زيارة ميدانية للقاعة في أنفا أو عين الذئاب أو البرج الأبيض مع تذوق قائمة الطعام واعتماد الإضاءة والصوت.',
          deliverable: 'اعتماد القائمة النهائية والمواصفات التقنية',
        },
        {
          stepNumber: '04',
          timing: 'قبل 10 أيام',
          title: 'تنسيق المزودين والبروتوكول',
          description:
            'ربط وتوحيد جدول فرق التصوير، الموسيقى، الأمن الخاص، المضيفات وأسطول السيارات الفاخرة في برنامج دقيق.',
          deliverable: 'البرنامج الزمني الدقيق وخطة الاستقبال',
        },
        {
          stepNumber: '05',
          timing: 'ليلة الحفل · J-1',
          title: 'التركيب الميداني والاختبارات التقنية',
          description:
            'تجهيز الثريات والزهور، ضبط هندسة الصوت والإضاءة المعمارية وتجهيز الموائد بأعلى معايير الفخامة.',
          deliverable: 'الفحص النهائي وجاهزية القاعة بنسبة 100%',
        },
        {
          stepNumber: '06',
          timing: 'يوم الحفل · Jour J',
          title: 'الإدارة التنفيذية واستقبال الضيوف',
          description:
            'إدارة بروتوكولية راقية منذ استقبال أول ضيف وحتى ختام الأمسية لتستمتعوا بكل لحظة دون أي قلق.',
          deliverable: 'تنفيذ متقن وتوثيق احترافي لكل التفاصيل',
        },
      ],
    },
    statsSection: {
      kicker: 'أرقامنا الرئيسية · الدار البيضاء',
      title: 'التميز في تنظيم الفعاليات بالأرقام',
      subtitle:
        'مؤشرات حقيقية تعكس التزامنا الدائم تجاه العائلات والمؤسسات والشركاء في الدار البيضاء.',
      items: {
        events: {
          label: 'الفعاليات المنظمة',
          caption: 'أعراس ملكية، مؤتمرات، سهرات خاصة وحفلات',
        },
        clients: {
          label: 'العملاء الراضون',
          caption: 'أفراد وشركات كبرى داخل وخارج المغرب',
        },
        partners: {
          label: 'المزودون الشركاء',
          caption: 'قصور، قاعات استقبال، تموين وتجهيزات معتمدة',
        },
        reservations: {
          label: 'الحجوزات',
          caption: 'مواعيد مؤكدة عبر نظام الحجز الإلكتروني',
        },
      },
    },
    serviceDetail: {
      backToServices: 'العودة إلى الخدمات',
      includedTitle: 'الخدمات المشمولة',
      packagesTitle: 'الباقات المتاحة',
      customizationTitle: 'خيارات التخصيص',
      customHint: 'اختر الإضافات لمعاينة التكلفة التقديرية قبل الانتقال للحجز.',
      selectedEst: 'التقدير الأولي',
      bookWithConfig: 'احجز بهذا التكوين',
      guestsUpTo: 'حتى',
    },
    booking: {
      title: 'نظام الحجز الإلكتروني المباشر',
      subtitle: 'صمّم مناسبتك في الدار البيضاء مع التحقق الفوري من التوفر والتقدير المالي بالدرهم.',
      steps: ['التاريخ والمكان', 'الخيارات والميزانية', 'الملخص', 'التأكيد'],
      eventType: 'نوع الفعالية',
      packageTier: 'الباقة المطلوبة',
      eventDate: 'تاريخ الفعالية',
      venueLocation: 'مكان الاستقبال في الدار البيضاء',
      customAddress: 'عنوان المكان الخاص',
      customAddressPlaceholder: 'مثال: فيلا شارع أنفا، الدار البيضاء',
      timeSlot: 'الفترة الزمنية المتاحة',
      slotOccupied: 'محجوز',
      expectedGuests: 'عدد الضيوف المتوقع',
      optionalServicesTitle: 'خدمات إضافية حسب الطلب',
      budgetMad: 'الميزانية التقديرية (درهم)',
      additionalNotes: 'معلومات إضافية ومتطلبات خاصة',
      notesPlaceholder: 'الطابع المفضل، متطلبات الضيافة، تفاصيل التنظيم...',
      contactDetailsTitle: 'بيانات التواصل',
      fullName: 'الاسم الكامل',
      email: 'البريد الإلكتروني',
      phone: 'رقم الهاتف',
      summaryTitle: 'ملخص الحجز الكامل',
      estimateTitle: 'التقدير الفوري للتكلفة',
      packageBase: 'أساس الباقة',
      venueFee: 'رسوم المكان',
      guestLogistics: 'تجهيزات الضيوف الإضافيين',
      selectedOptions: 'الخدمات الإضافية',
      estimatedTotal: 'الإجمالي التقديري',
      recommendedDeposit: 'العربون المقترح (30%)',
      nextStep: 'متابعة',
      prevStep: 'السابق',
      confirmBooking: 'تأكيد الحجز',
      submitting: 'جاري التسجيل...',
      confirmedTitle: 'تم تسجيل الحجز بنجاح',
      confirmedSubtitle:
        'تم حجز الموعد مبدئياً وسيتم التواصل معكم من مكتبنا بالدار البيضاء للمصادقة النهائية.',
      bookingRef: 'المرجع الفريد',
      statusLabel: 'الحالة الحالية',
      viewDashboard: 'الانتقال إلى حسابي',
      bookAnother: 'حجز جديد',
      printSummary: 'طباعة الملخص',
      doubleBookWarning:
        'هذا المكان والفترة الزمنية محجوزان بالفعل. يرجى اختيار موعد أو مكان آخر.',
    },
    auth: {
      loginTab: 'تسجيل الدخول',
      registerTab: 'إنشاء حساب',
      adminTab: 'لوحة الإدارة',
      welcomeBack: 'تتبع حجوزاتك وفواتيرك وتواصل مع فريقنا بسهولة.',
      createAccount: 'أنشئ حساب العميل الخاص بك في EVENT PRO بالدار البيضاء.',
      adminPortal: 'منصة الإدارة المخصصة لفريق EVENT PRO.',
      adminClaimTitle: 'تهيئة رمز دخول الإدارة',
      adminClaimDesc:
        'لم يتم إعداد كلمة مرور الإدارة بعد. عيّن كلمة المرور الرئيسية (8 أحرف على الأقل) لتأمين الوصول.',
      adminPasscodeLabel: 'رمز دخول الإدارة',
      adminClaimBtn: 'تعيين والدخول',
      adminLoginBtn: 'دخول لوحة الإدارة',
      password: 'كلمة المرور',
      companyOptional: 'الشركة أو المؤسسة (اختياري)',
      city: 'المدينة',
      signInBtn: 'دخول',
      registerBtn: 'إنشاء الحساب',
      noAccountPrompt: 'ليس لديك حساب بعد؟',
    },
    customer: {
      title: 'فضاء العميل EVENT PRO',
      subtitle: 'إدارة حجوزاتك، تحميل الفواتير والتواصل المباشر مع الدعم.',
      tabs: {
        reservations: 'حجوزاتي',
        payments: 'المدفوعات والفواتير',
        profile: 'الملف الشخصي',
        support: 'دعم العملاء',
      },
      noReservations: 'لا توجد حجوزات مسجلة حالياً.',
      newReservation: 'حجز مناسبة جديدة',
      viewInvoice: 'الفاتورة',
      cancelBooking: 'إلغاء',
      cancelPolicyNote: 'السياسة: يمكن الإلغاء إلكترونياً قبل 48 ساعة على الأقل من موعد الفعالية.',
      cancelConfirmTitle: 'تأكيد إلغاء الحجز',
      cancelConfirmBody: 'هل أنت متأكد من إلغاء هذا الحجز؟ سيتم تحرير الموعد فوراً.',
      confirmCancelBtn: 'نعم، إلغاء الحجز',
      keepBookingBtn: 'الاحتفاظ بالحجز',
      paidOf: 'مدفوع من أصل',
      balanceDue: 'المتبقي',
      saveProfile: 'حفظ التغييرات',
      profileSaved: 'تم تحديث الملف الشخصي بنجاح.',
      supportSubject: 'موضوع الطلب',
      supportRelatedRef: 'المرجع المرتبط (اختياري)',
      supportMessage: 'رسالتك إلى فريق EVENT PRO',
      sendSupport: 'إرسال للدعم',
      supportSent: 'تم إرسال رسالتك بنجاح.',
      adminReplyLabel: 'رد EVENT PRO',
      noPayments: 'لا توجد عمليات دفع مسجلة بعد.',
      invoiceTitle: 'فاتورة أولية / إيصال رسمي',
      downloadInvoice: 'تحميل (.html)',
      printInvoice: 'طباعة / PDF',
    },
    admin: {
      title: 'لوحة تحكم الإدارة EVENT PRO',
      subtitle: 'مراقبة الحجوزات، إتاحة القاعات وطلبات العملاء في الدار البيضاء.',
      tabs: {
        reservations: 'الحجوزات',
        availability: 'التوفر والقاعات',
        inquiries: 'الطلبات والدعم',
        events: 'الفعاليات المعلنة',
      },
      stats: {
        totalReservations: 'إجمالي الحجوزات',
        pipelineRevenue: 'الحجم النشط (درهم)',
        collectedRevenue: 'المبالغ المحصلة (درهم)',
        pendingApprovals: 'بانتظار التأكيد',
      },
      searchPlaceholder: 'بحث بالمرجع أو الاسم أو البريد...',
      allStatuses: 'جميع الحالات',
      updateStatus: 'الحالة',
      recordPayment: 'تسجيل دفعة',
      paymentAmount: 'المبلغ (درهم)',
      paymentMethod: 'طريقة الدفع',
      addPaymentBtn: 'تسجيل الدفع',
      internalNotes: 'ملاحظات داخلية للفريق',
      saveNotes: 'حفظ الملاحظة',
      blockSlotTitle: 'حظر موعد / مكان',
      blockReason: 'سبب الحظر',
      blockBtn: 'حظر الموعد',
      unblockBtn: 'إلغاء الحظر',
      replySupportPlaceholder: 'اكتب الرد الرسمي للعميل...',
      sendReply: 'إرسال الرد',
      addEventTitle: 'نشر فعالية قادمة',
      createEventBtn: 'نشر الفعالية',
    },
    contact: {
      name: 'الاسم الكامل',
      email: 'البريد الإلكتروني',
      phone: 'رقم الهاتف',
      eventType: 'نوع الفعالية',
      message: 'تفاصيل مشروعك',
      sendBtn: 'إرسال الطلب',
      sentTitle: 'تم استلام طلبك',
      sentDesc: 'سيتواصل معك مستشار EVENT PRO في الدار البيضاء في أقرب وقت.',
      addressLabel: 'مقر الدار البيضاء',
      addressVal: 'شارع أنفا، المثلث الذهبي، الدار البيضاء 20050',
      phoneLabel: 'الهاتف المباشر',
      hoursLabel: 'ساعات العمل',
      hoursVal: 'الإثنين – السبت · 09:00 – 19:30',
    },
    statuses: {
      Pending: 'قيد الانتظار',
      Confirmed: 'مؤكد',
      'In Progress': 'قيد التنفيذ',
      Completed: 'مكتمل',
      Cancelled: 'ملغى',
    },
    common: {
      mad: 'درهم',
      guests: 'ضيف',
      close: 'إغلاق',
      loading: 'جاري التحميل...',
      errorGeneric: 'حدث خطأ ما، يرجى المحاولة مرة أخرى.',
      backHome: 'العودة للرئيسية',
    },
    footer: {
      tagline: 'رؤيتكم، حدثنا. التخطيط والتنظيم الفاخر للفعاليات في الدار البيضاء.',
      rights: '© 2026 EVENT PRO الدار البيضاء. جميع الحقوق محفوظة.',
      adminAccess: 'دخول الإدارة',
    },
  },
  en: {
    brand: {
      name: 'EVENT PRO',
      slogan: 'Your Vision, Our Event.',
      city: 'Casablanca, Morocco',
    },
    loader: {
      status: 'Curating your experience',
      ariaLabel: 'Loading EVENT PRO platform',
      skip: 'Skip',
    },
    welcomePromo: {
      kicker: 'Welcome to EVENT PRO · Year-End Privilege',
      title: 'Year-End Celebration Promotion',
      subtitle:
        'Host an unforgettable celebration in Casablanca with our exclusive end-of-year production privilege.',
      discountValue: '15% OFF',
      discountLabel: 'On Prestige & Royal packages reserved before December 31',
      perks: [
        'Complimentary architectural hall lighting upgrade',
        'Private scenic consultation at our Casablanca studio',
        'Priority access to Anfa & Ain Diab partner estates',
      ],
      codeLabel: 'Privilege code',
      copyCode: 'Copy',
      copied: 'Copied',
      claimCta: 'Claim Offer & Book',
      dismissCta: 'Explore Site',
      validityNote: 'Valid on new confirmed bookings placed through December 31, 2026.',
      closeAria: 'Close welcome promotion popup',
      prefillNote: 'Year-End Promotion applied: privilege code EVENTPRO-2026 (15% off Prestige/Royal + complimentary architectural lighting).',
    },
    nav: {
      home: 'Home',
      services: 'Services',
      events: 'Events',
      gallery: 'Gallery',
      about: 'About Us',
      contact: 'Contact',
      login: 'Login',
      register: 'Register',
      myAccount: 'My Account',
      admin: 'Admin',
      bookEvent: 'Book Your Event',
      logout: 'Logout',
    },
    hero: {
      kicker: 'Event Production & Scenography · Casablanca',
      headline: 'Make Every Moment Unforgettable.',
      subtitle:
        'Your Vision, Our Event. From royal Moroccan weddings to executive summits in Casablanca, we design and execute every detail with transparent pricing in Moroccan Dirhams.',
      exploreCta: 'Explore Our Services',
      bookCta: 'Book Now',
      metrics: [
        { value: '450+', label: 'Events produced in Casablanca' },
        { value: '40+', label: 'Partner estates & ballrooms' },
        { value: '98.6%', label: 'On-schedule execution rate' },
        { value: '24/7', label: 'Dedicated concierge team' },
      ],
    },
    sections: {
      servicesKicker: 'Our Expertise',
      servicesTitle: 'Ten Dedicated Event Services',
      servicesSubtitle:
        'Every occasion receives bespoke creative direction, tiered packages, and tailored production options.',
      allCategories: 'All Services',
      catWeddings: 'Weddings & Family',
      catCorporate: 'Corporate & Summits',
      catPrivate: 'Private & VIP',
      startingFrom: 'Starting from',
      viewDetails: 'View Details',
      bookService: 'Book',
      eventsKicker: 'Casablanca Calendar',
      eventsTitle: 'Upcoming Events',
      eventsSubtitle:
        'Explore signature galas, executive forums, and private showcases hosted across Casablanca.',
      inquireEvent: 'Request Access',
      packagesKicker: 'Popular Packages',
      packagesTitle: 'Curated Packages for Every Scale',
      packagesSubtitle:
        'Three turnkey production tiers calibrated for your venue, guest count, and technical production needs.',
      choosePackage: 'Configure Package',
      whyKicker: 'Why EVENT PRO',
      whyTitle: 'Architectural Precision Meets Moroccan Hospitality',
      whySubtitle:
        'A disciplined production framework built for discerning families, international brands, and VIP hosts.',
      testimonialsKicker: 'Client Voices',
      testimonialsTitle: 'Trusted Across Casablanca',
      galleryKicker: 'Portfolio',
      galleryTitle: 'Editorial Event Gallery',
      gallerySubtitle:
        'Explore our curated weddings, bespoke decorations, evening soirées, and corporate productions across Casablanca.',
      galleryCatDecorations: 'Decorations',
      galleryCatSoirees: 'Soirées',
      galleryCatCorporate: 'Corporate Events',
      galleryBookSimilar: 'Plan a Similar Event',
      contactKicker: 'Start a Conversation',
      contactTitle: 'Connect With Our Casablanca Studio',
      contactSubtitle:
        'Our senior event producers respond within 24 business hours with a tailored proposal.',
    },
    venuesCarousel: {
      kicker: 'Signature Venues · Casablanca',
      title: 'Reception Halls & Private Estates',
      subtitle:
        'Explore our partner palaces, Atlantic oceanfront terraces, and grand ballrooms across Casablanca.',
      bookVenue: 'Reserve This Venue',
      prevVenue: 'Previous Venue',
      nextVenue: 'Next Venue',
      allocationFee: 'Allocation from',
    },
    beforeAfter: {
      kicker: 'Scenic Transformation · Before & After',
      title: 'Architectural Transformation in Motion',
      subtitle:
        'Slide the interactive cursor to compare an empty Casablanca venue before production and after complete EVENT PRO styling.',
      beforeLabel: 'Before Styling',
      afterLabel: 'After Styling',
      dragHint: 'Drag slider to reveal transformation',
      sliderAriaLabel: 'Interactive before and after decoration comparison slider',
      presetBefore: 'Before',
      presetSplit: '50 / 50',
      presetAfter: 'After',
      bookTransform: 'Book This Transformation',
      revealPercent: 'Reveal',
    },
    eventTimeline: {
      kicker: 'Production Journey · From Booking to D-Day',
      title: 'Your Event Preparation Timeline',
      subtitle:
        'Every occasion follows a disciplined six-stage production roadmap in Casablanca—delivering total clarity from instant reservation to final curtain.',
      deliverableLabel: 'Milestone deliverable',
      footerTitle: 'Ready to initiate stage one?',
      footerSubtitle:
        'Lock your preferred Casablanca date online and track every production milestone from your client dashboard.',
      startBookingCta: 'Start Your Reservation',
      steps: [
        {
          stepNumber: '01',
          timing: 'Booking Day',
          title: 'Reservation & Slot Locking',
          description:
            'Select your event type, Casablanca estate, and production package with transparent MAD pricing and conflict-free date locking.',
          deliverable: 'Confirmed booking reference & official quote',
        },
        {
          stepNumber: '02',
          timing: 'Week +1',
          title: 'Creative Direction & Scenic Design',
          description:
            'Our artistic directors craft your black-white-and-gold palette, floral architecture moodboard, and precision floorplan.',
          deliverable: 'Bespoke moodboard & approved 2D floor layout',
        },
        {
          stepNumber: '03',
          timing: 'D - 30 Days',
          title: 'Site Walkthrough & Menu Tasting',
          description:
            'On-site inspection across Anfa, Ain Diab, or Tour Blanche paired with executive catering tasting and acoustic mapping.',
          deliverable: 'Signed technical rider & finalized menu',
        },
        {
          stepNumber: '04',
          timing: 'D - 10 Days',
          title: 'Vendor Sync & VIP Protocol',
          description:
            'Minute-by-minute alignment across cinema teams, DJ/musicians, security, multilingual hostesses, and VIP fleet dispatch.',
          deliverable: 'Master run-of-show cue sheet',
        },
        {
          stepNumber: '05',
          timing: 'D - 1 · Eve',
          title: 'Architectural Build & Soundcheck',
          description:
            'Chandelier rigging, white orchid installations, line-array sound calibration, and pin-spot lighting checks before opening.',
          deliverable: 'Full ballroom sign-off & technical rehearsal',
        },
        {
          stepNumber: '06',
          timing: 'D-Day',
          title: 'Live Orchestration & Celebration',
          description:
            'Seamless protocol welcome and discreet backstage show-calling from the very first guest until the final toast.',
          deliverable: 'Effortless execution & unforgettable memories',
        },
      ],
    },
    statsSection: {
      kicker: 'Key Metrics · Casablanca',
      title: 'Event Production by the Numbers',
      subtitle:
        'Verified milestones reflecting our commitment to private hosts, luxury maisons, and enterprise leaders.',
      items: {
        events: {
          label: 'Events Organized',
          caption: 'Weddings, galas, summits & private soirées',
        },
        clients: {
          label: 'Satisfied Clients',
          caption: 'Private families & corporate executives',
        },
        partners: {
          label: 'Partner Providers',
          caption: 'Certified venues, caterers & AV specialists',
        },
        reservations: {
          label: 'Reservations',
          caption: 'Slots booked through our platform',
        },
      },
    },
    serviceDetail: {
      backToServices: 'Back to Services',
      includedTitle: 'Included Services',
      packagesTitle: 'Available Packages',
      customizationTitle: 'Customization Options',
      customHint: 'Toggle add-ons to preview your tailored estimate before booking.',
      selectedEst: 'Indicative Estimate',
      bookWithConfig: 'Book With This Configuration',
      guestsUpTo: 'Up to',
    },
    booking: {
      title: 'Online Reservation System',
      subtitle: 'Configure your Casablanca event with real-time slot verification and dynamic MAD pricing.',
      steps: ['Date & Venue', 'Options & Budget', 'Summary', 'Confirmation'],
      eventType: 'Event Type',
      packageTier: 'Package Tier',
      eventDate: 'Event Date',
      venueLocation: 'Casablanca Venue',
      customAddress: 'Private Venue Address',
      customAddressPlaceholder: 'e.g., Villa Boulevard d’Anfa, Casablanca',
      timeSlot: 'Available Time Slot',
      slotOccupied: 'Booked',
      expectedGuests: 'Expected Number of Guests',
      optionalServicesTitle: 'Optional Services',
      budgetMad: 'Target Budget (MAD)',
      additionalNotes: 'Additional Information & Requests',
      notesPlaceholder: 'Theme vision, dietary preferences, production notes...',
      contactDetailsTitle: 'Primary Contact Details',
      fullName: 'Full Name',
      email: 'Email Address',
      phone: 'Phone Number',
      summaryTitle: 'Complete Booking Summary',
      estimateTitle: 'Dynamic Price Estimate',
      packageBase: 'Package Base',
      venueFee: 'Venue Allocation',
      guestLogistics: 'Additional Guest Scaling',
      selectedOptions: 'Optional Services',
      estimatedTotal: 'Estimated Total',
      recommendedDeposit: 'Recommended Deposit (30%)',
      nextStep: 'Continue',
      prevStep: 'Back',
      confirmBooking: 'Confirm Reservation',
      submitting: 'Confirming...',
      confirmedTitle: 'Reservation Successfully Confirmed',
      confirmedSubtitle:
        'Your date and slot are held pending final production sign-off by our Casablanca office.',
      bookingRef: 'Booking Reference',
      statusLabel: 'Current Status',
      viewDashboard: 'Go to My Account',
      bookAnother: 'Book Another Event',
      printSummary: 'Print Summary',
      doubleBookWarning:
        'This venue and time slot is already booked or blocked. Please select another slot or venue.',
    },
    auth: {
      loginTab: 'Login',
      registerTab: 'Register',
      adminTab: 'Admin Portal',
      welcomeBack: 'Access your reservations, payment history, and downloadable invoices.',
      createAccount: 'Create your EVENT PRO Casablanca customer account.',
      adminPortal: 'Restricted console for authorized EVENT PRO administrators.',
      adminClaimTitle: 'Initialize Administrator Passcode',
      adminClaimDesc:
        'No administrator passcode has been configured yet. Set the master passcode (min. 8 characters) to claim access.',
      adminPasscodeLabel: 'Administrator Passcode',
      adminClaimBtn: 'Claim & Sign In',
      adminLoginBtn: 'Sign In to Admin',
      password: 'Password',
      companyOptional: 'Company / Organization (optional)',
      city: 'City',
      signInBtn: 'Sign In',
      registerBtn: 'Create Account',
      noAccountPrompt: 'Need an account?',
    },
    customer: {
      title: 'Customer Dashboard',
      subtitle: 'Track booking statuses, download invoices, and contact your Casablanca event concierge.',
      tabs: {
        reservations: 'My Reservations',
        payments: 'Payments & Invoices',
        profile: 'Personal Profile',
        support: 'Customer Support',
      },
      noReservations: 'You have no reservations yet.',
      newReservation: 'Plan an Event',
      viewInvoice: 'Invoice',
      cancelBooking: 'Cancel',
      cancelPolicyNote: 'Cancellation policy: online cancellations are permitted up to 48 hours prior to the event date.',
      cancelConfirmTitle: 'Confirm Cancellation',
      cancelConfirmBody: 'Are you sure you want to cancel this reservation? The time slot will be released immediately.',
      confirmCancelBtn: 'Yes, Cancel Reservation',
      keepBookingBtn: 'Keep Reservation',
      paidOf: 'Paid of',
      balanceDue: 'Balance due',
      saveProfile: 'Save Changes',
      profileSaved: 'Profile updated successfully.',
      supportSubject: 'Subject',
      supportRelatedRef: 'Related Reference (optional)',
      supportMessage: 'Message to EVENT PRO Concierge',
      sendSupport: 'Send Support Request',
      supportSent: 'Your message has been sent to our Casablanca team.',
      adminReplyLabel: 'EVENT PRO Reply',
      noPayments: 'No payments recorded yet.',
      invoiceTitle: 'Official Proforma Invoice / Receipt',
      downloadInvoice: 'Download (.html)',
      printInvoice: 'Print / Save PDF',
    },
    admin: {
      title: 'Administrator Dashboard',
      subtitle: 'Manage all Casablanca reservations, venue availability, inquiries, and showcase events.',
      tabs: {
        reservations: 'Reservations',
        availability: 'Availability & Venues',
        inquiries: 'Inquiries & Support',
        events: 'Upcoming Events',
      },
      stats: {
        totalReservations: 'Total Reservations',
        pipelineRevenue: 'Active Pipeline (MAD)',
        collectedRevenue: 'Collected Revenue (MAD)',
        pendingApprovals: 'Pending Approvals',
      },
      searchPlaceholder: 'Search by reference, client, or email...',
      allStatuses: 'All Statuses',
      updateStatus: 'Status',
      recordPayment: 'Record Payment',
      paymentAmount: 'Amount (MAD)',
      paymentMethod: 'Method',
      addPaymentBtn: 'Add Payment',
      internalNotes: 'Internal Production Notes',
      saveNotes: 'Save Notes',
      blockSlotTitle: 'Block Venue Date / Slot',
      blockReason: 'Reason for block',
      blockBtn: 'Block Slot',
      unblockBtn: 'Unblock',
      replySupportPlaceholder: 'Write your official response...',
      sendReply: 'Send Reply',
      addEventTitle: 'Publish Upcoming Event',
      createEventBtn: 'Publish Event',
    },
    contact: {
      name: 'Full Name',
      email: 'Email Address',
      phone: 'Phone Number',
      eventType: 'Event Type',
      message: 'Project Details',
      sendBtn: 'Send Inquiry',
      sentTitle: 'Inquiry Received',
      sentDesc: 'An EVENT PRO Casablanca producer will get back to you promptly.',
      addressLabel: 'Casablanca Office',
      addressVal: 'Boulevard d’Anfa & Rue Socrate, Triangle d’Or, Casablanca 20050',
      phoneLabel: 'Direct Line',
      hoursLabel: 'Studio Hours',
      hoursVal: 'Monday – Saturday · 09:00 – 19:30',
    },
    statuses: {
      Pending: 'Pending',
      Confirmed: 'Confirmed',
      'In Progress': 'In Progress',
      Completed: 'Completed',
      Cancelled: 'Cancelled',
    },
    common: {
      mad: 'MAD',
      guests: 'guests',
      close: 'Close',
      loading: 'Loading...',
      errorGeneric: 'Something went wrong. Please try again.',
      backHome: 'Back to Home',
    },
    footer: {
      tagline: 'Your Vision, Our Event. Luxury event planning and architectural production in Casablanca.',
      rights: '© 2026 EVENT PRO Casablanca. All rights reserved.',
      adminAccess: 'Administrator Access',
    },
  },
};
