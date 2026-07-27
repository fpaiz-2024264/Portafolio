import { certificaciones, educacion, experiencia } from "../data/portfolioData";
import SectionHeading from "./SectionHeading";
import ScrollReveal from "./ScrollReveal";

function Timeline({ items, fieldTitle, fieldSubtitle, title }) {
  return (
    <div className="timeline-card">
      <h3 className="timeline-card__title">{title}</h3>
      <ol className="timeline">
        {items.map((item, index) => (
          <li className="timeline__item" key={index}>
            <div className="timeline__dot" />
            <div className="timeline__body">
              <span className="timeline__period">{item.periodo}</span>
              <h4 className="timeline__title">{item[fieldTitle]}</h4>
              <p className="timeline__place">{item[fieldSubtitle]}</p>
              <p className="timeline__desc">{item.descripcion}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function ExperienceCards({ items }) {
  return (
    <div className="experience-cards">
      {items.map((item, index) => (
        <article className="experience-card" key={index}>
          {item.imagenUrl && (
            <img src={item.imagenUrl} alt={item.empresa} className="experience-card__image" />
          )}
          <div className="experience-card__body">
            <span className="experience-card__period">{item.periodo}</span>
            <h4>{item.puesto}</h4>
            <p className="experience-card__company">{item.empresa}</p>
            <p className="experience-card__desc">{item.descripcion}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

import { useState } from "react";

function Resume() {
  const [activeCert, setActiveCert] = useState(null);

  return (
    <section id="trayectoria" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Trayectoria"
          title="Mi camino formativo y profesional"
          description="Cada experiencia ha reforzado mis conocimientos, mi disciplina y mi intención de seguir creciendo como desarrollador."
        />

        <div className="resume__grid">
          <ScrollReveal as="div">
            <Timeline items={educacion} fieldTitle="titulo" fieldSubtitle="institucion" title="🎓 Educación" />
          </ScrollReveal>

          <ScrollReveal as="div">
            <div className="timeline-card">
              <h3 className="timeline-card__title">💼 Experiencia Profesional</h3>
              <ExperienceCards items={experiencia.filter((item) => item.imagenUrl)} />
            </div>
          </ScrollReveal>
        </div>

        <div className="resume__grid resume__grid--single">
          <ScrollReveal as="div">
            <div className="timeline-card">
              <h3 className="timeline-card__title">🏅 Certificaciones y formación complementaria</h3>
              <div className="certification-list">
                {certificaciones.map((item, index) => (
                  <div className="certification-item" key={index}>
                    <div>
                      <h4>{item.titulo}</h4>
                      <p>{item.institucion}</p>
                    </div>
                    <button
                      type="button"
                      className="certification-toggle"
                      onClick={() => setActiveCert(activeCert === index ? null : index)}
                    >
                      Formación complementaria
                    </button>
                    <div className={`certification-detail ${activeCert === index ? "is-open" : ""}`}>
                      <p>{item.descripcion}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

export default Resume;