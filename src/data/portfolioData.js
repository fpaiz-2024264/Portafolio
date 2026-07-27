// ==========================================================================
// TODOS TUS DATOS EN UN SOLO LUGAR
// Edita este archivo con tu información real. Todos los componentes
// leen sus textos e imágenes desde aquí.
// ==========================================================================

import perfilImg from "../assets/images/StevPaiz.jpg.jpeg";
import bancoImg from "../assets/images/Bancario.jpeg";
import restauranteImg from "../assets/images/Restaurante .jpg.jpeg";
import eventosImg from "../assets/images/image-73.png";
import portfolioImg from "../assets/images/Pc.jpg.jpeg";
import yoImg from "../assets/images/Yop.jpg.jpeg";
import stevImg from "../assets/images/Stev.jpg.jpeg";
import cssImg from "../assets/images/css.png";
import jsImg from "../assets/images/Js.png";
import concentrixImg from "../assets/images/concentrix.svg";
import byteImg from "../assets/images/byte.svg";

export const perfil = {
  nombre: "Franklin Stev Paiz Chávez",

  titulo: "Desarrollador Web Full Stack",

  frase:
    "Cada proyecto es una oportunidad para aprender, mejorar y crear soluciones que generen valor.",

  fotoUrl: perfilImg,

  descripcion:
    "Soy estudiante de Perito en Informática en Fundación Kinal y me apasiona el desarrollo web. Disfruto aprender nuevas tecnologías, desarrollar aplicaciones y resolver problemas mediante la programación. Me considero una persona responsable, comprometida y enfocada en alcanzar las metas que me propongo. Mi objetivo es seguir creciendo como desarrollador Full Stack, adquirir experiencia profesional y en el futuro crear mi propia empresa de tecnología.",

  datosGenerales: {
    edad: "18 años",
    ubicacion: "Ciudad Quetzal, San Juan Sacatepéquez, Guatemala",
    email: "stev.paiz@gmail.com",
    telefono: "+502 4143-0307",
    aniosExperiencia: "2 años desarrollando proyectos Full Stack",
    estudiando: "Perito en Informática - Fundación Kinal (2024 - 2026)"
  }
};

// ==========================================================================
// HABILIDADES
// ==========================================================================

export const habilidades = [
  {
    nombre: "HTML",
    nivel: 78,
    categoria: "Frontend"
  },
  {
    nombre: "CSS",
    nivel: 75,
    categoria: "Frontend"
  },
  {
    nombre: "JavaScript",
    nivel: 76,
    categoria: "Frontend"
  },
  {
    nombre: "React",
    nivel: 72,
    categoria: "Frontend"
  },
  {
    nombre: "Node.js",
    nivel: 74,
    categoria: "Backend"
  },
  {
    nombre: "Express",
    nivel: 73,
    categoria: "Backend"
  },
  {
    nombre: "MongoDB",
    nivel: 70,
    categoria: "Base de Datos"
  },
  {
    nombre: "MySQL",
    nivel: 73,
    categoria: "Base de Datos"
  },
  {
    nombre: "SQL Server",
    nivel: 68,
    categoria: "Base de Datos"
  },
  {
    nombre: "Java",
    nivel: 70,
    categoria: "Programación"
  },
  {
    nombre: "Git",
    nivel: 72,
    categoria: "Control de Versiones"
  },
  {
    nombre: "Postman",
    nivel: 74,
    categoria: "Herramientas"
  },
  {
    nombre: "JWT",
    nivel: 69,
    categoria: "Seguridad"
  },
  {
    nombre: "Docker",
    nivel: 65,
    categoria: "DevOps"
  }
];

// ==========================================================================
// EDUCACIÓN
// ==========================================================================

export const educacion = [
  {
    titulo: "Perito en Informática",
    institucion: "Fundación Kinal",
    periodo: "2024 - 2026",
    descripcion:
      "Formación en desarrollo web, programación orientada a objetos, bases de datos, desarrollo de APIs REST, control de versiones con Git y desarrollo Full Stack mediante proyectos académicos."
  }
];

// ==========================================================================
// EXPERIENCIA
// ==========================================================================

export const experiencia = [
  {
    puesto: "Prácticas de IT",
    empresa: "Concentrix",
    periodo: "2025",
    descripcion:
      "Realicé prácticas profesionales en el área de IT en Concentrix, fortaleciendo conocimientos técnicos, soporte tecnológico, resolución de problemas y trabajo dentro de un ambiente empresarial.",
    imagenUrl: concentrixImg
  },
  {
    puesto: "Prácticas profesionales",
    empresa: "Byte Software (BIT)",
    periodo: "400 horas • 17 de agosto de 2026",
    descripcion:
      "Prácticas profesionales enfocadas en aplicar conocimientos de programación, desarrollo de software, tecnologías empresariales y trabajo profesional dentro del área tecnológica.",
    imagenUrl: byteImg
  },
  {
    puesto: "Desarrollo de proyectos académicos",
    empresa: "Fundación Kinal",
    periodo: "2024 - 2026",
    descripcion:
      "Desarrollo de aplicaciones Full Stack utilizando React, Node.js, Express y MongoDB para fortalecer conocimientos en desarrollo web."
  },
  {
    puesto: "Apoyo en taller de motocicletas",
    empresa: "Negocio familiar",
    periodo: "2023 - Actualidad",
    descripcion:
      "Participación en mantenimiento y reparación de motocicletas, fortaleciendo habilidades de responsabilidad, análisis y resolución de problemas."
  },
  {
    puesto: "Atención al cliente",
    empresa: "Carwash",
    periodo: "2023 - Actualidad",
    descripcion:
      "Experiencia en atención al cliente, organización del trabajo y cumplimiento de responsabilidades."
  }
];

export const certificaciones = [
  {
    titulo: "Diplomado de Inglés Avanzado",
    institucion: "Direct English",
    periodo: "Formación complementaria",
    descripcion:
      "Formación avanzada del idioma inglés para comunicación profesional y desarrollo académico."
  },
  {
    titulo: "Diplomado Musical - Trompeta",
    institucion: "Formación artística",
    periodo: "Formación complementaria",
    descripcion:
      "Formación musical especializada en interpretación de trompeta, disciplina, práctica constante y desarrollo artístico."
  },
  {
    titulo: "Certificado de Mecanografía",
    institucion: "Academia Castejón",
    periodo: "Formación complementaria",
    descripcion:
      "Certificación en mecanografía con desarrollo de velocidad, precisión y dominio del teclado."
  },
  {
    titulo: "Certificado de Excel",
    institucion: "Academia Castejón",
    periodo: "Formación complementaria",
    descripcion:
      "Certificación en manejo de Excel para hojas de cálculo, fórmulas y organización de información."
  },
  {
    titulo: "Certificado de Word",
    institucion: "Academia Castejón",
    periodo: "Formación complementaria",
    descripcion:
      "Certificación en procesamiento de texto, formato y creación de documentos profesionales."
  },
  {
    titulo: "Certificado de PowerPoint",
    institucion: "Academia Castejón",
    periodo: "Formación complementaria",
    descripcion:
      "Certificación en diseño de presentaciones profesionales y comunicación visual efectiva."
  }
];

// ==========================================================================
// GALERÍA DE PROYECTOS
// ==========================================================================

export const vistasProyectos = [
  {
    titulo: "Sistema Bancario",
    descripcion: "Aplicación bancaria desarrollada con React y Node.js.",
    imagenUrl: bancoImg,
    alt: "Sistema Bancario"
  },
  {
    titulo: "Sistema Restaurante",
    descripcion: "Sistema para administración de restaurantes.",
    imagenUrl: restauranteImg,
    alt: "Sistema Restaurante"
  },
  {
    titulo: "API Eventos",
    descripcion: "API REST para administración de eventos.",
    imagenUrl: eventosImg,
    alt: "API Eventos"
  },
  {
    titulo: "Portafolio Web",
    descripcion: "Sitio web profesional desarrollado con React.",
    imagenUrl: portfolioImg,
    alt: "Portafolio Web"
  },
  {
    titulo: "Yo como desarrollador",
    descripcion: "Foto personal para reforzar tu identidad visual.",
    imagenUrl: yoImg,
    alt: "Foto personal"
  },
  {
    titulo: "Perfil profesional",
    descripcion: "Imagen de presentación con un estilo más profesional.",
    imagenUrl: stevImg,
    alt: "Perfil profesional"
  },
  {
    titulo: "Tecnología Frontend",
    descripcion: "Imagen destacada para mostrar tu enfoque en UI y diseño.",
    imagenUrl: cssImg,
    alt: "Tecnología Frontend"
  },
  {
    titulo: "Tecnología JavaScript",
    descripcion: "Imagen representativa de tus habilidades con JavaScript.",
    imagenUrl: jsImg,
    alt: "Tecnología JavaScript"
  }
];

// ==========================================================================
// PROYECTOS
// ==========================================================================

export const proyectos = [
  {
    titulo: "Sistema Bancario",
    descripcion:
      "Sistema bancario Full Stack con panel de usuario, gestión de cuentas, movimientos y seguridad con JWT, construido para brindar una experiencia fluida y confiable.",

    tecnologias: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT"
    ],

    repoUrl: "https://github.com/Sistema-Bancario-IN6BV",

    demoUrl: "",

    imagenUrl: bancoImg
  },

  {
    titulo: "Sistema Restaurante",

    descripcion:
      "Aplicación Full Stack para restaurantes con gestión de menú, pedidos, mesas y facturación, diseñada para mejorar el flujo operativo y la experiencia del cliente.",

    tecnologias: [
      "React",
      "Node.js",
      "MongoDB"
    ],

    repoUrl: "https://github.com/Sistema-Bancario-IN6BV/Sistema-Restaurante",

    demoUrl: "",

    imagenUrl: restauranteImg
  },

  {
    titulo: "API Eventos",

    descripcion:
      "API REST para administrar eventos, asistentes y control de inscripciones con rutas seguras y procesamiento eficiente de solicitudes.",

    tecnologias: [
      "Node.js",
      "Express",
      "MongoDB"
    ],

    repoUrl: "https://github.com/fpaiz-2024264",

    demoUrl: "",

    imagenUrl: eventosImg
  },

  {
    titulo: "Portafolio Web",

    descripcion:
      "Portafolio profesional desarrollado con React para presentar mi perfil, habilidades y proyectos.",

    tecnologias: [
      "React",
      "CSS",
      "JavaScript"
    ],

    repoUrl: "https://github.com/fpaiz-2024264",

    demoUrl: "",

    imagenUrl: portfolioImg
  }
];

// ==========================================================================
// REDES SOCIALES
// ==========================================================================

export const redes = {
  github: "https://github.com/fpaiz-2024264",

  linkedin: "https://www.linkedin.com/in/franklin-stev-paiz-chavez-214154425/",

  computrabajo: "#",

  email: "mailto:stev.paiz@gmail.com"
};