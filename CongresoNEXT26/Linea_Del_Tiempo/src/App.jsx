import React, { useCallback, useEffect, useState } from 'react';
import Navigation from './components/Navigation.jsx';
import Hero from './components/Hero.jsx';
import Program from './components/Program.jsx';
import Timeline from './components/Timeline.jsx';
import Gallery from './components/Gallery.jsx';
import { Conclusions, Goal, Interests, Thanks } from './components/Reflections.jsx';
import Lightbox from './components/Lightbox.jsx';
import Icon from './components/Icons.jsx';
import { student } from './data/congress.js';

function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    const observeAll = () => {
      document.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => observer.observe(el));
    };
    observeAll();

    const mutation = new MutationObserver(observeAll);
    mutation.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutation.disconnect();
    };
  }, []);
}

export default function App() {
  const [lightbox, setLightbox] = useState(null);
  const [printing, setPrinting] = useState(false);
  useReveal();

  const openLightbox = useCallback((items, index = 0) => {
    setLightbox({ items, index });
  }, []);
  const setIndex = useCallback((index) => setLightbox((prev) => (prev ? { ...prev, index } : prev)), []);
  const closeLightbox = useCallback(() => setLightbox(null), []);

  useEffect(() => {
    const before = () => setPrinting(true);
    const after = () => setPrinting(false);
    window.addEventListener('beforeprint', before);
    window.addEventListener('afterprint', after);
    return () => {
      window.removeEventListener('beforeprint', before);
      window.removeEventListener('afterprint', after);
    };
  }, []);

  const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const printAll = () => {
    setPrinting(true);
    requestAnimationFrame(() => window.print());
  };

  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <Program openLightbox={openLightbox} />
        <Timeline openLightbox={openLightbox} printing={printing} />
        <Gallery openLightbox={openLightbox} printing={printing} />
        <Conclusions />
        <Interests />
        <Goal />
        <Thanks />
      </main>

      <div className="floating-dock no-print" aria-label="Acciones rápidas">
        <button onClick={printAll} aria-label="Imprimir o guardar como PDF" title="Imprimir / guardar como PDF">
          <Icon name="print" size={18} />
        </button>
        <button onClick={toTop} aria-label="Regresar al inicio" title="Regresar al inicio">
          <Icon name="up" size={18} />
        </button>
      </div>

      <footer className="site-footer">
        <div className="footer-brand">
          <span className="brand-mark" aria-hidden="true">N<span>26</span></span>
          <span>
            <strong>Congreso NEXT26 · Memoria digital</strong>
            <small>{student.name} · {student.enrollment} · {student.group}</small>
          </span>
        </div>
        <p>{student.university} · {student.subject} · {student.teacher}</p>
      </footer>

      <Lightbox state={lightbox} onClose={closeLightbox} onIndex={setIndex} />
    </>
  );
}
