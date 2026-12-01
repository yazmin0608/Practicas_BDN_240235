import React, { useState } from 'react';
import Icon from './Icons.jsx';
import { activities, days, officialProgram, stats } from '../data/congress.js';

const statusLabel = (activity) => {
  if (activity.status === 'cancelled') return { text: 'No se realizó', className: 'badge-cancelled' };
  if (activity.status === 'attended') return { text: 'Participé', className: 'badge-attended' };
  return { text: 'Sin participación', className: 'badge-muted' };
};

const officialBadge = (attendance) => {
  if (attendance === 'attended') return { text: 'Participé', className: 'badge-attended' };
  if (attendance === 'cancelled') return { text: 'No se realizó', className: 'badge-cancelled' };
  if (attendance === 'not-attended') return { text: 'No asistí', className: 'badge-muted' };
  if (attendance === 'unknown') return { text: 'Sin registro personal', className: 'badge-muted' };
  return null;
};

const kindLabel = (kind) => {
  if (kind === 'workshop') return 'Taller';
  if (kind === 'break') return 'Receso';
  if (kind === 'demo') return 'Demostración';
  if (kind === 'closure') return 'Clausura';
  return 'Conferencia';
};

const kindIcon = (kind) => {
  if (kind === 'workshop') return 'code';
  if (kind === 'demo') return 'layers';
  if (kind === 'break' || kind === 'closure') return 'calendar';
  return 'user';
};

export default function Program({ openLightbox }) {
  const [selectedDay, setSelectedDay] = useState('lunes');
  const [view, setView] = useState('mine');
  const day = days.find((d) => d.id === selectedDay);
  const dayActivities = activities.filter((a) => a.day === selectedDay);
  const officialRows = officialProgram.filter((row) => row.day === selectedDay);
  const cards = dayActivities
    .filter((a) => a.programCard)
    .map((a) => ({
      src: a.programCard,
      alt: `Tarjeta informativa de la actividad: ${a.title}`,
      caption: `${a.time} · ${a.title}`,
    }));

  return (
    <section id="programa" className="section program-section">
      <div className="section-heading reveal">
        <span className="section-index">01 / Agenda</span>
        <h2>Programa del Congreso <span>NEXT26</span></h2>
        <p>
          El programa oficial se transcribió del PDF proporcionado para esta memoria y se muestra
          por separado de mi participación. Las tarjetas originales y las evidencias personales se
          conservan sin modificar.
        </p>
      </div>

      <div className="day-tabs reveal" role="tablist" aria-label="Días del programa">
        {days.map((d) => (
          <button
            key={d.id}
            role="tab"
            aria-selected={selectedDay === d.id}
            className={selectedDay === d.id ? 'day-tab is-active' : 'day-tab'}
            onClick={() => setSelectedDay(d.id)}
          >
            <span>{d.label}</span>
            <small>{d.short}</small>
          </button>
        ))}
      </div>

      <div className="program-grid">
        <div className="agenda-card reveal">
          <div className="agenda-head">
            <div>
              <span className="micro-label">
                {view === 'official' ? 'Programa oficial · PDF' : 'Mi participación'}
              </span>
              <h3>{day.label} · {day.date}</h3>
            </div>
            <span className="agenda-count">
              {(view === 'official' ? officialRows.length : dayActivities.length) || '—'} actividades
            </span>
          </div>

          <div className="view-toggle no-print" role="group" aria-label="Tipo de agenda">
            <button
              type="button"
              className={view === 'mine' ? 'view-btn is-active' : 'view-btn'}
              onClick={() => setView('mine')}
              aria-pressed={view === 'mine'}
            >
              Mi participación
            </button>
            <button
              type="button"
              className={view === 'official' ? 'view-btn is-active' : 'view-btn'}
              onClick={() => setView('official')}
              aria-pressed={view === 'official'}
            >
              Programa oficial
            </button>
          </div>

          {view === 'official' ? (
            <>
              {selectedDay === 'martes' && (
                <p className="program-context-note">
                  El programa oficial sí registra actividades para el martes 24 de noviembre. No fui
                  seleccionada para asistir ese día, así que no participé en ninguna de ellas y no
                  tengo evidencias ni apuntes personales correspondientes.
                </p>
              )}
              <ol className="agenda-list">
                {officialRows.map((row, index) => {
                  const badge = officialBadge(row.attendance);
                  return (
                    <li key={`${row.time}-${row.title}-${index}`} className="agenda-item">
                      <span className="agenda-time">{row.time}</span>
                      <div className="agenda-main">
                        <span className="agenda-type">
                          <Icon name={kindIcon(row.kind)} size={13} />
                          {kindLabel(row.kind)}
                        </span>
                        <h4>{row.title}</h4>
                        {row.speakers.length > 0 && (
                          <p className="agenda-speaker">{row.speakers.join('; ')}</p>
                        )}
                        {row.meta && <p className="agenda-meta">{row.meta}</p>}
                      </div>
                      {badge && <span className={`badge ${badge.className}`}>{badge.text}</span>}
                    </li>
                  );
                })}
              </ol>
            </>
          ) : selectedDay === 'martes' ? (
            <div className="no-assignment-card">
              <div className="no-assignment-icon"><Icon name="calendar" size={26} /></div>
              <span className="badge badge-muted">Sin actividades asignadas</span>
              <h4>Martes — Sin actividades asignadas</h4>
              <p>
                <strong>Estado:</strong> Sin participación.
              </p>
              <p>
                Durante esta jornada del Congreso NEXT26 no tuve actividades asignadas, debido a
                que no fui seleccionada para asistir el día martes. Por esta razón, no participé en
                las conferencias ni en los talleres programados para ese día y no cuento con
                evidencias personales correspondientes a dicha jornada.
              </p>
              <p className="no-assignment-note">
                El programa oficial incluye conferencias y talleres para el martes; se pueden
                consultar en la vista “Programa oficial”. Aquí no se les atribuye participación,
                evidencia ni aprendizaje personal.
              </p>
            </div>
          ) : (
            <ol className="agenda-list">
              {dayActivities.map((activity) => {
                const status = statusLabel(activity);
                return (
                  <li key={activity.id} className="agenda-item">
                    <span className="agenda-time">{activity.time}</span>
                    <div className="agenda-main">
                      <span className="agenda-type">
                        <Icon name={activity.type === 'workshop' ? 'code' : 'user'} size={13} />
                        {activity.type === 'workshop' ? 'Taller' : 'Conferencia'}
                      </span>
                      <h4>{activity.title}</h4>
                      <p className="agenda-speaker">{activity.speaker.name}</p>
                      <p className="agenda-meta">
                        {activity.modality} · {activity.location}
                      </p>
                      {activity.status === 'cancelled' && (
                        <p className="agenda-cancel">{activity.cancellation}</p>
                      )}
                    </div>
                    <span className={`badge ${status.className}`}>{status.text}</span>
                  </li>
                );
              })}
            </ol>
          )}
        </div>

        <div className="program-card-panel reveal reveal-delay-1">
          <div className="panel-head">
            <div>
              <span className="micro-label">Documento original</span>
              <h3>Tarjetas del programa</h3>
            </div>
            <Icon name="file" size={20} />
          </div>
          <p className="panel-note">
            Se preservaron las tarjetas originales de cada actividad. Selecciona una para ampliarla.
          </p>
          {cards.length ? (
            <div className="program-card-grid">
              {cards.map((card, index) => (
                <button
                  key={card.src}
                  className="program-thumb"
                  onClick={() => openLightbox(cards, index)}
                  aria-label={`Ampliar: ${card.caption}`}
                >
                  <img src={card.src} alt={card.alt} loading="lazy" />
                  <span className="thumb-overlay"><Icon name="image" size={16} /> Ampliar</span>
                </button>
              ))}
            </div>
          ) : (
            <div className="empty-panel">
              <Icon name="calendar" size={28} />
              <p>Sin documentos de programa para esta jornada.</p>
            </div>
          )}
          <div className="source-note">
            <Icon name="check" size={15} />
            <span>
              Fuente: “Programa de Actividades Congreso NEXT UTXJ 2026.pdf” ({stats.officialProgramActivities} filas). Las tarjetas originales complementan la agenda personal.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
