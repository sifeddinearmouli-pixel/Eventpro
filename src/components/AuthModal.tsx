import React, { useEffect, useState } from 'react';
import { Shield, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { UserPublic } from '../types/eventpro';

export function AuthModal() {
  const {
    t,
    authModalOpen,
    authModalTab,
    openAuthModal,
    closeAuthModal,
    setCustomerSession,
    setAdminSession,
    navigate,
  } = useApp();

  const [tab, setTab] = useState<'login' | 'register' | 'admin'>(authModalTab);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [city, setCity] = useState('Casablanca');

  const [adminPasscode, setAdminPasscode] = useState('');
  const [adminStatus, setAdminStatus] = useState<{
    hasEnvPasscode: boolean;
    hasClaimedAdmin: boolean;
  } | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setTab(authModalTab);
    setError('');
  }, [authModalTab, authModalOpen]);

  useEffect(() => {
    if (!authModalOpen || tab !== 'admin') return;
    fetch('/api/admin/status')
      .then((r) => r.json())
      .then((data: { hasEnvPasscode: boolean; hasClaimedAdmin: boolean }) => setAdminStatus(data))
      .catch(() => setAdminStatus(null));
  }, [authModalOpen, tab]);

  if (!authModalOpen) return null;

  const needsBootstrap =
    adminStatus && !adminStatus.hasEnvPasscode && !adminStatus.hasClaimedAdmin;

  const handleCustomerLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = (await res.json()) as { token?: string; user?: UserPublic; error?: string };
      if (!res.ok || !data.token || !data.user) {
        throw new Error(data.error || t.common.errorGeneric);
      }
      setCustomerSession(data.token, data.user);
      closeAuthModal();
      navigate('account');
    } catch (err) {
      setError(err instanceof Error ? err.message : t.common.errorGeneric);
    } finally {
      setLoading(false);
    }
  };

  const handleCustomerRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, company, city, password }),
      });
      const data = (await res.json()) as { token?: string; user?: UserPublic; error?: string };
      if (!res.ok || !data.token || !data.user) {
        throw new Error(data.error || t.common.errorGeneric);
      }
      setCustomerSession(data.token, data.user);
      closeAuthModal();
      navigate('account');
    } catch (err) {
      setError(err instanceof Error ? err.message : t.common.errorGeneric);
    } finally {
      setLoading(false);
    }
  };

  const handleAdminSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const endpoint = needsBootstrap ? '/api/admin/bootstrap' : '/api/admin/login';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: adminPasscode }),
      });
      const data = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !data.token) {
        throw new Error(data.error || t.common.errorGeneric);
      }
      setAdminSession(data.token);
      setAdminPasscode('');
      closeAuthModal();
      navigate('admin');
    } catch (err) {
      setError(err instanceof Error ? err.message : t.common.errorGeneric);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
      onClick={closeAuthModal}
    >
      <div
        className="relative w-full max-w-md border border-[#E5DFD3] bg-[#FAF9F6] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={closeAuthModal}
          aria-label={t.common.close}
          className="absolute end-4 top-4 cursor-pointer p-1 text-[#525252] hover:text-[#0A0A0A]"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Tabs */}
        <div className="mb-6 flex border-b border-[#E5DFD3]">
          {(
            [
              { id: 'login', label: t.auth.loginTab },
              { id: 'register', label: t.auth.registerTab },
              { id: 'admin', label: t.auth.adminTab },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setTab(item.id);
                openAuthModal(item.id);
              }}
              className={`cursor-pointer border-b-2 px-3 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                tab === item.id
                  ? 'border-[#0A0A0A] text-[#0A0A0A]'
                  : 'border-transparent text-[#737373] hover:text-[#0A0A0A]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {error && (
          <div className="mb-4 border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs text-red-900">
            {error}
          </div>
        )}

        {tab === 'login' && (
          <form onSubmit={handleCustomerLogin} className="space-y-4">
            <p className="text-xs text-[#525252]">{t.auth.welcomeBack}</p>
            <div>
              <label className="mb-1 block text-xs font-medium text-[#333333]">
                {t.booking.email}
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-[#D8D1C5] bg-white px-3.5 py-2.5 text-sm focus:border-[#0A0A0A] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-[#333333]">
                {t.auth.password}
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-[#D8D1C5] bg-white px-3.5 py-2.5 text-sm focus:border-[#0A0A0A] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full cursor-pointer bg-[#0A0A0A] py-3 text-sm font-semibold text-white hover:bg-[#C9A24D] hover:text-[#0A0A0A] disabled:opacity-50"
            >
              {loading ? t.common.loading : t.auth.signInBtn}
            </button>
            <div className="pt-2 text-center text-xs text-[#525252]">
              {t.auth.noAccountPrompt}{' '}
              <button
                type="button"
                onClick={() => setTab('register')}
                className="cursor-pointer font-semibold text-[#9E7822] underline"
              >
                {t.auth.registerTab}
              </button>
            </div>
          </form>
        )}

        {tab === 'register' && (
          <form onSubmit={handleCustomerRegister} className="space-y-3.5">
            <p className="text-xs text-[#525252]">{t.auth.createAccount}</p>
            <div>
              <label className="mb-1 block text-xs font-medium text-[#333333]">
                {t.booking.fullName}
              </label>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-[#D8D1C5] bg-white px-3.5 py-2 text-sm focus:border-[#0A0A0A] focus:outline-none"
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-[#333333]">
                  {t.booking.email}
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-[#D8D1C5] bg-white px-3.5 py-2 text-sm focus:border-[#0A0A0A] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-[#333333]">
                  {t.booking.phone}
                </label>
                <input
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+212 6 ..."
                  className="w-full border border-[#D8D1C5] bg-white px-3.5 py-2 text-sm focus:border-[#0A0A0A] focus:outline-none"
                />
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-[#333333]">
                  {t.auth.companyOptional}
                </label>
                <input
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full border border-[#D8D1C5] bg-white px-3.5 py-2 text-sm focus:border-[#0A0A0A] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-[#333333]">
                  {t.auth.city}
                </label>
                <input
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full border border-[#D8D1C5] bg-white px-3.5 py-2 text-sm focus:border-[#0A0A0A] focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-[#333333]">
                {t.auth.password}
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-[#D8D1C5] bg-white px-3.5 py-2 text-sm focus:border-[#0A0A0A] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full cursor-pointer bg-[#0A0A0A] py-3 text-sm font-semibold text-white hover:bg-[#C9A24D] hover:text-[#0A0A0A] disabled:opacity-50"
            >
              {loading ? t.common.loading : t.auth.registerBtn}
            </button>
          </form>
        )}

        {tab === 'admin' && (
          <form onSubmit={handleAdminSubmit} className="space-y-4">
            <div className="flex items-start gap-2.5 border border-[#E5DFD3] bg-white p-3.5 text-xs text-[#404040]">
              <Shield className="mt-0.5 h-4 w-4 shrink-0 text-[#9E7822]" />
              <div>
                {needsBootstrap ? (
                  <>
                    <div className="font-semibold text-[#0A0A0A]">{t.auth.adminClaimTitle}</div>
                    <p className="mt-1">{t.auth.adminClaimDesc}</p>
                  </>
                ) : (
                  <p>{t.auth.adminPortal}</p>
                )}
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-[#333333]">
                {t.auth.adminPasscodeLabel}
              </label>
              <input
                type="password"
                required
                minLength={needsBootstrap ? 8 : 1}
                value={adminPasscode}
                onChange={(e) => setAdminPasscode(e.target.value)}
                className="w-full border border-[#D8D1C5] bg-white px-3.5 py-2.5 text-sm focus:border-[#0A0A0A] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full cursor-pointer bg-[#0A0A0A] py-3 text-sm font-semibold text-[#C9A24D] hover:bg-[#1C1C1C] disabled:opacity-50"
            >
              {loading
                ? t.common.loading
                : needsBootstrap
                  ? t.auth.adminClaimBtn
                  : t.auth.adminLoginBtn}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
