import React, { useEffect, useRef, useState } from 'react';
import { Instagram } from 'lucide-react';

interface InstagramGalleryProps {
  currentLanguage: string;
}

/*
 * "Mira mi trabajo": con el scroll, dos líneas salen bajo el título, rodean el texto por los dos
 * lados y se unen en el botón de Instagram para guiar la mirada hacia él.
 * Las líneas se calculan desde la posición real del texto y del botón, así que se adaptan a
 * cualquier ancho de pantalla. Con movimiento reducido se muestran completas desde el inicio.
 */
const InstagramGallery: React.FC<InstagramGalleryProps> = ({ currentLanguage }) => {
  const content = {
    en: {
      title: 'See My Work',
      subtitle:
        'Real results from my massage therapies and wellness treatments - updated automatically from my social media',
      followButton: 'Follow @masajes_toque_rosa',
    },
    es: {
      title: 'Mira Mi Trabajo',
      subtitle:
        'Resultados reales de mis terapias de masajes y tratamientos de bienestar - actualizados automáticamente desde mis redes sociales',
      followButton: 'Seguir @masajes_toque_rosa',
    },
  };
  const currentContent = content[currentLanguage as keyof typeof content] ?? content.es;

  const wrapRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const leftRef = useRef<SVGPathElement>(null);
  const rightRef = useRef<SVGPathElement>(null);
  const [paths, setPaths] = useState<{ w: number; h: number; left: string; right: string } | null>(null);
  const [joined, setJoined] = useState(false);

  // Trazo de las líneas según el tamaño real de los elementos.
  useEffect(() => {
    const wrap = wrapRef.current;
    const title = titleRef.current;
    const text = textRef.current;
    const button = buttonRef.current;
    if (!wrap || !title || !text || !button) return;

    const measure = () => {
      const w = wrap.getBoundingClientRect();
      const rel = (el: Element) => {
        const r = el.getBoundingClientRect();
        return { left: r.left - w.left, right: r.right - w.left, top: r.top - w.top, bottom: r.bottom - w.top, width: r.width, height: r.height };
      };
      const t = rel(title);
      const p = rel(text);
      const b = rel(button);

      // El texto es más ancho que sus líneas; medir lo que ocupa de verdad.
      const range = document.createRange();
      range.selectNodeContents(text);
      const tr = range.getBoundingClientRect();
      const textLeft = tr.left - w.left;
      const textRight = tr.right - w.left;

      const cx = w.width / 2;
      const gap = Math.min(28, w.width * 0.05);
      const xL = Math.max(4, textLeft - gap);
      const xR = Math.min(w.width - 4, textRight + gap);
      const yStart = (t.bottom + p.top) / 2;
      const yEnd = b.top + b.height / 2;
      const r = Math.min(26, (yEnd - yStart) / 3, (cx - xL) / 3);

      const side = (x: number, bx: number, dir: 1 | -1) =>
        [
          `M ${cx} ${yStart}`,
          `L ${x - dir * r} ${yStart}`,
          `Q ${x} ${yStart} ${x} ${yStart + r}`,
          `L ${x} ${yEnd - r}`,
          `Q ${x} ${yEnd} ${x - dir * r} ${yEnd}`,
          `L ${bx} ${yEnd}`,
        ].join(' ');

      setPaths({
        w: w.width,
        h: w.height,
        left: side(xL, b.left, -1),
        right: side(xR, b.right, 1),
      });
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(wrap);
    return () => ro.disconnect();
  }, [currentLanguage]);

  // Avance del trazo con el scroll.
  useEffect(() => {
    const wrap = wrapRef.current;
    const button = buttonRef.current;
    const left = leftRef.current;
    const right = rightRef.current;
    if (!wrap || !button || !left || !right) return;

    const set = (p: number) => {
      const off = String(1 - p);
      left.style.strokeDashoffset = off;
      right.style.strokeDashoffset = off;
      setJoined(p >= 0.995);
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      set(1);
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const top = wrap.getBoundingClientRect().top;
      const b = button.getBoundingClientRect();
      const buttonCenter = b.top + b.height / 2 - top; // dentro del bloque
      // Empieza cuando el bloque entra al 85% de la pantalla; termina cuando el botón llega al 55%.
      const p = (vh * 0.85 - top) / (vh * 0.3 + buttonCenter);
      const c = Math.min(1, Math.max(0, p));
      set(c * c * (3 - 2 * c));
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
  }, [paths]);

  return (
    <section className="py-16 bg-gradient-to-br from-punto-rosa-primary/5 to-spa-soft-primary/10">
      <div className="container mx-auto px-4">
        <div ref={wrapRef} className="relative max-w-3xl mx-auto text-center">
          {paths && (
            <svg
              className="absolute inset-0 pointer-events-none overflow-visible"
              width={paths.w}
              height={paths.h}
              viewBox={`0 0 ${paths.w} ${paths.h}`}
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="ig-line" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#e9b57a" />
                  <stop offset="100%" stopColor="#e399a3" />
                </linearGradient>
              </defs>
              {[leftRef, rightRef].map((ref, i) => (
                <path
                  key={i}
                  ref={ref}
                  d={i === 0 ? paths.left : paths.right}
                  pathLength={1}
                  fill="none"
                  stroke="url(#ig-line)"
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  strokeDasharray="1"
                  style={{ strokeDashoffset: 1 }}
                />
              ))}
            </svg>
          )}

          <div ref={titleRef} className="relative flex items-center justify-center gap-2 mb-10">
            <Instagram className="w-8 h-8 text-punto-rosa-primary" aria-hidden="true" />
            <h2 className="text-3xl md:text-4xl font-serif text-text-deep-primary">{currentContent.title}</h2>
          </div>
          <p ref={textRef} className="relative text-lg text-text-deep-secondary max-w-2xl mx-auto px-6 sm:px-0 mb-14">
            {currentContent.subtitle}
          </p>

          <a
            ref={buttonRef}
            href="https://www.instagram.com/masajes_toque_rosa/"
            target="_blank"
            rel="noopener noreferrer"
            className="relative inline-flex items-center gap-2 px-8 py-4 text-white font-medium rounded-full hover:shadow-lg transition-[box-shadow,transform] duration-300 hover-scale"
            style={{
              backgroundColor: '#e399a3',
              boxShadow: joined ? '0 0 0 3px rgba(233, 181, 122, 0.45), 0 10px 30px -8px rgba(227, 153, 163, 0.7)' : undefined,
            }}
          >
            <Instagram className="w-5 h-5" aria-hidden="true" />
            {currentContent.followButton}
          </a>
        </div>
      </div>
    </section>
  );
};

export default InstagramGallery;
