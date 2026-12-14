import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MapPin, Clock, Shield, Star, Lock, CheckCircle2, ArrowUpRight } from 'lucide-react';
import Logo from './Logo';

export default function Footer({
  currentLang,
  t,
  onOpenPrivacy,
  onOpenTerms,
  onOpenEnquiry
}) {
  const currentYear = 2026;

  return (
    <footer className="bg-[#0B132B] text-slate-300 pt-16 pb-28 md:pb-14 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800/80">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Logo className="h-16 sm:h-20" lightMode={true} />
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-sm pt-1">
              {currentLang === 'ta'
                ? 'ஜே பைனான்ஸ் பெஞ்ச் — தமிழ்நாட்டில் ஏழை, எளிய மற்றும் நடுத்தர குடும்பங்களுக்கு எவ்வித ஆலோசனைக் கட்டணமும் இன்றி சரியான வங்கி கடன்களை கண்டறிய வழிகாட்டும் முன்னணி நிதி மையம்.'
                : 'J Finance Bench is TamilNadu’s modern financial guidance centre, helping families, traders, and entrepreneurs discover the right bank loan with 100% free consultation.'}
            </p>

            {/* Trust Badges */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700 text-xs font-bold text-amber-400">
                <Star className="w-3.5 h-3.5 fill-current text-amber-400" />
                <span>4.9 / 5 Rating</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-800/60 text-xs font-bold text-emerald-400">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>₹0 Consultation Fee</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-950/60 border border-blue-800/60 text-xs font-bold text-blue-400">
                <Lock className="w-3.5 h-3.5" />
                <span>Confidential</span>
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-extrabold text-xs uppercase tracking-wider mb-4">
              {currentLang === 'ta' ? 'தள வரைபடம்' : 'Platform Links'}
            </h4>
            <ul className="space-y-2 text-xs font-medium text-slate-400">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link to="/loans" className="hover:text-white transition-colors">
                  {t.nav.loans}
                </Link>
              </li>
              <li>
                <Link to="/emi-calculator" className="hover:text-white transition-colors">
                  {t.nav.calculator}
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Loan Services */}
          <div>
            <h4 className="text-white font-extrabold text-xs uppercase tracking-wider mb-4">
              {currentLang === 'ta' ? 'கடன் சேவைகள்' : 'Loan Portals'}
            </h4>
            <ul className="space-y-2 text-xs font-medium text-slate-400">
              <li>
                <Link to="/loans/personal-loan" className="hover:text-white transition-colors">
                  {t.services.personalLoan.title}
                </Link>
              </li>
              <li>
                <Link to="/loans/home-loan" className="hover:text-white transition-colors">
                  {t.services.homeLoan.title}
                </Link>
              </li>
              <li>
                <Link to="/loans/vehicle-loan" className="hover:text-white transition-colors">
                  {t.services.vehicleLoan.title}
                </Link>
              </li>
              <li>
                <Link to="/loans/education-loan" className="hover:text-white transition-colors">
                  {t.services.educationLoan.title}
                </Link>
              </li>
              <li>
                <Link to="/loans/business-loan" className="hover:text-white transition-colors">
                  {t.services.businessLoan.title}
                </Link>
              </li>
              <li>
                <Link to="/loans/loan-against-property" className="hover:text-white transition-colors">
                  {t.services.loanAgainstProperty.title}
                </Link>
              </li>
            </ul>
          </div>

          {/* Office Contact */}
          <div>
            <h4 className="text-white font-extrabold text-xs uppercase tracking-wider mb-4">
              {currentLang === 'ta' ? 'அலுவலக முகவரி' : 'Corporate Office'}
            </h4>
            <div className="space-y-2.5 text-xs text-slate-400 leading-relaxed">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-amber-400 flex-shrink-0 mt-0.5" />
                <span>
                  1/42, South Street, Kamanayacken patti, Thoothukudi District - 628720
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                <a href="tel:+918870533017" className="font-bold text-white hover:text-amber-400 transition-colors">
                  +91 88705 33017
                </a>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="w-3.5 h-3.5 text-blue-400 flex-shrink-0 mt-0.5" />
                <span>Mon – Sat: 9:00 AM – 7:00 PM</span>
              </div>
              
              <button
                onClick={() => onOpenEnquiry()}
                className="w-full mt-3 py-2 px-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs tracking-tight transition-all shadow-sm flex items-center justify-center gap-1 cursor-pointer"
              >
                <span>{t.nav.getFreeGuidance}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>

        {/* Regulatory Disclaimer */}
        <div className="my-6 p-4 rounded-2xl bg-slate-900/60 border border-slate-800 text-[11px] text-slate-400 leading-relaxed">
          <p className="font-bold text-slate-300 mb-1 flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5 text-amber-400" />
            <span>{t.trust.disclaimerTitle}</span>
          </p>
          <p>{t.trust.disclaimerText}</p>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 pt-2 gap-3">
          <div>
            © {currentYear} J Finance Bench. {t.trust.allRights}. Led by V. Kennady Mahesh.
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={onOpenPrivacy}
              className="hover:text-slate-300 transition-colors cursor-pointer"
            >
              {t.trust.privacyPolicy}
            </button>
            <span>•</span>
            <button
              onClick={onOpenTerms}
              className="hover:text-slate-300 transition-colors cursor-pointer"
            >
              {t.trust.termsOfUse}
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
