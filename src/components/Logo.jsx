import React from 'react';
import logoVideo from '../assets/logo.mp4';

export default function Logo({ className = "h-12", lightMode = false }) {
  return (
    <div
      className={`inline-flex items-center select-none overflow-hidden ${
        lightMode
          ? 'bg-white rounded-2xl px-2.5 py-1.5 shadow-md border border-white/20'
          : 'rounded-xl'
      }`}
    >
      <video
        src={logoVideo}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-label="J Finance Bench - Your Financial Guidance Centre"
        className={`w-auto object-contain block ${
          lightMode ? '' : 'mix-blend-multiply'
        } ${className}`}
      />
    </div>
  );
}
