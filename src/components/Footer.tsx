/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Smartphone, Phone, Mail, MapPin, Clock, ArrowUp, Instagram, Facebook, Globe, Sparkles } from 'lucide-react';
import { STORES } from '../data';

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const handleNavClick = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth',
      });
    }
  };

  const brands = [
    'Apple', 'Samsung', 'OnePlus', 'Nothing', 'Google Pixel', 'Xiaomi'
  ];

  return (
    <footer className="relative z-10 bg-slate-950 text-slate-400 border-t border-slate-900 pt-16 pb-12 overflow-hidden font-sans">
      
      {/* Background ambient light */}
      <div className="absolute inset-x-0 bottom-0 h-64 bg-radial from-blue-900/10 to-transparent pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        
        {/* UPPER ROW: Multi-Column Sitemap Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-900">
          
          {/* Col 1: Brand & Logo */}
          <div className="col-span-2 lg:col-span-4 space-y-5">
            <button 
              onClick={handleScrollToTop}
              className="flex items-center gap-2 text-left focus:outline-none cursor-pointer"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/10">
                <Smartphone className="h-5.5 w-5.5" />
              </div>
              <div>
                <span className="font-display text-lg font-black tracking-tight text-white block">
                  PAVITRA <span className="text-blue-500">MOBILE</span>
                </span>
                <span className="text-[9px] font-mono font-bold text-slate-500 tracking-widest block uppercase -mt-0.5">GWALIOR OUTLETS</span>
              </div>
            </button>

            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-sm font-semibold">
              Gwalior's premium benchmark for elite smartphones, certified hardware diagnostics, high-cash trade value matrices, and same-hour autoclave glass lamination.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a 
                href="https://instagram.com/pavitramobiles" 
                target="_blank" 
                rel="noreferrer"
                className="h-8 w-8 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 flex items-center justify-center transition-all"
                title="Instagram Link"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a 
                href="https://facebook.com/pavitra_mobiles" 
                target="_blank" 
                rel="noreferrer"
                className="h-8 w-8 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 flex items-center justify-center transition-all"
                title="Facebook Link"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a 
                href="https://threads.net/@pavitra_mobiles" 
                target="_blank" 
                rel="noreferrer"
                className="h-8 w-8 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 flex items-center justify-center transition-all"
                title="Threads Link"
              >
                <Globe className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="col-span-1 lg:col-span-2 space-y-4">
            <h4 className="font-display text-xs font-bold uppercase tracking-widest text-slate-300">Quick Links</h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={() => handleNavClick('home')} className="hover:text-white transition-colors cursor-pointer font-semibold">
                  Home Overview
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('about')} className="hover:text-white transition-colors cursor-pointer font-semibold">
                  About Our Team
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('smartphones')} className="hover:text-white transition-colors cursor-pointer font-semibold">
                  Smartphones Showroom
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('accessories')} className="hover:text-white transition-colors cursor-pointer font-semibold">
                  Accessories Vault
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('contact')} className="hover:text-white transition-colors cursor-pointer font-semibold font-bold text-blue-400">
                  Sitemap List
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Services */}
          <div className="col-span-1 lg:col-span-2 space-y-4">
            <h4 className="font-display text-xs font-bold uppercase tracking-widest text-slate-300">Our Services</h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={() => handleNavClick('services')} className="hover:text-white transition-colors cursor-pointer font-semibold">
                  Smartphone Sales
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('services')} className="hover:text-white transition-colors cursor-pointer font-semibold">
                  Smart Diagnostics
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('exchange')} className="hover:text-white transition-colors cursor-pointer font-semibold">
                  Instant Exchange
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('accessories')} className="hover:text-white transition-colors cursor-pointer font-semibold">
                  Premium Companions
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('services')} className="hover:text-white transition-colors cursor-pointer font-semibold">
                  Software Support
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Brands */}
          <div className="col-span-1 lg:col-span-2 space-y-4">
            <h4 className="font-display text-xs font-bold uppercase tracking-widest text-slate-300">Partner Brands</h4>
            <ul className="space-y-2.5 text-xs font-semibold">
              {brands.map((brand) => (
                <li key={brand}>
                  <button 
                    onClick={() => handleNavClick('smartphones')} 
                    className="hover:text-white transition-colors text-slate-400"
                  >
                    {brand}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 5: Contact Info / Coordinates */}
          <div className="col-span-1 lg:col-span-2 space-y-4">
            <h4 className="font-display text-xs font-bold uppercase tracking-widest text-slate-300">Office Desk</h4>
            <div className="space-y-3.5 text-xs">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-slate-500 shrink-0 mt-0.5" />
                <span className="leading-snug">Topi Bazar, Lashkar, Gwalior</span>
              </div>
              
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-slate-500 shrink-0" />
                <a href="tel:+919425112345" className="hover:text-white transition-colors font-mono font-bold">+91 94251 12345</a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-slate-500 shrink-0" />
                <a href="mailto:support@pavitramobiles.com" className="hover:text-white transition-colors">support@pavitra.com</a>
              </div>
            </div>
          </div>

        </div>

        {/* MIDDLE ROW: Business Hours Grid Summary */}
        <div className="py-8 border-b border-slate-900 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
          {STORES.map((st) => (
            <div key={st.id} className="space-y-1.5 font-sans">
              <span className="text-[10px] font-mono font-bold tracking-wider text-slate-500 uppercase block">🕒 BUSINESS HOURS</span>
              <span className="text-white text-xs font-extrabold block">{st.name}</span>
              <span className="text-slate-450 text-[11px] font-semibold leading-normal block">{st.address}</span>
              <span className="text-emerald-500 text-xs font-bold font-mono tracking-wide flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {st.timings}
              </span>
            </div>
          ))}
          
          <div className="sm:col-span-2 lg:col-span-2 space-y-1.5 leading-relaxed bg-slate-900/40 p-4 rounded-xl border border-slate-900">
            <span className="text-[10px] font-mono font-bold text-blue-400 uppercase tracking-widest block">CUSTOMER NOTICE</span>
            <p className="text-[11px] text-slate-400 font-semibold font-sans">
              Both modern showroom nodes coordinate inventories synchronously. If you request a flagship model or clinical micro-solution, we block local coordinates on your behalf 7 days a week.
            </p>
          </div>
        </div>

        {/* BOTTOM ROW: Copyright, Guidelines Policies, & Signature credits */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-[11px] text-slate-500 font-semibold font-sans">
          
          <div className="space-y-1.5 text-center md:text-left">
            <div>
              <span>© {new Date().getFullYear()} Pavitra Mobile Showroom Gwalior. All Rights Reserved.</span>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-3">
              <a href="#privacy" onClick={(e) => { e.preventDefault(); alert('Pavitra Mobile Privacy Policy:\n\nWe store your repair and inquiry coordinates securely. We share zero personal indexes with third parties.'); }} className="hover:text-white transition-colors">Privacy Policy</a>
              <span>•</span>
              <a href="#terms" onClick={(e) => { e.preventDefault(); alert('Pavitra Mobile Showroom Guidelines:\n\nAll pre-owned trade evaluations are governed by hardware audit integrity scans.'); }} className="hover:text-white transition-colors">Terms & Conditions</a>
              <span>•</span>
              <a href="#sitemap" onClick={(e) => { e.preventDefault(); handleNavClick('contact'); }} className="hover:text-white transition-colors">Sitemap</a>
            </div>
          </div>

          <div className="flex flex-col items-center md:items-end gap-2 shrink-0">
            <button
              onClick={handleScrollToTop}
              className="group flex items-center gap-1.5 text-slate-500 hover:text-white hover:bg-slate-900 px-3 py-1.5 rounded-lg border border-transparent hover:border-slate-800 transition-all focus:outline-none cursor-pointer"
            >
              <span>Back to Top Navigation</span>
              <ArrowUp className="h-3 w-3 transition-transform group-hover:-translate-y-0.5" />
            </button>
            <span className="text-slate-600">
              Designed with ❤️ for <span className="text-white font-extrabold font-display">Pavitra Mobile</span>
            </span>
          </div>

        </div>

      </div>
    </footer>
  );
}
