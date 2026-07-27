import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Resume from './components/Resume.jsx'
import ProjectGallery from './components/ProjectGallery.jsx'
import Projects from './components/Projects.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Resume />
        <ProjectGallery />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
