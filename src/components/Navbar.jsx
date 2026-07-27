import { useEffect, useState } from "react";
import { perfil } from "../data/portfolioData";

const links = [
  { href: "#inicio", label: "Inicio" },
  { href: "#sobre-mi", label: "Sobre mí" },
  { href: "#habilidades", label: "Habilidades" },
  { href: "#trayectoria", label: "Trayectoria" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#contacto", label: "Contacto" }
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#inicio");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = links.map((link) => document.querySelector(link.href));
      const scroll = window.scrollY + 150;

      sections.forEach((section, index) => {
        if (!section) return;

        if (scroll >= section.offsetTop && scroll < section.offsetTop + section.offsetHeight) {
          setActive(links[index].href);
        }
      });
    };

    const handleResize = () => {
      if (window.innerWidth > 768) setOpen(false);
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleResize);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <header className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <div className="container navbar__inner">
        <a href="#inicio" className="navbar__brand" onClick={() => setOpen(false)}>
          <div className="navbar__logo">FP</div>
          <div className="navbar__brand-info">
            <span>{perfil.nombre}</span>
            <small>Full Stack Developer</small>
          </div>
        </a>

        <button className={`navbar__toggle ${open ? "is-open" : ""}`} onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Abrir menú">
          <span />
          <span />
          <span />
        </button>

        <nav className={`navbar__links ${open ? "is-open" : ""}`}>
          {links.map((link) => (
            <a key={link.href} href={link.href} className={active === link.href ? "navbar__link is-active" : "navbar__link"} onClick={() => { setOpen(false); setActive(link.href); }}>
              {link.label}
            </a>
          ))}

          <a href="/cv.pdf" className="btn btn--primary navbar__cv" target="_blank" rel="noopener noreferrer">
            Descargar CV
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;