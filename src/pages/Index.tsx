import React, { useState, useEffect } from 'react';
import Navigation from '../components/Navigation';
import HeroScroll from '../components/HeroScroll';
import ServicesCarousel from '../components/ServicesCarousel';
import TestimonialsSection from '../components/TestimonialsSection';
import CTASection from '../components/CTASection';
import TherapeuticPointsSection from '../components/TherapeuticPointsSection';
import AboutSection from '../components/AboutSection';
import InstagramGallery from '../components/InstagramGallery';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';
import FeaturedService from '../components/FeaturedService';
import WhatsAppButton from '../components/WhatsAppButton';
import { services, whatsappUrl, type Service } from '../data/services';

const Index = () => {
  const [currentLanguage, setCurrentLanguage] = useState('es');
  const [activeSection, setActiveSection] = useState('home');
  const [isNavigating, setIsNavigating] = useState(false);

  const handleLanguageChange = (language: string) => {
    setCurrentLanguage(language);
  };

  const handleManualNavigation = (section: string) => {
    setIsNavigating(true);
    setActiveSection(section);
    
    // Resetear el flag después de un tiempo para permitir scroll automático
    setTimeout(() => {
      setIsNavigating(false);
    }, 1000);
  };

  const handleBookService = (service?: Service) => {
    const lang = currentLanguage === 'en' ? 'en' : 'es';
    window.open(whatsappUrl(lang, service?.name[lang]), '_blank', 'noopener,noreferrer');
  };

  // Smooth scroll to sections
  useEffect(() => {
    const handleScroll = () => {
      // No cambiar la sección activa si el usuario está navegando manualmente
      if (isNavigating) return;
      
      const sections = ['home', 'services', 'testimonials', 'cta', 'pressure-points', 'about', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current && current !== activeSection) {
        setActiveSection(current);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeSection, isNavigating]);

  return (
    <div className="min-h-screen bg-white">
      <Navigation
        currentLanguage={currentLanguage}
        onLanguageChange={handleLanguageChange}
        activeSection={activeSection}
        onSectionChange={handleManualNavigation}
      />

      <main>
        <section id="home">
          <HeroScroll currentLanguage={currentLanguage} onBook={() => handleBookService()} />
        </section>

        <FeaturedService currentLanguage={currentLanguage} />

        <section id="services">
          <ServicesCarousel 
            currentLanguage={currentLanguage}
            onBookService={handleBookService}
            services={services}
          />
        </section>

        <section id="testimonials">
          <TestimonialsSection currentLanguage={currentLanguage} />
        </section>

        <section id="cta">
          <CTASection 
            currentLanguage={currentLanguage}
            onBookService={handleBookService}
          />
        </section>

        <TherapeuticPointsSection currentLanguage={currentLanguage} />

        <section id="about">
          <AboutSection currentLanguage={currentLanguage} />
        </section>

        <InstagramGallery currentLanguage={currentLanguage} />

        <ContactSection currentLanguage={currentLanguage} />
      </main>

      <Footer currentLanguage={currentLanguage} />

      <WhatsAppButton currentLanguage={currentLanguage} />
    </div>
  );
};

export default Index;
