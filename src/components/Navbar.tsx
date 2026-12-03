import { useState } from 'react';
import { Menu, User, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { Language } from '../types/eventpro';
import { EventProLogo } from './BrandMark';

export function Navbar() {
  const {
    lang,
    setLang,
    t,
    page,
    navigate,
    openBooking,
    customerUser,
    adminToken,
    openAuthModal,
  } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { label: string; action: () => void; active?: boolean }[] = [
    { label: t.nav.home, action: () => navigate('home'), active: page === 'home' },
    { label: t.nav.services, action: () => navigate('services'), active: page === 'services' || page === 'service-detail' },
    { label: t.nav.events, action: () => navigate('home', 'upcoming-events') },
    { label: t.nav.gallery, action: () => navigate('home', 'gallery') },
    { label: t.nav.about, action: () => navigate('home', 'why-event-pro') },
    { label: t.nav.contact, action: () => navigate('home', 'contact') },
  ];

  const handleNavClick = (fn: () => void) => {
    setMobileOpen(false);
    fn();
  };

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#E7E2D8] bg-[#FAF9F6]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Clean single-line wordmark */}
        <button
          type="button"
          onClick={() => navigate('home')}
          className="cursor-pointer whitespace-nowrap shrink-0 text-start focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24D]"
        >
          <EventProLogo />
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary Navigation">
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={item.action}
              className={`cursor-pointer whitespace-nowrap shrink-0 text-sm font-medium transition-colors ${
                item.active
                  ? 'text-[#0A0A0A] underline decoration-[#C9A24D] decoration-2 underline-offset-8'
                  : 'text-[#525252] hover:text-[#0A0A0A]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Language, Account & Primary CTA */}
        <div className="hidden items-center gap-3 lg:flex shrink-0">
          <div
            className="flex items-center border border-[#E2DDD2] bg-white p-0.5 text-xs font-medium"
            role="group"
            aria-label="Language"
          >
            {(['fr', 'ar', 'en'] as Language[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                className={`cursor-pointer px-2 py-1 uppercase transition-colors whitespace-nowrap shrink-0 ${
                  lang === code
                    ? 'bg-[#0A0A0A] text-[#FAF9F6]'
                    : 'text-[#666666] hover:text-[#0A0A0A]'
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          {customerUser ? (
            <button
              type="button"
              onClick={() => navigate('account')}
              className="inline-flex cursor-pointer items-center gap-1.5 border border-[#D8D1C5] bg-white px-3 py-2 text-xs font-medium text-[#0A0A0A] transition-colors hover:border-[#0A0A0A] whitespace-nowrap shrink-0"
            >
              <User className="h-3.5 w-3.5 text-[#B88B32]" />
              <span className="max-w-[110px] truncate">{customerUser.name}</span>
            </button>
          ) : adminToken ? (
            <button
              type="button"
              onClick={() => navigate('admin')}
              className="inline-flex cursor-pointer items-center gap-1.5 border border-[#0A0A0A] bg-[#0A0A0A] px-3 py-2 text-xs font-medium text-[#C9A24D] transition-colors hover:bg-[#1C1C1C] whitespace-nowrap shrink-0"
            >
              <span>{t.nav.admin}</span>
            </button>
          ) : (
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => openAuthModal('login')}
                className="cursor-pointer px-2.5 py-2 text-xs font-medium text-[#0A0A0A] transition-colors hover:text-[#B88B32] whitespace-nowrap shrink-0"
              >
                {t.nav.login}
              </button>
              <button
                type="button"
                onClick={() => openAuthModal('register')}
                className="cursor-pointer border border-[#D8D1C5] bg-white px-3 py-2 text-xs font-medium text-[#0A0A0A] transition-colors hover:border-[#0A0A0A] whitespace-nowrap shrink-0"
              >
                {t.nav.register}
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => openBooking()}
            className="cursor-pointer bg-[#0A0A0A] px-4 py-2 text-xs font-semibold tracking-wide text-[#FAF9F6] transition-colors hover:bg-[#C9A24D] hover:text-[#0A0A0A] whitespace-nowrap shrink-0"
          >
            {t.nav.bookEvent}
          </button>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => openBooking()}
            className="cursor-pointer bg-[#0A0A0A] px-3 py-2 text-xs font-semibold text-[#FAF9F6] whitespace-nowrap shrink-0"
          >
            {t.nav.bookEvent}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Menu"
            className="cursor-pointer border border-[#D8D1C5] bg-white p-2 text-[#0A0A0A]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E7E2D8] bg-[#FAF9F6] px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item.action)}
                className="cursor-pointer py-1.5 text-start text-sm font-medium text-[#0A0A0A]"
              >
                {item.label}
              </button>
            ))}

            <div className="my-2 h-px bg-[#E7E2D8]" />

            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center border border-[#E2DDD2] bg-white p-0.5 text-xs font-medium">
                {(['fr', 'ar', 'en'] as Language[]).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    className={`cursor-pointer px-2.5 py-1 uppercase ${
                      lang === code ? 'bg-[#0A0A0A] text-white' : 'text-[#555555]'
                    }`}
                  >
                    {code}
                  </button>
                ))}
              </div>

              {customerUser ? (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    navigate('account');
                  }}
                  className="cursor-pointer border border-[#0A0A0A] px-3 py-1.5 text-xs font-medium text-[#0A0A0A]"
                >
                  {t.nav.myAccount}
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      openAuthModal('login');
                    }}
                    className="cursor-pointer px-2.5 py-1.5 text-xs font-medium text-[#0A0A0A]"
                  >
                    {t.nav.login}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      openAuthModal('register');
                    }}
                    className="cursor-pointer border border-[#0A0A0A] px-3 py-1.5 text-xs font-medium text-[#0A0A0A]"
                  >
                    {t.nav.register}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
