/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { RefreshCw, ArrowRight, Smartphone, Eye, Scale, Coins } from 'lucide-react';

interface PhoneExchangeProps {
  onOpenTicket: (tab?: 'exchange' | 'repair' | 'inquiry') => void;
}

export default function PhoneExchange({ onOpenTicket }: PhoneExchangeProps) {
  const steps = [
    {
      no: '01',
      title: 'Bring Your Device',
      desc: 'Bring your current smartphone to either of our Gwalior flagship stores.',
      icon: <Smartphone className="h-6 w-6 text-blue-600" />
    },
    {
      no: '02',
      title: 'Quick Inspection',
      desc: 'Our technicians execute a transparent 45-point diagnostic hardware evaluation.',
      icon: <Eye className="h-6 w-6 text-emerald-600" />
    },
    {
      no: '03',
      title: 'Instant Valuation',
      desc: 'Get an immediate, high-value appraisal backed by honest market pricing.',
      icon: <Scale className="h-6 w-6 text-purple-600" />
    },
    {
      no: '04',
      title: 'Upgrade Your Phone',
      desc: 'Apply the currency value directly to discount your new smartphone showroom purchase.',
      icon: <Coins className="h-6 w-6 text-sky-600" />
    }
  ];

  return (
    <section id="exchange" className="relative z-10 bg-white py-16 sm:py-24 border-b border-slate-200/60 overflow-hidden">
      
      {/* Background radial ambient lights */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[30%] left-[5%] w-80 h-80 rounded-full bg-blue-100/20 blur-[100px]" />
        <div className="absolute bottom-[20%] right-[5%] w-96 h-96 rounded-full bg-emerald-100/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        
        {/* Split Grid Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16 sm:mb-20">
          
          {/* Left Column Content */}
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-105 text-blue-600 text-xs font-bold tracking-wide uppercase animate-pulse-slow">
              <RefreshCw className="h-3.5 w-3.5" />
              TOP CASH VALUE ASSURED
            </span>
            
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Upgrade with Confidence
            </h2>
            
            <p className="text-slate-550 text-base sm:text-lg leading-relaxed font-semibold">
              Trade in your current smartphone and get the best possible value toward your next device. Our exchange process is simple, transparent, and hassle-free.
            </p>

            <div className="pt-2 flex flex-wrap gap-4">
              <button
                onClick={() => onOpenTicket('exchange')}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs sm:text-sm font-bold text-white px-6 py-4 transition-all shadow-md shadow-blue-500/10 cursor-pointer"
              >
                <span>Get Exchange Quote</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Right Column Custom Spec box */}
          <div className="lg:col-span-6">
            <div className="relative rounded-3xl border border-slate-200 bg-slate-50/50 p-6 sm:p-8 hover:shadow-md transition-all duration-300">
              <h4 className="text-[10px] uppercase tracking-wider font-mono font-bold text-slate-400 mb-4 block">WHY OUR EXCHANGE SOCKS</h4>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-800 text-xs font-extrabold">✓</div>
                  <div>
                    <span className="font-bold text-sm text-slate-900 block">Best Trade Value in Madhya Pradesh</span>
                    <span className="text-xs text-slate-500 font-semibold block leading-relaxed">Our valuation engines are continuously refreshed, outmatching standard marketplace quotes easily.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-800 text-xs font-extrabold">✓</div>
                  <div>
                    <span className="font-bold text-sm text-slate-900 block">Zero Hassle Diagnostics</span>
                    <span className="text-xs text-slate-500 font-semibold block leading-relaxed">No 3-day wait cycles. Bring any functioning iOS or Android device, and complete checks in under 10 minutes.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-800 text-xs font-extrabold">✓</div>
                  <div>
                    <span className="font-bold text-sm text-slate-900 block">Safe Data Wiping Process</span>
                    <span className="text-xs text-slate-500 font-semibold block leading-relaxed">We assist in factory resetting pre-owned devices live to ensure personal security protocol compliance.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Horizontal Process Steps timeline */}
        <div className="border-t border-slate-105 pt-16">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <span className="text-[10px] uppercase font-mono tracking-widest text-[#2563eb] font-bold block mb-3">CONVERSION BLUEPRINT</span>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Four Step Exchange Journey</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {/* Draw connecting lines across steps in desktop mode */}
            <div className="hidden md:block absolute top-[44px] left-[15%] right-[15%] h-[1.5px] bg-slate-200/80 z-0" />

            {steps.map((st, idx) => (
              <motion.div
                key={st.no}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                viewport={{ once: true }}
                className="group relative z-10 flex flex-col items-center md:items-start text-center md:text-left"
              >
                {/* Visual Circle Holder */}
                <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-white border border-slate-200 shadow-sm group-hover:border-blue-300 group-hover:shadow-md transition-all duration-300 mb-6">
                  {st.icon}
                  {/* Step No Badge */}
                  <span className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center rounded-full bg-slate-900 text-white text-[9px] font-mono font-bold">
                    {st.no}
                  </span>
                </div>

                <h4 className="font-display text-md font-bold text-slate-900 tracking-tight mb-2.5">
                  {st.title}
                </h4>
                
                <p className="text-xs text-slate-500 font-semibold leading-relaxed font-sans max-w-xs">
                  {st.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
