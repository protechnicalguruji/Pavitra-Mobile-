/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Smartphone, Menu, X, Phone, MessageCircle, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  onOpenTicket: (tab?: 'exchange' | 'repair' | 'inquiry') => void;
}

export default function Header({ onOpenTicket }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Basic section spy
      const sections = ['home', 'about', 'smartphones', 'services', 'accessories', 'repair', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'smartphones', label: 'Smartphones' },
    { id: 'services', label: 'Services' },
    { id: 'accessories', label: 'Accessories' },
    { id: 'repair', label: 'Repair' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (sectionId: string) => {
    setIsMobileMenuOpen(false);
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

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-350 ${
          isScrolled
            ? 'glass border-b border-slate-200/50 py-4 shadow-sm'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* Logo */}
            <button 
              onClick={() => handleNavClick('home')} 
              className="group flex items-center gap-2.5 text-left focus:outline-none"
            >
              <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white shadow-md transition-transform duration-300 group-hover:scale-105">
                <Smartphone className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-blue-500 border-2 border-slate-900 animate-pulse" />
              </div>
              <div>
                <span className="font-display text-lg font-extrabold tracking-tight text-slate-900 block">
                  PAVITRA <span className="text-blue-600">MOBILE</span>
                </span>
                <span className="text-[10px] font-mono text-slate-500 tracking-wider block -mt-1 leading-none font-bold">GWALIOR’S PREMIER</span>
              </div>
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1 bg-slate-100/60 p-1.5 rounded-full border border-slate-200/50 backdrop-blur-md">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-250 cursor-pointer ${
                    activeSection === item.id
                      ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/10'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Action Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href="tel:+919425112345"
                className="flex items-center gap-2 rounded-full border border-slate-200 text-xs text-slate-700 font-bold px-4 py-2 hover:bg-slate-100 hover:text-slate-950 transition-all bg-white shadow-xs"
              >
                <Phone className="h-3.5 w-3.5 text-slate-500" />
                <span>Call Store</span>
              </a>
              <button
                onClick={() => onOpenTicket('exchange')}
                className="group flex items-center gap-1.5 rounded-full bg-slate-900 hover:bg-slate-800 text-xs font-bold text-white px-5 py-2.5 transition-all shadow-md shadow-slate-900/10"
              >
                <span>WhatsApp Us</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-350 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>

            {/* Mobile Contact Toggle & Hamburger */}
            <div className="flex items-center gap-2 lg:hidden">
              <a 
                href="https://wa.me/919425112345"
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-650 hover:bg-emerald-600 hover:text-white transition-all"
              >
                <MessageCircle className="h-4.5 w-4.5" />
              </a>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
              >
                {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Mobile Drawer (AnimatePresence) */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-[72px] z-30 bg-white/95 backdrop-blur-2xl lg:hidden border-t border-slate-200"
          >
            <div className="p-6 space-y-6">
              <div className="flex flex-col gap-1">
                {menuItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`flex items-center justify-between w-full py-3.5 px-4 rounded-xl text-left font-semibold transition-all ${
                      activeSection === item.id
                        ? 'bg-blue-50 text-blue-650 border-l-4 border-blue-500 pl-3'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-4 w-4 opacity-40" />
                  </button>
                ))}
              </div>

              <div className="pt-6 border-t border-slate-200 space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href="tel:+919425112345"
                    className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 text-sm font-bold text-slate-700 py-3 hover:bg-slate-50 bg-white shadow-xs"
                  >
                    <Phone className="h-4 w-4 text-slate-500" />
                    <span>Call Store</span>
                  </a>
                  <a
                    href="https://wa.me/919425112345"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 text-sm font-bold text-white py-3 hover:bg-emerald-500 shadow-md shadow-emerald-600/10"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp</span>
                  </a>
                </div>
                
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenTicket('exchange');
                  }}
                  className="w-full rounded-xl bg-slate-900 text-white font-bold text-center py-3.5 shadow-md shadow-slate-900/10 hover:bg-slate-800"
                >
                  Request Showroom Upgrade Rate
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
