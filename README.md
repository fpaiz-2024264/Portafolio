# Portafolio de Desarrollador

Portafolio personal construido con **React + Vite (JavaScript)**, tema azul y blanco. Incluye todas las secciones típicas de un portafolio profesional: bienvenida, sobre mí, habilidades, educación/experiencia, galería de proyectos, portafolio de proyectos y contacto (LinkedIn, CompuTrabajo, GitHub, correo).

## Cómo ejecutarlo

Necesitas [Node.js](https://nodejs.org/) instalado (versión 18 o superior).

```bash
npm install
npm run dev
```

Abre la URL que te muestre la terminal (normalmente `http://localhost:5173`).

Para generar la versión de producción:

```bash
npm run build
npm run preview
```

## Cómo personalizarlo

**Todo tu contenido vive en un solo archivo:** `src/data/portfolioData.js`.

Ahí puedes editar:

- `perfil`: tu nombre, título profesional, frase de bienvenida, foto, descripción y datos generales (edad, contacto, etc.).
- `habilidades`: tus tecnologías y el porcentaje de dominio de cada una (se dibuja como gráfica de anillo).
- `educacion` y `experiencia`: tu trayectoria académica y laboral/prácticas.
- `vistasProyectos`: capturas generales para la galería.
- `proyectos`: cada proyecto con título, descripción, tecnologías usadas, enlace a GitHub y captura.
- `redes`: tus enlaces de LinkedIn, CompuTrabajo, GitHub y correo.

No necesitas tocar los componentes para actualizar el contenido; solo edita ese archivo.

### Reemplazar imágenes

Las imágenes de ejemplo usan `placehold.co` como marcador de posición. Sustitúyelas por tus propias capturas: colócalas dentro de `src/assets/` o `public/`, impórtalas o referencia su ruta, y actualiza las URLs en `portfolioData.js`.

## Estructura del proyecto

```
src/
  components/   -> Un componente por sección (Navbar, Hero, About, Skills, Resume, ProjectGallery, Projects, Contact, Footer)
  data/         -> portfolioData.js (todo el contenido editable)
  index.css     -> Estilos globales (tema azul y blanco)
  App.jsx       -> Ensambla todas las secciones
  main.jsx      -> Punto de entrada de React
```

## Despliegue

Al ejecutar `npm run build` se genera la carpeta `dist/`, lista para subir a Vercel, Netlify, GitHub Pages o cualquier hosting estático.
