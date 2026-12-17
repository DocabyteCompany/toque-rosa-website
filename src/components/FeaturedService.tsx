import React, { useEffect, useRef } from 'react';
import { Clock, Check, Sparkles, MessageCircle } from 'lucide-react';
import { featuredService, priceText, whatsappUrl, type Lang } from '@/data/services';

interface FeaturedServiceProps {
  currentLanguage: string;
}

// Servicio destacado en el inicio: Facial Toque Rosa, el tratamiento distintivo de la marca.
const FeaturedService: React.FC<FeaturedServiceProps> = ({ currentLanguage }) => {
  const lang = (currentLanguage === 'en' ? 'en' : 'es') as Lang;
  const s = featuredService;
  const cardRef = useRef<HTMLDivElement>(null);

  // Con el scroll, el borde ámbar recorre la tarjeta y queda un halo rosa.
  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.style.setProperty('--facial-glow', '1');
      el.style.setProperty('--facial-spread', '1');
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Empieza cuando la tarjeta entra por abajo; termina cuando su centro llega a media pantalla.
      const p = Math.min(1, Math.max(0, (vh * 0.9 - r.top) / (vh * 0.4 + r.height / 2)));
      const e = p * p * (3 - 2 * p);
      el.style.setProperty('--facial-spread', e.toFixed(3));
      el.style.setProperty('--facial-glow', Math.min(1, e * 1.5).toFixed(3));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  const t = {
    en: { eyebrow: 'Signature treatment', includes: 'Includes', book: 'Book via WhatsApp', note: 'Assessment required' },
    es: { eyebrow: 'Tratamiento distintivo', includes: 'Incluye', book: 'Agendar por WhatsApp', note: 'Requiere valoración' },
  }[lang];

  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={cardRef} className="relative">
        {/* Resplandor: el borde ámbar se extiende desde arriba a la izquierda y queda un halo rosa. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-[3px] rounded-[27px] p-[2px]"
          style={{
            opacity: 'var(--facial-glow, 0)',
            background:
              'conic-gradient(from calc(180deg - var(--facial-spread, 0) * 180deg) at 22% 0%, rgba(226, 158, 86, 0.95) calc(var(--facial-spread, 0) * 360deg), transparent 0)',
            WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
            WebkitMaskComposite: 'xor',
            mask: 'linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-3xl"
          style={{ opacity: 'var(--facial-glow, 0)', boxShadow: '0 0 0 1px rgba(233, 165, 165, 0.35), 0 18px 60px -10px rgba(233, 150, 160, 0.55)' }}
        />
        <div className="relative grid md:grid-cols-5 rounded-3xl overflow-hidden border border-punto-rosa-200 shadow-lg">
          <div className="md:col-span-2 bg-gradient-to-br from-punto-rosa-400 to-punto-rosa-600 text-white p-8 sm:p-10 flex flex-col justify-between gap-8">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-white/90">
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                {t.eyebrow}
              </span>
              <h2 className="mt-4 text-3xl sm:text-4xl font-serif leading-tight">{s.name[lang]}</h2>
            </div>
            <div className="flex items-end gap-4">
              <span className="text-4xl font-semibold tabular-nums">{priceText(s, lang)}</span>
              <span className="inline-flex items-center gap-1 text-sm text-white/90 pb-1.5">
                <Clock className="w-4 h-4" aria-hidden="true" />
                {s.duration[lang]}
              </span>
            </div>
          </div>

          <div className="md:col-span-3 bg-white p-8 sm:p-10">
            <p className="text-text-deep-600 leading-relaxed mb-6">{s.description[lang]}</p>
            <h3 className="text-sm font-semibold text-text-deep-800 mb-3">{t.includes}</h3>
            <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2 mb-8">
              {s.includes?.[lang].map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-text-deep-700">
                  <Check className="w-4 h-4 text-punto-rosa-500 mt-0.5 flex-shrink-0" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
              <a
                href={whatsappUrl(lang, s.name[lang])}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 text-white px-6 py-3 rounded-full font-medium shadow-lg hover:shadow-xl transition-shadow"
                style={{ backgroundColor: '#e399a3' }}
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                {t.book}
              </a>
              <span className="text-xs text-text-deep-500">{t.note}</span>
            </div>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedService;
