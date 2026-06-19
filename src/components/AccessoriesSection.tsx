/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ShoppingBag, Star, Sparkles, ArrowUpRight } from 'lucide-react';

interface AccessoriesSectionProps {
  onOpenTicket: (tab?: 'exchange' | 'repair' | 'inquiry') => void;
}

export default function AccessoriesSection({ onOpenTicket }: AccessoriesSectionProps) {
  const categories = [
    {
      title: 'Premium Covers',
      description: 'Ultra-thin, drop-tested protective armored sleeves and liquid silicone cases.',
      image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&q=80&w=600&h=450',
      tag: 'Best Protection'
    },
    {
      title: 'Tempered Glass',
      description: '9H hardness scratch-resistant shatterproof glass, bubble-free alignment.',
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=600&h=450',
      tag: 'Zero Scratches'
    },
    {
      title: 'Chargers',
      description: 'High-wattage Gallium Nitride (GaN) fast-charging adapter blocks.',
      image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&q=80&w=600&h=450',
      tag: 'Power Delivery'
    },
    {
      title: 'Fast Charging Cables',
      description: 'Nylon braided high-speed USB-C to USB-C and Lightning connectivity ropes.',
      image: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?auto=format&fit=crop&q=80&w=600&h=450',
      tag: 'Durability Wired'
    },
    {
      title: 'Wireless Chargers',
      description: 'Sleek magnetic desktop docks and Qi2-certified hover charging pads.',
      image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&q=80&w=600&h=450',
      tag: 'Tangle-Free'
    },
    {
      title: 'Power Banks',
      description: 'High capacity portable battery companions featuring digital power displays.',
      image: 'https://images.unsplash.com/photo-1609592424109-dd773e3bc24e?auto=format&fit=crop&q=80&w=600&h=450',
      tag: 'Travel Essential'
    },
    {
      title: 'Earphones',
      description: 'Noise-cancelling high-fidelity wireless buds paired with pristine microphones.',
      image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=600&h=450',
      tag: 'Hi-Fi Audio'
    },
    {
      title: 'Bluetooth Speakers',
      description: 'Waterproof portable stereo boxes delivering extreme thumping deep-bass output.',
      image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&q=80&w=600&h=450',
      tag: 'Extreme Thump'
    },
    {
      title: 'Smartwatches',
      description: 'Fitness tracking AMOLED wearables monitoring heart-rate and notifications.',
      image: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&q=80&w=600&h=450',
      tag: 'Dual-Frequency GPS'
    },
    {
      title: 'Mobile Holders',
      description: 'Anti-slip mechanical car mounts and adjustable streaming aluminum desk tripods.',
      image: 'https://images.unsplash.com/photo-1586105251261-72a756497a11?auto=format&fit=crop&q=80&w=600&h=450',
      tag: 'Highly Adjustable'
    }
  ];

  return (
    <section id="accessories" className="relative z-10 bg-[#F1F5F9] py-16 sm:py-24 border-b border-slate-200/40 overflow-hidden">
      
      {/* Soft color highlights */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-[10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-purple-100/30 blur-[150px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-50 border border-purple-100 text-purple-600 text-xs font-bold tracking-wide uppercase mb-4 animate-pulse-slow">
            <ShoppingBag className="h-3.5 w-3.5" />
            HI-FI COMPANIONS BAR
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Premium Accessories Section
          </h2>
          <p className="text-slate-500 text-sm sm:text-base mt-4 font-semibold max-w-2xl mx-auto">
            Complement your luxury flagship smartphone. We source exclusively authentic, drop-tested covers, certified power grids, and immersive wireless audio spares.
          </p>
        </div>

        {/* 10 Category Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, delay: (idx % 5) * 0.05 }}
              viewport={{ once: true }}
              className="group relative h-[340px] rounded-3xl overflow-hidden border border-slate-200/60 bg-white shadow-sm flex flex-col justify-end p-5 hover:border-slate-350 hover:shadow-md transition-all duration-300"
            >
              {/* Background Large Image */}
              <div className="absolute inset-0 z-0 overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out brightness-[0.8] group-hover:brightness-[0.7]"
                />
                {/* Overlay gradient mask */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
              </div>

              {/* Tag Accent */}
              <div className="absolute top-4 left-4 z-10">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-white/90 backdrop-blur-xs text-[9px] font-bold text-slate-900 border border-white/20 select-none shadow-xs uppercase font-mono">
                  <Star className="h-2 w-2 fill-purple-600 text-purple-600" />
                  {cat.tag}
                </span>
              </div>

              {/* Text Wording Content */}
              <div className="relative z-10 text-white min-h-[140px] flex flex-col justify-end">
                <h3 className="font-display text-lg font-extrabold tracking-tight leading-tight mb-1">
                  {cat.title}
                </h3>
                <p className="text-[11px] text-slate-300 line-clamp-2 leading-relaxed mb-4 font-sans font-medium">
                  {cat.description}
                </p>

                {/* Styled CTA button */}
                <button
                  onClick={() => onOpenTicket('inquiry')}
                  className="w-full inline-flex items-center justify-between px-3 py-2.5 rounded-xl bg-white/10 hover:bg-white text-[11px] font-bold text-white hover:text-slate-950 transition-all duration-200 border border-white/10 shadow-xs cursor-pointer"
                >
                  <span>Inquire Availability</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60 group-hover:opacity-100 group-hover:scale-110 duration-200" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
