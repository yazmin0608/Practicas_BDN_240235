import React, { useMemo, useState } from 'react';
import Icon from './Icons.jsx';
import { activities, days, attendedActivities } from '../data/congress.js';

const allEvidence = attendedActivities.flatMap((activity) =>
  activity.evidence.map((item, index) => ({ ...item, activity, index }))
);

export default function Gallery({ openLightbox, printing }) {
  const [dayFilter, setDayFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [slide, setSlide] = useState({});

  const groups = useMemo(() => {
    const filtered = allEvidence.filter(
      (item) =>
        printing ||
        ((dayFilter === 'all' || item.activity.day === dayFilter) &&
          (typeFilter === 'all' || item.activity.type === typeFilter))
    );
    const grouped = new Map();
    filtered.forEach((item) => {
      const key = item.activity.id;
      if (!grouped.has(key)) grouped.set(key, { activity: item.activity, items: [] });
      grouped.get(key).items.push(item);
    });
    return [...grouped.values()];
  }, [dayFilter, typeFilter, printing]);

  const totalVisible = groups.reduce((sum, group) => sum + group.items.length, 0);

  return (
    <section id="evidencias" className="section gallery-section">
      <div className="section-heading reveal">
        <span className="section-index">03 / Registro visual</span>
        <h2>Mis evidencias del <span>Congreso NEXT26</span></h2>
        <p>
          Fotografías y capturas reales, organizadas por jornada y actividad. No se incluye
          ninguna evidencia del martes, porque no fui seleccionada para asistir ese día.
        </p>
      </div>

      <div className="gallery-filters reveal">
        <div className="chips">
          <button className={dayFilter === 'all' ? 'chip is-active' : 'chip'} onClick={() => setDayFilter('all')}>Todos los días</button>
          {days.filter((d) => d.status === 'participation').map((d) => (
            <button key={d.id} className={dayFilter === d.id ? 'chip is-active' : 'chip'} onClick={() => setDayFilter(d.id)}>
              {d.label}
            </button>
          ))}
        </div>
        <div className="chips">
          <button className={typeFilter === 'all' ? 'chip is-active' : 'chip'} onClick={() => setTypeFilter('all')}>Todo tipo</button>
          <button className={typeFilter === 'conference' ? 'chip is-active' : 'chip'} onClick={() => setTypeFilter('conference')}>Conferencias</button>
          <button className={typeFilter === 'workshop' ? 'chip is-active' : 'chip'} onClick={() => setTypeFilter('workshop')}>Talleres</button>
        </div>
        <span className="gallery-count">{totalVisible} evidencias visibles</span>
      </div>

      <div className="gallery-grid">
        {groups.map((group) => {
          const index = slide[group.activity.id] || 0;
          const current = group.items[index % group.items.length];
          return (
            <article className="gallery-card reveal" key={group.activity.id}>
              <div className="gallery-image-wrap">
                <button
                  className="gallery-image-btn"
                  onClick={() => openLightbox(group.items, index)}
                  aria-label={`Ampliar evidencia de ${group.activity.title}`}
                >
                  <img src={current.src} alt={current.alt} loading="lazy" />
                  <span className="gallery-zoom"><Icon name="image" size={16} /> Ampliar</span>
                </button>
                {group.items.length > 1 && (
                  <>
                    <button
                      className="gallery-nav prev"
                      onClick={() => setSlide((s) => ({ ...s, [group.activity.id]: (index - 1 + group.items.length) % group.items.length }))}
                      aria-label="Evidencia anterior"
                    >
                      ‹
                    </button>
                    <button
                      className="gallery-nav next"
                      onClick={() => setSlide((s) => ({ ...s, [group.activity.id]: (index + 1) % group.items.length }))}
                      aria-label="Evidencia siguiente"
                    >
                      ›
                    </button>
                    <span className="gallery-counter">{index + 1} / {group.items.length}</span>
                  </>
                )}
              </div>
              <div className="print-gallery">
                {group.items.map((item) => (
                  <figure key={item.src}>
                    <img src={item.src} alt={item.alt} />
                    <figcaption>{item.caption}</figcaption>
                  </figure>
                ))}
              </div>
              <div className="gallery-card-body">
                <span className={`tag tag-${group.activity.type}`}>
                  {group.activity.type === 'workshop' ? 'Taller' : 'Conferencia'} · {days.find((d) => d.id === group.activity.day)?.label}
                </span>
                <h4>{group.activity.title}</h4>
                <p>{current.caption}</p>
              </div>
            </article>
          );
        })}
      </div>

      {groups.length === 0 && (
        <div className="empty-state">
          <Icon name="image" size={26} />
          <p>No hay evidencias para esta combinación de filtros.</p>
        </div>
      )}
    </section>
  );
}
