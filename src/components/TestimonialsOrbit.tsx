import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Quote } from 'lucide-react';

export interface Testimonial {
  quote: string;
  name: string;
  designation: string;
  src: string;
}

interface TestimonialsOrbitProps {
  testimonials: Testimonial[];
  currentLanguage: string;
  title: string;
  subtitle: string;
}

/*
 * Anillo orbital de opiniones, movido por el scroll.
 *
 * La sección se queda fija mientras el visitante hace scroll y el anillo avanza una opinión
 * por tramo. Las tarjetas viven en un anillo inclinado alrededor del centro ("el planeta"):
 *   (entran por la derecha y salen por la izquierda)
 *   0°   de frente, se lee completa
 *   90°  a la izquierda, con la cara hacia la izquierda, parcialmente visible
 *   180° detrás: desaparece (no da la vuelta por detrás)
 *   270° a la derecha, con la cara hacia la derecha, parcialmente visible
 * Entre una opinión y la siguiente hay una pausa para que se pueda leer.
 */

const SCROLL_PER_CARD_VH = 45; // pantallas de scroll por opinión (0.45 de pantalla)
const HOLD = 0.18; // fracción de cada tramo en la que la tarjeta se queda quieta al frente
const TILT = 0.22; // inclinación del anillo: cuánto suben las tarjetas al irse hacia atrás

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t: number) => t * t * (3 - 2 * t);

const TestimonialsOrbit: React.FC<TestimonialsOrbitProps> = ({ testimonials, currentLanguage, title, subtitle }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const rippleRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [reduced, setReduced] = useState(false);

  const n = testimonials.length;
  const step = 360 / n;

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
    const stage = stageRef.current;
    if (!section || !stage) return;

    let radius = 400;
    let frame = 0;
    let lastActive = -1;

    // Onda de agua: dos anillos elípticos que se abren bajo la tarjeta que llega al frente.
    const ripple = (i: number) => {
      const layer = rippleRef.current;
      const card = cardRefs.current[i];
      if (!layer || !card) return;
      const w = card.offsetWidth;
      const cx = stage.clientWidth / 2;
      const cy = stage.clientHeight / 2 + card.offsetHeight / 2 - 6; // borde inferior de la tarjeta
      [0, 160].forEach((delay, k) => {
        const ring = document.createElement('div');
        ring.className = 'orbit-ripple';
        ring.style.width = `${w}px`;
        ring.style.height = `${w * 0.22}px`;
        ring.style.left = `${cx}px`;
        ring.style.top = `${cy}px`;
        layer.appendChild(ring);
        ring
          .animate(
            [
              { transform: 'translate(-50%, -50%) scale(0.55)', opacity: k ? 0.5 : 0.85 },
              { transform: 'translate(-50%, -50%) scale(1.45)', opacity: 0 },
            ],
            { duration: 1400, delay, easing: 'cubic-bezier(0.2, 0.7, 0.3, 1)', fill: 'backwards' }
          )
          .finished.then(() => ring.remove(), () => ring.remove());
      });
    };

    const measure = () => {
      // El radio sale del ancho real de la tarjeta, no del de la pantalla: así la separación entre
      // la tarjeta del frente y las laterales es siempre proporcional y nunca se enciman.
      const w = stage.clientWidth;
      const cardW = cardRefs.current[0]?.offsetWidth ?? 400;
      radius = cardW * (w < 640 ? 0.93 : 0.9);
    };

    const render = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;
      const p = travel > 0 ? clamp(-rect.top / travel) : 0;

      // Avance con pausa: cada opinión se detiene al frente antes de dar paso a la siguiente.
      const t = p * (n - 1);
      const k = Math.min(Math.floor(t), n - 2);
      const frac = t - k;
      const eased = smooth(clamp((frac - HOLD) / (1 - 2 * HOLD)));
      const offset = (k + eased) * step;

      const current = Math.round(k + eased);
      if (current !== lastActive) {
        if (lastActive !== -1) ripple(current); // no en la carga inicial
        lastActive = current;
        setActive(current);
      }

      cardRefs.current.forEach((el, i) => {
        if (!el) return;
        // Las siguientes opiniones entran por la derecha y salen por la izquierda.
        let theta = offset - i * step;
        theta = ((((theta + 180) % 360) + 360) % 360) - 180; // a (-180, 180]
        const rad = (theta * Math.PI) / 180;
        const c = Math.cos(rad);
        const x = -radius * Math.sin(rad);
        const z = radius * (c - 1);
        const y = z * TILT; // z ≤ 0: al irse hacia atrás la tarjeta sube (anillo inclinado)
        const opacity = clamp((c + 0.35) / 0.6);
        el.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${(-theta).toFixed(2)}deg)`;
        el.style.opacity = opacity.toFixed(3);
        el.style.visibility = opacity < 0.02 ? 'hidden' : 'visible';
        el.style.pointerEvents = c > 0.9 ? 'auto' : 'none';
      });
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };
    const onResize = () => {
      measure();
      schedule();
    };

    measure();
    render();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', onResize);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [reduced, n, step]);

  const header = (
    <div className="text-center px-4">
      <div className="w-16 sm:w-24 h-1 bg-gradient-to-r from-punto-rosa-400 to-spa-green-400 mx-auto mb-4 sm:mb-6 rounded-full" />
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-text-deep-800 mb-3 sm:mb-4">{title}</h2>
      <p className="text-base sm:text-xl text-text-deep-600 max-w-3xl mx-auto">{subtitle}</p>
    </div>
  );

  const card = (t: Testimonial) => (
    // Todo dentro de la tarjeta está en em y la letra base escala con el ancho de la tarjeta
    // (unidades de contenedor): crece en pantallas grandes y se reduce en celular.
    <figure
      className="bg-white rounded-[1.5em] border border-punto-rosa-200 p-[1.1em] sm:p-[1.6em] shadow-[0_24px_60px_-28px_rgba(214,128,142,0.55)] flex flex-col sm:flex-row gap-[0.9em] sm:gap-[1.4em]"
      style={{ fontSize: 'clamp(13px, 3.1cqi, 19px)' }}
    >
      {/* En celular la foto se ve completa (son verticales): la imagen entera al centro y, detrás,
          la misma foto difuminada para llenar los lados. En pantallas grandes, miniatura cuadrada. */}
      <div className="relative w-full sm:w-[7.5em] h-[12em] sm:h-[7.5em] rounded-[1em] overflow-hidden flex-shrink-0 bg-punto-rosa-50">
        <img
          src={t.src}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="sm:hidden absolute inset-0 h-full w-full object-cover scale-110 blur-xl opacity-70"
        />
        <img
          src={t.src}
          alt={t.name}
          loading="lazy"
          className="relative h-full w-full object-contain sm:object-cover sm:object-top"
        />
      </div>
      <div className="flex flex-col min-w-0">
        <Quote className="w-[1.2em] h-[1.2em] text-punto-rosa-400 mb-[0.5em] flex-shrink-0" aria-hidden="true" />
        <blockquote className="leading-snug sm:leading-relaxed text-text-deep-700">
          {t.quote}
        </blockquote>
        <figcaption className="mt-auto pt-[0.9em]">
          <span className="block font-semibold text-[1.05em] text-text-deep-800">{t.name}</span>
          <span className="block text-[0.78em] text-text-deep-500">{t.designation}</span>
        </figcaption>
      </div>
    </figure>
  );

  // Movimiento reducido: sin anillo ni sección fija, las opiniones en una cuadrícula normal.
  if (reduced) {
    return (
      <section className="py-16 bg-gradient-to-r from-white to-spa-soft-50">
        {header}
        <ul className="max-w-6xl mx-auto mt-12 px-4 grid gap-6 md:grid-cols-2">
          {testimonials.map((t) => (
            <li key={t.name} style={{ containerType: 'inline-size' }}>{card(t)}</li>
          ))}
        </ul>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      className="relative bg-gradient-to-r from-white to-spa-soft-50"
      style={{ height: `calc(100vh + ${(n - 1) * SCROLL_PER_CARD_VH}vh)` }}
      aria-roledescription={currentLanguage === 'es' ? 'carrusel' : 'carousel'}
    >
      <div className="sticky top-0 h-screen flex flex-col pt-20 sm:pt-28 pb-6 sm:pb-8" style={{ overflow: 'clip' }}>
        {header}

        <div ref={stageRef} className="relative flex-1 mt-2 sm:mt-8" style={{ perspective: '1600px' }}>
          {/* Ondas de agua que salen bajo la tarjeta de enfrente en cada cambio de opinión (detrás de las tarjetas). */}
          <div ref={rippleRef} className="absolute inset-0 pointer-events-none" aria-hidden="true" />

          <ul className="absolute inset-0" style={{ transformStyle: 'preserve-3d' }}>
            {testimonials.map((t, i) => (
              <li
                key={t.name}
                ref={(el) => (cardRefs.current[i] = el)}
                className="absolute left-1/2 top-1/2 w-[78vw] sm:w-[clamp(420px,46vw,720px)] will-change-transform"
                style={{ backfaceVisibility: 'hidden', containerType: 'inline-size' }}
                aria-hidden={i !== active}
              >
                {card(t)}
              </li>
            ))}
          </ul>
        </div>

        {/* Progreso */}
        <div className="flex justify-center gap-2" aria-live="polite">
          <span className="sr-only">
            {currentLanguage === 'es' ? `Opinión ${active + 1} de ${n}` : `Review ${active + 1} of ${n}`}
          </span>
          {testimonials.map((t, i) => (
            <span
              key={t.name}
              aria-hidden="true"
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === active ? 'w-6 bg-punto-rosa-500' : 'w-1.5 bg-punto-rosa-200'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsOrbit;
