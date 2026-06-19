/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Sparkles, Phone, ArrowUpRight, Zap, RefreshCw, ShieldCheck, Smartphone } from 'lucide-react';

interface HeroProps {
  onScrollToInventory: () => void;
  onOpenTicket: (tab?: 'exchange' | 'repair' | 'inquiry') => void;
}

export default function Hero({ onScrollToInventory, onOpenTicket }: HeroProps) {
  return (
    <section 
      id="home" 
      className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-24 sm:mt-28 mb-6 py-6"
    >
      <div className="relative hero-gradient rounded-3xl p-6 sm:p-12 md:p-16 flex flex-col lg:flex-row overflow-hidden text-white shadow-2xl">
        {/* Immersive radial glows and abstract particles */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] rounded-full bg-blue-500/10 blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-indigo-500/10 blur-[100px]" />
          
          {/* Subtle retro matrix dots */}
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.03]" />
        </div>

        <div className="relative z-10 w-full lg:w-3/5 flex flex-col justify-center gap-6 text-center lg:text-left">
          
          {/* Trust badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex self-center lg:self-start items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-blue-300 text-xs font-bold tracking-wide uppercase"
          >
            <Sparkles className="h-3.5 w-3.5 animate-pulse text-blue-400" />
            <span>Gwalior’s Premium Tech Showroom</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-[1.1] mb-2"
          >
            Your Trusted <br />
            Mobile Store <br />
            in Gwalior
          </motion.h1>

          {/* Supporting Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-300 text-base sm:text-lg max-w-md mx-auto lg:mx-0 leading-relaxed font-light"
          >
            Discover premium smartphones, quality accessories, and expert same-day repairs—all under one roof.
          </motion.p>

          {/* Call to Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mt-2"
          >
            <button
              onClick={onScrollToInventory}
              className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white font-bold px-8 py-4 rounded-2xl shadow-xl shadow-blue-600/30 transition-all flex items-center justify-center gap-2 group cursor-pointer"
            >
              <span>Explore Products</span>
              <ArrowUpRight className="h-4.5 w-4.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <a
              href="tel:+919425112345"
              className="w-full sm:w-auto bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white font-bold px-8 py-4 rounded-2xl transition-all flex items-center justify-center gap-2.5"
            >
              <Phone className="h-4.5 w-4.5 text-blue-400" />
              <span>Call Store Desk</span>
            </a>
          </motion.div>

          {/* Quick Micro-services indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="grid grid-cols-3 gap-3 mt-8 pt-6 border-t border-white/10 max-w-md mx-auto lg:mx-0 text-left"
          >
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/10">
                <ShieldCheck className="h-4.5 w-4.5" />
              </div>
              <div>
                <span className="text-[11px] font-bold text-white block leading-tight">Certified Check</span>
                <span className="text-[9px] text-slate-450 block leading-tight mt-0.5">45-Point Audit</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/10">
                <Zap className="h-4.5 w-4.5" />
              </div>
              <div>
                <span className="text-[11px] font-bold text-white block leading-tight">Express Lab</span>
                <span className="text-[9px] text-slate-450 block leading-tight mt-0.5">Repair in 45 Min</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/10">
                <RefreshCw className="h-4.5 w-4.5" />
              </div>
              <div>
                <span className="text-[11px] font-bold text-white block leading-tight">Instant Swap</span>
                <span className="text-[9px] text-slate-450 block leading-tight mt-0.5">Top Valuation</span>
              </div>
            </div>
          </motion.div>

        </div>

          {/* Right Block - Luxury Device Showcase with Smooth Float Loops */}
          <div className="lg:col-span-5 relative h-[500px] md:h-[600px] flex items-center justify-center">
            
            {/* Dynamic Ambient Background Aura */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-blue-500/20 blur-[90px]" />

            {/* Background smartphone (Titanium Silver/Nothing Concept Glass) */}
            <motion.div
              animate={{
                y: [0, 8, 0],
                rotate: [-6, -4, -6],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute left-[5%] md:left-[10%] top-[10%] w-[210px] h-[430px] rounded-[36px] bg-[#0c0d10] border-4 border-zinc-700/65 shadow-2xl overflow-hidden pointer-events-none opacity-80"
            >
              {/* Internal abstract camera module elements of background device */}
              <div className="absolute inset-x-0 top-0 h-28 bg-[#111216] border-b border-zinc-800/55 p-4 flex flex-col justify-end">
                <div className="h-10 w-10 rounded-full bg-zinc-800/40 border border-zinc-700/30 flex items-center justify-center">
                  <div className="h-4.5 w-4.5 rounded-full bg-zinc-950 flex items-center justify-center">
                    <div className="h-2 w-2 rounded-full bg-blue-500" />
                  </div>
                </div>
              </div>
              <div className="absolute inset-0 top-28 bg-gradient-to-b from-[#111216] to-[#040405] p-5 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="h-3 w-2/3 rounded bg-zinc-800/50" />
                  <div className="space-y-2">
                    <div className="h-2 w-full rounded bg-zinc-800/30" />
                    <div className="h-2 w-5/6 rounded bg-zinc-800/30" />
                  </div>
                </div>
                {/* Tech logo representation */}
                <div className="border border-zinc-800/40 p-3 rounded-xl bg-zinc-950/40 text-[9px] font-mono text-zinc-500">
                  <span className="text-blue-500 font-bold block">PAVITRA LABS</span>
                  <span>Certified Grade Level S-017</span>
                </div>
              </div>
            </motion.div>

            {/* Foreground Smartphone mockup (Polished Obsidian Glass Screen) */}
            <motion.div
              animate={{
                y: [0, -12, 0],
                rotate: [4, 6, 4],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute right-[5%] md:right-[10%] top-[15%] w-[230px] h-[460px] rounded-[40px] bg-zinc-900 border-4 border-zinc-800 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] overflow-hidden flex flex-col"
            >
              {/* Dynamic screen speaker grid & Punch Hole Camera */}
              <div className="absolute top-2 left-1/2 -translate-x-1/2 w-28 h-5.5 rounded-full bg-black flex items-center justify-between px-3.5 z-30">
                <div className="h-1.5 w-1.5 rounded-full bg-blue-900 border border-blue-500/30 shrink-0" />
                <div className="h-1 w-8 rounded bg-zinc-800" />
              </div>

              {/* Operating System Interface Mock */}
              <div className="relative flex-1 bg-gradient-to-b from-[#0d1527] via-zinc-950 to-black p-5 flex flex-col justify-between text-white select-none">
                
                {/* Custom top bar info */}
                <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400 mt-2">
                  <span>9:41</span>
                  <div className="flex items-center gap-1">
                    <span>5G</span>
                    <div className="h-2.5 w-4 rounded-sm border border-zinc-400 p-[1px] flex items-center">
                      <div className="flex-1 h-full bg-blue-500 rounded-[1px]" />
                    </div>
                  </div>
                </div>

                {/* Clock & active widgets */}
                <div className="text-center mt-3">
                  <span className="text-[10px] uppercase tracking-widest text-[#2563eb] font-bold block">Pavitra Showroom</span>
                  <span className="font-display text-4xl font-light tracking-tight block text-white mt-1">15:30</span>
                  <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-[9px] text-blue-400 mt-2 font-mono">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    <span>Naya Bazar Desk Live</span>
                  </div>
                </div>

                {/* Simulated lock screen wallpaper focal graphic */}
                <div className="my-auto relative flex items-center justify-center">
                  <div className="absolute h-24 w-24 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 blur-xl opacity-30 animate-pulse" />
                  <Smartphone className="h-12 w-12 text-blue-500 relative z-10 drop-shadow-[0_0_15px_rgba(37,99,235,0.4)]" />
                </div>

                {/* Showroom Interactive OS elements */}
                <div className="space-y-2.5 mb-2">
                  <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] backdrop-blur-md">
                    <span className="text-[9px] text-[#2563eb] font-bold uppercase tracking-wider block">Today’s Top Exchange</span>
                    <span className="text-[11px] font-medium block mt-0.5">₹24,000 avg valuation*</span>
                  </div>

                  <div 
                    onClick={() => onOpenTicket('exchange')}
                    className="w-full text-center py-2 rounded-lg bg-blue-600 text-white font-bold text-[10px] tracking-wide uppercase transition-colors hover:bg-blue-500 cursor-pointer pointer-events-auto"
                  >
                    Check Cash Value
                  </div>
                </div>

              </div>
            </motion.div>

            {/* Glowing technology dust particle accents */}
            <div className="absolute top-[20%] right-[5%] h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(37,99,235,1)] animate-ping" />
            <div className="absolute bottom-[20%] left-[8%] h-1.5 w-1.5 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,1)]" />

          </div>

      </div>
    </section>
  );
}
