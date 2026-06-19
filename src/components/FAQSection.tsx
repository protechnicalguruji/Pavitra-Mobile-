/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, HelpCircle, MessageSquare } from 'lucide-react';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      q: 'Do you sell new smartphones?',
      a: 'Yes, absolutely! Pavitra Mobile supplies 100% brand-new smartphones from all leading brands including Apple, Samsung, OnePlus, Nothing, Google, and Motorola, backed by official brand warranty cards and GST-compliant invoices.'
    },
    {
      q: 'Do you also have certified devices?',
      a: 'Yes. We also offer carefully quality-checked certified devices. Every certified smartphone we transfer undergoes a strict 45-point hardware and software diagnostic checklist to guarantee zero performance compromises.'
    },
    {
      q: 'Can I exchange my old phone?',
      a: 'Yes! Bring your previous iOS or Android device to our Lashkar or Phool Bagh showroom. Our technicians will run a transparent physical valuation instantly and deduct the cashback value directly from your showroom checkout invoice.'
    },
    {
      q: 'Do you repair all major brands?',
      a: 'Yes. Our specialized micro-repair laboratories diagnose and repair screen cracks, battery degradation, charging ports, water damage components, and motherboard soldier loops for Apple, Samsung, OnePlus, Xiaomi, and other top-tier brands.'
    },
    {
      q: 'Do you sell accessories?',
      a: 'Yes, we curate custom hi-fi accessory product categories in-store. This includes drop-resistant covers, 9H tempered glass screen filters, GaN fast-chargers, magnetic cables, wireless power banks, earphones, and smartwatches.'
    },
    {
      q: 'Can I contact you on WhatsApp?',
      a: 'Of course! We maintain an instant WhatsApp desk open 7 days a week for immediate questions, reserving stock, scheduling diagnostics, or tracking your device repair ticket status.'
    },
    {
      q: 'How long do most repairs take?',
      a: 'Common hardware procedures—like brand-new battery replacements, glass lamination, or power-port fixes—take between 30 to 90 minutes physically. More advanced troubleshooting might take up to a business day.'
    },
    {
      q: 'Do you provide guidance before purchase?',
      a: 'Yes, genuinely. We believe in customer relationship transparency. Our certified consultants will study your budget, model interests, and daily workflow to match you with your dream mobile solution.'
    }
  ];

  const handleToggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="relative z-10 bg-[#F1F5F9] py-16 sm:py-24 border-b border-slate-200/60 overflow-hidden">
      
      {/* Visual background lights */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[20%] left-[-10%] w-[350px] h-[350px] bg-blue-100/10 blur-[90px] rounded-full" />
        <div className="absolute bottom-[20%] right-[-10%] w-[380px] h-[380px] bg-purple-100/10 blur-[100px] rounded-full" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-bold tracking-wide uppercase mb-4 animate-pulse-slow">
            <HelpCircle className="h-3.5 w-3.5" />
            FREQUENTLY ASKED CONCERNS
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Common Help FAQ
          </h2>
          <p className="text-slate-500 text-sm sm:text-base mt-4 font-semibold max-w-xl mx-auto">
            Got queries about warranties, diagnostic timescales, or stock reservations? Browse our complete FAQ panel below.
          </p>
        </div>

        {/* Accordions Holding Questions */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div 
                key={idx}
                className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden transition-all duration-300"
              >
                <button
                  type="button"
                  onClick={() => handleToggle(idx)}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 font-display font-bold text-slate-800 hover:text-blue-600 cursor-pointer focus:outline-none transition-colors"
                >
                  <span className="text-sm sm:text-base">{faq.q}</span>
                  <ChevronDown 
                    className={`h-5 w-5 text-slate-400 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-blue-600' : ''}`} 
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                    >
                      <div className="p-5 sm:p-6 pt-0 border-t border-slate-100 text-slate-505 text-xs sm:text-sm leading-relaxed font-sans font-semibold">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Dynamic Support Callout card */}
        <div className="mt-12 text-center">
          <p className="text-xs sm:text-sm text-slate-500 font-semibold mb-4">
            Cannot find your answer here? Our digital frontdesk is active 7 days a week.
          </p>
          <a
            href="https://wa.me/919425112345?text=Hello%20Pavitra%20Mobile,%20I%20have%20a%20question%20regarding%20devices."
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-white px-5 py-3.5 transition-all shadow-md shadow-emerald-600/10"
          >
            <MessageSquare className="h-4 w-4" />
            Chat Instantly on WhatsApp
          </a>
        </div>

      </div>
    </section>
  );
}
