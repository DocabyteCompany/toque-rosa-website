import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, Clock, MessageCircle, X } from 'lucide-react';
import { whatsappUrl } from '@/data/services';

interface TherapeuticPointsDynamicProps {
  currentLanguage: string;
}

interface PressurePoint {
  id: number;
  x: string;
  y: string;
  name: string;
  description: string;
  techniques: string[];
  benefits: string[];
  duration: string;
}

/*
 * Puntos terapéuticos.
 * - En reposo cada punto respira suavemente (sin ondas).
 * - Al tocar uno cae una gota de agua sobre el punto y abre ondas concéntricas.
 * - La imagen hace zoom a esa zona y la información aparece al lado, sin oscurecer la pantalla.
 *   Escritorio y tableta (≥768 px): tarjeta al lado del punto, del lado con más espacio.
 *   Celular: la zona queda arriba y la información sube desde abajo como hoja.
 * - Se cierra con la X, con Esc, tocando fuera de la tarjeta o al salir de la sección con el scroll.
 * - Con movimiento reducido: sin gota y el zoom es inmediato.
 */

const SCALE_WIDE = 2;
const SCALE_PHONE = 2.2;
const PHONE_TOP = 72; // bajo el menú fijo

const TherapeuticPointsDynamic: React.FC<TherapeuticPointsDynamicProps> = ({ currentLanguage }) => {
  const lang = currentLanguage === 'en' ? 'en' : 'es';
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);

  const [box, setBox] = useState({ left: 0, top: 0, width: 0, height: 0 }); // imagen dibujada (object-contain)
  const [size, setSize] = useState({ w: 0, h: 0 }); // contenedor
  const [selected, setSelected] = useState<number | null>(null);
  const [view, setView] = useState({ tx: 0, ty: 0, s: 1, px: 0, py: 0 }); // zoom y posición del punto en pantalla
  const [hovered, setHovered] = useState<number | null>(null);
  const [phone, setPhone] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mqPhone = window.matchMedia('(max-width: 767px)');
    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      setPhone(mqPhone.matches);
      setReduced(mqReduced.matches);
    };
    update();
    mqPhone.addEventListener('change', update);
    mqReduced.addEventListener('change', update);
    return () => {
      mqPhone.removeEventListener('change', update);
      mqReduced.removeEventListener('change', update);
    };
  }, []);

  const pressurePoints: PressurePoint[] = [
    {
      id: 1,
      x: '38.5%',
      y: '44.5%',
      name: currentLanguage === 'es' ? 'Cuello superior' : 'Upper neck',
      description: currentLanguage === 'es' 
        ? 'Zona de alta tensión donde se acumulan contracturas por estrés y malas posturas.'
        : 'High tension area where contractures accumulate due to stress and poor posture.',
      techniques: currentLanguage === 'es'
        ? ['Presión circular suave', 'Movimientos ascendentes', 'Estiramiento lateral']
        : ['Gentle circular pressure', 'Upward movements', 'Lateral stretching'],
      benefits: currentLanguage === 'es'
        ? ['Reduce dolores de cabeza', 'Mejora la movilidad cervical', 'Alivia la rigidez']
        : ['Reduces headaches', 'Improves cervical mobility', 'Relieves stiffness'],
      duration: currentLanguage === 'es' ? '3-5 minutos por lado' : '3-5 minutes per side'
    },
    {
      id: 2,
      x: '51.5%',
      y: '44.5%',
      name: currentLanguage === 'es' ? 'Cuello superior' : 'Upper neck',
      description: currentLanguage === 'es' 
        ? 'Zona de alta tensión donde se acumulan contracturas por estrés y malas posturas.'
        : 'High tension area where contractures accumulate due to stress and poor posture.',
      techniques: currentLanguage === 'es'
        ? ['Presión circular suave', 'Movimientos ascendentes', 'Estiramiento lateral']
        : ['Gentle circular pressure', 'Upward movements', 'Lateral stretching'],
      benefits: currentLanguage === 'es'
        ? ['Reduce dolores de cabeza', 'Mejora la movilidad cervical', 'Alivia la rigidez']
        : ['Reduces headaches', 'Improves cervical mobility', 'Relieves stiffness'],
      duration: currentLanguage === 'es' ? '3-5 minutos por lado' : '3-5 minutes per side'
    },
    {
      id: 3,
      x: '28%',
      y: '50.5%',
      name: currentLanguage === 'es' ? 'Hombros' : 'Shoulders',
      description: currentLanguage === 'es'
        ? 'Área que soporta gran tensión por el peso de los brazos y estrés laboral.'
        : 'Area that supports great tension from the weight of arms and work stress.',
      techniques: currentLanguage === 'es'
        ? ['Amasamiento profundo', 'Presión con nudillos', 'Movimientos circulares amplios']
        : ['Deep kneading', 'Knuckle pressure', 'Wide circular movements'],
      benefits: currentLanguage === 'es'
        ? ['Libera tensión muscular', 'Mejora la postura', 'Reduce el estrés']
        : ['Releases muscle tension', 'Improves posture', 'Reduces stress'],
      duration: currentLanguage === 'es' ? '5-8 minutos por hombro' : '5-8 minutes per shoulder'
    },
    {
      id: 4,
      x: '62%',
      y: '50.5%',
      name: currentLanguage === 'es' ? 'Hombros' : 'Shoulders',
      description: currentLanguage === 'es'
        ? 'Área que soporta gran tensión por el peso de los brazos y estrés laboral.'
        : 'Area that supports great tension from the weight of arms and work stress.',
      techniques: currentLanguage === 'es'
        ? ['Amasamiento profundo', 'Presión con nudillos', 'Movimientos circulares amplios']
        : ['Deep kneading', 'Knuckle pressure', 'Wide circular movements'],
      benefits: currentLanguage === 'es'
        ? ['Libera tensión muscular', 'Mejora la postura', 'Reduce el estrés']
        : ['Releases muscle tension', 'Improves posture', 'Reduces stress'],
      duration: currentLanguage === 'es' ? '5-8 minutos por hombro' : '5-8 minutes per shoulder'
    },
    {
      id: 5,
      x: '45%',
      y: '66.5%',
      name: currentLanguage === 'es' ? 'Espalda media' : 'Mid back',
      description: currentLanguage === 'es'
        ? 'Centro de la espalda donde convergen múltiples grupos musculares.'
        : 'Center of the back where multiple muscle groups converge.',
      techniques: currentLanguage === 'es'
        ? ['Presión palmar', 'Movimientos en espiral', 'Estiramiento vertebral']
        : ['Palm pressure', 'Spiral movements', 'Vertebral stretching'],
      benefits: currentLanguage === 'es'
        ? ['Mejora la flexibilidad', 'Reduce contracturas', 'Estimula la circulación']
        : ['Improves flexibility', 'Reduces contractures', 'Stimulates circulation'],
      duration: currentLanguage === 'es' ? '8-10 minutos' : '8-10 minutes'
    },
    {
      id: 6,
      x: '35%',
      y: '77.5%',
      name: currentLanguage === 'es' ? 'Espalda baja' : 'Lower back',
      description: currentLanguage === 'es'
        ? 'Zona lumbar que soporta el peso corporal y es propensa a contracturas.'
        : 'Lumbar area that supports body weight and is prone to contractures.',
      techniques: currentLanguage === 'es'
        ? ['Presión gradual', 'Movimientos longitudinales', 'Calor terapéutico']
        : ['Gradual pressure', 'Longitudinal movements', 'Therapeutic heat'],
      benefits: currentLanguage === 'es'
        ? ['Alivia dolor lumbar', 'Mejora la postura', 'Reduce la inflamación']
        : ['Relieves lumbar pain', 'Improves posture', 'Reduces inflammation'],
      duration: currentLanguage === 'es' ? '10-15 minutos' : '10-15 minutes'
    },
    {
      id: 7,
      x: '55%',
      y: '77.5%',
      name: currentLanguage === 'es' ? 'Espalda baja' : 'Lower back',
      description: currentLanguage === 'es'
        ? 'Zona lumbar que soporta el peso corporal y es propensa a contracturas.'
        : 'Lumbar area that supports body weight and is prone to contractures.',
      techniques: currentLanguage === 'es'
        ? ['Presión gradual', 'Movimientos longitudinales', 'Calor terapéutico']
        : ['Gradual pressure', 'Longitudinal movements', 'Therapeutic heat'],
      benefits: currentLanguage === 'es'
        ? ['Alivia dolor lumbar', 'Mejora la postura', 'Reduce la inflamación']
        : ['Relieves lumbar pain', 'Improves posture', 'Reduces inflammation'],
      duration: currentLanguage === 'es' ? '10-15 minutos' : '10-15 minutes'
    }
  ];

  // Zonas sin repetir (izquierda y derecha comparten información) para "anterior / siguiente".
  const zones = pressurePoints.filter((p, i, all) => all.findIndex((q) => q.name === p.name) === i);

  // Tamaño real de la imagen dentro del contenedor.
  useLayoutEffect(() => {
    const container = containerRef.current;
    const image = imageRef.current;
    if (!container || !image) return;
    const measure = () => {
      const W = container.clientWidth;
      const H = container.clientHeight;
      setSize({ w: W, h: H });
      const { naturalWidth: nw, naturalHeight: nh } = image;
      if (!nw || !nh) return;
      const scale = Math.min(W / nw, H / nh);
      const width = nw * scale;
      const height = nh * scale;
      setBox({ left: (W - width) / 2, top: (H - height) / 2, width, height });
    };
    const ro = new ResizeObserver(measure);
    ro.observe(container);
    if (image.complete) measure();
    else image.addEventListener('load', measure);
    return () => {
      ro.disconnect();
      image.removeEventListener('load', measure);
    };
  }, []);

  // Las coordenadas de los puntos se ajustaron a ojo con un desfase fijo hacia la derecha y abajo
  // (32 px en tableta y escritorio, 16 px en celular); se conserva para que caigan donde deben.
  const nudge = phone ? 16 : 32;
  const pointXY = useCallback(
    (p: PressurePoint) => ({
      x: box.left + (parseFloat(p.x) / 100) * box.width + nudge,
      y: box.top + (parseFloat(p.y) / 100) * box.height + nudge,
    }),
    [box, nudge]
  );

  // Calcula el zoom para que el punto quede donde se lee bien junto a su tarjeta.
  const computeView = useCallback(
    (id: number) => {
      const container = containerRef.current;
      const point = pressurePoints.find((p) => p.id === id);
      if (!container || !point) return;
      const { w: W, h: H } = size;
      const s = phone ? SCALE_PHONE : SCALE_WIDE;
      const P = pointXY(point);
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight;
      // En celular la imagen sube hasta arriba (bajo el menú) y la hoja ocupa la mitad de abajo;
      // la zona se ve en la mitad de arriba.
      const top = phone ? PHONE_TOP : rect.top;
      const sheetTop = vh * 0.48;
      const screenY = phone ? (PHONE_TOP + Math.min(sheetTop, PHONE_TOP + H)) / 2 : vh * 0.5;
      const targetY = Math.min(H * 0.85, Math.max(H * 0.15, screenY - top));
      const left = parseFloat(point.x) < 50;
      const targetX = phone ? W / 2 : left ? W * 0.36 : W * 0.64;
      let tx = targetX - s * P.x;
      let ty = targetY - s * P.y;
      // Sin dejar huecos: la imagen ampliada siempre cubre el contenedor.
      tx = Math.min(0, Math.max(W - s * W, tx));
      ty = Math.min(0, Math.max(H - s * H, ty));
      setView({ tx, ty, s, px: s * P.x + tx, py: s * P.y + ty });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [size, phone, pointXY, lang]
  );

  useEffect(() => {
    if (selected === null) return;
    computeView(selected);
    if (phone && containerRef.current) {
      const r = containerRef.current.getBoundingClientRect();
      if (Math.abs(r.top - PHONE_TOP) > 4) {
        window.scrollTo({ top: window.scrollY + r.top - PHONE_TOP, behavior: reduced ? 'auto' : 'smooth' });
      }
    }
  }, [selected, computeView, phone, reduced]);

  // Al tocar un punto, la piel reacciona como agua: un destello suave en el centro y ondas lentas
  // que se abren y se desvanecen. Cada onda es una banda de luz y sombra (cresta y valle), y un
  // filtro de ruido la deforma un poco para que no se vea como un círculo perfecto.
  const rippleRef = useRef<HTMLDivElement>(null);
  const splash = (point: PressurePoint) => {
    const layer = rippleRef.current;
    if (!layer || reduced) return;
    const { x, y } = pointXY(point);
    const base = phone ? 90 : 150; // diámetro final de la primera onda

    const add = (cls: string, d: number) => {
      const el = document.createElement('div');
      el.className = cls;
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.style.width = `${d}px`;
      el.style.height = `${d}px`;
      layer.appendChild(el);
      return el;
    };
    const done = (el: HTMLElement, a: Animation) => a.finished.then(() => el.remove(), () => el.remove());

    // Destello del impacto
    const glow = add('tp-impact', base * 0.35);
    done(
      glow,
      glow.animate(
        [
          { transform: 'translate(-50%, -50%) scale(0.3)', opacity: 0 },
          { transform: 'translate(-50%, -50%) scale(0.8)', opacity: 0.9, offset: 0.15 },
          { transform: 'translate(-50%, -50%) scale(1.4)', opacity: 0 },
        ],
        { duration: 1400, easing: 'ease-out' }
      )
    );

    // Ondas: cada una sale un poco después, más grande y más tenue.
    [
      { delay: 0, size: 1, alpha: 0.9, dur: 2600 },
      { delay: 380, size: 1.35, alpha: 0.65, dur: 2900 },
      { delay: 820, size: 1.7, alpha: 0.42, dur: 3200 },
      { delay: 1300, size: 2.05, alpha: 0.25, dur: 3400 },
    ].forEach(({ delay, size, alpha, dur }) => {
      const ring = add('tp-wave', base * size);
      done(
        ring,
        ring.animate(
          [
            { transform: 'translate(-50%, -50%) scale(0.08)', opacity: 0 },
            { transform: 'translate(-50%, -50%) scale(0.3)', opacity: alpha, offset: 0.18 },
            { transform: 'translate(-50%, -50%) scale(1)', opacity: 0 },
          ],
          { duration: dur, delay, easing: 'cubic-bezier(0.2, 0.55, 0.35, 1)', fill: 'backwards' }
        )
      );
    });
  };

  const open = (point: PressurePoint, trigger?: HTMLButtonElement | null) => {
    if (trigger) lastTrigger.current = trigger;
    splash(point);
    setSelected(point.id);
  };

  const close = useCallback(() => {
    setSelected(null);
    setView((v) => ({ ...v, tx: 0, ty: 0, s: 1 }));
    lastTrigger.current?.focus({ preventScroll: true });
  }, []);

  const step = (dir: 1 | -1) => {
    const current = pressurePoints.find((p) => p.id === selected);
    if (!current) return;
    const i = zones.findIndex((z) => z.name === current.name);
    const next = zones[(i + dir + zones.length) % zones.length];
    open(next);
  };

  // Esc cierra; salir de la sección con el scroll también.
  useEffect(() => {
    if (selected === null) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    const onScroll = () => {
      const r = containerRef.current?.getBoundingClientRect();
      if (r && (r.bottom < window.innerHeight * 0.2 || r.top > window.innerHeight * 0.8)) close();
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('scroll', onScroll);
    };
  }, [selected, close]);

  // Al abrir, la tarjeta recibe el foco (para lector de pantalla y teclado).
  useEffect(() => {
    if (selected !== null) cardRef.current?.focus({ preventScroll: true });
  }, [selected]);

  const point = pressurePoints.find((p) => p.id === selected) ?? null;
  const zoomed = point !== null;
  const cardLeftSide = point ? parseFloat(point.x) >= 50 : false;
  const t = {
    es: { techniques: 'Técnicas', benefits: 'Beneficios', book: 'Agendar masaje', close: 'Cerrar', prev: 'Zona anterior', next: 'Siguiente zona', zone: 'Masaje en' },
    en: { techniques: 'Techniques', benefits: 'Benefits', book: 'Book a massage', close: 'Close', prev: 'Previous area', next: 'Next area', zone: 'Massage for' },
  }[lang];

  const cardBody = point && (
    <>
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-serif text-xl sm:text-2xl text-text-deep-800 leading-tight">{point.name}</h3>
        <button
          onClick={close}
          className="-mr-1 -mt-1 shrink-0 w-9 h-9 grid place-items-center rounded-full text-text-deep-500 hover:bg-punto-rosa-50 hover:text-text-deep-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-punto-rosa-300"
          aria-label={t.close}
        >
          <X className="w-5 h-5" />
        </button>
      </div>
      <p className="mt-2 text-sm text-text-deep-600 leading-relaxed">{point.description}</p>
      <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-punto-rosa-600 mb-1.5">{t.techniques}</p>
          <ul className="space-y-1 text-text-deep-700">
            {point.techniques.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-punto-rosa-600 mb-1.5">{t.benefits}</p>
          <ul className="space-y-1 text-text-deep-700">
            {point.benefits.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      </div>
      <p className="mt-4 inline-flex items-center gap-1.5 text-sm text-text-deep-600">
        <Clock className="w-4 h-4" aria-hidden="true" />
        {point.duration}
      </p>
      <div className="mt-4 flex items-center gap-2">
        <a
          href={whatsappUrl(lang, `${t.zone} ${point.name.toLowerCase()}`)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#1ebe5b] transition-colors"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          {t.book}
        </a>
        <button
          onClick={() => step(-1)}
          className="w-10 h-10 grid place-items-center rounded-full border border-punto-rosa-200 text-text-deep-600 hover:border-punto-rosa-400"
          aria-label={t.prev}
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={() => step(1)}
          className="w-10 h-10 grid place-items-center rounded-full border border-punto-rosa-200 text-text-deep-600 hover:border-punto-rosa-400"
          aria-label={t.next}
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </>
  );

  const transition = reduced ? 'none' : 'transform 900ms cubic-bezier(0.22, 1, 0.36, 1)';

  return (
    <div className="w-full h-full relative overflow-hidden rounded-3xl" ref={containerRef}>
      {/* Imagen y puntos: todo lo que se amplía */}
      <div
        ref={stageRef}
        className="absolute inset-0 origin-top-left"
        style={{
          transform: zoomed ? `translate(${view.tx}px, ${view.ty}px) scale(${view.s})` : 'none',
          transition,
        }}
        onClick={(e) => {
          if (zoomed && e.target === e.currentTarget.querySelector('img')) close();
        }}
      >
        <img
          ref={imageRef}
          src="/imgs/body_pressure_points.webp"
          alt={lang === 'es' ? 'Puntos de presión terapéuticos' : 'Therapeutic pressure points'}
          className="w-full h-full object-contain"
        />

        {/* Capa de ondas de agua (se amplía junto con la imagen) */}
        <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
          <filter id="tp-water" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.014" numOctaves="2" seed="7" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="14" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </svg>
        <div ref={rippleRef} className="absolute inset-0 pointer-events-none" style={{ filter: 'url(#tp-water)' }} aria-hidden="true" />

        {pressurePoints.map((p) => {
          const { x, y } = pointXY(p);
          const active = selected === p.id;
          const dot = phone ? 12 : 16;
          return (
            <button
              key={p.id}
              onClick={(e) => (active ? close() : open(p, e.currentTarget))}
              onMouseEnter={() => setHovered(p.id)}
              onMouseLeave={() => setHovered(null)}
              aria-label={p.name}
              aria-expanded={active}
              className="group absolute grid place-items-center rounded-full focus:outline-none touch-manipulation"
              style={{
                left: x,
                top: y,
                width: 44,
                height: 44,
                transform: `translate(-50%, -50%) scale(${zoomed ? 1 / view.s : 1})`,
                transition,
              }}
            >
              <span
                className={`block rounded-full border-2 border-white transition-[background-color,box-shadow,transform] duration-300 group-focus-visible:ring-2 group-focus-visible:ring-punto-rosa-300 group-focus-visible:ring-offset-2 ${
                  active
                    ? 'bg-punto-rosa-500 scale-125 shadow-[0_0_0_6px_rgba(227,153,163,0.35)]'
                    : 'bg-punto-rosa-400 tp-breathe group-hover:bg-punto-rosa-500 group-hover:scale-110'
                }`}
                style={{ width: dot, height: dot }}
              />
            </button>
          );
        })}
      </div>

      {/* Nombre al pasar el mouse (solo sin zoom) */}
      {!zoomed && !phone && hovered !== null && (() => {
        const p = pressurePoints.find((q) => q.id === hovered)!;
        const { x, y } = pointXY(p);
        return (
          <div
            className="absolute z-20 pointer-events-none rounded-full bg-white/95 px-3 py-1 text-sm font-medium text-text-deep-800 shadow-md"
            style={{ left: x, top: y - 30, transform: 'translate(-50%, -100%)' }}
          >
            {p.name}
          </div>
        );
      })()}

      {/* Tarjeta al lado del punto (tableta y escritorio) */}
      {point && !phone && (
        <div
          ref={cardRef}
          key={point.id}
          tabIndex={-1}
          role="dialog"
          aria-label={point.name}
          className="tp-card absolute z-30 w-[min(360px,44%)] rounded-2xl border border-white/70 bg-white/90 p-5 shadow-[0_24px_60px_-20px_rgba(120,70,60,0.35)] backdrop-blur-md focus:outline-none"
          style={{
            top: Math.min(Math.max(view.py, 170), size.h - 170),
            ...(cardLeftSide ? { right: size.w - view.px + 48 } : { left: view.px + 48 }),
            transform: 'translateY(-50%)',
          }}
        >
          {cardBody}
        </div>
      )}

      {/* Hoja desde abajo (celular). En el body: un ancestro con transform rompería el position: fixed. */}
      {point && phone && createPortal(
        <div
          ref={cardRef}
          key={point.id}
          tabIndex={-1}
          role="dialog"
          aria-label={point.name}
          className="tp-sheet fixed inset-x-3 bottom-3 z-[60] max-h-[50vh] overflow-y-auto rounded-3xl border border-white/70 bg-white/95 p-5 shadow-[0_-12px_40px_-12px_rgba(120,70,60,0.35)] backdrop-blur-md focus:outline-none"
        >
          <div className="mx-auto -mt-2 mb-3 h-1 w-10 rounded-full bg-text-deep-200" aria-hidden="true" />
          {cardBody}
        </div>,
        document.body
      )}
    </div>
  );
};

export default TherapeuticPointsDynamic;
