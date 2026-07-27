import { redes, perfil } from "../data/portfolioData";
import { GithubIcon, LinkedinIcon, BriefcaseIcon, MailIcon, PhoneIcon, LocationIcon } from "./icons";
import SectionHeading from "./SectionHeading";
import ScrollReveal from "./ScrollReveal";

const items = [
  { href: redes.linkedin, label: "LinkedIn", desc: "Conoce mi perfil profesional.", Icon: LinkedinIcon },
  { href: redes.computrabajo, label: "CompuTrabajo", desc: "Disponible para nuevas oportunidades.", Icon: BriefcaseIcon },
  { href: redes.github, label: "GitHub", desc: "Explora mis proyectos y repositorios.", Icon: GithubIcon },
  { href: redes.email, label: perfil.datosGenerales.email, desc: "Escríbeme directamente por correo.", Icon: MailIcon }
];

function Contact() {
  return (
    <section id="contacto" className="section section--dark">
      <div className="container">
        <SectionHeading
          eyebrow="Contacto"
          title="Hablemos de tu próximo proyecto"
          description="Estoy abierto a colaborar, aprender nuevas cosas y aportar en equipos donde pueda crecer y convertir ideas en resultados reales."
        />

        <div className="contact__panel">
          <ScrollReveal className="contact__summary" as="div">
            <h3>Disponibilidad para trabajar</h3>
            <p>Me interesa formar parte de proyectos reales, seguir creciendo como desarrollador y aportar con responsabilidad y actitud positiva.</p>
            <div className="contact__details">
              <div>
                <LocationIcon />
                <span>{perfil.datosGenerales.ubicacion}</span>
              </div>
              <div>
                <PhoneIcon />
                <span>{perfil.datosGenerales.telefono}</span>
              </div>
            </div>
          </ScrollReveal>

          <div className="contact__grid">
            {items.map(({ href, label, desc, Icon }) => (
              <a key={label} href={href} target={href.startsWith("mailto:") ? undefined : "_blank"} rel="noreferrer" className="contact__card">
                <Icon className="contact__icon" />
                <div>
                  <h3>{label}</h3>
                  <p>{desc}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;