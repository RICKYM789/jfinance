import React from 'react';
import { ShieldCheck, Heart, Award, MessageCircle, Sparkles, CheckCircle2, Phone, Building2, Camera } from 'lucide-react';

export default function AboutPage({
  t,
  currentLang,
  onOpenEnquiry
}) {
  const whatsappUrl = "https://wa.me/918870533017?text=" + encodeURIComponent("Hello Mahesh sir, I would like to learn more about J Finance Bench guidance.");

  return (
    <div className="py-8 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{t.about.badge}</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
          {t.about.title}
        </h1>
        <p className="text-base sm:text-lg text-emerald-700 font-bold">
          "{t.about.tagline}"
        </p>
      </div>

      {/* Feature Story Card: About the Founder & J Finance Bench */}
      <div className="bg-white rounded-3xl p-6 sm:p-12 border border-slate-200/90 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Advisor Visual Card */}
        <div className="lg:col-span-5 flex flex-col items-center text-center lg:sticky lg:top-24">
          <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-3xl overflow-hidden bg-gradient-to-tr from-slate-900 via-blue-950 to-indigo-950 border-4 border-amber-400 shadow-2xl flex flex-col items-center justify-center p-6 text-white">
            <div className="w-24 h-24 rounded-2xl bg-white/10 border border-amber-400/40 flex items-center justify-center text-4xl mb-3 shadow-inner">
              👨‍💼
            </div>
            <h3 className="text-xl font-black text-white">{t.about.leadName}</h3>
            <p className="text-xs font-bold text-amber-400 mt-0.5">{t.about.leadTitle}</p>
            <p className="text-[11px] text-slate-300 mt-1.5">
              J Finance Bench · TamilNadu
            </p>

            <div className="absolute bottom-3 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-[10px] font-bold text-emerald-300">
              {currentLang === 'ta' ? '1998 முதல் சமூக மேம்பாட்டுப் பணி' : 'Social Development Since 1998'}
            </div>
          </div>

          <div className="mt-4 p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold w-full max-w-xs text-center leading-relaxed">
            🌟 {t.about.experienceHighlight}
          </div>
        </div>

        {/* Text Story */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 leading-snug">
              {t.about.missionTitle}
            </h2>

            <div className="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
              {t.about.storyParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={
                    index === 0
                      ? "p-4 rounded-2xl bg-slate-50 border-l-4 border-blue-600 text-slate-800 font-semibold leading-relaxed"
                      : "text-slate-600 leading-relaxed"
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            {t.about.stats.map((st, i) => (
              <div key={i} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 text-center">
                <span className="block font-black text-xl text-blue-600">{st.value}</span>
                <span className="block text-[10px] font-bold text-slate-500 uppercase mt-0.5">{st.label}</span>
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => onOpenEnquiry()}
              className="py-3 px-6 rounded-full font-black text-xs bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-md shadow-blue-500/20 transition-all cursor-pointer"
            >
              {t.enquiry.submitBtn}
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-3 px-5 rounded-full font-bold text-xs bg-emerald-600 hover:bg-emerald-500 text-white flex items-center gap-1.5 shadow-md shadow-emerald-600/20 transition-colors cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>{t.hero.whatsappBtn}</span>
            </a>
          </div>
        </div>

      </div>

      {/* Our Service Model Section */}
      <section className="bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 text-white rounded-3xl p-7 sm:p-12 shadow-2xl border border-slate-800 relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-bold uppercase tracking-wider">
              <Building2 className="w-3.5 h-3.5" />
              <span>{t.about.serviceModel.badge}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
              {t.about.serviceModel.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {t.about.serviceModel.subtitle}
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href="tel:+918870533017"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full font-bold text-xs bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-md transition-all cursor-pointer"
              >
                <Phone className="w-4 h-4" />
                <span>{t.hero.callBtn}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {t.about.serviceModel.points.map((point, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-slate-100 leading-relaxed font-medium">
                  {point}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modern Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-7 rounded-3xl border border-slate-200/90 shadow-sm space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-black">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="font-black text-base text-slate-900">
            {currentLang === 'ta' ? '100% நேர்மை & வெளிப்படைத்தன்மை' : '100% Unbiased Advisory'}
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            {currentLang === 'ta'
              ? 'எந்த வங்கியிலும் மறைமுக கமிஷன் கட்டணங்கள் இன்றி, உங்களுக்கு எந்த வங்கி அதிக பலன் தருகிறதோ அதையே பரிந்துரைக்கிறோம்.'
              : 'We evaluate all nationalized and private banks solely based on where you get the lowest total interest and favorable terms.'}
          </p>
        </div>

        <div className="bg-white p-7 rounded-3xl border border-slate-200/90 shadow-sm space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-black">
            <Award className="w-6 h-6" />
          </div>
          <h3 className="font-extrabold text-base text-slate-900">
            {currentLang === 'ta' ? 'விரைவான ஆவண சரிபார்ப்பு & வங்கி ஒப்பீடு' : 'Fast Documentation & Bank Matching'}
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            {currentLang === 'ta'
              ? 'பட்டா, சிட்டா, EC, ITR மற்றும் GST ஆவணங்களை முன்கூட்டியே சரிபார்த்து உங்கள் தேவைக்கேற்ற சிறந்த வங்கியைத் தேர்ந்தெடுக்க உதவுகிறோம்.'
              : 'Thorough pre-verification of Patta, EC, ITR, and GST records so your application reaches the right bank smoothly.'}
          </p>
        </div>

        <div className="bg-white p-7 rounded-3xl border border-slate-200/90 shadow-sm space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-black">
            <Heart className="w-6 h-6" />
          </div>
          <h3 className="font-extrabold text-base text-slate-900">
            {currentLang === 'ta' ? 'உள்ளூர் மக்களின் நம்பிக்கை' : 'Rooted in TamilNadu'}
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            {currentLang === 'ta'
              ? 'தமிழ்நாடு முழுவதும் உள்ள தனிநபர்கள், குடும்பங்கள் மற்றும் வணிகங்களுக்கு எளிதில் அணுகக்கூடிய மற்றும் நம்பகமான நிதி வழிகாட்டுதலை வழங்குகிறோம்.'
              : 'Providing accessible and reliable financial guidance to individuals, families, and businesses across Tamil Nadu.'}
          </p>
        </div>
      </div>

      {/* Community & Founder Gallery Section (Awaiting Approved Real Photographs) */}
      <section className="bg-white rounded-3xl p-7 sm:p-10 border border-slate-200/90 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#064ED0] text-xs font-bold uppercase tracking-wider">
              <Camera className="w-3.5 h-3.5" />
              <span>{currentLang === 'ta' ? 'களப்பணி & நிகழ்வுகள்' : 'Gallery'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              {currentLang === 'ta'
                ? 'நிறுவனர் & சமுதாயப் பணி புகைப்படத் தொகுப்பு'
                : 'Founder & Community Initiatives Gallery'}
            </h2>
          </div>
          <span className="text-xs font-semibold text-slate-500">
            {currentLang === 'ta' ? 'உண்மையான களப் புகைப்படங்களுக்கான பிரிவு' : 'Reserved for approved real photographs'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {[
            {
              title: currentLang === 'ta' ? 'நிறுவனர் உருவப்படம்' : 'Founder Portrait',
              desc: currentLang === 'ta' ? 'திரு. வி. கென்னடி மகேஷ் அவர்களின் அங்கீகரிக்கப்பட்ட புகைப்படம்' : 'Approved photograph of Mr. V. Kennady Mahesh'
            },
            {
              title: currentLang === 'ta' ? 'SHG / FIG / JLG களப் பணிகள்' : 'JCRCS Grassroots Activities',
              desc: currentLang === 'ta' ? 'சமுதாய மேம்பாட்டு & விழிப்புணர்வு முகாம்கள்' : 'Community development & financial awareness sessions'
            },
            {
              title: currentLang === 'ta' ? 'அலுவலக வழிகாட்டுதல் மையம்' : 'Consultation Office',
              desc: currentLang === 'ta' ? 'கமானாயக்கன்பட்டி ஜே பைனான்ஸ் பெஞ்ச் அலுவலகம்' : 'J Finance Bench consultation centre'
            }
          ].map((slot, idx) => (
            <div
              key={idx}
              className="rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/70 p-6 flex flex-col items-center justify-center text-center min-h-44 space-y-2"
            >
              <div className="w-11 h-11 rounded-2xl bg-white border border-slate-200 text-slate-400 flex items-center justify-center">
                <Camera className="w-5 h-5" />
              </div>
              <h3 className="font-black text-sm text-slate-800">{slot.title}</h3>
              <p className="text-xs text-slate-500 leading-relaxed">{slot.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
