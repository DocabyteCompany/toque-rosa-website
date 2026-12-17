import React from 'react';
import { whatsappUrl, type Lang } from '@/data/services';

interface WhatsAppButtonProps {
  currentLanguage: string;
}

// Botón flotante que reemplaza al chatbot: abre WhatsApp con el mensaje de cita ya escrito.
const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({ currentLanguage }) => {
  const lang = (currentLanguage === 'en' ? 'en' : 'es') as Lang;
  const label = lang === 'es' ? 'Agenda por WhatsApp' : 'Book on WhatsApp';

  return (
    <a
      href={whatsappUrl(lang)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="fixed z-50 right-4 sm:right-6 flex items-center gap-2 rounded-full bg-[#25D366] text-white shadow-lg hover:shadow-xl hover:bg-[#1ebe5b] transition-colors pl-3 pr-3 sm:pr-5 py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#25D366]"
      style={{ bottom: 'max(1rem, env(safe-area-inset-bottom))' }}
    >
      <svg viewBox="0 0 32 32" className="w-7 h-7 flex-shrink-0" fill="currentColor" aria-hidden="true">
        <path d="M16.004 3C8.82 3 3.004 8.817 3.004 16c0 2.29.6 4.528 1.738 6.5L3 29l6.68-1.752A12.94 12.94 0 0 0 16.004 29C23.186 29 29 23.183 29 16S23.186 3 16.004 3Zm0 23.636c-2.02 0-3.998-.543-5.72-1.57l-.41-.244-3.964 1.04 1.058-3.865-.267-.397A10.6 10.6 0 0 1 5.37 16c0-5.864 4.771-10.636 10.634-10.636 5.862 0 10.63 4.772 10.63 10.636 0 5.864-4.768 10.636-10.63 10.636Zm5.83-7.966c-.32-.16-1.89-.932-2.183-1.04-.293-.106-.506-.16-.72.16-.212.32-.826 1.04-1.013 1.253-.186.213-.373.24-.693.08-.32-.16-1.35-.498-2.572-1.588-.95-.848-1.592-1.896-1.779-2.216-.186-.32-.02-.493.14-.652.144-.143.32-.373.48-.56.16-.186.213-.32.32-.533.106-.213.053-.4-.027-.56-.08-.16-.72-1.734-.986-2.374-.26-.623-.523-.539-.72-.549l-.613-.01c-.213 0-.56.08-.853.4-.293.32-1.12 1.093-1.12 2.667 0 1.573 1.146 3.093 1.306 3.306.16.213 2.256 3.444 5.466 4.83.764.33 1.36.527 1.825.674.767.244 1.465.21 2.017.127.615-.092 1.89-.772 2.157-1.518.266-.746.266-1.386.186-1.519-.08-.133-.293-.213-.613-.373Z" />
      </svg>
      <span className="hidden sm:inline text-sm font-semibold">{label}</span>
    </a>
  );
};

export default WhatsAppButton;
