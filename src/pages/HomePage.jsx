import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Phone, 
  MessageCircle, 
  Home, 
  Car, 
  GraduationCap, 
  Briefcase, 
  CheckCircle2, 
  Star, 
  ArrowRight, 
  ShieldCheck, 
  Users, 
  FileCheck, 
  Clock, 
  MapPin, 
  Award,
  Eye,
  Target,
  Compass,
  Sparkles
} from 'lucide-react';
import { reviewsData } from '../data/reviewsData';
import EMICalculator from '../components/EMICalculator';
import LoanEligibilityCalculator from '../components/LoanEligibilityCalculator';

export default function HomePage({
  t,
  currentLang,
  onOpenEnquiry
}) {
  const whatsappUrl = "https://wa.me/918870533017?text=" + encodeURIComponent("Hello J Finance Bench, I need free loan guidance.");

  // Quick Loan Finder State in Hero
  const [heroLoanType, setHeroLoanType] = useState('Home Loan');
  const [heroAmount, setHeroAmount] = useState('2500000');
  const [activePlannerTab, setActivePlannerTab] = useState('emi');

  const heroLoanOptions = [
    { id: 'Home Loan', label: currentLang === 'ta' ? 'வீட்டுக் கடன் (Home)' : 'Home Loan', rate: '8.35%', maxYears: '30 Yrs' },
    { id: 'Business Loan', label: currentLang === 'ta' ? 'தொழில் கடன் (Business)' : 'Business Loan', rate: '9.50%', maxYears: '10 Yrs' },
    { id: 'Vehicle Loan', label: currentLang === 'ta' ? 'வாகனக் கடன் (Vehicle)' : 'Vehicle Loan', rate: '8.50%', maxYears: '7 Yrs' },
    { id: 'Education Loan', label: currentLang === 'ta' ? 'கல்விக் கடன் (Education)' : 'Education Loan', rate: '8.50%', maxYears: '15 Yrs' }
  ];


  const handleHeroQuickApply = () => {
    const formatted = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(Number(heroAmount));
    onOpenEnquiry({
      loanType: heroLoanType,
      amount: formatted,
      note: `Quick Hero Finder: Interested in ${heroLoanType} for ${formatted}`
    });
  };

  return (
    <div className="space-y-20 sm:space-y-28 pb-16">
      
      {/* 1. HERO SECTION WITH FINTECH SPOTLIGHT & QUICK FINDER */}
      <section className="relative pt-6 sm:pt-12 overflow-hidden bg-mesh-pattern">
        
        {/* Ambient Top Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-blue-500/10 via-indigo-500/5 to-transparent blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Top Pill Badge */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-600/10 border border-blue-500/20 text-blue-700 text-xs sm:text-sm font-extrabold shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>
                {currentLang === 'ta'
                  ? '⚡ 100% இலவச கடன் ஆலோசனை மையம் · தூத்துக்குடி மாவட்டம்'
                  : '⚡ 100% Free Consultation · Thoothukudi\'s Modern Financial Guidance Hub'}
              </span>
            </div>
          </div>

          {/* Main Hero Headline */}
          <div className="text-center max-w-4xl mx-auto space-y-4">
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-slate-900 tracking-tight leading-[1.15]">
              {currentLang === 'ta' ? (
                <>
                  உங்கள் கனவு இல்லம் & தொழில் வளர்ச்சிக்கு{' '}
                  <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-emerald-600 bg-clip-text text-transparent">
                    நவீன நிதி வழிகாட்டுதல்
                  </span>
                </>
              ) : (
                <>
                  The Right Loan For Your Dream.{' '}
                  <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-emerald-600 bg-clip-text text-transparent">
                    Financed The Smart Way.
                  </span>
                </>
              )}
            </h1>

            <p className="text-slate-600 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
              {currentLang === 'ta'
                ? 'வீடு, வாகனம், கல்வி மற்றும் தொழில் கடன்களுக்கு குறைந்த வட்டியில் சரியான வங்கியை தேர்ந்தெடுக்க முற்றிலும் இலவசமாக வழிகாட்டுகிறோம்.'
                : 'Compare 15+ leading banks, get transparent advice, and get your loan approved smoothly with V. Kennady Mahesh in Thoothukudi.'}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-bold text-xs sm:text-sm bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/20 transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>{t.hero.whatsappBtn}</span>
              </a>

              <a
                href="tel:+918870533017"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-bold text-xs sm:text-sm bg-slate-900 hover:bg-slate-800 text-white shadow-lg shadow-slate-900/20 transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                <Phone className="w-4 h-4 fill-current text-amber-400" />
                <span>{t.hero.callBtn}</span>
              </a>

              <button
                onClick={() => onOpenEnquiry()}
                className="inline-flex items-center gap-1.5 px-5 py-3.5 rounded-full font-bold text-xs sm:text-sm bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 shadow-xs transition-all cursor-pointer"
              >
                <span>{t.nav.getFreeGuidance}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Trust Micro-Metrics */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-4 text-xs font-semibold text-slate-500">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                {t.hero.zeroFeePill}
              </span>
              <span className="text-slate-300">•</span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-blue-600" />
                {t.hero.bankPartnerPill}
              </span>
              <span className="text-slate-300">•</span>
              <span className="flex items-center gap-1.5">
                <Award className="w-4 h-4 text-amber-500" />
                {currentLang === 'ta' ? 'முழு ஆவண வழிகாட்டுதல்' : 'End-to-End Documentation Help'}
              </span>
            </div>
          </div>

          {/* Hero Interactive Quick Loan Finder Card */}
          <div className="mt-10 max-w-4xl mx-auto bg-white/95 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-2xl shadow-blue-900/5 relative">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-4 border-b border-slate-100">
              <div>
                <span className="text-[11px] font-black uppercase tracking-wider text-blue-600">
                  {currentLang === 'ta' ? 'விரைவு கடன் தேர்வு' : 'Instant Loan Finder'}
                </span>
                <h3 className="text-base sm:text-lg font-black text-slate-900">
                  {currentLang === 'ta' ? 'உங்களுக்கு தேவையான கடனை உடனடியாக தேர்வு செய்யுங்கள்' : 'Select Your Loan & Check Indicative Benefits'}
                </h3>
              </div>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                {currentLang === 'ta' ? '100% இலவச ஆலோசனை' : '100% Free Advice'}
              </span>
            </div>

            {/* Quick Picker Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 my-4">
              {heroLoanOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setHeroLoanType(opt.id)}
                  className={`p-2.5 rounded-xl text-center border transition-all cursor-pointer ${
                    heroLoanType === opt.id
                      ? 'bg-blue-600 text-white border-blue-600 shadow-md font-extrabold'
                      : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700 font-semibold'
                  }`}
                >
                  <span className="block text-xs truncate">{opt.label}</span>
                  <span className={`block text-[10px] mt-0.5 ${heroLoanType === opt.id ? 'text-blue-100' : 'text-slate-500'}`}>
                    {opt.rate}
                  </span>
                </button>
              ))}
            </div>

            {/* Amount Slider & Estimated Rate Bar */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center pt-2">
              <div className="md:col-span-7 space-y-2">
                <div className="flex justify-between text-xs font-bold text-slate-700">
                  <span>{currentLang === 'ta' ? 'தேவைப்படும் கடன் தொகை' : 'Target Amount'}</span>
                  <span className="text-sm font-black text-blue-600">
                    {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(Number(heroAmount))}
                  </span>
                </div>
                <input
                  type="range"
                  aria-label={currentLang === 'ta' ? 'தேவைப்படும் கடன் தொகை' : 'Target Amount'}
                  min="200000"
                  max="10000000"
                  step="100000"
                  value={heroAmount}
                  onChange={(e) => setHeroAmount(e.target.value)}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
                <div className="flex justify-between text-[10px] text-slate-400">
                  <span>{currentLang === 'ta' ? '₹2 லட்சம்' : '₹2 Lakhs'}</span>
                  <span>{currentLang === 'ta' ? '₹50 லட்சம்' : '₹50 Lakhs'}</span>
                  <span>{currentLang === 'ta' ? '₹1 கோடி' : '₹1 Crore'}</span>
                </div>
              </div>

              <div className="md:col-span-5 flex flex-col sm:flex-row md:flex-col gap-2">
                <button
                  type="button"
                  onClick={handleHeroQuickApply}
                  className="w-full py-3 px-4 rounded-xl font-black text-xs sm:text-sm bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-md shadow-blue-500/20 flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                >
                  <span>{currentLang === 'ta' ? 'இந்த கடனுக்கு ஆலோசிக்க' : 'Get Free Guidance'}</span>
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

        </div>
      </section>

      {/* 2. MODERN BENTO-GRID LOAN SERVICES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-block px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 font-extrabold text-xs uppercase tracking-wider mb-2">
            {t.services.sectionTitle}
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            {t.services.sectionIntro}
          </h2>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-12 gap-5">
          
          {/* Bento Card 1: Home Loan (Wide 7 cols) */}
          <Link
            to="/loans/home-loan"
            className="md:col-span-3 lg:col-span-7 bg-white rounded-3xl p-7 sm:p-8 border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-blue-500/40 transition-all duration-300 flex flex-col justify-between cursor-pointer group relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-2xl pointer-events-none"></div>
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-md shadow-blue-600/20 group-hover:scale-105 transition-transform">
                  <Home className="w-6 h-6" />
                </div>
                <span className="text-xs font-black px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                  {currentLang === 'ta' ? '8.35% முதல்' : 'From 8.35% p.a.'}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-black text-slate-900 group-hover:text-blue-600 transition-colors mb-2">
                {t.services.homeLoan.title}
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6 max-w-md">
                {currentLang === 'ta'
                  ? `${t.services.homeLoan.desc} நிலம் வாங்க, வீடு கட்ட மற்றும் புதுப்பிக்க 30 ஆண்டுகள் வரை தவணை வசதி.`
                  : `${t.services.homeLoan.desc} Includes land purchase, construction, renovation, and plot loans with 30-year tenures.`}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-bold text-slate-700 mb-4">
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="block text-[10px] text-slate-400 uppercase font-semibold">
                    {currentLang === 'ta' ? 'அதிகபட்ச கடன்' : 'Max Funding'}
                  </span>
                  <span>{currentLang === 'ta' ? 'மதிப்பில் 90%' : '90% of Value'}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="block text-[10px] text-slate-400 uppercase font-semibold">
                    {currentLang === 'ta' ? 'கடன் காலம்' : 'Max Tenure'}
                  </span>
                  <span>{currentLang === 'ta' ? '30 ஆண்டுகள் வரை' : 'Up to 30 Yrs'}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 col-span-2 sm:col-span-1">
                  <span className="block text-[10px] text-slate-400 uppercase font-semibold">
                    {currentLang === 'ta' ? 'எங்கள் கட்டணம்' : 'Our Charge'}
                  </span>
                  <span className="text-emerald-600">
                    {currentLang === 'ta' ? '₹0 கட்டணம்' : '₹0 Fee'}
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-black text-blue-600">
              <span>{t.services.learnMore}</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Bento Card 2: Business Loan (5 cols, Dark Highlight) */}
          <Link
            to="/loans/business-loan"
            className="md:col-span-3 lg:col-span-5 bg-gradient-to-br from-slate-900 to-indigo-950 text-white rounded-3xl p-7 sm:p-8 border border-slate-800 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer group"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center shadow-md font-black group-hover:scale-105 transition-transform">
                  <Briefcase className="w-6 h-6" />
                </div>
                <span className="text-xs font-black px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  {currentLang === 'ta' ? '9.50% முதல்' : 'From 9.50% p.a.'}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-black text-white group-hover:text-amber-400 transition-colors mb-2">
                {t.services.businessLoan.title}
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-4">
                {currentLang === 'ta'
                  ? `${t.services.businessLoan.desc} வளரும் நிறுவனங்கள் மற்றும் சிறு வணிகங்களுக்கான MSME மற்றும் இயந்திரக் கடன்கள்.`
                  : `${t.services.businessLoan.desc} MSME, working capital, and machinery loans tailored for growing enterprises.`}
              </p>
            </div>

            <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-bold text-amber-400">
              <span>{t.services.learnMore}</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Bento Card 3: Vehicle Loan (6 cols) */}
          <Link
            to="/loans/vehicle-loan"
            className="md:col-span-1 lg:col-span-6 bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-blue-500/40 transition-all duration-300 flex flex-col justify-between cursor-pointer group"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-800 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                <Car className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-black text-slate-900 group-hover:text-blue-600 transition-colors mb-1">
                {t.services.vehicleLoan.title}
              </h3>
              <p className="text-slate-600 text-xs leading-relaxed mb-4">
                {currentLang === 'ta'
                  ? `${t.services.vehicleLoan.desc} கார்கள், வணிக வாகனங்கள், இருசக்கர வாகனங்கள் மற்றும் டிராக்டர்களுக்கு விரைவான ஆலோசனை.`
                  : `${t.services.vehicleLoan.desc} Fast guidance for cars, commercial trucks, bikes, and tractors.`}
              </p>
            </div>
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-blue-600">
              <span>{currentLang === 'ta' ? 'வட்டி விவரம் காண்க' : 'View Rates'}</span>
              <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Bento Card 4: Education Loan (6 cols) */}
          <Link
            to="/loans/education-loan"
            className="md:col-span-2 lg:col-span-6 bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-blue-500/40 transition-all duration-300 flex flex-col justify-between cursor-pointer group"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-black text-slate-900 group-hover:text-blue-600 transition-colors mb-1">
                {t.services.educationLoan.title}
              </h3>
              <p className="text-slate-600 text-xs leading-relaxed mb-4">
                {currentLang === 'ta'
                  ? `${t.services.educationLoan.desc} பொறியியல், மருத்துவம், MBA மற்றும் வெளிநாட்டுப் படிப்புகளுக்கான வெளிப்படையான வங்கி வழிகாட்டுதல்.`
                  : `${t.services.educationLoan.desc} Transparent bank loan guidance for Engineering, Medical, MBA, and abroad studies.`}
              </p>
            </div>
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-blue-600">
              <span>{currentLang === 'ta' ? 'மாணவர் வழிகாட்டுதல்' : 'Student Guidance'}</span>
              <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

        </div>
      </section>

      {/* 3. WHY CHOOSE US (MODERN VALUE CARDS) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 px-3.5 py-1 rounded-full border border-emerald-200 mb-2 inline-block">
            {t.whyUs.sectionTitle}
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            {t.whyUs.subtitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Card 1: ₹0 Fee */}
          <div className="bg-white p-7 rounded-3xl border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 group">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-600 font-black text-xl flex items-center justify-center mb-4 border border-emerald-500/20 group-hover:scale-110 transition-transform">
              ₹0
            </div>
            <h3 className="font-black text-lg text-slate-900 mb-2">
              {t.whyUs.card1Title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {t.whyUs.card1Desc}
            </p>
          </div>

          {/* Card 2: Local Office */}
          <div className="bg-white p-7 rounded-3xl border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 group">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-600 flex items-center justify-center mb-4 border border-blue-500/20 group-hover:scale-110 transition-transform">
              <MapPin className="w-6 h-6" />
            </div>
            <h3 className="font-black text-lg text-slate-900 mb-2">
              {t.whyUs.card2Title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {t.whyUs.card2Desc}
            </p>
          </div>

          {/* Card 3: Your Language */}
          <div className="bg-white p-7 rounded-3xl border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 group">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 text-indigo-600 flex items-center justify-center mb-4 border border-indigo-500/20 group-hover:scale-110 transition-transform">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="font-black text-lg text-slate-900 mb-2">
              {t.whyUs.card3Title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {t.whyUs.card3Desc}
            </p>
          </div>

          {/* Card 4: Start to finish */}
          <div className="bg-white p-7 rounded-3xl border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 group">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-600 flex items-center justify-center mb-4 border border-amber-500/20 group-hover:scale-110 transition-transform">
              <FileCheck className="w-6 h-6" />
            </div>
            <h3 className="font-black text-lg text-slate-900 mb-2">
              {t.whyUs.card4Title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {t.whyUs.card4Desc}
            </p>
          </div>

        </div>
      </section>

      {/* 4. VISION, MISSION, GOALS, CORE VALUES & COMMITMENT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-700 bg-blue-50 px-3.5 py-1 rounded-full border border-blue-200 mb-2 inline-block">
            {t.homeVision.badge}
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            {t.homeVision.title}
          </h2>
        </div>

        {/* 1. Our Vision & 2. Our Mission */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* 1. OUR VISION */}
          <div className="bg-white rounded-3xl p-7 sm:p-8 border border-slate-200/90 shadow-sm hover:shadow-lg transition-shadow space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-md shadow-blue-600/20">
                <Eye className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-black uppercase tracking-wider text-blue-600">
                  0{t.homeVision.vision.number}
                </span>
                <h3 className="text-lg sm:text-xl font-black text-slate-900">
                  {t.homeVision.vision.title}
                </h3>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {t.homeVision.vision.text}
            </p>
          </div>

          {/* 2. OUR MISSION */}
          <div className="bg-white rounded-3xl p-7 sm:p-8 border border-slate-200/90 shadow-sm hover:shadow-lg transition-shadow space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-md shadow-emerald-600/20">
                <Target className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-black uppercase tracking-wider text-emerald-600">
                  0{t.homeVision.mission.number}
                </span>
                <h3 className="text-lg sm:text-xl font-black text-slate-900">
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

        {/* 3. OUR GOALS */}
        <div className="bg-white rounded-3xl p-7 sm:p-10 border border-slate-200/90 shadow-sm space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-md shadow-indigo-600/20">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-black uppercase tracking-wider text-indigo-600">
                0{t.homeVision.goals.number}
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900">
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
                  <span className="w-7 h-7 rounded-lg bg-blue-600/10 text-blue-700 font-black text-xs flex items-center justify-center flex-shrink-0">
                    {idx + 1}
                  </span>
                  <h4 className="font-black text-sm text-slate-900 leading-snug">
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

        {/* 4. OUR CORE VALUES & 5. OUR COMMITMENT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* 4. OUR CORE VALUES */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-7 sm:p-8 border border-slate-200/90 shadow-sm space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-amber-500/15 text-amber-600 flex items-center justify-center border border-amber-500/25">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-black uppercase tracking-wider text-amber-600">
                  0{t.homeVision.coreValues.number}
                </span>
                <h3 className="text-lg sm:text-xl font-black text-slate-900">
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
                  <span className="w-7 h-7 rounded-lg bg-amber-500 text-slate-950 font-black text-xs flex items-center justify-center flex-shrink-0">
                    {idx + 1}
                  </span>
                  <span className="font-bold text-xs sm:text-sm text-slate-800">
                    {val}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 5. OUR COMMITMENT */}
          <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 text-white rounded-3xl p-7 sm:p-8 border border-slate-800 shadow-xl flex flex-col justify-between space-y-6">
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
              onClick={() => onOpenEnquiry()}
              className="w-full py-3.5 px-5 rounded-2xl font-black text-xs sm:text-sm bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <span>{t.nav.getFreeGuidance}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 5. HOW IT WORKS TIMELINE (3 STEPS) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400 block mb-2">
              {t.howItWorks.sectionTitle}
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              {t.howItWorks.subtitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
            {/* Step 1 */}
            <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700/80 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white font-black text-lg flex items-center justify-center">
                1
              </div>
              <h3 className="font-black text-lg text-white">
                {t.howItWorks.step1Title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {t.howItWorks.step1Desc}
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700/80 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 font-black text-lg flex items-center justify-center">
                2
              </div>
              <h3 className="font-black text-lg text-white">
                {t.howItWorks.step2Title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {t.howItWorks.step2Desc}
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700/80 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500 text-slate-950 font-black text-lg flex items-center justify-center">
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
              onClick={() => onOpenEnquiry()}
              className="px-8 py-3.5 rounded-full font-black text-xs sm:text-sm bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-lg transition-all cursor-pointer"
            >
              {currentLang === 'ta' ? 'இப்போதே இலவச ஆலோசனை தொடங்குக' : 'Begin Free Loan Consultation'}
            </button>
          </div>
        </div>
      </section>

      {/* 6. INTERACTIVE EMI & ELIGIBILITY PLANNERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setActivePlannerTab('emi')}
            className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-black transition-all cursor-pointer ${
              activePlannerTab === 'emi'
                ? 'bg-slate-900 text-white shadow-md'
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
                ? 'bg-emerald-600 text-white shadow-md'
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

      {/* 7. VERIFIED CUSTOMER REVIEWS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="flex items-center gap-1.5 text-amber-500 mb-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
              <span className="font-bold text-slate-800 text-xs ml-1.5">
                {currentLang === 'ta' ? '4.9 / 5 மதிப்பீடு' : '4.9 / 5 Rating'}
              </span>
            </div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">
              {currentLang === 'ta' ? 'வாடிக்கையாளர்களின் நற்சான்றுகள்' : 'Real Stories From Thoothukudi Borrowers'}
            </h2>
          </div>

          <span className="text-xs font-bold text-slate-500 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            {currentLang === 'ta' ? 'உள்ளூர் வாடிக்கையாளர் கருத்துக்கள்' : 'Local Borrower Feedback'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviewsData.map((rev) => (
            <div
              key={rev.id}
              className="bg-white p-7 rounded-3xl border border-slate-200/90 shadow-sm hover:shadow-md transition-shadow space-y-4"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-black text-slate-900 text-base">
                    {currentLang === 'ta' ? rev.nameTa : rev.name}
                  </h3>
                  <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 text-slate-400" />
                    {rev.location}
                  </p>
                </div>
                <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                  {rev.loanType}
                </span>
              </div>

              <div className="flex items-center gap-1 text-amber-500">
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

      {/* 8. CORPORATE OFFICE LOCATION CARD */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-bold text-amber-400 uppercase tracking-widest block">
                {t.contact.corporateOffice}
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-white">
                {currentLang === 'ta' ? 'நேரில் சந்திக்க விரும்புகிறீர்களா?' : 'Prefer Meeting In Person?'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {t.contact.address}. {t.contact.mapHint}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-slate-300">
                <a href="tel:+918870533017" className="flex items-center gap-1.5 font-bold text-amber-400 hover:underline">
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
                onClick={() => onOpenEnquiry()}
                className="w-full py-4 px-6 rounded-2xl font-black text-xs sm:text-sm bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-md transition-all cursor-pointer text-center"
              >
                {t.enquiry.submitBtn}
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-6 rounded-2xl font-bold text-xs bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center gap-2 shadow-sm transition-colors text-center cursor-pointer"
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
