
import React from 'react';
import { Instagram, Facebook, Phone, MapPin, MessageCircle } from 'lucide-react';
import { PHONE_DISPLAY, WHATSAPP_NUMBER, whatsappUrl } from '@/data/services';

interface FooterProps {
  currentLanguage: string;
}

const Footer: React.FC<FooterProps> = ({ currentLanguage }) => {
  const content = {
    en: {
      tagline: 'Your wellness space in Cocoyoc',
      quickLinks: 'Quick Links',
      support: 'Book',
      connect: 'Connect',
      newsletter: 'Newsletter',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
      contact: 'Contact Us',
      about: 'About',
      faq: 'FAQ',
      appointments: 'Appointments',
      services: 'Services',
      soundToggle: 'Toggle ambient sounds',
      copyright: 'Toque Rosa Beauty & Wellness. All rights reserved.',
      links: {
        home: 'Home',
        services: 'Services',
        booking: 'Book Now',
        blog: 'Blog',
        about: 'About'
      }
    },
    es: {
      tagline: 'Tu espacio de bienestar en Cocoyoc',
      quickLinks: 'Enlaces Rápidos',
      support: 'Agenda',
      connect: 'Conectar',
      newsletter: 'Boletín',
      privacy: 'Política de Privacidad',
      terms: 'Términos de Servicio',
      contact: 'Contáctame',
      about: 'Sobre Mí',
      faq: 'FAQ',
      appointments: 'Citas',
      services: 'Servicios',
      soundToggle: 'Alternar sonidos ambientales',
      copyright: 'Toque Rosa Beauty & Wellness. Todos los derechos reservados.',
      links: {
        home: 'Inicio',
        services: 'Servicios',
        booking: 'Reservar',
        blog: 'Blog',
        about: 'Sobre Mí'
      }
    }
  };

  const t = content[currentLanguage as keyof typeof content] ?? content.es;
  const lang = currentLanguage === 'en' ? 'en' : 'es';
  const quickLinks = [
    { href: '#home', label: t.links.home },
    { href: '#services', label: t.links.services },
    { href: '#testimonials', label: lang === 'es' ? 'Testimonios' : 'Testimonials' },
    { href: '#therapeutic-points', label: lang === 'es' ? 'Puntos Terapéuticos' : 'Therapeutic Points' },
    { href: '#about', label: t.about },
    { href: '#contact', label: t.contact },
  ];

  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-white to-neutral-warm-50 text-text-deep-700 border-t border-punto-rosa-100">
      {/* Luces suaves de fondo: le dan algo que difuminar al vidrio de los botones */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -left-20 h-80 w-80 rounded-full bg-punto-rosa-200/50 blur-3xl" />
        <div className="absolute top-1/3 right-[-6rem] h-96 w-96 rounded-full bg-[#f3d3b4]/45 blur-3xl" />
        <div className="absolute bottom-[-8rem] left-1/3 h-80 w-80 rounded-full bg-punto-rosa-100/70 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Marca */}
          <div className="lg:col-span-2">
            <img src="/imgs/nuevo_logo_toque.webp" alt="Toque Rosa Beauty & Wellness" className="h-28 sm:h-36 w-auto mb-3 -ml-3" />
            <p className="font-serif text-xl text-text-deep-800">Toque Rosa Beauty &amp; Wellness</p>
            <p className="mt-2 text-text-deep-600 mb-6 max-w-md">{t.tagline}</p>
            <div className="flex items-center gap-3">
              <a
                href="https://www.instagram.com/masajes_toque_rosa/"
                target="_blank"
                rel="noopener noreferrer"
                className="glass-rosa grid h-12 w-12 place-items-center rounded-2xl"
                aria-label={lang === 'es' ? 'Seguir en Instagram' : 'Follow on Instagram'}
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://www.facebook.com/CentraldeEnfermeria.93?mibextid=wwXIfr&rdid=LXFIXAlXmJ7gbhhb&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1CUeKS2d8y%2F%3Fmibextid%3DwwXIfr#"
                target="_blank"
                rel="noopener noreferrer"
                className="glass-rosa grid h-12 w-12 place-items-center rounded-2xl"
                aria-label={lang === 'es' ? 'Seguir en Facebook' : 'Follow on Facebook'}
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href={whatsappUrl(lang)}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-rosa grid h-12 w-12 place-items-center rounded-2xl"
                aria-label={lang === 'es' ? 'Escribir por WhatsApp' : 'Message on WhatsApp'}
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Enlaces rápidos */}
          <nav aria-label={t.quickLinks}>
            <h3 className="font-serif text-lg text-text-deep-800 mb-4">{t.quickLinks}</h3>
            <ul className="space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-text-deep-600 hover:text-punto-rosa-600 transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Agenda */}
          <div>
            <h3 className="font-serif text-lg text-text-deep-800 mb-4">{t.support}</h3>
            <ul className="space-y-3 text-text-deep-600">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-punto-rosa-500" aria-hidden="true" />
                <a href={`tel:+${WHATSAPP_NUMBER}`} className="hover:text-punto-rosa-600 transition-colors">{PHONE_DISPLAY}</a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-punto-rosa-500" aria-hidden="true" />
                Cocoyoc
              </li>
            </ul>
            <a
              href={whatsappUrl(lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-rosa mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              {lang === 'es' ? 'Agendar cita' : 'Book an appointment'}
            </a>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-punto-rosa-100 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-text-deep-500">
          <p>© {new Date().getFullYear()} {t.copyright}</p>
          <div className="flex items-center gap-6">
            <a href="/privacy" className="hover:text-punto-rosa-600 transition-colors">{t.privacy}</a>
            <a href="/terms" className="hover:text-punto-rosa-600 transition-colors">{t.terms}</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
