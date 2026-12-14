import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Wallet,
  Home, 
  Car, 
  GraduationCap, 
  Briefcase, 
  Building2,
  CheckCircle2, 
  FileText, 
  ChevronDown, 
  ChevronUp, 
  Percent,
  Sparkles,
  ShieldAlert,
  Compass
} from 'lucide-react';
import { loansData } from '../data/loansData';
import EMICalculator from '../components/EMICalculator';
import { updateFaqSchema } from '../utils/seo';

function LoanHeaderGraphic({ loanId, accentColor }) {
  return (
    <div
      className="w-full h-36 sm:h-44 rounded-2xl border border-slate-200/80 overflow-hidden relative flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-blue-50/60"
      role="img"
      aria-label={`${loanId} header graphic`}
    >
      <div
        className="absolute -right-8 -top-8 w-40 h-40 rounded-full opacity-15 blur-xl"
        style={{ backgroundColor: accentColor }}
      />
      <div className="relative z-10 flex items-center gap-4 px-6">
        {loanId === 'personal-loan' && (
          <svg viewBox="0 0 120 80" className="w-28 h-20" fill="none">
            <rect x="14" y="18" width="92" height="50" rx="10" fill="#064ED0" fillOpacity="0.1" stroke="#064ED0" strokeWidth="2.5" />
            <circle cx="44" cy="43" r="12" fill="#22BF08" fillOpacity="0.2" stroke="#22BF08" strokeWidth="2.5" />
            <path d="M40 43h8M44 39v8" stroke="#064ED0" strokeWidth="2.5" strokeLinecap="round" />
            <rect x="66" y="34" width="28" height="6" rx="3" fill="#00B6EC" />
            <rect x="66" y="46" width="20" height="6" rx="3" fill="#EFBA24" />
          </svg>
        )}
        {loanId === 'home-loan' && (
          <svg viewBox="0 0 120 80" className="w-28 h-20" fill="none">
            <path d="M20 42L60 14L100 42" stroke="#064ED0" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="30" y="40" width="60" height="30" rx="4" fill="#00B6EC" fillOpacity="0.14" stroke="#064ED0" strokeWidth="2.5" />
            <rect x="52" y="50" width="16" height="20" rx="2" fill="#EFBA24" />
          </svg>
        )}
        {loanId === 'vehicle-loan' && (
          <svg viewBox="0 0 120 80" className="w-28 h-20" fill="none">
            <rect x="16" y="34" width="60" height="24" rx="6" fill="#22BF08" fillOpacity="0.15" stroke="#22BF08" strokeWidth="2.5" />
            <path d="M76 40h18l10 10v8H76V40z" fill="#064ED0" fillOpacity="0.15" stroke="#064ED0" strokeWidth="2.5" strokeLinejoin="round" />
            <circle cx="34" cy="60" r="8" fill="#0B132B" />
            <circle cx="88" cy="60" r="8" fill="#0B132B" />
            <path d="M22 28L38 18L56 26" stroke="#EFBA24" strokeWidth="3" strokeLinecap="round" />
          </svg>
        )}
        {loanId === 'education-loan' && (
          <svg viewBox="0 0 120 80" className="w-28 h-20" fill="none">
            <polygon points="60,14 104,32 60,50 16,32" fill="#064ED0" fillOpacity="0.15" stroke="#064ED0" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M36 42v16c0 6 11 10 24 10s24-4 24-10V42" stroke="#22BF08" strokeWidth="2.5" />
            <line x1="96" y1="36" x2="96" y2="58" stroke="#EFBA24" strokeWidth="3" strokeLinecap="round" />
          </svg>
        )}
        {loanId === 'business-loan' && (
          <svg viewBox="0 0 120 80" className="w-28 h-20" fill="none">
            <rect x="20" y="42" width="16" height="26" rx="3" fill="#00B6EC" />
            <rect x="44" y="30" width="16" height="38" rx="3" fill="#064ED0" />
            <rect x="68" y="20" width="16" height="48" rx="3" fill="#22BF08" />
            <path d="M20 34L52 20L92 14" stroke="#EFBA24" strokeWidth="3" strokeLinecap="round" />
          </svg>
        )}
        {loanId === 'loan-against-property' && (
          <svg viewBox="0 0 120 80" className="w-28 h-20" fill="none">
            <rect x="22" y="22" width="38" height="46" rx="4" fill="#064ED0" fillOpacity="0.14" stroke="#064ED0" strokeWidth="2.5" />
            <rect x="64" y="32" width="34" height="36" rx="4" fill="#22BF08" fillOpacity="0.16" stroke="#22BF08" strokeWidth="2.5" />
            <circle cx="81" cy="50" r="7" fill="#EFBA24" />
          </svg>
        )}
      </div>
    </div>
  );
}

export default function LoansPage({
  t,
  currentLang,
  onOpenEnquiry
}) {
  const { loanSlug } = useParams();
  const navigate = useNavigate();
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  const currentLoan = loansData.find((l) => l.slug === loanSlug || l.id === loanSlug) || loansData[0];

  const getLoanIcon = (id) => {
    switch (id) {
      case 'personal-loan': return Wallet;
      case 'home-loan': return Home;
      case 'vehicle-loan': return Car;
      case 'education-loan': return GraduationCap;
      case 'business-loan': return Briefcase;
      case 'loan-against-property': return Building2;
      default: return Home;
    }
  };

  const toggleFaq = (index) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const faqs = currentLang === 'ta' ? currentLoan.faqsTa : currentLoan.faqsEn;
  const purposes = currentLang === 'ta' ? currentLoan.purposesTa : currentLoan.purposesEn;
  const whoCanApply = currentLang === 'ta' ? currentLoan.whoCanApplyTa : currentLoan.whoCanApplyEn;
  const documents = currentLang === 'ta' ? currentLoan.documentsTa : currentLoan.documentsEn;

  useEffect(() => {
    updateFaqSchema(faqs);
  }, [faqs]);

  return (
    <div className="py-8 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{currentLang === 'ta' ? 'அனைத்து கடன் சேவைகள்' : 'End-to-End Loan Guidance'}</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
          {currentLang === 'ta' ? 'உங்கள் தேவைக்கேற்ற கடன் வழிகாட்டுதல்' : 'Discover Our Loan Portals'}
        </h1>
        <p className="text-sm sm:text-base text-slate-600">
          {t.services.sectionIntro}
        </p>
      </div>

      {/* Pill Tabs Selector */}
      <div className="flex flex-wrap items-center justify-center gap-2 p-1.5 bg-slate-200/80 rounded-2xl max-w-4xl mx-auto">
        {loansData.map((loan) => {
          const Icon = getLoanIcon(loan.id);
          const isSelected = currentLoan.id === loan.id;
          return (
            <button
              key={loan.id}
              onClick={() => {
                setOpenFaqIndex(null);
                navigate(`/loans/${loan.slug}`);
              }}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer ${
                isSelected
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'text-slate-700 hover:text-slate-950 hover:bg-white/70'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{currentLang === 'ta' ? loan.titleTa : loan.titleEn}</span>
            </button>
          );
        })}
      </div>

      {/* Main Loan Details Container */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-xl space-y-12">
        
        {/* Unique Loan Header Graphic */}
        <LoanHeaderGraphic loanId={currentLoan.id} accentColor={currentLoan.accentColor} />

        {/* Loan Intro & Fast Action */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-b border-slate-100 pb-10">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
              <Percent className="w-3.5 h-3.5" />
              <span>Indicative Rates: {currentLoan.interestRate}</span>
            </div>
            
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900">
              {currentLang === 'ta' ? currentLoan.titleTa : currentLoan.titleEn}
            </h2>
            <p className="text-sm sm:text-base font-bold text-slate-700">
              {currentLang === 'ta' ? currentLoan.taglineTa : currentLoan.taglineEn}
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {currentLang === 'ta' ? currentLoan.introTa : currentLoan.introEn}
            </p>

            <div className="grid grid-cols-3 gap-3 pt-2 text-xs">
              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200">
                <span className="text-slate-400 block text-[10px] font-bold uppercase">Max Tenure</span>
                <span className="font-black text-slate-900 text-sm">{currentLoan.maxTenure}</span>
              </div>
              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200">
                <span className="text-slate-400 block text-[10px] font-bold uppercase">Disbursal</span>
                <span className="font-black text-emerald-600 text-sm">{currentLoan.maxFunding}</span>
              </div>
              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200">
                <span className="text-slate-400 block text-[10px] font-bold uppercase">Advisory Fee</span>
                <span className="font-black text-blue-600 text-sm">₹0 (Free)</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 bg-gradient-to-br from-blue-50 to-indigo-50/40 p-6 rounded-2xl border border-blue-100 flex flex-col justify-center space-y-3.5 text-center">
            <h3 className="font-black text-slate-900 text-sm">
              {currentLang === 'ta' ? 'இந்த கடனுக்கு இலவச ஆலோசனை பெற வேண்டுமா?' : 'Get Free Guidance For This Loan'}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {currentLang === 'ta'
                ? 'உங்கள் ஆவணங்களை சரிபார்த்து பொருத்தமான வங்கி வாய்ப்புகளைத் தேர்ந்தெடுக்க இலவசமாக வழிகாட்டுகிறோம்.'
                : 'Get unbiased consulting on eligibility, bank options, and document readiness with ₹0 service charges.'}
            </p>
            <button
              onClick={() => onOpenEnquiry({ loanType: currentLoan.titleEn })}
              className="w-full py-3 px-4 rounded-xl font-black text-xs bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-md shadow-blue-500/20 transition-all cursor-pointer"
            >
              {t.enquiry.submitBtn}
            </button>
            <a
              href="tel:+918870533017"
              className="text-xs font-bold text-slate-700 hover:text-blue-600"
            >
              {t.hero.callBtn}
            </a>
          </div>
        </div>

        {/* Loan Purposes Section */}
        <div className="space-y-4">
          <h3 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
            <Compass className="w-5 h-5 text-[#064ED0]" />
            <span>{currentLang === 'ta' ? 'கடன் நோக்கங்கள் (Loan Purposes)' : 'Covered Loan Purposes'}</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {purposes.map((purpose, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2"
              >
                <span className="inline-flex w-7 h-7 rounded-lg bg-[#064ED0]/10 text-[#064ED0] font-black text-xs items-center justify-center">
                  {idx + 1}
                </span>
                <h4 className="font-black text-sm text-slate-900">{purpose.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{purpose.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Eligibility & Documents Checklist */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          
          {/* Eligibility */}
          <div className="p-6 sm:p-7 rounded-3xl bg-slate-50 border border-slate-200/90 space-y-4">
            <h3 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span>{currentLang === 'ta' ? 'யார் விண்ணப்பிக்கலாம்? (Who Can Apply)' : 'Eligibility Guidance'}</span>
            </h3>
            <ul className="space-y-3">
              {whoCanApply.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-2 flex-shrink-0"></span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Document Checklist */}
          <div className="p-6 sm:p-7 rounded-3xl bg-blue-50/40 border border-blue-200/80 space-y-4">
            <h3 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-600" />
              <span>{currentLang === 'ta' ? 'தேவையான ஆவணங்கள் (வங்கியுடன் சரிபார்க்கவும்)' : 'Documents Checklist (Verify with Lenders)'}</span>
            </h3>
            <ul className="space-y-2.5">
              {documents.map((doc, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-800 leading-relaxed bg-white/90 p-2.5 rounded-xl border border-blue-100 shadow-2xs">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Lender Terms Disclaimer */}
        <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 text-xs text-amber-950 flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            {currentLang === 'ta'
              ? 'முக்கிய குறிப்பு: ஜே பைனான்ஸ் பெஞ்ச் கடன் ஒப்புதலுக்கோ அல்லது தகுதிக்கோ உத்தரவாதம் அளிப்பதில்லை. கடன் ஒப்புதல், வட்டி விகிதம் மற்றும் ஆவணத் தேவைகள் சம்பந்தப்பட்ட வங்கிகள் மற்றும் நிதி நிறுவனங்களின் விதிமுறைகளுக்கு உட்பட்டவை.'
              : 'Important Note: J Finance Bench provides free financial guidance only and does not promise or guarantee loan approval or eligibility. Final sanction, interest rates, and document requirements are subject to lender terms and credit policies.'}
          </p>
        </div>

        {/* Integrated EMI Estimator */}
        <div className="space-y-4">
          <h3 className="text-xl font-black text-slate-900">
            {currentLang === 'ta' ? 'கடன் தவணை கணக்கீடு (EMI Estimator)' : 'Loan EMI Estimator'}
          </h3>
          
          <EMICalculator
            t={t}
            currentLang={currentLang}
            initialAmount={currentLoan.defaultAmount}
            initialRate={currentLoan.defaultRate}
            initialTenure={currentLoan.defaultTenure}
            onOpenEnquiry={(data) => onOpenEnquiry({ ...data, loanType: currentLoan.titleEn })}
          />
        </div>

        {/* FAQs */}
        <div className="space-y-4 pt-4 border-t border-slate-100">
          <h3 className="text-xl font-black text-slate-900">
            {currentLang === 'ta' ? 'அடிக்கடி கேட்கப்படும் கேள்விகள் (FAQs)' : 'Frequently Asked Questions'}
          </h3>

          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={index}
                  className="border border-slate-200 rounded-2xl overflow-hidden transition-all bg-white"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full p-4 text-left font-bold text-xs sm:text-sm text-slate-900 flex justify-between items-center hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-blue-600 flex-shrink-0 ml-2" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400 flex-shrink-0 ml-2" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-4 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Banner */}
        <div className="bg-slate-900 rounded-2xl p-6 sm:p-8 text-white flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="text-xl sm:text-2xl font-black">
              {currentLang === 'ta' ? 'இந்த கடனுக்கு இலவச வழிகாட்டல் வேண்டுமா?' : 'Ready to Apply with Unbiased Guidance?'}
            </h4>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              {currentLang === 'ta'
                ? 'உங்கள் தொலைபேசி எண்ணை பதிவிடுங்கள், வி. கென்னடி மகேஷ் உங்களை தொடர்பு கொள்வார்.'
                : 'Get in touch with V. Kennady Mahesh and team. ₹0 Consultation fee.'}
            </p>
          </div>

          <button
            onClick={() => onOpenEnquiry({ loanType: currentLoan.titleEn })}
            className="px-6 py-3.5 rounded-full font-black text-xs sm:text-sm bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white shadow-md flex-shrink-0 transition-transform active:scale-95 cursor-pointer"
          >
            {t.enquiry.submitBtn}
          </button>
        </div>

      </div>
    </div>
  );
}
