import React, { useEffect } from 'react';
import Icon from './Icons.jsx';

export default function Lightbox({ state, onClose, onIndex }) {
  useEffect(() => {
    if (!state) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onIndex((state.index + 1) % state.items.length);
      if (event.key === 'ArrowLeft') onIndex((state.index - 1 + state.items.length) % state.items.length);
    };
    document.body.classList.add('no-scroll');
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('no-scroll');
      window.removeEventListener('keydown', onKey);
    };
  }, [state, onClose, onIndex]);

  if (!state) return null;
  const item = state.items[state.index];

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label="Visor de imágenes" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <button className="lightbox-close" onClick={onClose} aria-label="Cerrar imagen"><Icon name="close" size={22} /></button>
      {state.items.length > 1 && (
        <>
          <button
            className="lightbox-nav prev"
            onClick={() => onIndex((state.index - 1 + state.items.length) % state.items.length)}
            aria-label="Imagen anterior"
          >
            ‹
          </button>
          <button
            className="lightbox-nav next"
            onClick={() => onIndex((state.index + 1) % state.items.length)}
            aria-label="Imagen siguiente"
          >
            ›
          </button>
        </>
      )}
      <figure className="lightbox-figure">
        <img src={item.src} alt={item.alt} />
        <figcaption>
          <span>{item.caption}</span>
          {state.items.length > 1 && <small>{state.index + 1} / {state.items.length}</small>}
        </figcaption>
      </figure>
    </div>
  );
}
