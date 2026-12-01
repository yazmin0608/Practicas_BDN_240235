import React from 'react';
import Icon from './Icons.jsx';
import { interests, growthSteps, student } from '../data/congress.js';

export function Conclusions() {
  return (
    <section id="conclusiones" className="section conclusions-section">
      <div className="conclusion-layout">
        <div className="section-heading reveal">
          <span className="section-index">04 / Síntesis personal</span>
          <h2>Mis <span>conclusiones</span></h2>
          <p>Redacción en primera persona propuesta para mi revisión.</p>
        </div>
        <div className="prose-card reveal reveal-delay-1">
          <div className="quote-mark" aria-hidden="true">“</div>
          <p>
            Mi participación en el Congreso NEXT26 representó una oportunidad para ampliar mi
            perspectiva sobre la tecnología y reconocer la importancia de continuar preparándome
            profesionalmente. Las temáticas abordadas —procesamiento de lenguaje natural, IA
            responsable, modelos y agentes, ingeniería social, análisis de datos, seguridad
            informática, aprendizaje automático aplicado a la salud, pruebas automatizadas,
            observabilidad y ecosistemas digitales— me permitieron relacionar los conocimientos
            que he adquirido durante mi carrera con las necesidades y tendencias actuales del sector
            tecnológico.
          </p>
          <p>
            Uno de los aspectos que considero más importantes de esta experiencia es comprender
            que el desarrollo tecnológico no consiste únicamente en aprender a utilizar herramientas
            o lenguajes de programación, sino también en desarrollar la capacidad de adaptarse,
            analizar problemas, tomar decisiones y proponer soluciones innovadoras. El taller de
            pruebas automatizadas y observabilidad me lo recordó de forma muy concreta: una
            aplicación real requiere revisión, diagnóstico y mejoras constantes.
          </p>
          <p>
            Asimismo, considero que conocer diferentes perspectivas profesionales me ayuda a
            identificar las habilidades que necesito fortalecer y las áreas en las que me gustaría
            especializarme en el futuro. Las charlas sobre trayectorias, copilotos en el aula y
            diagnóstico médico aumentado me mostraron que la inteligencia artificial puede apoyar
            muchos contextos, siempre que se use con responsabilidad y pensamiento crítico.
          </p>
          <p>
            Aunque no tuve actividades asignadas durante el martes, debido a que no fui seleccionada
            para asistir ese día, valoro las oportunidades de aprendizaje correspondientes a las
            jornadas en las que sí pude participar.
          </p>
          <p>
            Finalmente, considero que el Congreso NEXT26 representa una motivación para continuar
            desarrollando mis conocimientos, mantener una actitud de aprendizaje constante y asumir
            con responsabilidad los retos que implica mi formación como futura ingeniera.
          </p>
        </div>
      </div>
    </section>
  );
}

export function Interests() {
  return (
    <section id="intereses" className="section interests-section">
      <div className="section-heading reveal">
        <span className="section-index">05 / Temáticas que me inspiran</span>
        <h2>Mis <span>puntos de interés</span></h2>
        <p>
          Áreas que considero relevantes para mi formación académica y profesional, derivadas de
          las conferencias y talleres en los que participé.
        </p>
      </div>
      <div className="interests-grid">
        {interests.map((interest, index) => (
          <article className="interest-card reveal" key={interest.title} style={{ '--delay': `${index * 60}ms` }}>
            <div className="interest-icon"><Icon name={interest.icon} size={22} /></div>
            <h3>{interest.title}</h3>
            <p>{interest.text}</p>
            <span className="interest-related"><Icon name="check" size={14} /> {interest.related}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Goal() {
  return (
    <section id="meta" className="section goal-section">
      <div className="goal-glow" aria-hidden="true" />
      <div className="goal-layout">
        <div className="section-heading reveal">
          <span className="section-index">06 / Proyección</span>
          <h2>Mi meta personal después del <span>Congreso NEXT26</span></h2>
        </div>

        <div className="goal-content reveal reveal-delay-1">
          <div className="prose-card goal-prose">
            <p>
              Después de mi participación en el Congreso NEXT26, mi meta personal es continuar
              fortaleciendo mis conocimientos y habilidades para convertirme en una ingeniera capaz
              de desarrollar soluciones tecnológicas innovadoras, responsables y funcionales.
            </p>
            <p>
              Quiero aprovechar los conocimientos adquiridos durante mi formación académica para
              explorar nuevas áreas de especialización, principalmente aquellas relacionadas con la
              inteligencia artificial, el desarrollo de software, las bases de datos y la seguridad
              informática.
            </p>
            <p>
              Me propongo dedicar tiempo a conocer nuevas herramientas tecnológicas, desarrollar
              proyectos personales, mejorar mis habilidades de programación y fortalecer mi
              capacidad para resolver problemas reales.
            </p>
            <p>
              También quiero aprender a utilizar la inteligencia artificial como una herramienta de
              apoyo para mi crecimiento profesional, sin depender completamente de ella y manteniendo
              siempre mi capacidad de análisis, creatividad y pensamiento crítico.
            </p>
            <p>
              Mi propósito es construir un perfil profesional que combine los conocimientos técnicos
              con la responsabilidad, la ética y la capacidad de adaptación, para enfrentar los
              desafíos que surjan en el futuro.
            </p>
            <p>
              Más allá de concluir mi carrera universitaria, quiero continuar aprendiendo, superar
              mis propias limitaciones y aprovechar cada oportunidad que me permita crecer tanto
              personal como profesionalmente.
            </p>
          </div>

          <div className="goal-steps reveal reveal-delay-2">
            <h3><Icon name="arrow" size={18} /> Acciones para alcanzar mi meta</h3>
            <ol>
              {growthSteps.map((step, index) => (
                <li key={step}><span>{String(index + 1).padStart(2, '0')}</span>{step}</li>
              ))}
            </ol>
          </div>
        </div>

        <blockquote className="goal-quote reveal reveal-delay-3">
          “Mi futuro profesional no depende únicamente de lo que sé hoy, sino de mi disposición
          para seguir aprendiendo, innovando y creciendo cada día.”
        </blockquote>
      </div>
    </section>
  );
}

export function Thanks() {
  return (
    <section id="agradecimientos" className="section thanks-section">
      <div className="thanks-card reveal">
        <div className="thanks-icon"><Icon name="heart" size={26} /></div>
        <span className="section-index">07 / Cierre</span>
        <h2>Agradecimientos</h2>
        <div className="thanks-grid">
          <p>
            Agradezco a la Universidad Tecnológica de Xicotepec de Juárez por promover espacios de
            aprendizaje que complementan nuestra formación académica y nos permiten conocer
            diferentes perspectivas sobre la innovación tecnológica.
          </p>
          <p>
            De igual manera, agradezco al {student.teacher} por fomentar la participación en
            actividades académicas y motivarnos a documentar nuestras experiencias, reflexionar
            sobre los conocimientos adquiridos y reconocer la importancia de continuar desarrollando
            nuestras habilidades profesionales.
          </p>
          <p>
            Finalmente, agradezco a los ponentes, talleristas y organizadores del Congreso NEXT26
            por compartir conocimientos y generar oportunidades de aprendizaje para nuestra formación.
          </p>
        </div>
        <div className="thanks-signature">
          <span>{student.name}</span>
          <small>{student.enrollment} · {student.group} · {student.program}</small>
        </div>
      </div>
    </section>
  );
}
