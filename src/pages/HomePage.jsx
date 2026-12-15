import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
  Phone, 
  MessageCircle, 
  Wallet,
  Home, 
  Car, 
  GraduationCap, 
  Briefcase, 
  Building2,
  CheckCircle2, 
  Star, 
  ArrowRight, 
  ShieldCheck, 
  Users, 
  FileCheck, 
  Clock, 
  MapPin, 
  Eye,
  Target,
  Compass,
  Sparkles
} from 'lucide-react';
import { reviewsData } from '../data/reviewsData';
import EMICalculator from '../components/EMICalculator';
import LoanEligibilityCalculator from '../components/LoanEligibilityCalculator';

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!window.matchMedia) return undefined;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => setReduced(e.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

function useReversibleScrollReveal(containerRef) {
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return undefined;

    const elements = root.querySelectorAll('.scroll-reveal');
    const isReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSmallMobile =
      window.matchMedia && window.matchMedia('(max-width: 767px)').matches;

    if (isReduced || typeof IntersectionObserver === 'undefined') {
      elements.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          } else if (!isSmallMobile) {
            // Reverse scroll effects cleanly on larger screens while preventing tall sections on mobile from disappearing
            entry.target.classList.remove('is-visible');
          }
        });
      },
      { threshold: 0.01, rootMargin: '60px 0px 40px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [containerRef]);
}

export default function HomePage({
  t,
  currentLang,
  onOpenEnquiry
}) {
  const pageRef = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  useReversibleScrollReveal(pageRef);

  const whatsappUrl = "https://wa.me/918870533017?text=" + encodeURIComponent("Hello J Finance Bench, I need free loan guidance.");

  // Service Hero GIF integration: auto-detects public/assets/service-hero.gif when supplied
  const [heroMediaFailed, setHeroMediaFailed] = useState(false);
  const [headlineRevealed, setHeadlineRevealed] = useState(false);
  const isHeadlineVisible = prefersReducedMotion || headlineRevealed;

  useEffect(() => {
    if (prefersReducedMotion) return undefined;
    const timer = window.setTimeout(() => {
      setHeadlineRevealed(true);
    }, 350);
    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  // Quick Loan Finder State
  const [heroLoanType, setHeroLoanType] = useState('Home Loan');
  const [heroAmount, setHeroAmount] = useState('2500000');
  const [activePlannerTab, setActivePlannerTab] = useState('emi');

  const scrollToConsultation = () => {
    const target = document.getElementById('consultation');
    if (target) {
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  const sixLoanCards = [
    {
      id: 'Personal Loan',
      slug: 'personal-loan',
      icon: Wallet,
      label: currentLang === 'ta' ? 'தனிநபர் கடன்' : 'Personal Loan',
      rate: '10.50%',
      accent: 'text-[#064ED0] bg-blue-50 border-blue-200'
    },
    {
      id: 'Home Loan',
      slug: 'home-loan',
      icon: Home,
      label: currentLang === 'ta' ? 'வீட்டுக் கடன்' : 'Home Loan',
      rate: '8.35%',
      accent: 'text-[#00B6EC] bg-cyan-50 border-cyan-200'
    },
    {
      id: 'Vehicle Loan',
      slug: 'vehicle-loan',
      icon: Car,
      label: currentLang === 'ta' ? 'வாகனக் கடன்' : 'Vehicle Loan',
      rate: '7.90%',
      accent: 'text-[#22BF08] bg-emerald-50 border-emerald-200'
    },
    {
      id: 'Education Loan',
      slug: 'education-loan',
      icon: GraduationCap,
      label: currentLang === 'ta' ? 'கல்விக் கடன்' : 'Education Loan',
      rate: '8.50%',
      accent: 'text-[#064ED0] bg-indigo-50 border-indigo-200'
    },
    {
      id: 'Business Loan',
      slug: 'business-loan',
      icon: Briefcase,
      label: currentLang === 'ta' ? 'தொழில் கடன்' : 'Business Loan',
      rate: '9.50%',
      accent: 'text-amber-700 bg-amber-50 border-amber-200'
    },
    {
      id: 'Loan Against Property',
      slug: 'loan-against-property',
      icon: Building2,
      label: currentLang === 'ta' ? 'சொத்து ஈட்டுக் கடன்' : 'Loan Against Property',
      rate: '9.00%',
      accent: 'text-[#22BF08] bg-green-50 border-green-200'
    }
  ];

  const handleHeroQuickApply = () => {
    const formatted = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(Number(heroAmount));
    onOpenEnquiry({
      loanType: heroLoanType,
      amount: formatted,
      note: `Quick Loan Finder: Interested in ${heroLoanType} for ${formatted}`
    });
  };

  const heroMediaSrc = prefersReducedMotion
    ? '/assets/service-hero-poster.webp'
    : '/assets/service-hero.gif';

  return (
    <div ref={pageRef} className="space-y-16 sm:space-y-24 pb-24 md:pb-16 bg-white overflow-x-clip">
      
      {/* 1. ANIMATED HERO (Continuous white background with subtle blue & green lighting) */}
      <section className="relative pt-6 sm:pt-10 bg-white overflow-hidden">
        <div
          className="absolute -top-20 left-1/4 w-96 h-96 rounded-full blur-3xl pointer-events-none opacity-15"
          style={{ backgroundColor: '#064ED0' }}
        />
        <div
          className="absolute top-10 right-1/4 w-80 h-80 rounded-full blur-3xl pointer-events-none opacity-12"
          style={{ backgroundColor: '#22BF08' }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8">
          {/* Top Pill Badge */}
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50/90 border border-[#064ED0]/20 text-[#064ED0] text-xs sm:text-sm font-extrabold">
              <span className="w-2 h-2 rounded-full bg-[#22BF08] animate-pulse flex-shrink-0"></span>
              <span>
                {currentLang === 'ta'
                  ? '⚡ 100% இலவச கடன் ஆலோசனை மையம் · தமிழ்நாடு'
                  : '⚡ 100% Free Consultation · TamilNadu\'s Financial Guidance Hub'}
              </span>
            </div>
          </div>

          {/* Clickable Service Animation Stage -> smoothly scrolls to #consultation */}
          <div className="max-w-4xl mx-auto">
            <button
              type="button"
              onClick={scrollToConsultation}
              aria-label={currentLang === 'ta' ? 'இலவச ஆலோசனைப் பகுதிக்குச் செல்ல' : 'Scroll to free consultation section'}
              className="w-full block bg-transparent focus:outline-none cursor-pointer group"
            >
              {!heroMediaFailed ? (
                <img
                  src={heroMediaSrc}
                  alt="J Finance Bench — House, Vehicle, Education and Business Loan Guidance"
                  onLoad={() => setHeadlineRevealed(true)}
                  onError={() => {
                    setHeroMediaFailed(true);
                    setHeadlineRevealed(true);
                  }}
                  className="w-full max-h-72 sm:max-h-80 object-contain mx-auto block"
                />
              ) : (
                <div className="py-5 sm:py-8 px-2 bg-transparent grid grid-cols-4 gap-3 sm:gap-8 max-w-xl mx-auto">
                  {[
                    { Icon: Home, color: '#064ED0', bg: 'bg-blue-50', label: currentLang === 'ta' ? 'வீடு' : 'Home' },
                    { Icon: Car, color: '#22BF08', bg: 'bg-emerald-50', label: currentLang === 'ta' ? 'வாகனம்' : 'Vehicle' },
                    { Icon: GraduationCap, color: '#00B6EC', bg: 'bg-cyan-50', label: currentLang === 'ta' ? 'கல்வி' : 'Education' },
                    { Icon: Briefcase, color: '#EFBA24', bg: 'bg-amber-50', label: currentLang === 'ta' ? 'தொழில்' : 'Business' }
                  ].map((item, idx) => {
                    const IconComp = item.Icon;
                    return (
                      <div
                        key={idx}
                        className={`flex flex-col items-center gap-2 transition-transform duration-300 group-hover:scale-105 ${
                          prefersReducedMotion ? '' : 'animate-float'
                        }`}
                        style={{ animationDelay: `${idx * 0.35}s` }}
                      >
                        <div className={`w-14 h-14 sm:w-20 sm:h-20 rounded-2xl sm:rounded-3xl ${item.bg} flex items-center justify-center shadow-sm`}>
                          <IconComp className="w-7 h-7 sm:w-10 sm:h-10" style={{ color: item.color }} />
                        </div>
                        <span className="text-xs font-extrabold text-[#0B132B]">{item.label}</span>
                      </div>
                    );
                  })}
                </div>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* 2. HEADLINE (Opposite-side reveal) AND SIX LOAN CARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-4xl mx-auto space-y-4 overflow-hidden">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-[#0B132B] tracking-tight leading-[1.15]">
            {currentLang === 'ta' ? (
              <>
                <span
                  className={`block transition-all duration-700 ${
                    isHeadlineVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                  }`}
                >
                  உங்கள் கனவு இல்லம் &amp; தொழில் வளர்ச்சிக்கு
                </span>
                <span
                  className={`block bg-gradient-to-r from-[#064ED0] via-[#00B6EC] to-[#22BF08] bg-clip-text text-transparent transition-all duration-700 delay-150 ${
                    isHeadlineVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
                  }`}
                >
                  நவீன நிதி வழிகாட்டுதல்
                </span>
              </>
            ) : (
              <>
                <span
                  className={`block transition-all duration-700 ${
                    isHeadlineVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                  }`}
                >
                  The Right Loan for Your Dream.
                </span>
                <span
                  className={`block bg-gradient-to-r from-[#064ED0] via-[#00B6EC] to-[#22BF08] bg-clip-text text-transparent transition-all duration-700 delay-150 ${
                    isHeadlineVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
                  }`}
                >
                  Financed the Smart Way.
                </span>
              </>
            )}
          </h1>

          <p className="text-slate-600 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            {currentLang === 'ta'
              ? 'தனிநபர், வீடு, வாகனம், கல்வி, தொழில் மற்றும் சொத்து ஈட்டுக் கடன்களுக்கு முற்றிலும் இலவசமாக வழிகாட்டுகிறோம்.'
              : 'Free financial consulting with Mr. V. Kennady Mahesh across TamilNadu. Transparent guidance with ₹0 service charges.'}
          </p>

          {/* Primary CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-bold text-xs sm:text-sm bg-[#22BF08] hover:bg-emerald-600 text-white shadow-lg shadow-emerald-600/20 transition-all cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>{t.hero.whatsappBtn}</span>
            </a>

            <a
              href="tel:+918870533017"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-bold text-xs sm:text-sm bg-[#0B132B] hover:bg-slate-800 text-white shadow-lg shadow-slate-900/20 transition-all cursor-pointer"
            >
              <Phone className="w-4 h-4 fill-current text-[#EFBA24]" />
              <span>{t.hero.callBtn}</span>
            </a>

            <button
              type="button"
              onClick={() => onOpenEnquiry()}
              className="inline-flex items-center gap-1.5 px-5 py-3.5 rounded-full font-bold text-xs sm:text-sm bg-white hover:bg-slate-50 text-[#0B132B] border border-slate-300 shadow-xs transition-all cursor-pointer"
            >
              <span>{t.nav.getFreeGuidance}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Six Loan Cards Beneath Headline */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
          {sixLoanCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.id}
                to={`/loans/${card.slug}`}
                onClick={() => setHeroLoanType(card.id)}
                className="scroll-reveal p-4 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:shadow-lg hover:border-[#064ED0]/40 transition-all flex flex-col justify-between gap-3 group"
                data-motion="up"
                style={{ transitionDelay: `${idx * 45}ms` }}
              >
                <div className="flex items-center justify-between">
                  <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${card.accent}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#064ED0] group-hover:translate-x-0.5 transition-all" />
                </div>
                <div>
                  <h2 className="font-black text-xs sm:text-sm text-[#0B132B] group-hover:text-[#064ED0] transition-colors">
                    {card.label}
                  </h2>
                  <p className="text-[11px] font-semibold text-slate-500 mt-0.5">
                    {currentLang === 'ta' ? `${card.rate} முதல்` : `From ${card.rate}`}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. LOAN FINDER (Slides from opposite directions) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-2xl shadow-blue-900/5">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 pb-4 border-b border-slate-100 items-center">
            <div className="md:col-span-8 scroll-reveal" data-motion="left">
              <span className="text-[11px] font-black uppercase tracking-wider text-[#064ED0]">
                {currentLang === 'ta' ? 'விரைவு கடன் தேர்வு' : 'Quick Loan Finder'}
              </span>
              <h3 className="text-base sm:text-lg font-black text-[#0B132B]">
                {currentLang === 'ta' ? 'உங்களுக்கு தேவையான கடனை உடனடியாக தேர்வு செய்யுங்கள்' : 'Select Your Loan & Request Free Guidance'}
              </h3>
            </div>
            <div className="md:col-span-4 md:text-right scroll-reveal" data-motion="right">
              <span className="inline-block text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                {currentLang === 'ta' ? '100% இலவச ஆலோசனை' : '100% Free Consulting'}
              </span>
            </div>
          </div>

          {/* 6 Loan Picker Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 my-4">
            {sixLoanCards.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setHeroLoanType(opt.id)}
                className={`p-2.5 rounded-xl text-center border transition-all cursor-pointer ${
                  heroLoanType === opt.id
                    ? 'bg-[#064ED0] text-white border-[#064ED0] shadow-md font-extrabold'
                    : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700 font-semibold'
                }`}
              >
                <span className="block text-xs leading-tight">{opt.label}</span>
                <span className={`block text-[10px] mt-0.5 ${heroLoanType === opt.id ? 'text-blue-100' : 'text-slate-500'}`}>
                  {opt.rate}
                </span>
              </button>
            ))}
          </div>

          {/* Amount Slider & CTA */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center pt-2">
            <div className="md:col-span-7 space-y-2 scroll-reveal" data-motion="left">
              <div className="flex justify-between text-xs font-bold text-slate-700">
                <span>{currentLang === 'ta' ? 'தேவைப்படும் கடன் தொகை' : 'Target Amount'}</span>
                <span className="text-sm font-black text-[#064ED0]">
                  {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(Number(heroAmount))}
                </span>
              </div>
              <input
                type="range"
                aria-label={currentLang === 'ta' ? 'தேவைப்படும் கடன் தொகை' : 'Target Amount'}
                min="100000"
                max="10000000"
                step="100000"
                value={heroAmount}
                onChange={(e) => setHeroAmount(e.target.value)}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#064ED0]"
              />
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>{currentLang === 'ta' ? '₹1 லட்சம்' : '₹1 Lakh'}</span>
                <span>{currentLang === 'ta' ? '₹50 லட்சம்' : '₹50 Lakhs'}</span>
                <span>{currentLang === 'ta' ? '₹1 கோடி' : '₹1 Crore'}</span>
              </div>
            </div>

            <div className="md:col-span-5 flex flex-col gap-2 scroll-reveal" data-motion="right">
              <button
                type="button"
                onClick={handleHeroQuickApply}
                className="w-full py-3 px-4 rounded-xl font-black text-xs sm:text-sm bg-gradient-to-r from-[#064ED0] to-[#00B6EC] hover:opacity-95 text-white shadow-md flex items-center justify-center gap-1.5 transition-all cursor-pointer"
              >
                <span>{t.enquiry.modalTitle}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <div className="text-center text-[10px] text-slate-500">
                {currentLang === 'ta'
                  ? '⚡ திரு. வி. கென்னடி மகேஷ் வழிகாட்டுதல்'
                  : '⚡ Guided by Mr. V. Kennady Mahesh'}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. BUSINESS STATISTICS (Rising cards, verified figures only) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-[#0B132B] via-slate-900 to-[#064ED0]/90 rounded-3xl p-7 sm:p-10 text-white shadow-xl">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {t.about.stats.map((st, idx) => (
              <div
                key={idx}
                className="scroll-reveal p-5 rounded-2xl bg-white/10 border border-white/15 text-center backdrop-blur-xs"
                data-motion="up"
                style={{ transitionDelay: `${idx * 80}ms` }}
              >
                <span className="block text-2xl sm:text-4xl font-black text-[#EFBA24]">
                  {st.value}
                </span>
                <span className="block text-xs font-bold text-slate-200 uppercase tracking-wider mt-1.5">
                  {st.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SIX LOAN CATEGORIES (Cascading grid, no homepage photos) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 scroll-reveal" data-motion="up">
          <div className="inline-block px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-[#064ED0] font-extrabold text-xs uppercase tracking-wider mb-2">
            {t.services.sectionTitle}
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#0B132B] tracking-tight">
            {t.services.sectionIntro}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              slug: 'personal-loan',
              loanName: 'Personal Loan',
              title: t.services.personalLoan.title,
              desc: t.services.personalLoan.desc,
              Icon: Wallet,
              badge: currentLang === 'ta' ? '10.50% முதல்' : 'From 10.50% p.a.',
              iconBg: 'bg-[#064ED0] text-white'
            },
            {
              slug: 'home-loan',
              loanName: 'Home Loan',
              title: t.services.homeLoan.title,
              desc: t.services.homeLoan.desc,
              Icon: Home,
              badge: currentLang === 'ta' ? '8.35% முதல்' : 'From 8.35% p.a.',
              iconBg: 'bg-[#00B6EC] text-slate-950'
            },
            {
              slug: 'vehicle-loan',
              loanName: 'Vehicle Loan',
              title: t.services.vehicleLoan.title,
              desc: t.services.vehicleLoan.desc,
              Icon: Car,
              badge: currentLang === 'ta' ? '7.90% முதல்' : 'From 7.90% p.a.',
              iconBg: 'bg-[#22BF08] text-white'
            },
            {
              slug: 'education-loan',
              loanName: 'Education Loan',
              title: t.services.educationLoan.title,
              desc: t.services.educationLoan.desc,
              Icon: GraduationCap,
              badge: currentLang === 'ta' ? '8.50% முதல்' : 'From 8.50% p.a.',
              iconBg: 'bg-[#0B132B] text-white'
            },
            {
              slug: 'business-loan',
              loanName: 'Business Loan',
              title: t.services.businessLoan.title,
              desc: t.services.businessLoan.desc,
              Icon: Briefcase,
              badge: currentLang === 'ta' ? '9.50% முதல்' : 'From 9.50% p.a.',
              iconBg: 'bg-[#EFBA24] text-slate-950'
            },
            {
              slug: 'loan-against-property',
              loanName: 'Loan Against Property',
              title: t.services.loanAgainstProperty.title,
              desc: t.services.loanAgainstProperty.desc,
              Icon: Building2,
              badge: currentLang === 'ta' ? '9.00% முதல்' : 'From 9.00% p.a.',
              iconBg: 'bg-emerald-700 text-white'
            }
          ].map((cat, idx) => {
            const Icon = cat.Icon;
            return (
              <div
                key={cat.slug}
                className="scroll-reveal bg-white rounded-3xl p-7 border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-[#064ED0]/40 transition-all duration-300 flex flex-col justify-between group"
                data-motion="up"
                style={{ transitionDelay: `${idx * 60}ms` }}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm ${cat.iconBg}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-black px-3 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                      {cat.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-black text-[#0B132B] group-hover:text-[#064ED0] transition-colors mb-2">
                    {cat.title}
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6">
                    {cat.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                  <Link
                    to={`/loans/${cat.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-black text-[#064ED0] hover:underline"
                  >
                    <span>{t.services.learnMore}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => onOpenEnquiry({ loanType: cat.loanName })}
                    className="text-[11px] font-bold px-3 py-1.5 rounded-full bg-blue-50 hover:bg-[#064ED0] text-[#064ED0] hover:text-white transition-colors cursor-pointer"
                  >
                    {currentLang === 'ta' ? 'ஆலோசனை' : 'Enquire'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. WHY CHOOSE US (Horizontal touch-friendly cards) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10 scroll-reveal" data-motion="up">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 px-3.5 py-1 rounded-full border border-emerald-200 mb-2 inline-block">
            {t.whyUs.sectionTitle}
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#0B132B] tracking-tight">
            {t.whyUs.subtitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              icon: null,
              textBadge: '₹0',
              iconBg: 'bg-emerald-500/10 text-[#22BF08] border-emerald-500/20',
              title: t.whyUs.card1Title,
              desc: t.whyUs.card1Desc
            },
            {
              icon: MapPin,
              iconBg: 'bg-blue-500/10 text-[#064ED0] border-blue-500/20',
              title: t.whyUs.card2Title,
              desc: t.whyUs.card2Desc
            },
            {
              icon: Users,
              iconBg: 'bg-cyan-500/10 text-[#00B6EC] border-cyan-500/20',
              title: t.whyUs.card3Title,
              desc: t.whyUs.card3Desc
            },
            {
              icon: FileCheck,
              iconBg: 'bg-amber-500/10 text-amber-600 border-amber-500/20',
              title: t.whyUs.card4Title,
              desc: t.whyUs.card4Desc
            }
          ].map((card, idx) => {
            const Icon = card.icon;
            return (
              <div
                key={idx}
                className="scroll-reveal bg-white p-7 rounded-3xl border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 group"
                data-motion={idx % 2 === 0 ? 'left' : 'right'}
              >
                <div className={`w-12 h-12 rounded-2xl font-black text-xl flex items-center justify-center mb-4 border ${card.iconBg}`}>
                  {Icon ? <Icon className="w-6 h-6" /> : card.textBadge}
                </div>
                <h3 className="font-black text-lg text-[#0B132B] mb-2">
                  {card.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {card.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. VISION AND MISSION (Alternating Vision, Mission, Goals, Core Values & Commitment) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-3xl mx-auto scroll-reveal" data-motion="up">
          <span className="text-xs font-bold uppercase tracking-widest text-[#064ED0] bg-blue-50 px-3.5 py-1 rounded-full border border-blue-200 mb-2 inline-block">
            {t.homeVision.badge}
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#0B132B] tracking-tight">
            {t.homeVision.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="scroll-reveal bg-white rounded-3xl p-7 sm:p-8 border border-slate-200/90 shadow-sm space-y-4" data-motion="left">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-[#064ED0] text-white flex items-center justify-center shadow-md">
                <Eye className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-black uppercase tracking-wider text-[#064ED0]">
                  0{t.homeVision.vision.number}
                </span>
                <h3 className="text-lg sm:text-xl font-black text-[#0B132B]">
                  {t.homeVision.vision.title}
                </h3>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {t.homeVision.vision.text}
            </p>
          </div>

          <div className="scroll-reveal bg-white rounded-3xl p-7 sm:p-8 border border-slate-200/90 shadow-sm space-y-4" data-motion="right">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-[#22BF08] text-white flex items-center justify-center shadow-md">
                <Target className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-black uppercase tracking-wider text-emerald-700">
                  0{t.homeVision.mission.number}
                </span>
                <h3 className="text-lg sm:text-xl font-black text-[#0B132B]">
                  {t.homeVision.mission.title}
                </h3>
              </div>
            </div>
            <div className="space-y-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
              {t.homeVision.mission.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>
        </div>

        {/* Our Goals */}
        <div className="scroll-reveal bg-white rounded-3xl p-7 sm:p-10 border border-slate-200/90 shadow-sm space-y-6" data-motion="up">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#00B6EC] text-slate-950 flex items-center justify-center shadow-md">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-black uppercase tracking-wider text-[#064ED0]">
                0{t.homeVision.goals.number}
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-[#0B132B]">
                {t.homeVision.goals.title}
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {t.homeVision.goals.items.map((goal, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-slate-50/90 border border-slate-200/80 hover:border-blue-300 hover:bg-white transition-all space-y-2"
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-lg bg-[#064ED0]/10 text-[#064ED0] font-black text-xs flex items-center justify-center flex-shrink-0">
                    {idx + 1}
                  </span>
                  <h4 className="font-black text-sm text-[#0B132B] leading-snug">
                    {goal.title}
                  </h4>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {goal.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Core Values & Commitment */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 scroll-reveal bg-white rounded-3xl p-7 sm:p-8 border border-slate-200/90 shadow-sm space-y-5" data-motion="left">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-[#EFBA24]/20 text-amber-700 flex items-center justify-center border border-[#EFBA24]/40">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-black uppercase tracking-wider text-amber-700">
                  0{t.homeVision.coreValues.number}
                </span>
                <h3 className="text-lg sm:text-xl font-black text-[#0B132B]">
                  {t.homeVision.coreValues.title}
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {t.homeVision.coreValues.items.map((val, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80"
                >
                  <span className="w-7 h-7 rounded-lg bg-[#EFBA24] text-slate-950 font-black text-xs flex items-center justify-center flex-shrink-0">
                    {idx + 1}
                  </span>
                  <span className="font-bold text-xs sm:text-sm text-slate-800">
                    {val}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 scroll-reveal bg-gradient-to-br from-[#0B132B] via-blue-950 to-indigo-950 text-white rounded-3xl p-7 sm:p-8 border border-slate-800 shadow-xl flex flex-col justify-between space-y-6" data-motion="right">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-400/30 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-black uppercase tracking-wider text-emerald-400">
                    0{t.homeVision.commitment.number}
                  </span>
                  <h3 className="text-lg sm:text-xl font-black text-white">
                    {t.homeVision.commitment.title}
                  </h3>
                </div>
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-slate-200 leading-relaxed">
                {t.homeVision.commitment.paragraphs.map((p, idx) => (
                  <p
                    key={idx}
                    className={
                      idx === 0
                        ? "p-4 rounded-2xl bg-white/5 border border-white/10 font-semibold text-white"
                        : "text-slate-300"
                    }
                  >
                    {p}
                  </p>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenEnquiry()}
              className="w-full py-3.5 px-5 rounded-2xl font-black text-xs sm:text-sm bg-[#EFBA24] hover:bg-amber-300 text-slate-950 shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <span>{t.nav.getFreeGuidance}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 8. HOW IT WORKS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="scroll-reveal bg-[#0B132B] text-white rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden" data-motion="up">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#EFBA24] block mb-2">
              {t.howItWorks.sectionTitle}
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              {t.howItWorks.subtitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
            <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700/80 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#064ED0] text-white font-black text-lg flex items-center justify-center">
                1
              </div>
              <h3 className="font-black text-lg text-white">
                {t.howItWorks.step1Title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {t.howItWorks.step1Desc}
              </p>
            </div>

            <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700/80 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#EFBA24] text-slate-950 font-black text-lg flex items-center justify-center">
                2
              </div>
              <h3 className="font-black text-lg text-white">
                {t.howItWorks.step2Title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {t.howItWorks.step2Desc}
              </p>
            </div>

            <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700/80 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#22BF08] text-white font-black text-lg flex items-center justify-center">
                3
              </div>
              <h3 className="font-black text-lg text-white">
                {t.howItWorks.step3Title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {t.howItWorks.step3Desc}
              </p>
            </div>
          </div>

          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => onOpenEnquiry()}
              className="px-8 py-3.5 rounded-full font-black text-xs sm:text-sm bg-gradient-to-r from-[#064ED0] to-[#00B6EC] hover:opacity-95 text-white shadow-lg transition-all cursor-pointer"
            >
              {currentLang === 'ta' ? 'இப்போதே இலவச ஆலோசனை தொடங்குக' : 'Begin Free Loan Consultation'}
            </button>
          </div>
        </div>
      </section>

      {/* 9. INTERACTIVE EMI & ELIGIBILITY CALCULATORS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 scroll-reveal" data-motion="scale">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setActivePlannerTab('emi')}
            className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-black transition-all cursor-pointer ${
              activePlannerTab === 'emi'
                ? 'bg-[#0B132B] text-white shadow-md'
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {t.calculator.sectionTitle}
          </button>
          <button
            type="button"
            onClick={() => setActivePlannerTab('eligibility')}
            className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-black transition-all cursor-pointer ${
              activePlannerTab === 'eligibility'
                ? 'bg-[#22BF08] text-white shadow-md'
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {t.eligibility.title}
          </button>
        </div>

        {activePlannerTab === 'emi' ? (
          <EMICalculator 
            t={t} 
            currentLang={currentLang} 
            onOpenEnquiry={onOpenEnquiry} 
          />
        ) : (
          <LoanEligibilityCalculator
            t={t}
            currentLang={currentLang}
            onOpenEnquiry={onOpenEnquiry}
          />
        )}
      </section>

      {/* 10. TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4 scroll-reveal" data-motion="up">
          <div>
            <div className="flex items-center gap-1.5 text-[#EFBA24] mb-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
              <span className="font-bold text-slate-800 text-xs ml-1.5">
                {currentLang === 'ta' ? '4.9 / 5 மதிப்பீடு' : '4.9 / 5 Rating'}
              </span>
            </div>
            <h2 className="text-3xl font-black text-[#0B132B] tracking-tight">
              {currentLang === 'ta' ? 'வாடிக்கையாளர்களின் நற்சான்றுகள்' : 'Real Stories From TamilNadu Borrowers'}
            </h2>
          </div>

          <span className="text-xs font-bold text-slate-500 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#22BF08]" />
            {currentLang === 'ta' ? 'உள்ளூர் வாடிக்கையாளர் கருத்துக்கள்' : 'Verified Borrower Testimonials'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviewsData.map((rev, idx) => (
            <div
              key={rev.id}
              className="scroll-reveal bg-white p-7 rounded-3xl border border-slate-200/90 shadow-sm hover:shadow-md transition-shadow space-y-4"
              data-motion={idx % 2 === 0 ? 'left' : 'right'}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-black text-[#0B132B] text-base">
                    {currentLang === 'ta' ? rev.nameTa : rev.name}
                  </h3>
                  <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 text-slate-400" />
                    {rev.location}
                  </p>
                </div>
                <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-blue-50 text-[#064ED0] border border-blue-200">
                  {rev.loanType}
                </span>
              </div>

              <div className="flex items-center gap-1 text-[#EFBA24]">
                {[...Array(rev.rating)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
                <span className="text-xs text-slate-400 ml-2">{rev.date}</span>
              </div>

              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic">
                "{currentLang === 'ta' ? rev.commentTa : rev.commentEn}"
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. CONSULTATION SECTION (Target for hero animation click: #consultation) */}
      <section id="consultation" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="scroll-reveal bg-gradient-to-r from-[#064ED0] via-indigo-900 to-[#0B132B] rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden" data-motion="scale">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-bold text-[#EFBA24] uppercase tracking-widest block">
                {t.contact.corporateOffice}
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-white">
                {currentLang === 'ta' ? 'இலவச ஆலோசனைக்கு தொடர்பு கொள்ள' : 'Request Free Loan Guidance'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                {t.contact.address}. {t.contact.mapHint}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-slate-200">
                <a href="tel:+918870533017" className="flex items-center gap-1.5 font-bold text-[#EFBA24] hover:underline">
                  <Phone className="w-4 h-4" />
                  {t.contact.phone}
                </a>
                <span>•</span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4" />
                  {t.contact.officeHours}
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3">
              <button
                type="button"
                onClick={() => onOpenEnquiry()}
                className="w-full py-4 px-6 rounded-2xl font-black text-xs sm:text-sm bg-[#EFBA24] hover:bg-amber-300 text-slate-950 shadow-md transition-all cursor-pointer text-center"
              >
                {t.enquiry.modalTitle}
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-6 rounded-2xl font-bold text-xs bg-[#22BF08] hover:bg-emerald-600 text-white flex items-center justify-center gap-2 shadow-sm transition-colors text-center cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>{t.hero.whatsappBtn}</span>
              </a>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
