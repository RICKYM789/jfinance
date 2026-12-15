import React from 'react';
import logoVideo from '../assets/logo.mp4';

export default function Logo({ className = "h-12", lightMode = false, showWordmark = true }) {
  return (
    <div
      className={`inline-flex items-center gap-2.5 select-none ${
        lightMode
          ? 'bg-white rounded-2xl px-3 py-1.5 shadow-md border border-white/20'
          : ''
      }`}
    >
      <video
        src={logoVideo}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-label="J Finance Bench Logo"
        className={`w-auto object-contain block ${
          lightMode ? '' : 'mix-blend-multiply'
        } ${className}`}
      />
      {showWordmark && (
        <div className="flex flex-col leading-tight">
          <span className="text-xs sm:text-base font-black tracking-tight text-[#0B132B] whitespace-nowrap">
            <span className="text-[#064ED0]">J</span> Finance <span className="text-[#22BF08]">Bench</span>
          </span>
          <span className="hidden sm:block text-[10px] font-bold uppercase tracking-wider text-slate-500">
            Financial Consulting Agency
          </span>
        </div>
      )}
    </div>
  );
}
