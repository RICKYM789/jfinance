import React, { useEffect } from 'react';
import { X, ShieldCheck, FileCheck } from 'lucide-react';

export default function LegalModals({ activeModal, onClose, currentLang }) {
  useEffect(() => {
    if (!activeModal) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModal, onClose]);

  if (!activeModal) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
    >
      <div 
        className="bg-white rounded-2xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-[#10275A] text-white">
          <div className="flex items-center gap-2.5">
            {activeModal === 'privacy' ? (
              <ShieldCheck className="w-5 h-5 text-[#F2B632]" />
            ) : (
              <FileCheck className="w-5 h-5 text-[#F2B632]" />
            )}
            <h3 id="legal-modal-title" className="font-bold text-lg">
              {activeModal === 'privacy'
                ? currentLang === 'ta' ? 'தனியுரிமை கொள்கை (Privacy Policy)' : 'Privacy Policy'
                : currentLang === 'ta' ? 'பயன்பாட்டு விதிமுறைகள் (Terms of Use)' : 'Terms of Use'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={currentLang === 'ta' ? 'மூடு' : 'Close'}
            className="p-1 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body Content */}
        <div className="p-6 overflow-y-auto space-y-4 text-sm text-slate-600 leading-relaxed">
          {activeModal === 'privacy' ? (
            <>
              <p className="font-semibold text-slate-900">
                {currentLang === 'ta' 
                  ? 'ஜே பைனான்ஸ் பெஞ்ச் உங்கள் தனிப்பட்ட தகவல்களின் பாதுகாப்பை முதன்மையாகக் கருதுகிறது.' 
                  : 'At J Finance Bench, we prioritize your personal privacy and the confidentiality of your financial inquiries.'}
              </p>
              
              <h4 className="font-bold text-slate-900 text-base">
                {currentLang === 'ta' ? '1. நாங்கள் சேகரிக்கும் தகவல்கள்' : '1. Information We Collect'}
              </h4>
              <p>
                {currentLang === 'ta'
                  ? 'உங்கள் பெயர், தொடர்பு தொலைபேசி எண், ஊர் மற்றும் உங்களுக்குத் தேவையான கடன் வகை/தொகை ஆகியவற்றை மட்டுமே ஆலோசனையைத் தொடங்குவதற்காக நாங்கள் சேகரிக்கிறோம்.'
                  : 'We collect your full name, phone number, residential town/village, and requested loan type to provide free consultation.'}
              </p>

              <h4 className="font-bold text-slate-900 text-base">
                {currentLang === 'ta' ? '2. தகவல்களை எவ்வாறு பயன்படுத்துகிறோம்' : '2. How Your Data is Handled'}
              </h4>
              <p>
                {currentLang === 'ta'
                  ? 'உங்கள் தகவல்கள் எக்காரணத்தைக் கொண்டும் மூன்றாம் தரப்பினருக்கோ அல்லது விளம்பர நிறுவனங்களுக்கோ விற்கப்பட மாட்டாது. உங்கள் அனுமதிக்குப் பின்னரே தகுதியான வங்கிகளுக்கு ஆவணங்கள் பகிர்வு செய்யப்படும்.'
                  : 'Your information is strictly used for loan eligibility assessment and personal consultation. We do not sell or rent personal information to external telemarketers.'}
              </p>

              <h4 className="font-bold text-slate-900 text-base">
                {currentLang === 'ta' ? '3. தொடர்பு' : '3. Contacting Us'}
              </h4>
              <p>
                {currentLang === 'ta'
                  ? 'தனியுரிமை தொடர்பான ஏதேனும் கேள்விகளுக்கு எங்களை +91 88705 33017 என்ற எண்ணில் நேரடியாக தொடர்பு கொள்ளலாம்.'
                  : 'If you have any questions about data privacy, you can reach out directly to V. Kennady Mahesh at +91 88705 33017.'}
              </p>
            </>
          ) : (
            <>
              <p className="font-semibold text-slate-900">
                {currentLang === 'ta'
                  ? 'ஜே பைனான்ஸ் பெஞ்ச் சேவைகளைப் பயன்படுத்துவதற்கான எளிய விதிமுறைகள்.'
                  : 'Terms of Use for accessing free loan guidance at J Finance Bench.'}
              </p>

              <h4 className="font-bold text-slate-900 text-base">
                {currentLang === 'ta' ? '1. இலவச வழிகாட்டுதல் மட்டுமே (Guidance Only)' : '1. Advisory & Guidance Only'}
              </h4>
              <p>
                {currentLang === 'ta'
                  ? 'ஜே பைனான்ஸ் பெஞ்ச் என்பது கடன் பெறுவதற்கான இலவச ஆலோசனை மற்றும் வழிகாட்டுதல் மையமாகும். நாங்கள் வங்கி அல்ல; நேரடியாக கடன் வழங்கும் நிதி நிறுவனமும் அல்ல.'
                  : 'J Finance Bench is an independent loan guidance and documentation facilitation centre. We are not a bank, NBFC, or direct lender.'}
              </p>

              <h4 className="font-bold text-slate-900 text-base">
                {currentLang === 'ta' ? '2. கடன் ஒப்புதல் மற்றும் வட்டி விகிதங்கள்' : '2. Loan Approvals & Interest Rates'}
              </h4>
              <p>
                {currentLang === 'ta'
                  ? 'கடன் ஒப்புதல், வட்டி விகிதம், தவணை காலம் மற்றும் அனுமதித் தொகை ஆகியவை சம்பந்தப்பட்ட வங்கிகள் மற்றும் நிதி நிறுவனங்களால் மட்டுமே அவர்களின் விதிமுறைகளுக்கு உட்பட்டு தீர்மானிக்கப்படும்.'
                  : 'All loan approvals, sanction limits, interest rates, and loan disbursals are strictly governed and decided by the respective banks or lending institutions in accordance with their internal credit policies.'}
              </p>

              <h4 className="font-bold text-slate-900 text-base">
                {currentLang === 'ta' ? '3. ₹0 ஆலோசனைக் கட்டணம்' : '3. Zero Consultation Charges'}
              </h4>
              <p>
                {currentLang === 'ta'
                  ? 'எங்கள் ஆலோசனை சேவைக்கு நாங்கள் எவ்வித கட்டணமும் வசூலிப்பதில்லை. கடன் பெறுபவர்களிடம் முன் பணமோ ஆலோசனைக் கட்டணமோ எப்போதும் கோரப்பட மாட்டாது.'
                  : 'Our advisory assistance is completely free of charge. We do not demand any upfront consultation or application fees from borrowers.'}
              </p>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-[#10275A] text-white font-semibold text-xs hover:bg-[#0A1938] transition-colors"
          >
            {currentLang === 'ta' ? 'மூடுக' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
}
