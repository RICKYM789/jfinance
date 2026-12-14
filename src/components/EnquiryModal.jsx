import React, { useState, useEffect } from 'react';
import { X, MessageCircle, Send, CheckCircle2, Sparkles, ShieldCheck, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { submitEnquiry, buildWhatsAppEnquiryUrl } from '../utils/enquirySubmission';

export default function EnquiryModal({ isOpen, onClose, t, currentLang, initialData = {} }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <EnquiryModalContent
      onClose={onClose}
      t={t}
      currentLang={currentLang}
      initialData={initialData}
    />
  );
}

function EnquiryModalContent({ onClose, t, currentLang, initialData = {} }) {
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    loanType: initialData?.loanType || 'Home Loan',
    town: '',
    amount: initialData?.amount || '',
    source_of_income: '',
    note: initialData?.note || ''
  });

  const [submitResult, setSubmitResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const loanOptions = [
    { id: 'Personal Loan', labelEn: 'Personal Loan (தனிநபர் கடன்)', labelTa: 'தனிநபர் கடன் (Personal Loan)' },
    { id: 'Home Loan', labelEn: 'Home Loan (வீட்டுக் கடன்)', labelTa: 'வீட்டுக் கடன் (Home Loan)' },
    { id: 'Vehicle Loan', labelEn: 'Vehicle Loan (வாகனக் கடன்)', labelTa: 'வாகனக் கடன் (Vehicle Loan)' },
    { id: 'Education Loan', labelEn: 'Education Loan (கல்விக் கடன்)', labelTa: 'கல்விக் கடன் (Education Loan)' },
    { id: 'Business Loan', labelEn: 'Business Loan (தொழில் கடன்)', labelTa: 'தொழில் கடன் (Business Loan)' },
    { id: 'Loan Against Property', labelEn: 'Loan Against Property (சொத்து ஈட்டுக் கடன்)', labelTa: 'சொத்து ஈட்டுக் கடன் (Loan Against Property)' },
    { id: 'Other', labelEn: 'Other Loan Guidance', labelTa: 'இதர கடன் வழிகாட்டுதல்' }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    try {
      const result = await submitEnquiry({
        ...formData,
        source: 'enquiry_modal'
      });
      setSubmitResult(result);

      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch {
        // ignore
      }
    } catch {
      setErrorMsg(
        currentLang === 'ta'
          ? 'விண்ணப்பத்தை அனுப்புவதில் சிக்கல் ஏற்பட்டது. கீழே உள்ள வாட்ஸ்அப் பொத்தானை பயன்படுத்தவும்.'
          : 'Could not send directly. Please use the WhatsApp button below to send your details immediately.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleWhatsAppDirect = () => {
    const url = buildWhatsAppEnquiryUrl(formData);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
    >
      <div 
        className="bg-white rounded-3xl max-w-lg w-full max-h-[92vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="bg-[#10275A] text-white p-6 relative">
          <button
            type="button"
            onClick={onClose}
            aria-label={currentLang === 'ta' ? 'மூடு' : 'Close'}
            className="absolute top-5 right-5 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-slate-200 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F2B632]/20 border border-[#F2B632]/40 text-[#F2B632] text-xs font-bold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>₹0 Consultation Fee Guaranteed</span>
          </div>

          <h3 id="enquiry-modal-title" className="text-xl sm:text-2xl font-black tracking-tight">
            {t.enquiry.modalTitle}
          </h3>
          <p className="text-slate-300 text-xs sm:text-sm mt-1 leading-relaxed">
            {t.enquiry.modalSubtitle}
          </p>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-7 overflow-y-auto">
          {submitResult ? (
            <div className="py-6 text-center space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="text-2xl font-black text-slate-900">
                {submitResult.mode === 'whatsapp'
                  ? (currentLang === 'ta' ? 'வாட்ஸ்அப் செய்தி தயார்!' : 'Enquiry Ready on WhatsApp!')
                  : t.enquiry.successTitle}
              </h4>
              <p className="text-sm text-slate-600 max-w-sm mx-auto leading-relaxed">
                {submitResult.mode === 'whatsapp'
                  ? (submitResult.popupBlocked
                      ? (currentLang === 'ta'
                          ? 'பாப்-அப் தடுக்கப்பட்டிருந்தால், உங்கள் விவரங்களை வாட்ஸ்அப்பில் அனுப்ப கீழே கிளிக் செய்யவும்.'
                          : 'If WhatsApp did not open automatically, click the button below to send your enquiry directly.')
                      : (currentLang === 'ta'
                          ? 'உங்கள் விவரங்கள் வாட்ஸ்அப்பில் திறக்கப்பட்டுள்ளன. செய்தியை அனுப்பியதும் எங்கள் குழு தொடர்பு கொள்ளும்.'
                          : 'Your details have been opened in WhatsApp. Tap Send in WhatsApp and our advisor will respond promptly.'))
                  : t.enquiry.successMessage}
              </p>

              {/* Direct Instant WhatsApp connect */}
              <div className="pt-4 space-y-2">
                <a
                  href={submitResult.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-xl font-bold text-xs bg-[#1F7A43] hover:bg-[#176335] text-white flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>{currentLang === 'ta' ? 'வாட்ஸ்அப்பில் விவரங்களை அனுப்ப' : 'Send Enquiry on WhatsApp'}</span>
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  className="w-full py-2.5 px-4 rounded-xl font-semibold text-xs text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  {currentLang === 'ta' ? 'விண்டோவை மூடுக' : 'Close Window'}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {errorMsg && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Full Name */}
              <div>
                <label htmlFor="modal-name" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  {t.enquiry.fullName} *
                </label>
                <input
                  id="modal-name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder={t.enquiry.fullNamePlaceholder}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#10275A] focus:border-transparent bg-slate-50/50"
                />
              </div>

              {/* Mobile Number */}
              <div>
                <label htmlFor="modal-mobile" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  {t.enquiry.mobile} *
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-500">
                    +91
                  </span>
                  <input
                    id="modal-mobile"
                    type="tel"
                    required
                    pattern="[0-9]{10}"
                    value={formData.mobile}
                    onChange={(e) => setFormData({ ...formData, mobile: e.target.value.replace(/\D/g, '').slice(0, 10) })}
                    placeholder={t.enquiry.mobilePlaceholder}
                    className="w-full pl-12 pr-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#10275A] focus:border-transparent bg-slate-50/50"
                  />
                </div>
              </div>

              {/* Loan Type */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="modal-loan-type" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    {t.enquiry.loanType}
                  </label>
                  <select
                    id="modal-loan-type"
                    value={formData.loanType}
                    onChange={(e) => setFormData({ ...formData, loanType: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#10275A] bg-slate-50/50"
                  >
                    {loanOptions.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {currentLang === 'ta' ? opt.labelTa : opt.labelEn}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Town / Village */}
                <div>
                  <label htmlFor="modal-town" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    {t.enquiry.town} *
                  </label>
                  <input
                    id="modal-town"
                    type="text"
                    required
                    value={formData.town}
                    onChange={(e) => setFormData({ ...formData, town: e.target.value })}
                    placeholder={t.enquiry.townPlaceholder}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#10275A] bg-slate-50/50"
                  />
                </div>
              </div>

              {/* Loan Amount */}
              <div>
                <label htmlFor="modal-amount" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  {t.enquiry.amount}
                </label>
                <input
                  id="modal-amount"
                  type="text"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  placeholder={t.enquiry.amountPlaceholder}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#064ED0] bg-slate-50/50"
                />
              </div>

              {/* Source of Income (Required immediately after Expected Amount) */}
              <div>
                <label htmlFor="modal-source-of-income" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  {t.enquiry.sourceOfIncome} *
                </label>
                <select
                  id="modal-source-of-income"
                  name="source_of_income"
                  required
                  value={formData.source_of_income}
                  onChange={(e) => setFormData({ ...formData, source_of_income: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#064ED0] bg-slate-50/50"
                >
                  <option value="" disabled>
                    {t.enquiry.sourceOfIncomePlaceholder}
                  </option>
                  {t.enquiry.incomeOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Submit Button (Slide 11: Button: Get a free call back) */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 px-4 rounded-xl font-bold text-sm bg-[#F2B632] hover:bg-[#dda321] text-slate-900 shadow-md flex items-center justify-center gap-2 transition-all transform active:scale-98 cursor-pointer"
              >
                <Send className="w-4 h-4 fill-current" />
                <span>{loading ? t.enquiry.submitting : t.enquiry.submitBtn}</span>
              </button>

              {/* Direct WhatsApp Option */}
              <div className="pt-2 text-center">
                <div className="relative flex py-1 items-center">
                  <div className="flex-grow border-t border-slate-200"></div>
                  <span className="flex-shrink mx-3 text-slate-400 text-xs uppercase tracking-wider">or</span>
                  <div className="flex-grow border-t border-slate-200"></div>
                </div>

                <button
                  type="button"
                  onClick={handleWhatsAppDirect}
                  className="w-full mt-2 py-3 px-4 rounded-xl font-bold text-xs bg-[#1F7A43] hover:bg-[#176335] text-white flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>{t.enquiry.whatsappDirect}</span>
                </button>
              </div>

              <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500 pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>{t.trust.secureConnection}</span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
