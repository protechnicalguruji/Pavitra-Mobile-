/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface PavitraLogoProps {
  className?: string; // Sizing and placement classes
  variant?: 'light' | 'dark' | 'color'; // Theme of the text inside the logo
  showSlogan?: boolean; // Whether to display Gwalior's premier subtext
  sloganText?: string; // Custom subtext (e.g. GWALIOR'S PREMIER)
}

export default function PavitraLogo({
  className = "h-11 w-auto",
  variant = "dark",
  showSlogan = false,
  sloganText = "GWALIOR'S PREMIER",
}: PavitraLogoProps) {
  // SVG Text color based on the variant
  const textColor = variant === "light" ? "#0f172a" : "#ffffff"; // Slate-900 for light background, White for dark backgrounds
  const sloganColor = variant === "light" ? "text-slate-500" : "text-slate-400";

  return (
    <div className={`flex items-center gap-3 select-none ${showSlogan ? '' : 'inline-flex'}`}>
      <svg
        viewBox="0 0 320 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${className} shrink-0`}
        aria-label="Pavitra Mobile Logo"
      >
        {/* Left Earcup of Headphones (Vibrant Cyan) */}
        <rect 
          x="34" 
          y="136" 
          width="36" 
          height="82" 
          rx="18" 
          fill="#00FFFF" 
          className="animate-pulse-slow"
        />

        {/* Right Earcup of Headphones (Vibrant Cyan) */}
        <rect 
          x="250" 
          y="136" 
          width="36" 
          height="82" 
          rx="18" 
          fill="#00FFFF" 
        />

        {/* Headphone Band Arch connecting top of earcups */}
        <path
          d="M 52,144 A 108,108 0 0,1 268,144"
          fill="none"
          stroke="#00FFFF"
          strokeWidth="16"
          strokeLinecap="round"
        />

        {/* Brand Text inside the headphone frame */}
        <text
          x="160"
          y="162"
          textAnchor="middle"
          fill={textColor}
          fontSize="33"
          fontWeight="800"
          letterSpacing="-0.03em"
          style={{ fontFamily: '"Space Grotesk", "Outfit", "Inter", sans-serif' }}
        >
          Pavitra
        </text>

        <text
          x="160"
          y="200"
          textAnchor="middle"
          fill={textColor}
          fontSize="33"
          fontWeight="800"
          letterSpacing="-0.03em"
          style={{ fontFamily: '"Space Grotesk", "Outfit", "Inter", sans-serif' }}
        >
          Mobile
        </text>
      </svg>

      {showSlogan && (
        <div className="flex flex-col justify-center leading-none">
          <span className={`font-display text-base font-extrabold tracking-tight ${variant === 'light' ? 'text-slate-900' : 'text-white'} leading-tight`}>
            PAVITRA <span className="text-cyan-400">MOBILE</span>
          </span>
          <span className={`text-[9px] font-mono tracking-widest ${sloganColor} uppercase font-bold mt-0.5`}>
            {sloganText}
          </span>
        </div>
      )}
    </div>
  );
}
