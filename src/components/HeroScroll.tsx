import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';

/*
 * Hero ligado al scroll: "una gota y su onda".
 *
 * El video de Kling está exportado como secuencia de imágenes y se dibuja en un canvas según el
 * avance del scroll (avanza y retrocede). Al terminar, la última onda (dibujada en código en la
 * misma posición y color que los anillos del video) se contrae y forma el botón real "Agendar cita".
 *
 * Tramos del scroll dentro del hero (p de 0 a 1):
 *   0.00–0.72  video (con más recorrido en la salida de cámara, que en el video es rápida)
 *   0.72–0.88  la onda se contrae y forma el botón
 *   0.88–1.00  el botón ya está, quieto, antes de soltar la sección
 */

const FRAME_COUNT = 241;

// Dos videos: horizontal para pantallas apaisadas y vertical para pantallas en vertical (celular).
// ripple: centro y ancho de los anillos en el último cuadro, en fracción de la imagen.
type Variant = 'h' | 'v';
const SOURCES = {
  h: { w: 1280, h: 720, ripple: { x: 0.516, y: 0.497, w: 0.12, aspect: 2.7 } },
  v: { w: 720, h: 1280, ripple: { x: 0.386, y: 0.525, w: 0.215, aspect: 2.7 } },
} as const;
const folder = (variant: Variant, width: number) => (variant === 'v' ? 'v' : width > 1100 ? 'h-lg' : 'h-sm');
const frameUrl = (dir: string, i: number) => `/hero/${dir}/f${String(i + 1).padStart(3, '0')}.webp`;

const VIDEO_END = 0.72;
const BUTTON_END = 0.88;

// Reparto del scroll entre tramos del video: [fracción del video, fracción del scroll]
const VIDEO_MAP: [number, number][] = [
  [0, 0],
  [84 / 240, 0.3], // gota y ondas sobre la piel
  [168 / 240, 0.58], // agua
  [204 / 240, 0.82], // salida de cámara (lenta en scroll)
  [1, 1], // hombro en calma
];

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t: number) => t * t * (3 - 2 * t);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function scrollToVideo(s: number) {
  for (let i = 1; i < VIDEO_MAP.length; i++) {
    const [v0, s0] = VIDEO_MAP[i - 1];
    const [v1, s1] = VIDEO_MAP[i];
    if (s <= s1) return lerp(v0, v1, (s - s0) / (s1 - s0));
  }
  return 1;
}

/** Rectángulo en pantalla de una imagen dibujada con object-fit: cover. */
function coverRect(cw: number, ch: number, fw: number, fh: number) {
  const scale = Math.max(cw / fw, ch / fh);
  const w = fw * scale;
  const h = fh * scale;
  return { x: (cw - w) / 2, y: (ch - h) / 2, w, h };
}

interface HeroScrollProps {
  currentLanguage: string;
  onBook: () => void;
}

const HeroScroll: React.FC<HeroScrollProps> = ({ currentLanguage, onBook }) => {
  const lang = currentLanguage === 'en' ? 'en' : 'es';
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ring1Ref = useRef<HTMLDivElement>(null);
  const ring2Ref = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const [reduced, setReduced] = useState(false);
  const [buttonReady, setButtonReady] = useState(false);
  const [variant, setVariant] = useState<Variant>(() =>
    typeof window !== 'undefined' && window.matchMedia('(orientation: portrait)').matches ? 'v' : 'h'
  );

  // Vertical cuando la pantalla es más alta que ancha.
  useEffect(() => {
    const mq = window.matchMedia('(orientation: portrait)');
    const update = () => setVariant(mq.matches ? 'v' : 'h');
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const t = {
    es: {
      title: 'Encuentra tu momento de paz',
      subtitle: 'Masajes, faciales y tratamientos corporales en Cocoyoc',
      cta: 'Agendar cita',
      hint: 'Desliza',
    },
    en: {
      title: 'Find your moment of peace',
      subtitle: 'Massages, facials and body treatments in Cocoyoc',
      cta: 'Book an appointment',
      hint: 'Scroll',
    },
  }[lang];

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useLayoutEffect(() => {
    if (reduced) return;
    const section = sectionRef.current;
    const sticky = stickyRef.current;
    const canvas = canvasRef.current;
    const ring1 = ring1Ref.current;
    const ring2 = ring2Ref.current;
    const button = buttonRef.current;
    if (!section || !sticky || !canvas || !ring1 || !ring2 || !button) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Tamaño de cuadros según la pantalla.
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const source = SOURCES[variant];
    const RIPPLE = source.ripple;
    const dir = folder(variant, window.innerWidth * dpr);
    const frames: (HTMLImageElement | null)[] = new Array(FRAME_COUNT).fill(null);
    let cancelled = false;
    let frame = 0;
    // Avance mostrado: sigue al scroll con un poco de inercia para que el video corra suave
    // aunque la rueda del mouse avance a saltos.
    let shownP = -1;
    let shown = 0; // fracción del video que se está mostrando
    let lastT = 0;
    let lastDrawn = -1;
    let ready = false;

    const src = (i: number) => frameUrl(dir, i);
    const requested = new Uint8Array(FRAME_COUNT);
    const load = (i: number) =>
      new Promise<void>((resolve) => {
        const img = new Image();
        img.decoding = 'async';
        img.onload = () => {
          // Decodificar antes de usarlo, para que dibujarlo durante el scroll no trabe la página.
          img
            .decode()
            .catch(() => undefined)
            .then(() => {
              frames[i] = img;
              // Si llegó un cuadro más cercano al que toca mostrar, redibujar.
              lastDrawn = -1;
              schedule();
              resolve();
            });
        };
        img.onerror = () => resolve();
        img.src = src(i);
      });

    // Orden de carga de grueso a fino: primero un cuadro de cada 32, luego de cada 16, 8, 4, 2 y 1.
    // Así todo el recorrido tiene cuadros desde muy pronto y nunca hay que saltar lejos.
    const order: number[] = [];
    for (const step of [32, 16, 8, 4, 2, 1]) {
      for (let i = 0; i < FRAME_COUNT; i += step) if (!order.includes(i)) order.push(i);
    }
    if (!order.includes(FRAME_COUNT - 1)) order.splice(1, 0, FRAME_COUNT - 1);
    let cursor = 0;

    // Siguiente cuadro a pedir: primero los que vienen justo delante de donde va el usuario.
    const nextFrame = () => {
      const here = Math.round(shown * (FRAME_COUNT - 1));
      for (const step of [2, 1]) {
        for (let i = here; i <= Math.min(FRAME_COUNT - 1, here + 36); i += step) if (!requested[i]) return i;
      }
      while (cursor < order.length && requested[order[cursor]]) cursor++;
      return cursor < order.length ? order[cursor] : -1;
    };

    const worker = async () => {
      for (let i = nextFrame(); i !== -1 && !cancelled; i = nextFrame()) {
        requested[i] = 1;
        await load(i);
      }
    };

    // Primero el cuadro inicial; luego varias descargas a la vez.
    requested[0] = 1;
    load(0).then(() => {
      if (cancelled) return;
      for (let k = 0; k < 6; k++) worker();
    });

    const resize = () => {
      const w = sticky.clientWidth;
      const h = sticky.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      lastDrawn = -1;
    };

    const draw = (index: number) => {
      // El cuadro pedido o el cargado más cercano.
      let img = frames[index];
      for (let d = 1; !img && d < FRAME_COUNT; d++) img = frames[index - d] || frames[index + d] || null;
      if (!img) return;
      const r = coverRect(canvas.width, canvas.height, source.w, source.h);
      ctx.drawImage(img, r.x, r.y, r.w, r.h);
    };

    const render = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;
      const target = travel > 0 ? clamp(-rect.top / travel) : 0;
      const now = performance.now();
      const dt = lastT ? Math.min(64, now - lastT) : 16;
      lastT = now;
      // Acercarse al scroll real ~12 % cada 16 ms (alcanza el 90 % en unos 300 ms).
      if (shownP < 0 || Math.abs(target - shownP) < 0.0004) shownP = target;
      else shownP += (target - shownP) * (1 - Math.pow(0.88, dt / 16));
      const p = shownP;
      const settling = shownP !== target;

      // Video
      const v = scrollToVideo(clamp(p / VIDEO_END));
      shown = v;
      const index = Math.round(v * (FRAME_COUNT - 1));
      if (index !== lastDrawn) {
        draw(index);
        lastDrawn = index;
      }

      // Onda -> botón
      const w = sticky.clientWidth;
      const h = sticky.clientHeight;
      const cover = coverRect(w, h, source.w, source.h);
      const cx = cover.x + RIPPLE.x * cover.w;
      const cy = cover.y + RIPPLE.y * cover.h;
      const ringW = RIPPLE.w * cover.w;
      const ringH = ringW / RIPPLE.aspect;
      const bw = button.offsetWidth;
      const bh = button.offsetHeight;

      const q = clamp((p - VIDEO_END) / (BUTTON_END - VIDEO_END)); // 0..1 dentro del tramo del botón
      const appear = smooth(clamp(q / 0.2)); // la onda aparece sobre los anillos del video
      const fill = smooth(clamp((q - 0.75) / 0.25)); // el botón real aparece

      const setRing = (el: HTMLDivElement, lag: number, grow: number) => {
        const m = smooth(clamp((q - 0.2 - lag) / 0.65));
        const rw = lerp(ringW * (1 + grow * appear), bw, m);
        const rh = lerp(ringH * (1 + grow * appear), bh, m);
        el.style.width = `${rw}px`;
        el.style.height = `${rh}px`;
        el.style.transform = `translate(${cx - rw / 2}px, ${cy - rh / 2}px)`;
        el.style.opacity = String(appear * (1 - fill) * (lag ? 0.6 : 1));
      };
      setRing(ring1, 0, 0.15);
      setRing(ring2, 0.08, 0.45);

      button.style.transform = `translate(${cx - bw / 2}px, ${cy - bh / 2}px) scale(${lerp(0.96, 1, fill)})`;
      button.style.opacity = String(fill);
      const isReady = fill > 0.9;
      if (isReady !== ready) {
        ready = isReady;
        setButtonReady(isReady);
      }

      if (hintRef.current) hintRef.current.style.opacity = String(1 - clamp(p / 0.05));
      if (copyRef.current) {
        const out = smooth(clamp((p - 0.06) / 0.12)); // se va antes de entrar al agua
        const back = smooth(clamp((p - VIDEO_END + 0.04) / 0.12)); // vuelve con el botón
        const o = Math.max(1 - out, back);
        copyRef.current.style.opacity = String(o);
        copyRef.current.style.transform = `translateY(${(1 - o) * -12}px)`;
      }

      if (settling) schedule();
      else lastT = 0;
    };

    function schedule() {
      if (!frame) frame = requestAnimationFrame(render);
    }
    const onResize = () => {
      resize();
      schedule();
    };

    resize();
    render();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      cancelled = true;
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', onResize);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [reduced, variant]);

  const copy = (
    <div ref={copyRef} className="absolute left-0 right-0 top-24 sm:top-32 px-6 sm:px-12 lg:px-20 z-10 pointer-events-none">
      <h1 className="font-serif text-text-deep-800 text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.05] max-w-xl">
        {t.title}
      </h1>
      <p className="mt-4 text-lg sm:text-xl text-text-deep-600 max-w-md">{t.subtitle}</p>
    </div>
  );

  // Mismo estilo que "Agenda tu Sesión Ahora" (CTASection). El botón exterior lo mueve el scroll
  // con transform; el crecimiento al pasar el mouse va en el interior para no chocar con ese transform.
  const CTA_BG = 'linear-gradient(90deg, hsla(0, 87%, 79%, 1) 0%, hsla(6, 77%, 85%, 1) 100%)';
  const ctaInner = (
    <span
      className="flex items-center justify-center rounded-full px-8 py-4 font-medium text-white shadow-lg transition-all duration-300 group-hover:scale-105 group-hover:shadow-xl"
      style={{ background: CTA_BG }}
    >
      <span className="mr-2">{t.cta}</span>
      <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
    </span>
  );

  const ctaButton = (style?: React.CSSProperties, interactive = true) => (
    <button
      ref={buttonRef}
      id="hero-cta"
      onClick={onBook}
      tabIndex={interactive ? 0 : -1}
      aria-hidden={!interactive}
      className="group absolute left-0 top-0 z-20 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-punto-rosa-300 focus-visible:ring-offset-2"
      style={style}
    >
      {ctaInner}
    </button>
  );

  // Movimiento reducido: imagen fija del último cuadro, con título y botón visibles desde el inicio.
  if (reduced) {
    return (
      <section id="hero-scroll" className="relative h-screen overflow-hidden">
        <img
          src={frameUrl(folder(variant, 2000), FRAME_COUNT - 1)}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        {copy}
        <div className="absolute inset-x-0 bottom-24 flex justify-center">
          <button id="hero-cta" onClick={onBook} className="group rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-punto-rosa-300 focus-visible:ring-offset-2">
            {ctaInner}
          </button>
        </div>
      </section>
    );
  }

  return (
    <section id="hero-scroll" ref={sectionRef} className="relative" style={{ height: '400vh' }}>
      <div ref={stickyRef} className="sticky top-0 h-screen overflow-hidden bg-[#f6ece3]">
        <canvas ref={canvasRef} className="absolute inset-0" aria-hidden="true" />
        {/* Velo suave arriba para que el texto se lea sobre cualquier cuadro */}
        <div className="absolute inset-x-0 top-0 h-2/3 bg-gradient-to-b from-[#fbf6f1]/70 via-[#fbf6f1]/25 to-transparent pointer-events-none" />
        {copy}

        {/* Ondas que forman el botón */}
        {[ring1Ref, ring2Ref].map((ref, i) => (
          <div
            key={i}
            ref={ref}
            aria-hidden="true"
            className="absolute left-0 top-0 rounded-full pointer-events-none"
            style={{
              opacity: 0,
              border: '1.5px solid rgba(255, 228, 232, 0.95)',
              boxShadow: '0 0 14px 2px rgba(227, 153, 163, 0.6), inset 0 0 10px rgba(255, 215, 222, 0.5)',
            }}
          />
        ))}
        {ctaButton({ opacity: 0 }, buttonReady)}

        <div
          ref={hintRef}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center text-text-deep-600 text-xs tracking-widest uppercase pointer-events-none"
        >
          {t.hint}
          <ChevronDown className="w-5 h-5 mt-1 animate-bounce" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
};

export default HeroScroll;
