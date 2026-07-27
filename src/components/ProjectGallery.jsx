import { vistasProyectos } from "../data/portfolioData";
import SectionHeading from "./SectionHeading";
import ScrollReveal from "./ScrollReveal";

function ProjectGallery() {
  return (
    <section id="galeria" className="section section--alt">
      <div className="container">
        <SectionHeading
          eyebrow="Galería"
          title="Una vista rápida de mis proyectos"
          description="Algunas muestras visuales de las soluciones que he desarrollado durante mi aprendizaje."
        />

        <div className="gallery">
          {vistasProyectos.map((proyecto, index) => (
            <ScrollReveal key={index} className="gallery__card" as="article">
              <img src={proyecto.imagenUrl} alt={proyecto.alt} loading="lazy" className="gallery__image" />
              <div className="gallery__overlay">
                <h3>{proyecto.titulo}</h3>
                <p>{proyecto.descripcion}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProjectGallery;