/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import Header from './components/Header';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import FeaturedBrands from './components/FeaturedBrands';
import Products from './components/Products';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import LeadModal from './components/LeadModal';

// Part 3 components
import GallerySection from './components/GallerySection';
import NewsletterSection from './components/NewsletterSection';
import FloatingActions from './components/FloatingActions';

// Part 2 components
import AboutUs from './components/AboutUs';
import MobileRepair from './components/MobileRepair';
import AccessoriesSection from './components/AccessoriesSection';
import PhoneExchange from './components/PhoneExchange';
import PremiumExperience from './components/PremiumExperience';
import FAQSection from './components/FAQSection';
import FutureScalabilityHub from './components/FutureScalabilityHub';

export default function App() {
  const [isTicketOpen, setIsTicketOpen] = useState(false);
  const [ticketTab, setTicketTab] = useState<'exchange' | 'repair' | 'inquiry'>('exchange');

  const openTicket = (tab?: 'exchange' | 'repair' | 'inquiry') => {
    if (tab) {
      setTicketTab(tab);
    }
    setIsTicketOpen(true);
  };

  const closeTicket = () => {
    setIsTicketOpen(false);
  };

  const scrollToInventory = () => {
    const el = document.getElementById('smartphones');
    if (el) {
      const offset = 80;
      const elementPosition = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#F1F5F9] text-slate-900 font-sans selection:bg-blue-600 selection:text-white">
      {/* 1. Transparent to solid on-scroll sticky Header */}
      <Header onOpenTicket={openTicket} />

      {/* 2. Premium high-contrast full-screen Hero with interactive phone lock screens */}
      <Hero 
        onScrollToInventory={scrollToInventory} 
        onOpenTicket={openTicket} 
      />

      {/* 3. Sliding authorized product brands loop banner */}
      <FeaturedBrands />

      {/* 4. Scrolling statistics counter widgets */}
      <TrustBar />

      {/* 5. About Pavitra Mobile & Our Mission Values */}
      <AboutUs />

      {/* 6. Live showroom smartphone listings & specs filtering */}
      <Products onOpenTicket={openTicket} />

      {/* 7. Modular services core panel */}
      <Services onOpenTicket={openTicket} />

      {/* 8. Modern Why Customers Trust Us panel */}
      <WhyChooseUs />

      {/* 9. Specialized professional repairs laboratory catalog */}
      <MobileRepair onOpenTicket={openTicket} />

      {/* 10. Curated Hi-Fi companion accessories catalog */}
      <AccessoriesSection onOpenTicket={openTicket} />

      {/* 11. Smartphone trade worth and timeline steps */}
      <PhoneExchange onOpenTicket={openTicket} />

      {/* 12. Premium experience bento lifestyle layout */}
      <PremiumExperience />

      {/* 12b. Premium masonry-style showroom & repair gallery */}
      <GallerySection />

      {/* 12c. Interactive Solutions Desk, EMI Calculator & AI Assistant */}
      <FutureScalabilityHub />

      {/* 13. Verified customer voice reports */}
      <Testimonials />

      {/* 14. Modern slide accordion FAQs */}
      <FAQSection />

      {/* 15. Dual branch coordinates grid */}
      <ContactSection onOpenTicket={openTicket} />

      {/* 15b. Premium newsletter subscription updates desk */}
      <NewsletterSection />

      {/* 16. Sleek bottom sitemap footer */}
      <Footer />

      {/* 16b. Floating quick triggers & scroll helpers */}
      <FloatingActions />

      {/* 17. Live diagnostics reservation & upgrade evaluation modal */}
      <LeadModal 
        isOpen={isTicketOpen} 
        onClose={closeTicket} 
        initialTab={ticketTab} 
      />

      {/* Vercel Speed Insights */}
      <SpeedInsights />
    </div>
  );
}
