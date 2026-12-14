import React, { useState } from 'react';
import { 
  Phone, 
  MessageCircle, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle2, 
  Navigation, 
  ExternalLink,
  ShieldCheck,
  Building,
  Sparkles,
  AlertCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { submitEnquiry, buildWhatsAppEnquiryUrl } from '../utils/enquirySubmission';

export default function ContactPage({
  t,
  currentLang
}) {
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    loanType: 'Home Loan',
    town: '',
    amount: '',
    source_of_income: '',
    message: ''
  });
  const [submitResult, setSubmitResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const whatsappDirectUrl = "https://wa.me/918870533017?text=" + encodeURIComponent("Hello J Finance Bench, I would like to visit your office / receive loan guidance.");
  const googleMapsUrl = "https://www.google.com/maps/search/?api=1&query=Kamanayacken+patti+Thoothukudi+Tamil+Nadu";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    try {
      const result = await submitEnquiry({
        name: formData.name,
        mobile: formData.mobile,
        loanType: formData.loanType,
        town: formData.town,
        amount: formData.amount,
        source_of_income: formData.source_of_income,
        note: formData.message,
        source: 'contact_page'
      });
      setSubmitResult(result);

      try {
        confetti({
          particleCount: 90,
          spread: 80,
          origin: { y: 0.6 }
        });
      } catch {
        // ignore
      }
    } catch {
      setErrorMsg(
        currentLang === 'ta'
          ? 'படிவத்தை அனுப்புவதில் சிக்கல் ஏற்பட்டது. கீழே உள்ள வாட்ஸ்அப் பொத்தானை பயன்படுத்தவும்.'
          : 'Could not send directly. Please click WhatsApp below to send your enquiry immediately.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleWhatsAppSend = () => {
    const url = buildWhatsAppEnquiryUrl({
      name: formData.name,
      mobile: formData.mobile,
      loanType: formData.loanType,
      town: formData.town,
      amount: formData.amount,
      source_of_income: formData.source_of_income,
      note: formData.message || 'Please call me back.'
    });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="py-8 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{t.contact.badge}</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
          {t.contact.title}
        </h1>
        <p className="text-sm sm:text-base text-slate-600">
          {t.contact.subtitle}
        </p>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Column: Office Details */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Corporate Office Card */}
          <div className="bg-gradient-to-br from-slate-900 to-blue-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl space-y-6 relative overflow-hidden">
            <div className="space-y-1">
              <span className="text-[11px] font-black text-amber-400 uppercase tracking-widest flex items-center gap-1.5">
                <Building className="w-4 h-4" />
                <span>{t.contact.corporateOffice}</span>
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-white">
                J Finance Bench
              </h3>
              <p className="text-xs text-blue-300">
                Led by V. Kennady Mahesh
              </p>
            </div>

            {/* Address */}
            <div className="flex items-start gap-3.5 pt-2 border-t border-white/10">
              <MapPin className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm text-slate-200 leading-relaxed font-medium">
                {t.contact.address}
              </div>
            </div>

            {/* Phone & WhatsApp */}
            <div className="flex items-center gap-3.5 pt-2 border-t border-white/10">
              <Phone className="w-5 h-5 text-emerald-400 flex-shrink-0" />
              <div>
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">
                  {t.contact.callWhatsapp}
                </span>
                <a
                  href="tel:+918870533017"
                  className="text-base font-black text-white hover:text-amber-400 transition-colors"
                >
                  {t.contact.phone}
                </a>
              </div>
            </div>

            {/* Office Hours */}
            <div className="flex items-start gap-3.5 pt-2 border-t border-white/10">
              <Clock className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">
                  {t.contact.officeHoursTitle}
                </span>
                <span className="text-xs text-slate-200 font-medium">
                  {t.contact.officeHours}
                </span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="pt-2 grid grid-cols-2 gap-3">
              <a
                href="tel:+918870533017"
                className="py-2.5 px-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
              >
                <Phone className="w-3.5 h-3.5 fill-current" />
                <span>{currentLang === 'ta' ? 'அழைக்க' : 'Call Now'}</span>
              </a>
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
              >
                <MessageCircle className="w-3.5 h-3.5 fill-current" />
                <span>{currentLang === 'ta' ? 'வாட்ஸ்அப்' : 'WhatsApp'}</span>
              </a>
            </div>
          </div>

          {/* Map Location Card */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Navigation className="w-5 h-5 text-blue-600" />
                <h4 className="font-black text-sm text-slate-900">
                  {t.contact.mapTitle}
                </h4>
              </div>
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1"
              >
                <span>{t.contact.openMapBtn}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              {t.contact.mapHint}
            </p>

            <div className="w-full h-48 rounded-2xl overflow-hidden border border-slate-200 relative bg-slate-100 shadow-inner">
              <iframe
                title="J Finance Bench Location Map"
                src="https://maps.google.com/maps?q=Kamanayackenpatti,+Thoothukudi+District,+Tamil+Nadu&t=&z=13&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

        </div>

        {/* Right Column: Callback Enquiry Form */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-xl">
          <div className="mb-6 space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200 inline-block">
              100% Free Callback Service
            </span>
            <h3 className="text-2xl font-black text-slate-900 tracking-tight">
              {t.enquiry.modalTitle}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              {t.enquiry.modalSubtitle}
            </p>
          </div>

          {submitResult ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="text-2xl font-black text-slate-900">
                {submitResult.mode === 'whatsapp'
                  ? (currentLang === 'ta' ? 'வாட்ஸ்அப் செய்தி தயார்!' : 'Enquiry Ready on WhatsApp!')
                  : t.enquiry.successTitle}
              </h4>
              <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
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
              
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={submitResult.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-6 py-3 rounded-full font-bold text-xs bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center gap-2 cursor-pointer shadow-md"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>{currentLang === 'ta' ? 'வாட்ஸ்அப்பில் விபரங்களை அனுப்ப' : 'Send Details on WhatsApp'}</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitResult(null)}
                  className="w-full sm:w-auto px-5 py-3 rounded-full font-semibold text-xs text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  {currentLang === 'ta' ? 'மற்றொரு விண்ணப்பம் அனுப்ப' : 'Submit Another Inquiry'}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {errorMsg && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                    <span>{errorMsg}</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleWhatsAppSend}
                    className="font-bold underline flex-shrink-0 cursor-pointer"
                  >
                    WhatsApp
                  </button>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    {t.enquiry.fullName} *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder={t.enquiry.fullNamePlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 bg-slate-50/50"
                  />
                </div>

                <div>
                  <label htmlFor="contact-mobile" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    {t.enquiry.mobile} *
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-500">
                      +91
                    </span>
                    <input
                      id="contact-mobile"
                      type="tel"
                      required
                      pattern="[0-9]{10}"
                      value={formData.mobile}
                      onChange={(e) => setFormData({ ...formData, mobile: e.target.value.replace(/\D/g, '').slice(0, 10) })}
                      placeholder={t.enquiry.mobilePlaceholder}
                      className="w-full pl-12 pr-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 bg-slate-50/50"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-loan-type" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    {t.enquiry.loanType}
                  </label>
                  <select
                    id="contact-loan-type"
                    value={formData.loanType}
                    onChange={(e) => setFormData({ ...formData, loanType: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#064ED0] bg-slate-50/50"
                  >
                    <option value="Personal Loan">Personal Loan (தனிநபர் கடன்)</option>
                    <option value="Home Loan">Home Loan (வீட்டுக் கடன்)</option>
                    <option value="Vehicle Loan">Vehicle Loan (வாகனக் கடன்)</option>
                    <option value="Education Loan">Education Loan (கல்விக் கடன்)</option>
                    <option value="Business Loan">Business Loan (தொழில் கடன்)</option>
                    <option value="Loan Against Property">Loan Against Property (சொத்து ஈட்டுக் கடன்)</option>
                    <option value="Other">Other Advisory</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-town" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    {t.enquiry.town} *
                  </label>
                  <input
                    id="contact-town"
                    type="text"
                    required
                    value={formData.town}
                    onChange={(e) => setFormData({ ...formData, town: e.target.value })}
                    placeholder={t.enquiry.townPlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#064ED0] bg-slate-50/50"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-amount" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  {t.enquiry.amount}
                </label>
                <input
                  id="contact-amount"
                  type="text"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  placeholder={t.enquiry.amountPlaceholder}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#064ED0] bg-slate-50/50"
                />
              </div>

              {/* Source of Income (Required immediately after Expected Amount) */}
              <div>
                <label htmlFor="contact-source-of-income" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  {t.enquiry.sourceOfIncome} *
                </label>
                <select
                  id="contact-source-of-income"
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

              <div>
                <label htmlFor="contact-message" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  {currentLang === 'ta' ? 'உங்கள் தேவை / குறிப்பு (விருப்பப்பட்டால்)' : 'Specific Requirement / Notes (Optional)'}
                </label>
                <textarea
                  id="contact-message"
                  rows="3"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder={currentLang === 'ta' ? 'எ.கா. புதிய வீடு கட்ட நில ஆவணம் உள்ளது...' : 'e.g., Have own plot in Kovilpatti, need bank advice...'}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 bg-slate-50/50"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 px-6 rounded-full font-black text-xs sm:text-sm bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2 transition-all transform active:scale-98 cursor-pointer"
              >
                <Send className="w-4 h-4 fill-current" />
                <span>{loading ? t.enquiry.submitting : t.enquiry.submitBtn}</span>
              </button>

              <div className="flex items-center justify-center gap-1.5 text-xs text-slate-500 pt-1">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>{t.trust.secureConnection}</span>
              </div>
            </form>
          )}
        </div>

      </div>
    </div>
  );
}
