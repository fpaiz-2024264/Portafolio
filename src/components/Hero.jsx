import { perfil } from "../data/portfolioData";
import ScrollReveal from "./ScrollReveal";

function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero__backdrop" />
      <div className="hero__orb hero__orb--one" />
      <div className="hero__orb hero__orb--two" />

      <div className="container hero__container">
        <ScrollReveal className="hero__content" as="div">
          <span className="hero__eyebrow">Disponible para trabajar • Junior Full Stack</span>
          <h1 className="hero__title">
            Hola, soy <span>{perfil.nombre}</span>
          </h1>
          <h2 className="hero__subtitle">{perfil.titulo}</h2>
          <p className="hero__description">{perfil.descripcion}</p>
          <blockquote className="hero__quote">“{perfil.frase}”</blockquote>

          <div className="hero__actions">
            <a href="#proyectos" className="btn btn--primary">
              Ver proyectos
            </a>
            <a href="/cv.pdf" download="Franklin-Stev-Paiz-CV.pdf" target="_blank" rel="noreferrer" className="btn btn--outline">
              Descargar CV
            </a>
          </div>

          <div className="hero__highlights">
            <span>React</span>
            <span>Node.js</span>
            <span>MongoDB</span>
            <span>APIs REST</span>
          </div>
        </ScrollReveal>

        <ScrollReveal className="hero__visual" as="div">
          <div className="hero__photo-frame">
            <img src={perfil.fotoUrl} alt={perfil.nombre} />
          </div>
          <div className="hero__panel">
            <span>Actualmente</span>
            <strong>{perfil.datosGenerales.estudiando}</strong>
            <p>{perfil.datosGenerales.aniosExperiencia}</p>
          </div>
        </ScrollReveal>
      </div>

      <a href="#sobre-mi" className="hero__scroll" aria-label="Ir a la siguiente sección">
        <span></span>
      </a>
    </section>
  );
}

export default Hero;