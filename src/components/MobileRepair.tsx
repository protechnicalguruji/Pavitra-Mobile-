/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { 
  Smartphone, 
  Battery, 
  Zap, 
  Camera, 
  Volume2, 
  Power, 
  Cpu, 
  Wifi, 
  Droplet, 
  Gauge, 
  Clock, 
  ShieldCheck,
  CalendarDays
} from 'lucide-react';

interface MobileRepairProps {
  onOpenTicket: (tab?: 'exchange' | 'repair' | 'inquiry') => void;
}

export default function MobileRepair({ onOpenTicket }: MobileRepairProps) {
  const repairs = [
    {
      title: 'Screen Replacement',
      desc: 'Autoclave-laminated premium display swaps preserving original colors and 120Hz haptic feedback panels.',
      badge: 'Same Day',
      badgeColor: 'bg-emerald-50 text-emerald-600 border-emerald-100',
      icon: <Smartphone className="h-6 w-6 text-blue-600" />
    },
    {
      title: 'Battery Replacement',
      desc: 'OEM premium high-capacity batteries. Full diagnostic health check & charge cycle calibrations.',
      badge: 'Quick Service',
      badgeColor: 'bg-blue-50 text-blue-600 border-blue-105',
      icon: <Battery className="h-6 w-6 text-emerald-600" />
    },
    {
      title: 'Charging Port Repair',
      desc: 'Precision port micro-soldering solutions to restore lightning-fast charging & data synchronization.',
      badge: 'Quick Service',
      badgeColor: 'bg-blue-50 text-blue-600 border-blue-105',
      icon: <Zap className="h-6 w-6 text-amber-600" />
    },
    {
      title: 'Camera Repair',
      desc: 'Laser alignment and sensor diagnostics to recover broken camera glass and optical image stabilization stabilization.',
      badge: 'Professional Diagnostics',
      badgeColor: 'bg-purple-50 text-purple-600 border-purple-100',
      icon: <Camera className="h-6 w-6 text-purple-600" />
    },
    {
      title: 'Speaker & Mic Repair',
      desc: 'Hardware level diagnostics for crackling volume, blocked mics, or speaker node interruptions.',
      badge: 'Quick Service',
      badgeColor: 'bg-blue-50 text-blue-600 border-blue-105',
      icon: <Volume2 className="h-6 w-6 text-sky-600" />
    },
    {
      title: 'Power Button Repair',
      desc: 'Repair unstable, unresponsive physical buttons, and inner volume-rocker flex cables.',
      badge: 'Quick Service',
      badgeColor: 'bg-blue-50 text-blue-600 border-blue-105',
      icon: <Power className="h-6 w-6 text-red-500" />
    },
    {
      title: 'Software Issues',
      desc: 'Stuck boot loops, OS flashing, dynamic recovery, secure local back-ups and eSIM network setups.',
      badge: 'Professional Diagnostics',
      badgeColor: 'bg-purple-50 text-purple-600 border-purple-100',
      icon: <Cpu className="h-6 w-6 text-pink-600" />
    },
    {
      title: 'Network Problems',
      desc: 'Repair weakened internal antennas, Bluetooth/Wi-Fi modules, or hardware network nodes.',
      badge: 'Professional Diagnostics',
      badgeColor: 'bg-purple-50 text-purple-600 border-purple-100',
      icon: <Wifi className="h-6 w-6 text-indigo-600" />
    },
    {
      title: 'Water Damage Inspection',
      desc: 'In-depth chemical de-corrosion, complete vacuum moisture extraction, and logic board safety audits.',
      badge: 'Professional Diagnostics',
      badgeColor: 'bg-purple-50 text-purple-600 border-purple-100',
      icon: <Droplet className="h-6 w-6 text-teal-600" />
    },
    {
      title: 'Performance Optimization',
      desc: 'Comprehensive performance tuning, cache cleanups, thermal paste reapplications and memory audits.',
      badge: 'Quick Service',
      badgeColor: 'bg-blue-50 text-blue-600 border-blue-105',
      icon: <Gauge className="h-6 w-6 text-slate-600" />
    }
  ];

  return (
    <section id="repair-section" className="relative z-10 bg-white py-16 sm:py-24 border-b border-slate-200/60 overflow-hidden">
      
      {/* Aesthetic background lights */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[20%] right-[-5%] w-80 h-80 rounded-full bg-blue-100/30 blur-[100px]" />
        <div className="absolute bottom-[20%] left-[-5%] w-96 h-96 rounded-full bg-amber-50/30 blur-[130px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-bold tracking-wide uppercase mb-4 animate-pulse-slow">
            <Clock className="h-3.5 w-3.5" />
            GWALIOR’S MOST TRUSTED SMART LAB
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Professional Mobile Repair Services
          </h2>
          <p className="text-slate-500 text-sm sm:text-base mt-4 font-semibold max-w-2xl mx-auto">
            Our diagnostic laboratories feature dust-free chambers and microscope-guided soldering rails. All repairs are validated by standard trial tests.
          </p>
        </div>

        {/* 10 Professional Repair Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {repairs.map((r, idx) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              viewport={{ once: true }}
              className="group relative flex flex-col justify-between rounded-3xl bg-slate-50 border border-slate-205/60 p-6 sm:p-8 hover:bg-white hover:shadow-lg hover:border-slate-350 transition-all duration-300"
            >
              <div>
                {/* Icon & Time badge row */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white border border-slate-200 group-hover:bg-blue-50 group-hover:border-blue-100 transition-all duration-300">
                    {r.icon}
                  </div>
                  <span className={`text-[10px] uppercase font-mono font-bold tracking-wider px-2.5 py-1 rounded-lg border ${r.badgeColor}`}>
                    {r.badge}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-slate-900 tracking-tight mb-2 group-hover:text-blue-600 transition-colors">
                  {r.title}
                </h3>
                
                <p className="text-xs text-slate-500 font-semibold leading-relaxed font-sans">
                  {r.desc}
                </p>
              </div>

              {/* Live Status indicator */}
              <div className="mt-6 pt-4 border-t border-slate-100/80 flex items-center justify-between text-slate-400">
                <span className="text-[10px] font-semibold tracking-wider font-mono flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Engineers Ready
                </span>
                <span className="text-[10px] font-bold font-mono text-blue-600 uppercase">90-Day Warranty</span>
              </div>

            </motion.div>
          ))}
        </div>

        {/* CTA Banner at the bottom */}
        <div className="mt-12 rounded-3xl bg-slate-900 text-white p-8 sm:p-10 relative overflow-hidden shadow-xl shadow-slate-950/10">
          <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-blue-600/10 blur-[80px] pointer-events-none" />
          
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-xl">
              <span className="text-[10px] uppercase font-mono tracking-widest text-blue-400 font-bold block mb-2">INSTANT CLINICAL DIAGNOSTICS</span>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight">Need a professional diagnostic appraisal?</h3>
              <p className="text-slate-400 text-xs sm:text-sm mt-2">
                Bring your smartphone to our Lashkar or Phool Bagh workshop. Get a comprehensive diagnostic report compiled in 10 minutes flat, entirely free.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                onClick={() => onOpenTicket('repair')}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 text-xs sm:text-sm font-bold text-white px-6 py-4 hover:bg-blue-500 transition-all shadow-md shadow-blue-500/10 cursor-pointer"
              >
                <CalendarDays className="h-4 w-4" />
                Book Repair Specialist
              </button>
              <a
                href="https://wa.me/919425112345?text=Hello%20Pavitra%20Mobile,%20I%20need%20a%20repair%20quote%20for%20my%20mobile."
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs sm:text-sm font-bold text-white px-6 py-4 transition-all"
              >
                Inquire on WhatsApp
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
