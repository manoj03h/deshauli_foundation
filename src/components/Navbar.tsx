'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, X, Globe } from 'lucide-react';
import { FOUNDATION_INFO, NAV_ITEMS } from '@/data/foundation';
import { useLanguage } from '@/context/LanguageContext';
import { LanguageCode } from '@/data/translations';

const LANG_OPTIONS: { code: LanguageCode; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'ho', label: 'Ho' },
];

export function Navbar() {
  const pathname = usePathname();
  const { lang, setLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setMoreOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setMoreOpen(false);
      }
    }
    document.addEventListener('click', handleOutsideClick);
    return () => document.removeEventListener('click', handleOutsideClick);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-black/5">
      <div className="wide-container h-[76px] flex items-center justify-between gap-4">
        {/* Brand Lockup */}
        <Link href="/" className="flex items-center gap-3 shrink-0 group" aria-label="Deshauli Foundation Home">
          <img
            src="/images/logo.svg"
            alt="Deshauli Foundation Emblem"
            width={50}
            height={50}
            className="w-12 h-12 transition-transform duration-300 group-hover:scale-105"
          />
          <div className="flex flex-col leading-tight">
            <span className="font-serif text-[1.18rem] font-bold tracking-tight border-b-2 border-df-crimson pb-0.5 inline-block">
              <span className="text-df-crimson">Deshauli</span>{' '}
              <span className="text-df-forest">Foundation</span>
            </span>
            <span className="text-[0.67rem] font-semibold uppercase tracking-wider text-df-muted mt-0.5">
              {t.tagline}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-5" aria-label="Primary Navigation">
          <ul className="flex items-center gap-4">
            {NAV_ITEMS.map((item) => {
              const baseHref = item.href.split('#')[0];
              const isActive = pathname === baseHref && !item.href.includes('#');
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`font-condensed text-[0.94rem] font-bold uppercase tracking-wider py-2 relative whitespace-nowrap transition-colors ${
                      isActive ? 'text-df-forest' : 'text-df-ink hover:text-df-forest'
                    }`}
                  >
                    {t.nav[item.labelKey]}
                    <span
                      className={`absolute left-0 right-0 bottom-0.5 h-0.5 bg-df-sage transition-transform duration-300 origin-center ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* More Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setMoreOpen((prev) => !prev)}
              aria-haspopup="true"
              aria-expanded={moreOpen}
              className="inline-flex items-center gap-1 text-sm font-bold text-df-ink hover:text-df-forest py-2"
            >
              {t.nav.more}
              <ChevronDown className={`w-4 h-4 transition-transform ${moreOpen ? 'rotate-180' : ''}`} />
            </button>

            {moreOpen && (
              <ul
                role="menu"
                className="absolute right-0 mt-2 w-56 rounded-md bg-white border border-stone-200 shadow-xl py-2 z-50"
              >
                <li role="none">
                  <Link
                    role="menuitem"
                    href="/initiatives#resolutions"
                    className="block px-4 py-2 text-sm font-semibold text-df-body hover:bg-df-cream hover:text-df-forest"
                  >
                    Nakti Buru 9 Resolutions
                  </Link>
                </li>
                <li role="none">
                  <Link
                    role="menuitem"
                    href="/initiatives#dialogue"
                    className="block px-4 py-2 text-sm font-semibold text-df-body hover:bg-df-cream hover:text-df-forest"
                  >
                    Adivasiyat Dialogue
                  </Link>
                </li>
                <li role="none">
                  <Link
                    role="menuitem"
                    href="/media#press"
                    className="block px-4 py-2 text-sm font-semibold text-df-body hover:bg-df-cream hover:text-df-forest"
                  >
                    Press &amp; Akashvani
                  </Link>
                </li>
                <li role="none">
                  <a
                    role="menuitem"
                    href={FOUNDATION_INFO.registrationFormUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block px-4 py-2 text-sm font-semibold text-df-forest hover:bg-df-cream"
                  >
                    Official Google Form ↗
                  </a>
                </li>
              </ul>
            )}
          </div>
        </nav>

        {/* Right Utilities: Language Switcher + Circular Black Social Icons */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <div
            className="inline-flex items-center rounded-full bg-df-cream p-0.5 border border-stone-200"
            role="group"
            aria-label="Select Language"
          >
            <Globe className="w-3.5 h-3.5 text-df-muted ml-2 mr-1" aria-hidden="true" />
            {LANG_OPTIONS.map((opt) => (
              <button
                key={opt.code}
                type="button"
                onClick={() => setLang(opt.code)}
                className={`px-2 py-1 rounded-full text-[11px] font-bold transition-colors ${
                  lang === opt.code
                    ? 'bg-df-forest text-white shadow-sm'
                    : 'text-df-body hover:text-df-ink'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5" aria-label="Social Links">
            <a
              href={FOUNDATION_INFO.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Deshauli Foundation on Facebook"
              className="w-7 h-7 rounded-full bg-df-ink text-white inline-flex items-center justify-center hover:bg-df-forest transition-colors"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.6v3h2.7v8h3.2z" />
              </svg>
            </a>
            <a
              href={FOUNDATION_INFO.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Deshauli Foundation on Instagram"
              className="w-7 h-7 rounded-full bg-df-ink text-white inline-flex items-center justify-center hover:bg-df-forest transition-colors"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9zm9.75 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
              </svg>
            </a>
            <a
              href={FOUNDATION_INFO.social.twitter}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Deshauli Foundation on X"
              className="w-7 h-7 rounded-full bg-df-ink text-white inline-flex items-center justify-center hover:bg-df-forest transition-colors"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18.9 3H21l-6.6 7.5L22 21h-6l-4.7-6.2L5.9 21H3.8l7-8L3.3 3h6.1l4.2 5.6L18.9 3zm-1 16h1.7L8.5 4.9H6.7L17.9 19z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="lg:hidden p-2 rounded border border-stone-200 text-df-ink"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-stone-200 px-6 py-5 space-y-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase text-df-muted">Language:</span>
            {LANG_OPTIONS.map((opt) => (
              <button
                key={opt.code}
                type="button"
                onClick={() => setLang(opt.code)}
                className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                  lang === opt.code ? 'bg-df-forest text-white' : 'bg-df-cream text-df-body'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <ul className="space-y-2.5">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block font-condensed text-lg font-bold uppercase tracking-wide text-df-ink hover:text-df-forest"
                >
                  {t.nav[item.labelKey]}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3 pt-2 border-t border-stone-100 text-xs font-semibold text-df-forest">
            <a href={FOUNDATION_INFO.social.facebook} target="_blank" rel="noopener noreferrer">
              Facebook
            </a>
            <span>•</span>
            <a href={FOUNDATION_INFO.social.instagram} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
            <span>•</span>
            <a href={FOUNDATION_INFO.social.twitter} target="_blank" rel="noopener noreferrer">
              X / Twitter
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
