/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BRANDS } from '../data';
import { ShieldAlert } from 'lucide-react';

export default function FeaturedBrands() {
  // Duplicate list to achieve continuous seamless loop wrapping
  const extendedBrands = [...BRANDS, ...BRANDS, ...BRANDS];

  return (
    <section className="relative z-10 bg-[#F1F5F9] py-8 overflow-hidden border-b border-slate-200/40 select-none">
      
      {/* Absolute Side masks for high contrast fade fade-out look */}
      <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-[#F1F5F9] via-[#F1F5F9]/40 to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-[#F1F5F9] via-[#F1F5F9]/40 to-transparent z-10 pointer-events-none" />

      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 mb-4">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-blue-600 animate-pulse" />
          <h4 className="text-[10px] font-mono tracking-widest uppercase text-slate-500 font-bold">
            AUTHORIZED SELECTIONS & SUPPORT
          </h4>
        </div>
      </div>

      {/* Infinite scrolling viewport container */}
      <div className="relative flex w-full overflow-x-hidden">
        <div className="flex gap-4 sm:gap-6 py-2 shrink-0 animate-infinite-scroll-left hover:[animation-play-state:paused] cursor-grab active:cursor-grabbing">
          {extendedBrands.map((brand, idx) => (
            <div
              key={`${brand}-${idx}`}
              className="flex items-center gap-2.5 px-6 sm:px-8 py-3 rounded-2xl bg-white border border-slate-200/60 shadow-xs transition-all hover:bg-slate-50 hover:border-slate-300"
            >
              <div className="h-2 w-2 rounded-full bg-blue-500" />
              <span className="font-display text-sm sm:text-base font-bold text-slate-800 tracking-tight whitespace-nowrap">
                {brand}
              </span>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
