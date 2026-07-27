import { habilidades } from "../data/portfolioData";
import SectionHeading from "./SectionHeading";
import ScrollReveal from "./ScrollReveal";

function SkillCard({ nombre, nivel, categoria }) {
  return (
    <div className="skill-card">
      <div className="skill-card__header">
        <h3>{nombre}</h3>
        <span>{nivel}%</span>
      </div>
      <div className="skill-card__bar">
        <div className="skill-card__progress" style={{ width: `${nivel}%` }} />
      </div>
      <p>{categoria}</p>
    </div>
  );
}

function Skills() {
  const groupedSkills = habilidades.reduce((acc, skill) => {
    const category = acc[skill.categoria] || [];
    category.push(skill);
    acc[skill.categoria] = category;
    return acc;
  }, {});

  return (
    <section id="habilidades" className="section section--alt">
      <div className="container">
        <SectionHeading
          eyebrow="Habilidades"
          title="Competencias técnicas con enfoque práctico"
          description="Estas son algunas de las tecnologías con las que he trabajo y sigo fortaleciendo desde la práctica y los proyectos."
        />

        <div className="skills__grid">
          {Object.entries(groupedSkills).map(([categoria, skills], index) => (
            <ScrollReveal key={categoria} className="skills__group" as="div">
              <div className="skills__group-header">
                <h3>{categoria}</h3>
                <span>{skills.length} habilidades</span>
              </div>
              <div className="skills__cards">
                {skills.map((habilidad) => (
                  <SkillCard key={habilidad.nombre} {...habilidad} />
                ))}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;