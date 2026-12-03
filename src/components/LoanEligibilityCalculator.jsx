import React, { useState, useMemo } from 'react';
import { ArrowRight, ShieldCheck, Wallet, Scale, AlertCircle } from 'lucide-react';

export default function LoanEligibilityCalculator({
  t,
  currentLang,
  onOpenEnquiry
}) {
  const [monthlyIncome, setMonthlyIncome] = useState(45000);
  const [existingEmi, setExistingEmi] = useState(0);
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenureYears, setTenureYears] = useState(20);

  const formatINR = (val) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(val);
  };

  const result = useMemo(() => {
    const income = Math.max(0, Number(monthlyIncome) || 0);
    const obligations = Math.max(0, Number(existingEmi) || 0);
    const rate = Math.max(0, Number(interestRate) || 0);
    const months = Math.max(1, (Number(tenureYears) || 1) * 12);

    // Bank FOIR guideline: 50% of monthly net income for total EMIs;
    // Responsible comfortable limit: 40% of monthly net income.
    const maxFoirRatio = 0.5;
    const comfortableFoirRatio = 0.4;

    const maxTotalEmi = Math.round(income * maxFoirRatio);
    const comfortableTotalEmi = Math.round(income * comfortableFoirRatio);

    const eligibleEmi = Math.max(0, maxTotalEmi - obligations);
    const comfortableEmi = Math.max(0, comfortableTotalEmi - obligations);

    const r = rate / 12 / 100;
    const calcPrincipal = (emiAmount) => {
      if (emiAmount <= 0) return 0;
      if (r === 0) return Math.round(emiAmount * months);
      const factor = (Math.pow(1 + r, months) - 1) / (r * Math.pow(1 + r, months));
      return Math.round(emiAmount * factor);
    };

    const maxEligibleLoan = calcPrincipal(eligibleEmi);
    const comfortableLoan = calcPrincipal(comfortableEmi);
    const currentDebtRatio = income > 0 ? Math.round((obligations / income) * 100) : 0;

    return {
      eligibleEmi,
      comfortableEmi,
      maxEligibleLoan,
      comfortableLoan,
      currentDebtRatio,
      overburdened: obligations >= maxTotalEmi && income > 0
    };
  }, [monthlyIncome, existingEmi, interestRate, tenureYears]);

  const handleEnquiryClick = () => {
    if (onOpenEnquiry) {
      onOpenEnquiry({
        amount: formatINR(result.comfortableLoan || result.maxEligibleLoan),
        note: `Eligibility Check: Monthly Income ${formatINR(monthlyIncome)}, Existing EMI ${formatINR(existingEmi)}, Eligible up to ${formatINR(result.maxEligibleLoan)} (${tenureYears} Yrs @ ${interestRate}%)`
      });
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-200/80 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-900 via-slate-900 to-blue-950 text-white p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-bold mb-2">
            <Scale className="w-3.5 h-3.5" />
            <span>{t.eligibility.badge}</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-black tracking-tight">
            {t.eligibility.title}
          </h3>
          <p className="text-slate-300 text-xs sm:text-sm mt-1">
            {t.eligibility.subtitle}
          </p>
        </div>

        <span className="text-xs font-bold px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-amber-300">
          {t.eligibility.foirNote}
        </span>
      </div>

      <div className="p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Controls Column */}
        <div className="lg:col-span-7 space-y-6">
          {/* Monthly Income */}
          <div className="space-y-2.5">
            <div className="flex justify-between items-center">
              <label htmlFor="elig-income" className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {t.eligibility.monthlyIncome}
              </label>
              <div className="flex items-center gap-1 bg-slate-100/80 px-3 py-1.5 rounded-xl border border-slate-200">
                <span className="text-xs font-bold text-slate-400">₹</span>
                <input
                  id="elig-income"
                  type="number"
                  min="5000"
                  max="1000000"
                  step="1000"
                  value={monthlyIncome}
                  onChange={(e) => setMonthlyIncome(Number(e.target.value))}
                  className="w-28 text-right font-black text-slate-900 bg-transparent text-sm focus:outline-none"
                />
              </div>
            </div>
            <input
              type="range"
              aria-label={t.eligibility.monthlyIncome}
              min="10000"
              max="300000"
              step="2500"
              value={Math.min(300000, Math.max(10000, monthlyIncome || 10000))}
              onChange={(e) => setMonthlyIncome(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
            />
            <div className="flex justify-between text-[11px] text-slate-400">
              <span>₹10,000</span>
              <span>₹1,50,000</span>
              <span>₹3,00,000+</span>
            </div>
          </div>

          {/* Existing EMIs */}
          <div className="space-y-2.5">
            <div className="flex justify-between items-center">
              <label htmlFor="elig-existing-emi" className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {t.eligibility.existingEmi}
              </label>
              <div className="flex items-center gap-1 bg-slate-100/80 px-3 py-1.5 rounded-xl border border-slate-200">
                <span className="text-xs font-bold text-slate-400">₹</span>
                <input
                  id="elig-existing-emi"
                  type="number"
                  min="0"
                  max="500000"
                  step="500"
                  value={existingEmi}
                  onChange={(e) => setExistingEmi(Number(e.target.value))}
                  className="w-28 text-right font-black text-slate-900 bg-transparent text-sm focus:outline-none"
                />
              </div>
            </div>
            <input
              type="range"
              aria-label={t.eligibility.existingEmi}
              min="0"
              max="150000"
              step="1000"
              value={Math.min(150000, Math.max(0, existingEmi || 0))}
              onChange={(e) => setExistingEmi(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-500"
            />
            <div className="flex justify-between text-[11px] text-slate-400">
              <span>₹0</span>
              <span>₹75,000</span>
              <span>₹1,50,000</span>
            </div>
          </div>

          {/* Interest Rate & Tenure */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label htmlFor="elig-rate" className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {t.calculator.interestRate}
                </label>
                <span className="text-sm font-black text-blue-600">{interestRate}%</span>
              </div>
              <input
                id="elig-rate"
                type="range"
                min="7"
                max="16"
                step="0.25"
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label htmlFor="elig-tenure" className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {t.calculator.tenure}
                </label>
                <span className="text-sm font-black text-blue-600">
                  {tenureYears} {t.calculator.years}
                </span>
              </div>
              <input
                id="elig-tenure"
                type="range"
                min="1"
                max="30"
                step="1"
                value={tenureYears}
                onChange={(e) => setTenureYears(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
            </div>
          </div>

          {/* Responsible Borrowing Tip */}
          <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 text-xs text-emerald-950 flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              {t.eligibility.responsibleTip}
            </p>
          </div>
        </div>

        {/* Result Card */}
        <div className="lg:col-span-5 bg-gradient-to-b from-slate-50 to-emerald-50/40 p-6 sm:p-7 rounded-2xl border border-slate-200 space-y-5">
          <div className="text-center p-6 rounded-2xl bg-gradient-to-tr from-slate-900 to-emerald-950 text-white shadow-lg">
            <span className="text-[11px] font-bold tracking-widest uppercase text-emerald-300 block">
              {t.eligibility.maxLoanLabel}
            </span>
            <div className="text-3xl sm:text-4xl font-black text-amber-400 my-1.5 tracking-tight">
              {formatINR(result.maxEligibleLoan)}
            </div>
            <span className="text-[11px] text-slate-300">
              {t.eligibility.maxEmiLabel}: {formatINR(result.eligibleEmi)} / {currentLang === 'ta' ? 'மாதம்' : 'mo'}
            </span>
          </div>

          {result.overburdened ? (
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 text-amber-900 text-xs flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
              <p className="leading-relaxed font-medium">
                {t.eligibility.overburdenedWarning}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3 text-xs">
              <div className="p-4 rounded-2xl bg-white border border-slate-200 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Wallet className="w-4 h-4 text-emerald-600" />
                  <div>
                    <span className="block font-bold text-slate-800">{t.eligibility.comfortableLabel}</span>
                    <span className="text-[11px] text-slate-500">
                      EMI ~{formatINR(result.comfortableEmi)}/{currentLang === 'ta' ? 'மாதம்' : 'mo'}
                    </span>
                  </div>
                </div>
                <span className="font-black text-sm text-emerald-700">
                  {formatINR(result.comfortableLoan)}
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-white border border-slate-200 flex items-center justify-between">
                <span className="font-semibold text-slate-600">{t.eligibility.currentObligationRatio}</span>
                <span className={`font-black ${result.currentDebtRatio > 40 ? 'text-amber-600' : 'text-slate-900'}`}>
                  {result.currentDebtRatio}%
                </span>
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={handleEnquiryClick}
            className="w-full py-3.5 px-4 rounded-xl font-bold text-xs sm:text-sm bg-gradient-to-r from-emerald-600 to-blue-600 hover:from-emerald-700 hover:to-blue-700 text-white shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <span>{t.eligibility.ctaBtn}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
