import React, { useState, useMemo } from 'react';
import { ArrowRight, TrendingUp, Sparkles } from 'lucide-react';

export default function EMICalculator({
  t,
  currentLang,
  initialAmount = 2500000,
  initialRate = 8.5,
  initialTenure = 20,
  onOpenEnquiry
}) {
  const [loanAmount, setLoanAmount] = useState(initialAmount);
  const [interestRate, setInterestRate] = useState(initialRate);
  const [tenureYears, setTenureYears] = useState(initialTenure);
  const [tenureType, setTenureType] = useState('years');
  const [showAmortization, setShowAmortization] = useState(false);

  const formatINR = (val) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(val);
  };

  const calculation = useMemo(() => {
    const P = Number(loanAmount);
    const annualRate = Number(interestRate);
    const months = tenureType === 'years' ? Number(tenureYears) * 12 : Number(tenureYears);
    
    if (!P || !annualRate || !months) {
      return { emi: 0, totalInterest: 0, totalAmount: 0, principalPercent: 50, interestPercent: 50, schedule: [] };
    }

    const r = annualRate / 12 / 100;
    const emi = Math.round((P * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1));
    const totalAmount = emi * months;
    const totalInterest = Math.max(0, totalAmount - P);
    
    const principalPercent = Math.round((P / totalAmount) * 100) || 50;
    const interestPercent = 100 - principalPercent;

    const schedule = [];
    let balance = P;
    const yearsCount = Math.ceil(months / 12);

    for (let y = 1; y <= Math.min(yearsCount, 30); y++) {
      let yearlyInterest = 0;
      let yearlyPrincipal = 0;

      for (let m = 1; m <= 12; m++) {
        if (balance <= 0) break;
        const interestForMonth = balance * r;
        const principalForMonth = Math.min(balance, emi - interestForMonth);
        yearlyInterest += interestForMonth;
        yearlyPrincipal += principalForMonth;
        balance -= principalForMonth;
      }

      schedule.push({
        year: y,
        principalPaid: Math.round(yearlyPrincipal),
        interestPaid: Math.round(yearlyInterest),
        balance: Math.max(0, Math.round(balance))
      });
    }

    return {
      emi,
      totalInterest,
      totalAmount,
      principalPercent,
      interestPercent,
      schedule
    };
  }, [loanAmount, interestRate, tenureYears, tenureType]);

  const presetAmounts = [
    { label: "₹5L", val: 500000 },
    { label: "₹15L", val: 1500000 },
    { label: "₹25L", val: 2500000 },
    { label: "₹50L", val: 5000000 },
    { label: "₹1 Cr", val: 10000000 },
  ];

  const handleCtaClick = () => {
    if (onOpenEnquiry) {
      onOpenEnquiry({
        amount: formatINR(loanAmount),
        note: `EMI Planner: ${formatINR(calculation.emi)}/mo at ${interestRate}% for ${tenureYears} ${tenureType}`
      });
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-200/80 overflow-hidden">
      {/* Header Bar */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-blue-950 text-white p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/15 border border-blue-400/30 text-blue-300 text-xs font-bold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Loan Intelligence</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-black tracking-tight">
            {t.calculator.sectionTitle}
          </h3>
          <p className="text-slate-300 text-xs sm:text-sm mt-1">
            {t.calculator.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-1 bg-slate-800/80 p-1 rounded-xl border border-slate-700">
          <button
            onClick={() => setTenureType('years')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              tenureType === 'years'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            {t.calculator.years}
          </button>
          <button
            onClick={() => setTenureType('months')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              tenureType === 'months'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            {t.calculator.months}
          </button>
        </div>
      </div>

      <div className="p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        
        {/* Sliders Column */}
        <div className="lg:col-span-7 space-y-7">
          
          {/* Loan Amount */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {t.calculator.loanAmount}
              </label>
              <div className="flex items-center gap-1 bg-slate-100/80 px-3 py-1.5 rounded-xl border border-slate-200">
                <span className="text-xs font-bold text-slate-400">₹</span>
                <input
                  type="number"
                  min="50000"
                  max="20000000"
                  step="50000"
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(Number(e.target.value))}
                  className="w-32 text-right font-black text-slate-900 bg-transparent text-sm focus:outline-none"
                />
              </div>
            </div>

            <input
              type="range"
              min="100000"
              max="15000000"
              step="50000"
              value={loanAmount}
              onChange={(e) => setLoanAmount(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />

            <div className="flex flex-wrap gap-2 pt-1">
              {presetAmounts.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setLoanAmount(preset.val)}
                  className={`text-xs px-2.5 py-1 rounded-lg font-bold border transition-all cursor-pointer ${
                    loanAmount === preset.val
                      ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Interest Rate */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {t.calculator.interestRate}
              </label>
              <div className="flex items-center gap-1 bg-slate-100/80 px-3 py-1.5 rounded-xl border border-slate-200">
                <input
                  type="number"
                  min="5"
                  max="25"
                  step="0.1"
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                  className="w-20 text-right font-black text-slate-900 bg-transparent text-sm focus:outline-none"
                />
                <span className="text-xs font-bold text-slate-500">%</span>
              </div>
            </div>

            <input
              type="range"
              min="6"
              max="18"
              step="0.1"
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <div className="flex justify-between text-[11px] text-slate-400">
              <span>6% (Lowest Bank Rate)</span>
              <span>8.5% (Prime Home Loan)</span>
              <span>18% (Commercial NBFC)</span>
            </div>
          </div>

          {/* Tenure */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {t.calculator.tenure} ({tenureType === 'years' ? t.calculator.years : t.calculator.months})
              </label>
              <div className="flex items-center gap-1 bg-slate-100/80 px-3 py-1.5 rounded-xl border border-slate-200">
                <input
                  type="number"
                  min="1"
                  max={tenureType === 'years' ? 30 : 360}
                  value={tenureYears}
                  onChange={(e) => setTenureYears(Number(e.target.value))}
                  className="w-16 text-right font-black text-slate-900 bg-transparent text-sm focus:outline-none"
                />
                <span className="text-xs font-semibold text-slate-500">
                  {tenureType === 'years' ? 'Yrs' : 'Mos'}
                </span>
              </div>
            </div>

            <input
              type="range"
              min="1"
              max={tenureType === 'years' ? 30 : 360}
              step="1"
              value={tenureYears}
              onChange={(e) => setTenureYears(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <div className="flex justify-between text-[11px] text-slate-400">
              <span>{tenureType === 'years' ? '1 Year' : '12 Mos'}</span>
              <span>{tenureType === 'years' ? '15 Years' : '180 Mos'}</span>
              <span>{tenureType === 'years' ? '30 Years' : '360 Mos'}</span>
            </div>
          </div>

          {/* Quick Tenure Comparison Chips */}
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
              Compare Tenures At a Glance
            </span>
            <div className="grid grid-cols-3 gap-2">
              {[15, 20, 25].map((y) => {
                const P = Number(loanAmount) || 0;
                const r = (Number(interestRate) || 0) / 12 / 100;
                const m = y * 12;
                const eVal = P <= 0
                  ? 0
                  : r <= 0
                    ? Math.round(P / m)
                    : Math.round((P * r * Math.pow(1 + r, m)) / (Math.pow(1 + r, m) - 1));
                return (
                  <button
                    key={y}
                    type="button"
                    onClick={() => {
                      setTenureYears(y);
                      setTenureType('years');
                    }}
                    className={`p-2 rounded-xl border text-center transition-all cursor-pointer ${
                      tenureYears === y && tenureType === 'years'
                        ? 'bg-blue-50 border-blue-500 text-blue-900 shadow-2xs font-extrabold'
                        : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    <span className="block text-[11px] font-semibold">{y} Years</span>
                    <span className="block text-xs font-black text-slate-900 mt-0.5">{formatINR(eVal)}/m</span>
                  </button>
                );
              })}
            </div>
          </div>

        </div>

        {/* Calculated Results Showcase */}
        <div className="lg:col-span-5 bg-gradient-to-b from-slate-50 to-blue-50/50 p-6 sm:p-7 rounded-2xl border border-slate-200 flex flex-col justify-between space-y-6">
          
          {/* Monthly EMI Hero Card */}
          <div className="text-center p-6 rounded-2xl bg-gradient-to-tr from-slate-900 to-blue-950 text-white shadow-lg relative overflow-hidden">
            <span className="text-[11px] font-bold tracking-widest uppercase text-blue-300 block">
              {t.calculator.monthlyEmi}
            </span>
            <div className="text-3xl sm:text-4xl font-black text-amber-400 my-1 tracking-tight">
              {formatINR(calculation.emi)}
            </div>
            <span className="text-[11px] text-slate-300">
              {currentLang === 'ta'
                ? 'மாதாந்திர உத்தேச தவணை (வங்கி விதிமுறைகளுக்கு உட்பட்டது)'
                : 'Indicative monthly estimate (actual lender terms apply)'}
            </span>
          </div>

          {/* SVG Donut Visual */}
          <div className="flex items-center justify-center gap-6">
            <div className="relative w-32 h-32 flex-shrink-0">
              <svg viewBox="0 0 36 36" className="w-full h-full transform -rotate-90">
                {/* Interest Arc (Amber) */}
                <circle
                  cx="18"
                  cy="18"
                  r="15.9155"
                  fill="transparent"
                  stroke="#F59E0B"
                  strokeWidth="3.5"
                />
                {/* Principal Arc (Blue) */}
                <circle
                  cx="18"
                  cy="18"
                  r="15.9155"
                  fill="transparent"
                  stroke="#2563EB"
                  strokeWidth="3.5"
                  strokeDasharray={`${calculation.principalPercent} ${100 - calculation.principalPercent}`}
                  strokeDashoffset="0"
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-xs font-black text-blue-600">{calculation.principalPercent}%</span>
                <span className="text-[9px] font-bold text-slate-500 uppercase tracking-tighter">Principal</span>
              </div>
            </div>

            {/* Legend & Summary */}
            <div className="space-y-3 flex-1 text-xs">
              <div>
                <div className="flex items-center gap-1.5 text-slate-600 mb-0.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-600"></span>
                  <span className="font-semibold">{t.calculator.principalAmount}</span>
                </div>
                <div className="font-extrabold text-slate-900 text-sm pl-4">
                  {formatINR(loanAmount)}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-1.5 text-slate-600 mb-0.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
                  <span className="font-semibold">{t.calculator.totalInterest}</span>
                </div>
                <div className="font-extrabold text-amber-700 text-sm pl-4">
                  {formatINR(calculation.totalInterest)}
                </div>
              </div>

              <div className="pt-2 border-t border-slate-200">
                <div className="text-slate-500 font-semibold mb-0.5">
                  {t.calculator.totalPayment}
                </div>
                <div className="font-black text-base text-slate-950">
                  {formatINR(calculation.totalAmount)}
                </div>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="space-y-2 pt-2">
            <button
              onClick={handleCtaClick}
              className="w-full py-3.5 px-4 rounded-xl font-bold text-xs sm:text-sm bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-md shadow-blue-500/20 flex items-center justify-center gap-2 transition-all transform active:scale-98 cursor-pointer"
            >
              <span>{t.calculator.ctaBtn}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setShowAmortization(!showAmortization)}
              className="w-full py-2 text-xs font-bold text-slate-600 hover:text-blue-700 transition-colors cursor-pointer text-center"
            >
              {showAmortization 
                ? (currentLang === 'ta' ? '▲ அட்டவணையை மறை' : '▲ Hide Repayment Schedule')
                : (currentLang === 'ta' ? '▼ ஆண்டு தவணை விபரத்தை பார்க்க (Amortization)' : '▼ View Yearly Repayment Schedule')}
            </button>
          </div>

        </div>

      </div>

      {/* Amortization Table */}
      {showAmortization && (
        <div className="border-t border-slate-200 p-6 sm:p-8 bg-slate-50/70 animate-fade-in">
          <h4 className="font-black text-sm text-slate-900 mb-4 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-blue-600" />
            <span>{t.calculator.amortizationTitle}</span>
          </h4>

          <div className="overflow-x-auto max-h-80 border border-slate-200 rounded-2xl bg-white shadow-2xs">
            <table className="w-full text-xs text-left text-slate-600">
              <thead className="text-[11px] uppercase bg-slate-100 text-slate-700 sticky top-0 border-b border-slate-200">
                <tr>
                  <th className="py-2.5 px-4">{t.calculator.year}</th>
                  <th className="py-2.5 px-4 text-right">{t.calculator.principal}</th>
                  <th className="py-2.5 px-4 text-right">{t.calculator.interest}</th>
                  <th className="py-2.5 px-4 text-right">{t.calculator.balance}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {calculation.schedule.map((row) => (
                  <tr key={row.year} className="hover:bg-blue-50/50">
                    <td className="py-2 px-4 font-bold text-slate-900">Year {row.year}</td>
                    <td className="py-2 px-4 text-right text-emerald-700 font-semibold">{formatINR(row.principalPaid)}</td>
                    <td className="py-2 px-4 text-right text-amber-700 font-semibold">{formatINR(row.interestPaid)}</td>
                    <td className="py-2 px-4 text-right font-black text-slate-900">{formatINR(row.balance)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
