/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { 
  Smartphone, 
  CheckCircle2, 
  Wrench, 
  Headphones, 
  RefreshCw, 
  Cpu, 
  ArrowRight,
  Sparkles
} from 'lucide-react';

interface ServicesProps {
  onOpenTicket: (tab?: 'exchange' | 'repair' | 'inquiry') => void;
}

export default function Services({ onOpenTicket }: ServicesProps) {
  
  const mainServices = [
    {
      id: 'srv-smartphones',
      title: 'Smartphone Sales',
      desc: 'Latest smartphones from leading brands.',
      icon: <Smartphone className="h-6 w-6 text-blue-600" />,
      tabToGo: 'inquiry' as const,
      tagline: 'Brand New Showcase',
    },
    {
      id: 'srv-certified',
      title: 'Certified Devices',
      desc: 'Quality-tested devices for customers looking for value.',
      icon: <CheckCircle2 className="h-6 w-6 text-emerald-600" />,
      tabToGo: 'inquiry' as const,
      tagline: 'Pristine Guarantee',
    },
    {
      id: 'srv-repair',
      title: 'Mobile Repair',
      desc: 'Fast and reliable repair services.',
      icon: <Wrench className="h-6 w-6 text-amber-600" />,
      tabToGo: 'repair' as const,
      tagline: 'Express Lab Fixes',
    },
    {
      id: 'srv-accessories',
      title: 'Accessories',
      desc: 'Cases, chargers, cables, tempered glass, earbuds and more.',
      icon: <Headphones className="h-6 w-6 text-purple-600" />,
      tabToGo: 'inquiry' as const,
      tagline: 'Premium Companions',
    },
    {
      id: 'srv-exchange',
      title: 'Phone Exchange',
      desc: 'Upgrade your device with attractive exchange offers.',
      icon: <RefreshCw className="h-6 w-6 text-sky-600" />,
      tabToGo: 'exchange' as const,
      tagline: 'Instant Upgrade Worth',
    },
    {
      id: 'srv-software',
      title: 'Software Assistance',
      desc: 'Software updates, setup assistance and troubleshooting.',
      icon: <Cpu className="h-6 w-6 text-pink-600" />,
      tabToGo: 'inquiry' as const,
      tagline: 'Diagnostics & Systems',
    },
  ];

  return (
    <section id="services" className="relative z-10 bg-[#F1F5F9] py-16 sm:py-24 border-b border-slate-200/40 overflow-hidden">
      
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[20%] left-[10%] w-72 h-72 rounded-full bg-blue-500/[0.01] blur-[90px]" />
        <div className="absolute bottom-[20%] right-[10%] w-80 h-80 rounded-full bg-emerald-500/[0.01] blur-[100px]" />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        
        {/* Header Titles */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="text-[10px] uppercase font-mono tracking-widest text-[#2563eb] font-bold block mb-3 animate-pulse-slow">
              One-Stop Mobile Ecosystem
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
              Our Professional Services
            </h2>
            <p className="text-slate-500 text-sm sm:text-base mt-2 font-sans font-semibold">
              Discover why Pavitra Mobile is Gwalior’s premium technology retail partner. From flagship store handovers to precision micro-soldering labs.
            </p>
          </div>
          
          <button
            onClick={() => onOpenTicket('inquiry')}
            className="self-start md:self-auto inline-flex items-center gap-2 rounded-xl bg-blue-600 text-xs font-bold text-white px-5 py-3 hover:bg-blue-500 transition-all shadow-md shadow-blue-600/10 cursor-pointer"
          >
            <span>Ask Our Experts</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Dynamic Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mainServices.map((srv, idx) => (
            <motion.div
              key={srv.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              viewport={{ once: true }}
              className="group relative flex flex-col justify-between rounded-3xl bg-white border border-slate-200/60 w-full p-6 sm:p-8 hover:shadow-lg hover:border-slate-350 transition-all duration-300"
            >
              <div>
                {/* Header Icon Indicator */}
                <div className="flex items-center justify-between mb-5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-50 border border-slate-100 group-hover:bg-blue-50 group-hover:border-blue-100 transition-all duration-300">
                    {srv.icon}
                  </div>
                  <span className="text-[10px] font-mono font-bold tracking-wider text-slate-400 uppercase bg-slate-50 px-2 py-0.5 rounded-md">{srv.tagline}</span>
                </div>

                {/* Service Details */}
                <h3 className="font-display text-lg font-bold text-slate-900 tracking-tight mb-2 transition-colors group-hover:text-blue-600">
                  {srv.title}
                </h3>
                <p className="text-xs text-slate-500 font-semibold leading-relaxed font-sans mb-6">
                  {srv.desc}
                </p>
              </div>

              {/* Action trigger connecting directly to lead modal tab */}
              <button
                onClick={() => onOpenTicket(srv.tabToGo)}
                className="w-full flex items-center justify-center gap-2 py-3 text-xs font-bold text-slate-700 bg-slate-50 hover:bg-blue-50 hover:text-blue-600 border border-slate-150 rounded-xl transition-all mt-auto cursor-pointer"
              >
                <span>Learn More</span>
                <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
              </button>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
