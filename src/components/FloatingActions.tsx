/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { MessageSquare, Phone, ArrowUp, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function FloatingActions() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const handleDial = () => {
    window.open('tel:+919425112345', '_self');
  };

  const handleWhatsApp = () => {
    const text = 'Hello Pavitra Mobile, I want to inquire about smartphones and premium services.';
    window.open(`https://wa.me/919425112345?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-center gap-3 select-none pointer-events-auto">
      
      {/* WhatsApp Floating trigger */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleWhatsApp}
        className="h-12 w-12 rounded-full bg-emerald-600 border border-emerald-500 text-white flex items-center justify-center shadow-lg hover:bg-emerald-500 cursor-pointer focus:outline-none transition-all"
        title="Chat on WhatsApp"
      >
        <MessageSquare className="h-5.5 w-5.5" />
      </motion.button>

      {/* Call Now Floating Trigger */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleDial}
        className="h-12 w-12 rounded-full bg-blue-600 border border-blue-500 text-white flex items-center justify-center shadow-lg hover:bg-blue-500 cursor-pointer focus:outline-none transition-all"
        title="Call Support Desk"
      >
        <Phone className="h-5 w-5" />
      </motion.button>

      {/* Back to Top Scroll Icon Trigger */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            key="scroll-top-btn"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            type="button"
            onClick={scrollToTop}
            className="h-11 w-11 rounded-full bg-slate-900 hover:bg-slate-800 text-white border border-slate-800 flex items-center justify-center shadow-md cursor-pointer focus:outline-none transition-colors"
            title="Back to Top"
          >
            <ArrowUp className="h-4.5 w-4.5" />
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
}
