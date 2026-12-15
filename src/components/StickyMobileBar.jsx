import React from 'react';
import { Phone, MessageCircle, FileText } from 'lucide-react';

export default function StickyMobileBar({ t, onOpenEnquiry }) {
  const whatsappUrl = "https://wa.me/918870533017?text=" + encodeURIComponent("Hello J Finance Bench, I need free loan guidance.");

  return (
    <div className="fixed bottom-3 left-4 right-4 z-50 md:hidden animate-fade-in">
      <div className="bg-slate-900/90 backdrop-blur-xl border border-white/10 rounded-2xl p-2 shadow-2xl flex items-center justify-between gap-2">
        {/* WhatsApp Button */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-[#22BF08] hover:bg-emerald-600 text-white font-bold text-xs shadow-sm transition-transform active:scale-95"
        >
          <MessageCircle className="w-4 h-4 fill-current" />
          <span>{t.stickyMobile.whatsapp}</span>
        </a>

        {/* Direct Call Button */}
        <a
          href="tel:+918870533017"
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-[#EFBA24] hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-sm transition-transform active:scale-95"
        >
          <Phone className="w-4 h-4 fill-current" />
          <span>{t.stickyMobile.call}</span>
        </a>

        {/* Quick Enquiry Opener */}
        <button
          type="button"
          onClick={() => onOpenEnquiry()}
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-[#064ED0] hover:bg-blue-700 text-white font-bold text-xs shadow-sm transition-transform active:scale-95 cursor-pointer"
        >
          <FileText className="w-4 h-4" />
          <span>{t.stickyMobile.apply}</span>
        </button>
      </div>
    </div>
  );
}
