import React, { useEffect, useState } from 'react';
import Icon from './Icons.jsx';

const links = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'programa', label: 'Programa' },
  { id: 'linea', label: 'Línea de tiempo' },
  { id: 'evidencias', label: 'Evidencias' },
  { id: 'conclusiones', label: 'Conclusiones' },
  { id: 'intereses', label: 'Intereses' },
  { id: 'meta', label: 'Mi meta' },
  { id: 'agradecimientos', label: 'Gratitud' },
];

export default function Navigation() {
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState('inicio');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
      const sections = links
        .map(({ id }) => document.getElementById(id))
        .filter(Boolean);
      let current = 'inicio';
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= 140) current = section.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const goTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setOpen(false);
  };

  return (
    <header className="site-header">
      <div className="progress-track" aria-hidden="true">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>
      <nav className="nav-shell" aria-label="Navegación principal">
        <button className="nav-brand" onClick={() => goTo('inicio')} aria-label="Volver al inicio">
          <span className="brand-mark" aria-hidden="true">
            N<span>26</span>
          </span>
          <span className="brand-copy">
            <strong>NEXT26</strong>
            <small>Memoria digital</small>
          </span>
        </button>

        <button
          className="nav-toggle"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
        >
          <Icon name={open ? 'close' : 'layers'} size={20} />
        </button>

        <ul className={`nav-links ${open ? 'is-open' : ''}`}>
          {links.map((link) => (
            <li key={link.id}>
              <button
                className={active === link.id ? 'nav-link is-active' : 'nav-link'}
                onClick={() => goTo(link.id)}
                aria-current={active === link.id ? 'page' : undefined}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
