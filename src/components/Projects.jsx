import { proyectos } from "../data/portfolioData";
import SectionHeading from "./SectionHeading";
import ScrollReveal from "./ScrollReveal";
import { JsIcon, NodeIcon, ReactIcon, MongoIcon, ExpressIcon, HtmlIcon, CssIcon, JwtIcon } from "./icons";

const techIcons = {
  JavaScript: <JsIcon className="project-card__tech-icon" />,
  "Node.js": <NodeIcon className="project-card__tech-icon" />,
  React: <ReactIcon className="project-card__tech-icon" />,
  MongoDB: <MongoIcon className="project-card__tech-icon" />,
  Express: <ExpressIcon className="project-card__tech-icon" />,
  HTML: <HtmlIcon className="project-card__tech-icon" />,
  CSS: <CssIcon className="project-card__tech-icon" />,
  JWT: <JwtIcon className="project-card__tech-icon" />,
};

function ProjectCard({ titulo, descripcion, tecnologias, repoUrl, demoUrl, imagenUrl }) {
  return (
    <article className="project-card">
      <div className="project-card__image-wrap">
        <img src={imagenUrl} alt={titulo} loading="lazy" className="project-card__image" />
        <div className="project-card__overlay">
          <span>Proyecto destacado</span>
        </div>
      </div>

      <div className="project-card__body">
        <h3 className="project-card__title">{titulo}</h3>
        <p className="project-card__desc">{descripcion}</p>

        <div className="project-card__tech">
          {tecnologias.map((tec) => (
            <span key={tec} className="project-card__tag">
              {techIcons[tec] && <span className="project-card__tech-icon-wrap">{techIcons[tec]}</span>}
              {tec}
            </span>
          ))}
        </div>

        <div className="project-card__links">
          {repoUrl && (
            <a href={repoUrl} target="_blank" rel="noreferrer" className="btn btn--primary btn--small">
              GitHub
            </a>
          )}
          {demoUrl && (
            <a href={demoUrl} target="_blank" rel="noreferrer" className="btn btn--outline btn--small">
              Demo
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function Projects() {
  return (
    <section id="proyectos" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Proyectos"
          title="Aplicaciones construidas con enfoque, lógica y propósito"
          description="Cada proyecto refleja una etapa de aprendizaje y me ha ayudado a fortalecer mis habilidades para enfrentar retos reales."
        />

        <div className="projects__grid">
          {proyectos.map((proyecto) => (
            <ScrollReveal key={proyecto.titulo} as="div">
              <ProjectCard {...proyecto} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;