import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from './ui/carousel';
import ServiceCard from './ServiceCard';
import { Info } from 'lucide-react';
import { cn } from '@/lib/utils';
import { categories, type Lang, type Service, type ServiceCategory } from '@/data/services';

interface ServicesCarouselProps {
  currentLanguage: string;
  onBookService: (service: Service) => void;
  services: Service[];
}

const ServicesCarousel: React.FC<ServicesCarouselProps> = ({ currentLanguage, onBookService, services }) => {
  const lang = (currentLanguage === 'en' ? 'en' : 'es') as Lang;
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('massage');

  const content = {
    en: {
      title: 'Our Services',
      subtitle: 'Massages, facials, body treatments and nursing care, designed for your well-being',
      cabinNote:
        'Published prices are for in-clinic services. Home service prices vary with the treatment and distance, and we always confirm the cost before booking.',
    },
    es: {
      title: 'Nuestros Servicios',
      subtitle: 'Masajes, faciales, tratamientos corporales y enfermería, pensados para tu bienestar',
      cabinNote:
        'Los precios publicados son en cabina. El servicio a domicilio varía según el tratamiento y la distancia, y siempre se informa el costo antes de confirmar.',
    },
  }[lang];

  const visible = services.filter((s) => s.category === activeCategory);

  useEffect(() => {
    if (!api) return;
    const onSelect = () => setCurrent(api.selectedScrollSnap());
    api.on('select', onSelect);
    return () => {
      api.off('select', onSelect);
    };
  }, [api]);

  const tablistRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Partial<Record<ServiceCategory, HTMLButtonElement | null>>>({});
  const pillRef = useRef<HTMLDivElement>(null);

  // Rectángulo de una pestaña relativo a la lista.
  const rectOf = (id: ServiceCategory) => {
    const list = tablistRef.current;
    const tab = tabRefs.current[id];
    if (!list || !tab) return null;
    const l = list.getBoundingClientRect();
    const t = tab.getBoundingClientRect();
    return { x: t.left - l.left, y: t.top - l.top, w: t.width, h: t.height };
  };

  // La píldora rosa se coloca bajo la pestaña activa (y se reacomoda si cambia el tamaño).
  useLayoutEffect(() => {
    const list = tablistRef.current;
    const pill = pillRef.current;
    if (!list || !pill) return;
    // No interrumpe el flujo en curso; solo lo corta si la lista cambia de tamaño.
    const place = (cancel: boolean) => {
      const r = rectOf(activeCategory);
      if (!r) return;
      if (cancel) pill.getAnimations().forEach((a) => a.cancel());
      Object.assign(pill.style, { left: `${r.x}px`, top: `${r.y}px`, width: `${r.w}px`, height: `${r.h}px`, opacity: '1' });
    };
    place(false);
    let size = `${list.offsetWidth}x${list.offsetHeight}`;
    const ro = new ResizeObserver(() => {
      const next = `${list.offsetWidth}x${list.offsetHeight}`;
      if (next === size) return;
      size = next;
      place(true);
    });
    ro.observe(list);
    return () => ro.disconnect();
  }, [activeCategory]);

  // El color pasa de una pestaña a otra como un líquido (efecto "goo"): el relleno de la pestaña
  // vieja se recoge hacia el lado de la nueva, sale como una gota unida por un hilo delgado, la gota
  // viaja y entra en la pestaña nueva, el hilo se corta y el color llena la pestaña nueva.
  // Las formas se dibujan en una capa con un filtro SVG que funde las orillas entre sí.
  const gooRef = useRef<HTMLDivElement>(null);
  const flowTo = (from: ServiceCategory, to: ServiceCategory) => {
    const pill = pillRef.current;
    const goo = gooRef.current;
    const A = rectOf(from);
    const B = rectOf(to);
    if (!pill || !goo || !A || !B || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    goo.getAnimations({ subtree: true }).forEach((x) => x.cancel());
    goo.replaceChildren();

    const h = Math.min(A.h, B.h);
    const ca = { x: A.x + A.w / 2, y: A.y + A.h / 2 };
    const cb = { x: B.x + B.w / 2, y: B.y + B.h / 2 };
    // Punto de cada pestaña del lado que mira a la otra (dentro de la píldora, a media altura si es posible).
    const edge = (r: typeof A, toward: { x: number; y: number }) => {
      const sameRow = Math.abs(toward.y - (r.y + r.h / 2)) < r.h;
      if (sameRow) return { x: toward.x > r.x + r.w / 2 ? r.x + r.w - h / 2 : r.x + h / 2, y: r.y + r.h / 2 };
      const x = Math.min(r.x + r.w - h / 2, Math.max(r.x + h / 2, toward.x));
      return { x, y: r.y + r.h / 2 };
    };
    const pa = edge(A, cb);
    const pb = edge(B, ca);
    const dx = pb.x - pa.x;
    const dy = pb.y - pa.y;
    const dist = Math.hypot(dx, dy);
    const angle = (Math.atan2(dy, dx) * 180) / Math.PI;

    const DUR = 900;
    const make = () => {
      const el = document.createElement('div');
      el.className = 'absolute left-0 top-0 rounded-full bg-punto-rosa-500';
      goo.appendChild(el);
      return el;
    };
    const rect = (x: number, y: number, w: number, hh: number) => ({ transform: `translate(${x}px, ${y}px)`, width: `${w}px`, height: `${hh}px` });
    const circle = (c: { x: number; y: number }, d: number) => rect(c.x - d / 2, c.y - d / 2, d, d);
    const run = (el: HTMLElement, frames: Keyframe[]) =>
      el.animate(frames, { duration: DUR, fill: 'forwards', easing: 'linear' });
    const inOut = 'cubic-bezier(0.45, 0, 0.25, 1)';

    // Relleno de la pestaña vieja: se recoge hacia su orilla y desaparece en la gota.
    run(make(), [
      { ...rect(A.x, A.y, A.w, A.h), easing: inOut },
      { ...circle(pa, h), offset: 0.3 },
      { ...circle(pa, h * 1.15), offset: 0.55, easing: inOut },
      { ...circle(pa, 0), offset: 0.8 },
      circle(pa, 0),
    ]);
    // Gota viajera: sale de la orilla de la vieja y llega a la orilla de la nueva.
    run(make(), [
      { ...circle(pa, 0) },
      { ...circle(pa, h * 0.9), offset: 0.22, easing: inOut },
      { ...circle(pb, h * 1.15), offset: 0.6, easing: inOut },
      { ...circle(pb, h), offset: 0.78 },
      circle(pb, h),
    ]);
    // Hilo entre las dos: se estira con la gota, se adelgaza y luego se recoge hacia la nueva.
    const thread = make();
    thread.style.transformOrigin = '0 50%';
    const line = (start: number, len: number, thick: number) => ({
      transform: `translate(${pa.x}px, ${pa.y}px) rotate(${angle}deg) translate(${start}px, -50%)`,
      width: `${Math.max(0, len)}px`,
      height: `${thick}px`,
    });
    run(thread, [
      line(0, 0, h * 0.5),
      { ...line(0, 0, h * 0.5), offset: 0.22, easing: inOut },
      { ...line(0, dist, h * 0.32), offset: 0.6, easing: inOut },
      { ...line(dist, 0, h * 0.2), offset: 0.82 },
      line(dist, 0, 0),
    ]);
    // Relleno de la pestaña nueva: la gota se abre hasta llenarla.
    run(make(), [
      circle(pb, 0),
      { ...circle(pb, 0), offset: 0.62, easing: inOut },
      rect(B.x, B.y, B.w, B.h),
    ]);

    // La píldora fija se esconde mientras fluye y reaparece ya en su lugar.
    Object.assign(pill.style, { left: `${B.x}px`, top: `${B.y}px`, width: `${B.w}px`, height: `${B.h}px` });
    pill.animate([{ opacity: 0 }, { opacity: 0, offset: 0.97 }, { opacity: 1 }], { duration: DUR });
    // Al terminar (si no empezó otro cambio), se limpia la capa líquida.
    const anims = goo.getAnimations({ subtree: true });
    Promise.all(anims.map((x) => x.finished)).then(
      () => goo.getAnimations({ subtree: true }).every((x) => anims.includes(x)) && goo.replaceChildren(),
      () => {}
    );
  };

  const selectCategory = (id: ServiceCategory) => {
    if (id !== activeCategory) flowTo(activeCategory, id);
    setActiveCategory(id);
    setCurrent(0);
  };

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-r from-white to-spa-soft-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-10">
          <div className="w-16 sm:w-24 h-1 bg-gradient-to-r from-punto-rosa-400 to-spa-green-400 mx-auto mb-4 sm:mb-6 rounded-full"></div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-text-deep-800 mb-3 sm:mb-4">
            {content.title}
          </h2>
          <p className="text-lg sm:text-xl text-text-deep-600 max-w-3xl mx-auto px-2 sm:px-0">
            {content.subtitle}
          </p>
        </div>

        {/* Categorías */}
        <div
          ref={tablistRef}
          role="tablist"
          aria-label={lang === 'es' ? 'Categorías de servicios' : 'Service categories'}
          className="relative flex flex-wrap justify-center gap-2 sm:gap-3 mb-4 sm:mb-6"
        >
          {/* Color de la pestaña activa: una sola píldora que fluye entre pestañas */}
          {/* Capa líquida (solo durante el cambio) */}
          <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
            <filter id="tabs-goo">
              <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
              <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -10" />
            </filter>
          </svg>
          <div ref={gooRef} aria-hidden="true" className="absolute inset-0 pointer-events-none" style={{ filter: 'url(#tabs-goo)' }} />
          <div
            ref={pillRef}
            aria-hidden="true"
            className="absolute rounded-full bg-punto-rosa-500 shadow-[0_6px_18px_-6px_rgba(227,153,163,0.8)] pointer-events-none"
            style={{ opacity: 0 }}
          />
          {categories.map((cat) => {
            const isActive = cat.id === activeCategory;
            return (
              <button
                key={cat.id}
                ref={(el) => (tabRefs.current[cat.id] = el)}
                role="tab"
                aria-selected={isActive}
                onClick={() => selectCategory(cat.id)}
                className={cn(
                  'relative px-4 py-2 rounded-full text-sm font-medium border transition-colors',
                  isActive
                    ? 'border-transparent text-white duration-150 delay-[780ms]'
                    : 'border-punto-rosa-200 text-text-deep-700 hover:border-punto-rosa-400 duration-150'
                )}
              >
                {cat.name[lang]}
              </button>
            );
          })}
        </div>

        {/* Carrusel de la categoría activa */}
        <div className="relative px-2 sm:px-8 md:px-16 mb-6 sm:mb-8">
          <Carousel
            key={activeCategory}
            setApi={setApi}
            opts={{ align: 'start', loop: visible.length > 3 }}
            className="w-full"
          >
            <CarouselContent className="-ml-1 sm:-ml-2 md:-ml-4 py-4 sm:py-8">
              {visible.map((service, index) => (
                <CarouselItem key={service.id} className="pl-1 basis-full sm:basis-1/2 lg:basis-1/3">
                  <div className="animate-fade-in h-full p-1 sm:p-2 transform-gpu" style={{ animationDelay: `${index * 0.1}s` }}>
                    <ServiceCard service={service} currentLanguage={currentLanguage} onBookService={onBookService} />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            {visible.length > 1 && (
              <>
                <CarouselPrevious className="bg-white border-punto-rosa-300 text-punto-rosa-600 hover:bg-punto-rosa-50 hover:text-punto-rosa-700 -left-2 sm:-left-8 md:-left-16 w-8 h-8 sm:w-10 sm:h-10" />
                <CarouselNext className="bg-white border-punto-rosa-300 text-punto-rosa-600 hover:bg-punto-rosa-50 hover:text-punto-rosa-700 -right-2 sm:-right-8 md:-right-16 w-8 h-8 sm:w-10 sm:h-10" />
              </>
            )}
          </Carousel>
        </div>

        {visible.length > 1 && (
          <div className="flex justify-center mb-6 sm:mb-8 space-x-1 sm:space-x-2">
            {visible.map((s, index) => (
              <button
                key={s.id}
                className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-200 touch-manipulation ${
                  index === current ? 'bg-punto-rosa-500 scale-125' : 'bg-punto-rosa-300 hover:bg-punto-rosa-400'
                }`}
                onClick={() => api?.scrollTo(index)}
                aria-label={`${lang === 'es' ? 'Ir a' : 'Go to'} ${s.name[lang]}`}
              />
            ))}
          </div>
        )}

        {/* Nota de precios en cabina */}
        <div className="max-w-2xl mx-auto px-2 sm:px-0">
          <div className="bg-white rounded-2xl shadow-sm p-4 sm:p-5 border border-neutral-warm-200 flex items-start gap-3">
            <Info className="w-5 h-5 text-punto-rosa-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-sm text-text-deep-600 leading-relaxed">{content.cabinNote}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesCarousel;
