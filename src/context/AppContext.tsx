import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { TRANSLATIONS, type Translations } from '../i18n/translations';
import type {
  Language,
  PackageTier,
  ServiceId,
  UpcomingEventItem,
  UserPublic,
  VenueId,
} from '../types/eventpro';

export type ActivePage =
  | 'home'
  | 'services'
  | 'service-detail'
  | 'booking'
  | 'account'
  | 'admin';

export interface BookingPrefill {
  serviceId?: ServiceId;
  packageTier?: PackageTier;
  venueId?: VenueId;
  optionalServices?: string[];
  notes?: string;
}

interface AppContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: Translations;
  isRtl: boolean;
  page: ActivePage;
  navigate: (next: ActivePage, sectionId?: string) => void;
  selectedServiceId: ServiceId;
  openServiceDetail: (serviceId: ServiceId) => void;
  bookingPrefill: BookingPrefill | null;
  openBooking: (prefill?: BookingPrefill) => void;
  // Auth state strictly kept in React memory (never localStorage)
  customerToken: string | null;
  customerUser: UserPublic | null;
  setCustomerSession: (token: string, user: UserPublic) => void;
  logoutCustomer: () => void;
  adminToken: string | null;
  setAdminSession: (token: string) => void;
  logoutAdmin: () => void;
  authModalOpen: boolean;
  authModalTab: 'login' | 'register' | 'admin';
  openAuthModal: (tab?: 'login' | 'register' | 'admin') => void;
  closeAuthModal: () => void;
  upcomingEvents: UpcomingEventItem[];
  refreshPublicCatalog: () => Promise<void>;
  isIntroReady: boolean;
  markIntroReady: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>('fr');
  const [page, setPage] = useState<ActivePage>('home');
  const [selectedServiceId, setSelectedServiceId] = useState<ServiceId>('wedding');
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill | null>(null);

  const [customerToken, setCustomerToken] = useState<string | null>(null);
  const [customerUser, setCustomerUser] = useState<UserPublic | null>(null);
  const [adminToken, setAdminToken] = useState<string | null>(null);

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalTab, setAuthModalTab] = useState<'login' | 'register' | 'admin'>('login');
  const [upcomingEvents, setUpcomingEvents] = useState<UpcomingEventItem[]>([]);
  const [isIntroReady, setIsIntroReady] = useState(false);

  const isRtl = lang === 'ar';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
  }, [lang, isRtl]);

  const setLang = useCallback((nextLang: Language) => {
    setLangState(nextLang);
  }, []);

  const refreshPublicCatalog = useCallback(async () => {
    try {
      const res = await fetch('/api/public/catalog');
      if (res.ok) {
        const data = (await res.json()) as { upcomingEvents: UpcomingEventItem[] };
        setUpcomingEvents(data.upcomingEvents || []);
      }
    } catch {
      // ignore initial transient fetch error
    }
  }, []);

  useEffect(() => {
    void refreshPublicCatalog();
  }, [refreshPublicCatalog]);

  const navigate = useCallback((next: ActivePage, sectionId?: string) => {
    setPage(next);
    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const openServiceDetail = useCallback((serviceId: ServiceId) => {
    setSelectedServiceId(serviceId);
    setPage('service-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openBooking = useCallback((prefill?: BookingPrefill) => {
    setBookingPrefill(prefill ?? null);
    setPage('booking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const setCustomerSession = useCallback((token: string, user: UserPublic) => {
    setCustomerToken(token);
    setCustomerUser(user);
  }, []);

  const logoutCustomer = useCallback(() => {
    setCustomerToken(null);
    setCustomerUser(null);
    if (page === 'account') {
      setPage('home');
    }
  }, [page]);

  const setAdminSession = useCallback((token: string) => {
    setAdminToken(token);
  }, []);

  const logoutAdmin = useCallback(() => {
    setAdminToken(null);
    if (page === 'admin') {
      setPage('home');
    }
  }, [page]);

  const openAuthModal = useCallback((tab: 'login' | 'register' | 'admin' = 'login') => {
    setAuthModalTab(tab);
    setAuthModalOpen(true);
  }, []);

  const closeAuthModal = useCallback(() => {
    setAuthModalOpen(false);
  }, []);

  const markIntroReady = useCallback(() => {
    setIsIntroReady(true);
  }, []);

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        t: TRANSLATIONS[lang],
        isRtl,
        page,
        navigate,
        selectedServiceId,
        openServiceDetail,
        bookingPrefill,
        openBooking,
        customerToken,
        customerUser,
        setCustomerSession,
        logoutCustomer,
        adminToken,
        setAdminSession,
        logoutAdmin,
        authModalOpen,
        authModalTab,
        openAuthModal,
        closeAuthModal,
        upcomingEvents,
        refreshPublicCatalog,
        isIntroReady,
        markIntroReady,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
