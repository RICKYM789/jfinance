import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Phone, Globe, Menu, X, ArrowUpRight, ChevronDown } from 'lucide-react';
import Logo from './Logo';
import { loansData } from '../data/loansData';

export default function Navbar({
  currentLang,
  setCurrentLang,
  t,
  onOpenEnquiry
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loansDropdownOpen, setLoansDropdownOpen] = useState(false);

  const navLinks = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/loans', label: t.nav.loans, hasLoansMenu: true },
    { to: '/about', label: t.nav.about },
    { to: '/contact', label: t.nav.contact },
  ];

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setLoansDropdownOpen(false);
  };

  const toggleLanguage = () => {
    setCurrentLang(prev => (prev === 'en' ? 'ta' : 'en'));
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-xl border-b border-slate-100 shadow-2xs transition-all duration-300">
      {/* Flush Top Header Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between">
        
        {/* Brand Logo & Wordmark */}
        <Link 
          to="/"
          onClick={closeMobileMenu}
          className="text-left focus:outline-none cursor-pointer flex items-center min-w-0"
          aria-label="J Finance Bench Home"
        >
          <Logo className="h-9 sm:h-12" />
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-1" aria-label="Main Navigation">
          {navLinks.map((link) => {
            if (link.hasLoansMenu) {
              return (
                <div
                  key={link.to}
                  className="relative"
                  onMouseEnter={() => setLoansDropdownOpen(true)}
                  onMouseLeave={() => setLoansDropdownOpen(false)}
                >
                  <div className="flex items-center">
                    <NavLink
                      to={link.to}
                      className={({ isActive }) =>
                        `inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                          isActive
                            ? 'text-white bg-[#0B132B] shadow-sm'
                            : 'text-slate-700 hover:text-[#064ED0] hover:bg-blue-50/70'
                        }`
                      }
                    >
                      <span>{link.label}</span>
                      <ChevronDown className="w-3.5 h-3.5" />
                    </NavLink>
                  </div>

                  {loansDropdownOpen && (
                    <div className="absolute left-0 top-full pt-2 w-64 z-50">
                      <div className="bg-white rounded-2xl border border-slate-200 shadow-xl p-2 space-y-1">
                        {loansData.map((loan) => (
                          <Link
                            key={loan.id}
                            to={`/loans/${loan.slug}`}
                            onClick={() => setLoansDropdownOpen(false)}
                            className="block px-3.5 py-2 rounded-xl text-xs font-bold text-slate-700 hover:bg-blue-50 hover:text-[#064ED0] transition-colors"
                          >
                            {currentLang === 'ta' ? loan.titleTa : loan.titleEn}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'text-white bg-[#0B132B] shadow-sm'
                      : 'text-slate-700 hover:text-[#064ED0] hover:bg-blue-50/70'
                  }`
                }
              >
                {link.label}
              </NavLink>
            );
          })}
        </nav>

        {/* Right Action Controls: Language Toggle & Direct Call */}
        <div className="hidden sm:flex items-center gap-2.5">
          {/* Language Switcher Pill */}
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1 px-3 py-1.5 rounded-full border border-slate-200 text-xs font-bold text-slate-700 bg-slate-50 hover:bg-slate-100 transition-colors shadow-2xs cursor-pointer"
            title="Switch Language (தமிழ் / English)"
          >
            <Globe className="w-3.5 h-3.5 text-blue-600" />
            <span className={currentLang === 'ta' ? 'text-blue-600 font-extrabold' : 'text-slate-400'}>தமிழ்</span>
            <span className="text-slate-300">/</span>
            <span className={currentLang === 'en' ? 'text-blue-600 font-extrabold' : 'text-slate-400'}>EN</span>
          </button>

          {/* Direct Call Button */}
          <a
            href="tel:+918870533017"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full font-bold text-xs bg-amber-500/10 hover:bg-amber-500/20 text-amber-700 border border-amber-500/30 transition-all cursor-pointer"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <Phone className="w-3.5 h-3.5" />
            <span>+91 88705 33017</span>
          </a>

          {/* Modern Free Guidance CTA */}
          <button
            onClick={() => onOpenEnquiry()}
            className="inline-flex items-center gap-1 px-4 py-2 rounded-full text-xs font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-md shadow-blue-500/20 transition-all cursor-pointer transform active:scale-95"
          >
            <span>{t.nav.getFreeGuidance}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile View Controls */}
        <div className="flex items-center gap-2 sm:hidden">
          <button
            onClick={toggleLanguage}
            className="px-2.5 py-1 rounded-full border border-slate-200 text-xs font-bold text-blue-600 bg-slate-50 cursor-pointer"
          >
            {currentLang === 'en' ? 'தமிழ்' : 'EN'}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl text-slate-700 hover:text-slate-950 hover:bg-slate-100 focus:outline-none cursor-pointer"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2 shadow-xl max-h-[82vh] overflow-y-auto">
          <div className="grid grid-cols-2 gap-2 mb-2">
            <a
              href="tel:+918870533017"
              className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-800 font-bold text-xs"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call Hotline</span>
            </a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenEnquiry();
              }}
              className="flex items-center justify-center gap-1 py-2.5 rounded-xl bg-blue-600 text-white font-bold text-xs shadow-sm cursor-pointer"
            >
              <span>{t.nav.getFreeGuidance}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-1">
            {navLinks.map((link) => (
              <React.Fragment key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.end}
                  onClick={closeMobileMenu}
                  className={({ isActive }) =>
                    `w-full text-left px-4 py-2.5 rounded-xl text-xs font-bold transition-colors flex items-center justify-between cursor-pointer ${
                      isActive
                        ? 'bg-blue-50 text-[#064ED0] font-extrabold'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{link.label}</span>
                      {isActive && <span className="w-2 h-2 rounded-full bg-[#064ED0]"></span>}
                    </>
                  )}
                </NavLink>
                {link.hasLoansMenu && (
                  <div className="pl-4 grid grid-cols-2 gap-1.5 py-1">
                    {loansData.map((loan) => (
                      <Link
                        key={loan.id}
                        to={`/loans/${loan.slug}`}
                        onClick={closeMobileMenu}
                        className="px-3 py-1.5 rounded-lg bg-slate-50 text-[11px] font-semibold text-slate-700 hover:text-[#064ED0] hover:bg-blue-50 truncate"
                      >
                        {currentLang === 'ta' ? loan.titleTa : loan.titleEn}
                      </Link>
                    ))}
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-100 text-[10px] text-slate-500 text-center font-medium">
            {currentLang === 'ta' 
              ? 'வி. கென்னடி மகேஷ் · கமானாயக்கன்பட்டி, தூத்துக்குடி'
              : 'Led by V. Kennady Mahesh · Kamanayacken patti, Thoothukudi'}
          </div>
        </div>
      )}
    </header>
  );
}
