import React, { useState } from 'react';
import { Clock, Calendar, Star, Sparkles } from 'lucide-react';
import { type Service, type Lang, priceText } from '@/data/services';

interface ServiceCardProps {
  service: Service;
  currentLanguage: string;
  onBookService: (service: Service) => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, currentLanguage, onBookService }) => {
  const lang = (currentLanguage === 'en' ? 'en' : 'es') as Lang;
  // Si la foto aún no existe o no carga, se muestra el panel de marca.
  const [imageFailed, setImageFailed] = useState(false);
  const labels = {
    en: { book: 'Book Now', benefits: 'Benefits' },
    es: { book: 'Agendar', benefits: 'Beneficios' },
  }[lang];

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-105 group border border-neutral-warm-200 h-full flex flex-col min-h-[500px] m-0.5">
      <div className="relative overflow-hidden">
        {service.image && !imageFailed ? (
          <img
            src={service.image}
            onError={() => setImageFailed(true)}
            loading="lazy"
            alt={service.name[lang]}
            className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          // Sin foto propia todavía: panel de marca en lugar de una imagen genérica.
          <div className="w-full h-56 bg-gradient-to-br from-punto-rosa-100 via-punto-rosa-50 to-spa-soft-50 flex items-center justify-center">
            <Sparkles className="w-12 h-12 text-punto-rosa-400" aria-hidden="true" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-punto-rosa-900/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute top-4 right-4 bg-punto-rosa-500 text-white px-3 py-1 rounded-full text-sm font-medium shadow-lg">
          {priceText(service, lang)}
        </div>
        <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm text-text-deep-800 px-3 py-1 rounded-full text-xs font-medium">
          <Clock className="w-3 h-3 inline mr-1" />
          {service.duration[lang]}
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-lg font-semibold text-text-deep-800 mb-2 line-clamp-2">
            {service.name[lang]}
          </h3>

          <p className="text-text-deep-600 text-sm mb-4 line-clamp-4">
            {service.description[lang]}
          </p>

          <div className="mb-4">
            <h4 className="text-xs font-medium text-text-deep-700 mb-2 flex items-center">
              <Star className="w-3 h-3 mr-1 text-punto-rosa-500" />
              {labels.benefits}:
            </h4>
            <ul className="text-xs text-text-deep-600 space-y-1">
              {service.benefits[lang].slice(0, 2).map((benefit) => (
                <li key={benefit} className="flex items-start">
                  <span className="w-1 h-1 bg-punto-rosa-400 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <button
          onClick={() => onBookService(service)}
          className="w-full text-white px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-200 flex items-center justify-center shadow-lg hover:shadow-xl transform hover:scale-105"
          style={{ backgroundColor: '#e399a3' }}
        >
          <Calendar className="w-4 h-4 mr-2" />
          {labels.book}
        </button>
      </div>
    </div>
  );
};

export default ServiceCard;
