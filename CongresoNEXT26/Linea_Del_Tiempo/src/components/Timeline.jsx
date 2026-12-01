import React, { useMemo, useState } from 'react';
import Icon from './Icons.jsx';
import { activities, days } from '../data/congress.js';

const typeFilters = [
  { id: 'all', label: 'Todas las actividades', icon: 'layers' },
  { id: 'conference', label: 'Conferencias', icon: 'user' },
  { id: 'workshop', label: 'Talleres', icon: 'code' },
  { id: 'cancelled', label: 'No realizadas', icon: 'minus' },
  { id: 'none', label: 'Sin participación', icon: 'calendar' },
];

function SpeakerPhoto({ activity }) {
  const photo = activity.day === 'viernes' ? activity.evidence?.[0]?.src : null;
  if (photo) {
    return (
      <figure className="speaker-photo">
        <img src={photo} alt={`Registro visual de la sesión de ${activity.speaker.name}`} loading="lazy" />
        <figcaption>Registro de la sesión (no retrato)</figcaption>
      </figure>
    );
  }
  const initials = activity.speaker.name
    .replace(/^(Dr\.|Dra\.|Ing\.|Mtro\.|Mtra\.|MGTI\.|L\.S\.C\.A\.|I\.T\.I\.C\.|M\.B\.A\.)\s*/, '')
    .split(' ')
    .slice(0, 2)
    .map((word) => word[0])
    .join('');
  return (
    <figure className="speaker-photo is-placeholder">
      <div className="avatar-initials" aria-hidden="true">{initials}</div>
      <figcaption>Sin fotografía disponible</figcaption>
    </figure>
  );
}

function ActivityCard({ activity, isOpen, onToggle, openLightbox }) {
  const cancelled = activity.status === 'cancelled';
  const notes = activity.notes;

  return (
    <article className={`timeline-card ${cancelled ? 'is-cancelled' : ''} ${isOpen ? 'is-expanded' : ''}`}>
      <div className="timeline-dot" aria-hidden="true">
        <Icon name={cancelled ? 'minus' : activity.type === 'workshop' ? 'code' : 'sparkles'} size={15} />
      </div>

      <div className="card-head">
        <div className="card-head-top">
          <span className="card-time"><Icon name="clock" size={14} /> {activity.time}</span>
          <div className="card-badges">
            <span className={`tag tag-${activity.type}`}>
              {activity.type === 'workshop' ? 'Taller' : 'Conferencia'}
            </span>
            {cancelled ? (
              <span className="tag tag-cancelled">No realizada</span>
            ) : (
              <span className="tag tag-attended">Participé</span>
            )}
          </div>
        </div>
        <h4>{activity.title}</h4>
        <div className="card-speaker">
          <span className="speaker-avatar" aria-hidden="true">
            {cancelled ? '—' : activity.speaker.name.replace(/^(Dr\.|Dra\.|Ing\.|Mtro\.|Mtra\.|MGTI\.|L\.S\.C\.A\.|I\.T\.I\.C\.|M\.B\.A\.)\s*/, '').charAt(0)}
          </span>
          <span>
            <strong>{activity.speaker.name}</strong>
            <small>{activity.speaker.degree ? `${activity.speaker.degree} · ` : ''}{activity.speaker.role} · {activity.modality} · {activity.location}</small>
          </span>
        </div>
        <p className="card-summary">{activity.summary}</p>

        {cancelled ? (
          <div className="cancelled-note"><Icon name="minus" size={16} /> {activity.cancellation}</div>
        ) : (
          <button
            className="expand-btn"
            onClick={onToggle}
            aria-expanded={isOpen}
            aria-controls={`detail-${activity.id}`}
          >
            {isOpen ? 'Ocultar mi experiencia' : 'Ver mi experiencia'}
            <Icon name={isOpen ? 'up' : 'chevron'} size={17} />
          </button>
        )}
      </div>

      {!cancelled && notes && (
        <div id={`detail-${activity.id}`} className={`card-detail ${isOpen ? 'is-open' : ''}`} hidden={!isOpen}>
          <div className="detail-grid">
            <div className="detail-main">
              <div className="detail-section">
                <h5><Icon name="sparkles" size={16} /> Tema principal</h5>
                <p>{notes.theme}</p>
              </div>

              <div className="detail-section">
                <h5><Icon name="file" size={16} /> Mis apuntes</h5>
                <p className="synthesis-note">
                  Síntesis elaborada a partir del título, la descripción, la temática y las
                  evidencias disponibles; no constituye una transcripción literal de la ponencia.
                </p>
                {notes.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="detail-section">
                <h5><Icon name="layers" size={16} /> Conceptos principales</h5>
                <ul className="concept-list">
                  {notes.concepts.map((concept) => (
                    <li key={concept.term}><strong>{concept.term}</strong><span>{concept.text}</span></li>
                  ))}
                </ul>
              </div>

              <div className="detail-section">
                <h5><Icon name="arrow" size={16} /> Aplicaciones prácticas</h5>
                <p>{notes.applications}</p>
              </div>

              <div className="detail-section">
                <h5><Icon name="users" size={16} /> Relación con mi carrera</h5>
                <p>{notes.career}</p>
              </div>

              <div className="detail-section reflection">
                <h5><Icon name="heart" size={16} /> Reflexión personal</h5>
                <p>{notes.reflection}</p>
              </div>
            </div>

            <aside className="detail-side">
              <SpeakerPhoto activity={activity} />
              <div className="speaker-meta">
                <strong>{activity.speaker.name}</strong>
                {activity.speaker.affiliation && <span>{activity.speaker.affiliation}</span>}
                {activity.speaker.note && <small>{activity.speaker.note}</small>}
              </div>

              {activity.evidence.length > 0 && (
                <div className="detail-evidence">
                  <h5><Icon name="image" size={15} /> Evidencias de participación</h5>
                  <div className="mini-gallery">
                    {activity.evidence.map((item, index) => (
                      <button
                        key={item.src}
                        onClick={() => openLightbox(activity.evidence, index)}
                        aria-label={`Ampliar evidencia: ${item.caption}`}
                      >
                        <img src={item.src} alt={item.alt} loading="lazy" />
                      </button>
                    ))}
                  </div>
                  {activity.evidence.length === 1 && (
                    <p className="mini-caption">{activity.evidence[0].caption}</p>
                  )}
                </div>
              )}

              <div className="tag-cloud">
                {activity.tags.map((tag) => <span key={tag}>#{tag}</span>)}
              </div>
            </aside>
          </div>
        </div>
      )}
    </article>
  );
}

export default function Timeline({ openLightbox, printing }) {
  const [dayFilter, setDayFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [expanded, setExpanded] = useState({});

  const visible = useMemo(
    () =>
      activities.filter((activity) => {
        if (printing) return true;
        const dayOk = dayFilter === 'all' || activity.day === dayFilter;
        const typeOk =
          typeFilter === 'all' ||
          (typeFilter === 'cancelled' && activity.status === 'cancelled') ||
          (typeFilter === 'none' && activity.day === 'martes') ||
          activity.type === typeFilter;
        return dayOk && typeOk;
      }),
    [dayFilter, typeFilter, printing]
  );

  const showTuesday =
    printing ||
    ((dayFilter === 'all' || dayFilter === 'martes') &&
      typeFilter !== 'conference' &&
      typeFilter !== 'workshop' &&
      typeFilter !== 'cancelled');

  return (
    <section id="linea" className="section timeline-section">
      <div className="section-heading reveal">
        <span className="section-index">02 / Recorrido cronológico</span>
        <h2>Mi <span>línea de tiempo</span></h2>
        <p>
          Cuatro jornadas de participación y un martes sin actividades asignadas, presentados en
          el orden del congreso. Cada tarjeta puede desplegarse para consultar apuntes, conceptos y
          evidencias.
        </p>
      </div>

      <div className="filters reveal" aria-label="Filtros de la línea de tiempo">
        <div className="filter-group">
          <span className="filter-label"><Icon name="calendar" size={14} /> Día</span>
          <div className="chips">
            <button className={dayFilter === 'all' ? 'chip is-active' : 'chip'} onClick={() => setDayFilter('all')}>Todos</button>
            {days.map((d) => (
              <button key={d.id} className={dayFilter === d.id ? 'chip is-active' : 'chip'} onClick={() => setDayFilter(d.id)}>
                {d.label}
              </button>
            ))}
          </div>
        </div>
        <div className="filter-group">
          <span className="filter-label"><Icon name="filter" size={14} /> Actividad</span>
          <div className="chips">
            {typeFilters.map((filter) => (
              <button
                key={filter.id}
                className={typeFilter === filter.id ? 'chip is-active' : 'chip'}
                onClick={() => setTypeFilter(filter.id)}
              >
                <Icon name={filter.icon} size={13} /> {filter.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="timeline-wrap">
        <div className="timeline-spine" aria-hidden="true" />

        {days.map((day) => {
          const dayItems = visible.filter((activity) => activity.day === day.id);
          const isTuesday = day.id === 'martes';
          if (!dayItems.length && !(isTuesday && showTuesday)) return null;

          return (
            <div className="timeline-day reveal" key={day.id}>
              <header className="timeline-day-head">
                <span className="day-node" aria-hidden="true"><Icon name={isTuesday ? 'calendar' : 'clock'} size={16} /></span>
                <div>
                  <span className="micro-label">{day.short}</span>
                  <h3>{day.label}</h3>
                  <p>{day.date} · {day.note}</p>
                </div>
                {!isTuesday && <span className="day-count">{dayItems.length} actividades</span>}
              </header>

              {isTuesday ? (
                <div className="timeline-card is-tuesday">
                  <div className="timeline-dot" aria-hidden="true"><Icon name="calendar" size={15} /></div>
                  <div className="card-head">
                    <div className="card-head-top">
                      <span className="card-time">Jornada completa</span>
                      <span className="tag tag-muted">Sin actividades asignadas</span>
                    </div>
                    <h4>Martes — Sin actividades asignadas</h4>
                    <div className="tuesday-body">
                      <p><strong>Estado:</strong> Sin participación.</p>
                      <p>
                        Durante esta jornada del Congreso NEXT26 no tuve actividades asignadas,
                        debido a que no fui seleccionada para asistir el día martes. Por esta razón,
                        no participé en las conferencias ni en los talleres programados para ese día
                        y no cuento con evidencias personales correspondientes a dicha jornada.
                      </p>
                    </div>
                    <div className="tuesday-empty">
                      <Icon name="calendar" size={20} />
                      <span>Sin conferencias · Sin talleres · Sin evidencias · Sin apuntes</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="day-activities">
                  {dayItems.map((activity) => (
                    <ActivityCard
                      key={activity.id}
                      activity={activity}
                      isOpen={printing || Boolean(expanded[activity.id])}
                      onToggle={() => setExpanded((prev) => ({ ...prev, [activity.id]: !prev[activity.id] }))}
                      openLightbox={openLightbox}
                    />
                  ))}
                </div>
              )}
            </div>
          );
        })}

        {visible.length === 0 && !showTuesday && (
          <div className="empty-state">
            <Icon name="filter" size={26} />
            <p>No hay actividades para esta combinación de filtros.</p>
          </div>
        )}
      </div>
    </section>
  );
}
