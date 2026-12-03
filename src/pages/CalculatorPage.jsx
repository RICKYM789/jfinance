import React from 'react';
import EMICalculator from '../components/EMICalculator';
import LoanEligibilityCalculator from '../components/LoanEligibilityCalculator';

export default function CalculatorPage({
  t,
  currentLang,
  onOpenEnquiry
}) {
  return (
    <div className="py-10 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      {/* Page Title */}
      <div className="text-center max-w-3xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-3 py-1 rounded-full border border-amber-200 mb-2 inline-block">
          {currentLang === 'ta' ? 'நிதி திட்டமிடல் கருவிகள்' : 'Financial Planning Tools'}
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
          {t.calculator.sectionTitle}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 mt-2">
          {t.calculator.subtitle}
        </p>

        {/* Quick Jump Links */}
        <div className="mt-5 inline-flex flex-wrap justify-center gap-2">
          <a
            href="#emi-planner"
            className="px-4 py-2 rounded-full text-xs font-bold bg-slate-900 text-white hover:bg-slate-800 transition-colors"
          >
            {t.calculator.sectionTitle}
          </a>
          <a
            href="#eligibility-planner"
            className="px-4 py-2 rounded-full text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-500 transition-colors"
          >
            {t.eligibility.title}
          </a>
        </div>
      </div>

      {/* Main EMI Calculator */}
      <div id="emi-planner" className="scroll-mt-24">
        <EMICalculator
          t={t}
          currentLang={currentLang}
          initialAmount={2000000}
          initialRate={8.5}
          initialTenure={15}
          onOpenEnquiry={onOpenEnquiry}
        />
      </div>

      {/* Loan Eligibility & Repayment Capacity Calculator */}
      <div id="eligibility-planner" className="scroll-mt-24">
        <LoanEligibilityCalculator
          t={t}
          currentLang={currentLang}
          onOpenEnquiry={onOpenEnquiry}
        />
      </div>

      {/* Calculator Tips & Guidance Advice */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#10275A] flex items-center justify-center font-bold">
            1
          </div>
          <h3 className="font-extrabold text-slate-900 text-sm">
            {currentLang === 'ta' ? 'குறைந்த வட்டி விகிதத்தை ஒப்பிடுதல்' : 'Compare Rate Spreads'}
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            {currentLang === 'ta'
              ? 'வெறும் 0.5% வட்டி வித்தியாசம் கூட 20 ஆண்டு கடனில் லட்சக்கணக்கான ரூபாயை சேமிக்கும். வங்கிகளை ஒப்பிட நாங்கள் உதவுகிறோம்.'
              : 'A 0.5% rate difference can save several lakhs over a 20-year home loan. We compare leading bank rates for you.'}
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center font-bold">
            2
          </div>
          <h3 className="font-extrabold text-slate-900 text-sm">
            {currentLang === 'ta' ? 'முன் கூட்டியே அடைக்கும் திட்டம் (Prepayment)' : 'Smart Prepayment Strategy'}
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            {currentLang === 'ta'
              ? 'ஆண்டுக்கு ஒரு கூடுதல் EMI செலுத்துவதன் மூலம் உங்கள் கடன் தவணைக் காலத்தை பல ஆண்டுகள் குறைக்கலாம்.'
              : 'Paying just one extra EMI per year can reduce your total loan tenure by 4 to 6 years and save massive interest.'}
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
            3
          </div>
          <h3 className="font-extrabold text-slate-900 text-sm">
            {currentLang === 'ta' ? 'இலவச தகுதி சரிபார்ப்பு' : 'Zero-Fee Guidance'}
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            {currentLang === 'ta'
              ? 'உங்கள் மாத வருமானத்திற்கு வங்கி எவ்வளவு கடன் அனுமதிக்கும் என்பதை முன்கூட்டியே இலவசமாக கணக்கிட்டு தருகிறோம்.'
              : 'Find out your maximum eligible borrowing capacity based on real bank FOIR calculations for ₹0 fee.'}
          </p>
        </div>
      </div>
    </div>
  );
}
