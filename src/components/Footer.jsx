import { perfil, redes } from "../data/portfolioData";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__info">
          <h3>{perfil.nombre}</h3>
          <p>Desarrollador Web Full Stack apasionado por construir soluciones modernas, aprender nuevas tecnologías y crecer profesionalmente.</p>
        </div>

        <div className="footer__links">
          <a href={redes.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={redes.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={redes.email}>Correo</a>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>© {year} {perfil.nombre}. Todos los derechos reservados.</p>
        <p>Desarrollado con React, Vite y mucha dedicación.</p>
      </div>
    </footer>
  );
}

export default Footer;