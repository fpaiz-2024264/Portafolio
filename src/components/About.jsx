import { perfil } from "../data/portfolioData";
import SectionHeading from "./SectionHeading";
import ScrollReveal from "./ScrollReveal";

const { datosGenerales } = perfil;

const datos = [
  { icon: "👤", label: "Nombre", value: perfil.nombre },
  { icon: "📍", label: "Ubicación", value: datosGenerales.ubicacion },
  { icon: "📧", label: "Correo", value: datosGenerales.email },
  { icon: "📱", label: "Teléfono", value: datosGenerales.telefono },
  { icon: "💼", label: "Experiencia", value: datosGenerales.aniosExperiencia },
  { icon: "🎓", label: "Actualmente", value: datosGenerales.estudiando }
];

function About() {
  return (
    <section id="sobre-mi" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Sobre mí"
          title="Desarrollo experiencias web con enfoque profesional y aprendizaje constante"
          description="Soy una persona responsable, comprometida y curiosa por la tecnología. Me enfoco en crear soluciones útiles, claras y escalables para proyectos reales."
        />

        <div className="about__grid">
          <ScrollReveal className="about__media-card" as="div">
            <img className="about__photo" src={perfil.fotoUrl} alt={perfil.nombre} />
            <div className="about__badge">Disponible para nuevas oportunidades</div>
          </ScrollReveal>

          <ScrollReveal className="about__content" as="div">
            <div className="about__intro">
              <span className="about__tag">Desarrollador Web Full Stack</span>
              <h3 className="about__subtitle">Soy un desarrollador junior listo para aportar valor</h3>
              <p className="about__text">{perfil.descripcion}</p>
              <p className="about__text">
                Disfruto transformar ideas en productos funcionales, aprender nuevas tecnologías y trabajar con disciplina para sostener resultados tangibles.
              </p>
            </div>

            <div className="about__info-grid">
              {datos.map((dato) => (
                <div className="about__info-card" key={dato.label}>
                  <dt>
                    <span>{dato.icon}</span>
                    {dato.label}
                  </dt>
                  <dd>{dato.value}</dd>
                </div>
              ))}
            </div>

            <div className="about__highlights">
              <div className="about__highlight-card">
                <h4>🎯 Objetivo</h4>
                <p>Convertirme en un desarrollador Full Stack con experiencia real, construir soluciones útiles y crecer dentro del sector tecnológico.</p>
              </div>
              <div className="about__highlight-card">
                <h4>⭐ Fortalezas</h4>
                <ul>
                  <li>Responsabilidad</li>
                  <li>Aprendizaje constante</li>
                  <li>Trabajo en equipo</li>
                  <li>Resolución de problemas</li>
                </ul>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

export default About;