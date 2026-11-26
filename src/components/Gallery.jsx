import { useState } from 'react';
import left from '../assets/arrow-left.svg';
import right from '../assets/arrow-right.svg';

const length = (v) => (typeof v === 'number' || /^\d+$/.test(v) ? `${v}px` : v);
export default function Gallery({
  images = [],
  width = 1440,
  height = 681,
  radius = '0px',
  className = '',
  showThumbs = false,
  showDots = false,
}) {
  const [index, setIndex] = useState(0);
  if (!images.length) return <p>Sem imagens disponíveis.</p>;
  const active = Math.min(index, images.length - 1);
  return (
    <section
      aria-label="Galeria de imagens"
      className={`gallery ${className}`}
      style={{
        maxWidth: length(width),
        '--image-radius': length(radius),
        '--gallery-ratio': `${parseFloat(width)} / ${parseFloat(height)}`,
      }}
    >
      <div className="gallery-stage">
        <div className="gallery-track" style={{ transform: `translateX(-${active * 100}%)` }}>
          {images.map(({ src, alt }, i) => (
            <img
              className={src?.startsWith('/catalog/studio/') ? 'studio-photo' : undefined}
              key={`${src}-${i}`}
              src={src}
              alt={alt ?? `Imagem ${i + 1}`}
              aria-hidden={i !== active}
            />
          ))}
        </div>
        {[
          [left, -1, 'Imagem anterior'],
          [right, 1, 'Próxima imagem'],
        ].map(([src, step, label]) => (
          <button
            key={label}
            type="button"
            className={`arrow ${step === 1 ? 'next' : ''}`}
            aria-label={label}
            disabled={!images[active + step]}
            onClick={() => setIndex(active + step)}
          >
            <img src={src} alt="" />
          </button>
        ))}
      </div>
      <span className="sr-only" role="status">
        Imagem {active + 1} de {images.length}
      </span>
      {showDots && (
        <div className="gallery-dots">
          {images.map(({ src }, i) => (
            <button
              type="button"
              key={src}
              aria-label={`Ir à campanha ${i + 1}`}
              aria-pressed={active === i}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      )}
      {showThumbs && (
        <div className="thumbs">
          {images.map(({ src }, i) => (
            <button
              type="button"
              key={`${src}-${i}`}
              aria-label={`Mostrar imagem ${i + 1}`}
              aria-pressed={active === i}
              onClick={() => setIndex(i)}
            >
              <img src={src} alt="" />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
