import React from 'react';
import Icon from './Icons.jsx';
import { student, stats, days } from '../data/congress.js';

const data = [
  { icon: 'user', label: 'Estudiante', value: student.name },
  { icon: 'file', label: 'Matrícula / Grupo', value: `${student.enrollment} · ${student.group}` },
  { icon: 'layers', label: 'Programa', value: student.program },
  { icon: 'calendar', label: 'Cuatrimestre', value: student.semester },
  { icon: 'sparkles', label: 'Asignatura', value: student.subject },
  { icon: 'users', label: 'Docente', value: student.teacher },
];

export default function Hero() {
  const scrollToTimeline = () =>
    document.getElementById('linea')?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <section id="inicio" className="hero">
      <div className="hero-glow hero-glow-one" aria-hidden="true" />
      <div className="hero-glow hero-glow-two" aria-hidden="true" />
      <div className="hero-grid" aria-hidden="true" />

      <div className="hero-inner">
        <div className="hero-content">
          <div className="eyebrow reveal">
            <Icon name="sparkles" size={15} />
            Memoria académica · UTXJ · 2026
          </div>

          <div className="hero-title-wrap reveal reveal-delay-1">
            <div className="hero-emblem" aria-hidden="true">
              <span className="hero-emblem-top">CONGRESO INTERNACIONAL</span>
              <span className="hero-emblem-main">NEXT<span>26</span></span>
              <span className="hero-emblem-bottom">INNOVACIÓN · TECNOLOGÍA · EDUCACIÓN</span>
            </div>
            <h1>
              CONGRESO <span>NEXT26</span>
            </h1>
            <p className="hero-subtitle">Mi experiencia de aprendizaje, tecnología e innovación digital</p>
          </div>

          <p className="hero-description reveal reveal-delay-2">
            Una memoria digital que reúne las experiencias, conferencias, talleres, evidencias y
            aprendizajes relacionados con mi participación en el Congreso NEXT26, como parte de mi
            formación académica y profesional en Ingeniería en Tecnologías de la Información e
            Innovación Digital.
          </p>

          <div className="hero-actions reveal reveal-delay-3">
            <button className="btn btn-primary" onClick={scrollToTimeline}>
              Explorar mi línea de tiempo <Icon name="arrowDown" size={17} />
            </button>
            <a className="btn btn-ghost" href="#programa">
              Ver programa oficial <Icon name="arrow" size={17} />
            </a>
          </div>

          <div className="hero-days reveal reveal-delay-3" aria-label="Jornadas del congreso">
            {days.map((day) => (
              <span key={day.id} className={day.status === 'no-assignment' ? 'day-pill is-muted' : 'day-pill'}>
                {day.label} <small>{day.short}</small>
              </span>
            ))}
          </div>
        </div>

        <aside className="hero-card reveal reveal-delay-2" aria-label="Datos académicos">
          <div className="hero-card-head">
            <span className="dot-row" aria-hidden="true">
              <i /> <i /> <i />
            </span>
            <span>Ficha académica</span>
          </div>
          <div className="hero-card-body">
            <p className="hero-card-university">{student.university}</p>
            <div className="hero-card-list">
              {data.map((item) => (
                <div className="data-row" key={item.label}>
                  <span className="data-icon"><Icon name={item.icon} size={16} /></span>
                  <span className="data-text">
                    <small>{item.label}</small>
                    <strong>{item.value}</strong>
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="hero-card-foot">
            <span>{student.event} · {student.year}</span>
            <span className="live-dot" aria-hidden="true" />
          </div>
        </aside>
      </div>

      <div className="stats-strip" aria-label="Indicadores de la memoria digital">
        <div className="stat-item">
          <strong>{stats.conferences}</strong>
          <span>Conferencias</span>
        </div>
        <div className="stat-item">
          <strong>{stats.workshops}</strong>
          <span>Talleres</span>
        </div>
        <div className="stat-item">
          <strong>{stats.evidences}</strong>
          <span>Evidencias</span>
        </div>
        <div className="stat-item">
          <strong>{stats.participationDays}</strong>
          <span>Jornadas con participación</span>
        </div>
        <div className="stat-item">
          <strong>{stats.noAssignmentDays}</strong>
          <span>Jornada sin actividades</span>
        </div>
      </div>
    </section>
  );
}
