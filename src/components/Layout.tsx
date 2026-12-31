import React, { useEffect, useState } from 'react';
import { Menu, MessageCircle, Phone, Mail, MapPin, X } from 'lucide-react';
import { FARM_INFO, buildWhatsAppUrl } from '../data/farmData';
import { PageRoute } from '../types/farm';
import { OppsFarmLogo } from './BotanicalVisuals';
import tiktok from '../assets/R.png';
import miniNewYearBanner1 from '../assets/images/minibande.jpeg';
import miniNewYearBanner2 from '../assets/images/minibande2.jpeg';

interface LayoutProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  children: React.ReactNode;
}

const NAV_ITEMS: { route: PageRoute; label: string }[] = [
  { route: '/', label: 'Accueil' },
  { route: '/cultures', label: 'Cultures' },
  { route: '/elevage', label: 'Élevage' },
  { route: '/stages', label: 'Stages' },
  { route: '/a-propos', label: 'À propos' },
];

const MINI_BANNER_ROUTE_ORDER: PageRoute[] = [
  '/',
  '/cultures',
  '/elevage',
  '/stages',
  '/candidature-stage',
  '/candidature-confirmee',
  '/a-propos',
  '/contact',
  '/mentions-legales',
];

export function Layout({ currentRoute, onNavigate, children }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [currentRoute]);

  const handleNavClick = (route: PageRoute) => {
    onNavigate(route);
    setMobileMenuOpen(false);
  };

  const whatsappGeneralUrl = buildWhatsAppUrl(
    "Bonjour Opp's Farm, je souhaite obtenir des informations sur vos produits et activités."
  );

  const routeOrderIndex = MINI_BANNER_ROUTE_ORDER.indexOf(currentRoute);
  const miniNewYearBanner =
    routeOrderIndex >= 0
      ? routeOrderIndex % 2 === 0
        ? miniNewYearBanner1
        : miniNewYearBanner2
      : currentRoute.startsWith('/produit/')
        ? miniNewYearBanner2
        : miniNewYearBanner1;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFBF9] text-[#14231B] overflow-x-clip">
      {/* Top Bar — 3-Zone Contract */}
      <header className="sticky top-0 z-40 bg-[#FAFBF9]/95 backdrop-blur-sm border-b border-[#DCE5DD]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-14 md:h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Emblem + Single-line Wordmark */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('/');
            }}
            className="inline-flex items-center gap-2.5 font-display text-xl font-semibold tracking-tight text-[#16422C] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16422C] rounded"
          >
            <OppsFarmLogo className="w-9 h-9" />
            <span>Opp’s Farm</span>
          </a>

          {/* Zone 2: Clean Single-Line Navigation Links */}
          <nav
            aria-label="Navigation principale"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#3B5245]"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                currentRoute === item.route ||
                (item.route === '/cultures' && currentRoute.startsWith('/produit/cult-')) ||
                (item.route === '/elevage' && currentRoute.startsWith('/produit/elev-'));
              return (
                <a
                  key={item.route}
                  href={item.route}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.route);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16422C] ${
                    isActive
                      ? 'text-[#16422C] font-semibold border-[#16422C]'
                      : 'border-transparent hover:text-[#16422C] hover:border-[#95B8A2]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('/contact');
              }}
              className="hidden lg:inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-lg bg-[#16422C] text-white hover:bg-[#1E563A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#16422C]"
            >
              Contact
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              className="lg:hidden inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[#16422C] bg-[#16422C] px-3 text-white hover:bg-[#1E563A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#16422C]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
              <span className="text-sm font-semibold">{mobileMenuOpen ? 'Fermer' : 'Menu'}</span>
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Navigation Drawer (EF-03) */}
        {mobileMenuOpen && (
          <div
            id="mobile-navigation-drawer"
            className="lg:hidden absolute left-0 right-0 top-full z-40 max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-[#DCE5DD] bg-[#FAFBF9] px-4 py-4 shadow-xl space-y-2"
          >
            <nav aria-label="Navigation mobile" className="flex flex-col gap-1">
              {[...NAV_ITEMS, { route: '/contact' as PageRoute, label: 'Contact' }].map((item) => {
                const isActive = currentRoute === item.route;
                return (
                  <a
                    key={item.route}
                    href={item.route}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.route);
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={`min-h-[44px] px-3 py-2.5 rounded-lg text-base font-medium flex items-center justify-between transition-colors ${
                      isActive
                        ? 'bg-[#16422C] text-white'
                        : 'text-[#14231B] hover:bg-[#EEF3EE]'
                    }`}
                  >
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </nav>

            <div className="pt-3 border-t border-[#DCE5DD] flex flex-col sm:flex-row gap-2">
              <a
                href={whatsappGeneralUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#B85D19] text-white text-sm font-medium hover:bg-[#9A4B11] transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Contacter sur WhatsApp</span>
              </a>
              <a
                href={FARM_INFO.phoneHref}
                className="min-h-[44px] flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-[#DCE5DD] bg-white text-[#14231B] text-sm font-medium hover:bg-[#EEF3EE] transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Appeler la ferme</span>
              </a>
            </div>
          </div>
        )}
      </header>

      {mobileMenuOpen && (
        <button
          type="button"
          aria-label="Fermer le menu"
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-x-0 bottom-0 top-14 z-30 bg-[#0D281A]/35 md:top-16 lg:hidden"
        />
      )}

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Temporary 2027 New Year mini-banner at the end of each page */}
      <section
        aria-label="Vœux de Bonne et Heureuse Année 2027 d’Opp’s Farm"
        className="bg-[#FAFBF9] border-t border-[#DCE5DD]"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-5 sm:py-7">
          <img
            src={miniNewYearBanner}
            alt="Vœux de Bonne et Heureuse Année 2027 d’Opp’s Farm"
            className="w-full h-auto rounded-lg sm:rounded-xl shadow-sm"
          />
        </div>
      </section>

      {/* Footer (EF-04, EF-31, ENF-09) */}
      <footer className="bg-[#0D281A] text-[#E6EFE8] border-t border-[#1E4731]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-12 md:py-16">
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8 sm:gap-x-8 lg:gap-10">
            {/* Brand & Story */}
            <div className="col-span-2 lg:col-span-1 space-y-3 sm:space-y-4">
              <div className="flex items-center gap-3">
                <OppsFarmLogo className="w-9 h-9 shrink-0" />
                <span className="font-display text-xl font-semibold text-white">Opp’s Farm</span>
              </div>
              <p className="text-xs font-semibold tracking-wide text-[#F3CE49]">
                {FARM_INFO.slogan}
              </p>
              <p className="text-sm text-[#BFD3C4] leading-relaxed">
                {FARM_INFO.tagline}
              </p>
            </div>

            {/* Navigation Links */}
            <div className="min-w-0">
              <h2 className="text-sm font-semibold text-white mb-3 sm:mb-4">Navigation</h2>
              <ul className="space-y-2 text-xs sm:text-sm text-[#BFD3C4]">
                {[
                  { route: '/' as PageRoute, label: 'Accueil' },
                  { route: '/cultures' as PageRoute, label: 'Cultures' },
                  // { route: '/elevage' as PageRoute, label: 'Élevage' },
                  { route: '/stages' as PageRoute, label: 'Stages' },
                  { route: '/a-propos' as PageRoute, label: 'À propos' },
                  { route: '/contact' as PageRoute, label: 'Contact' },
                ].map((link) => (
                  <li key={link.route}>
                    <a
                      href={link.route}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(link.route);
                      }}
                      className="hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Coordinates */}
            <div className="min-w-0">
              <h2 className="text-sm font-semibold text-white mb-3 sm:mb-4">Coordonnées</h2>
              <ul className="space-y-3 text-xs sm:text-sm text-[#BFD3C4]">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[#95D5B2]" aria-hidden="true" />
                  <span className="min-w-0 break-words">{FARM_INFO.address}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 shrink-0 text-[#95D5B2]" aria-hidden="true" />
                  <a href={FARM_INFO.phoneHref} className="hover:text-white tabular-nums">
                    {FARM_INFO.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 shrink-0 text-[#95D5B2]" aria-hidden="true" />
                  <a href={`mailto:${FARM_INFO.email}`} className="min-w-0 break-all hover:text-white">
                    {FARM_INFO.email}
                  </a>
                </li>
              </ul>
            </div>

            {/* Hours & Socials */}
            <div className="col-span-2 md:col-span-2 lg:col-span-1 space-y-5">
              <div>
                <h2 className="text-sm font-semibold text-white mb-3">Horaires d’ouverture</h2>
                <ul className="space-y-1.5 text-sm text-[#BFD3C4]">
                  {FARM_INFO.hours.map((row) => (
                    <li key={row.days} className="flex justify-between gap-3">
                      <span>{row.days}</span>
                      <span className="tabular-nums text-white/90">{row.time}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-sm font-semibold text-white mb-2.5">Réseaux sociaux</h2>
                <div className="flex flex-wrap items-center gap-2 text-sm text-[#BFD3C4]">
                  <a
                    href={FARM_INFO.socials.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Suivre Opp’s Farm sur TikTok (${FARM_INFO.socials.tiktokHandle})`}
                    title="TikTok"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white hover:border-white/50 hover:bg-white/10 transition-colors"
                  >
                    <img src={tiktok} alt="" className="w-6 h-6 rounded-md" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 sm:mt-12 pt-5 sm:pt-6 border-t border-[#1E4731] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 text-xs text-[#9BB7A2]">
            <p>© {new Date().getFullYear()} Opp’s Farm. Tous droits réservés.</p>
            <div className="flex items-center gap-6">
              <a
                href="/mentions-legales"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('/mentions-legales');
                }}
                className="hover:text-white transition-colors"
              >
                Mentions légales &amp; Données personnelles
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp CTA across all pages (EF-25) */}
      <a
        href={whatsappGeneralUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contacter Opp’s Farm sur WhatsApp"
        className="fixed bottom-4 right-4 z-30 h-11 px-4 rounded-full bg-[#B85D19] hover:bg-[#9A4B11] text-white shadow-lg flex items-center gap-2 text-sm font-medium transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#B85D19]"
      >
        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span className="whitespace-nowrap">WhatsApp</span>
      </a>
    </div>
  );
}
