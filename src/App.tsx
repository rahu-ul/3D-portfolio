import { Nav } from './components/layout/Nav'
import { Footer } from './components/layout/Footer'
import { Hero } from './sections/Hero'
import { Impact } from './sections/Impact'
import { Work } from './sections/Work'
import { Lab } from './sections/Lab'
import { About } from './sections/About'
import { Skills } from './sections/Skills'
import { Contact } from './sections/Contact'

export default function App() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Impact />
        <Work />
        <Lab />
        <About />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
