import { Nav } from './Components/Nav'
import { Hero } from './Components/Hero'
import { Work } from './Components/Work'
import { OtherWork } from './Components/OtherWork'
import { Experience } from './Components/Experience'
import { Capabilities } from './Components/Capabilities'
import { Contact } from './Components/Contact'
import { Footer } from './Components/Footer'
import { useReveal } from './hooks/useReveal'

function App() {
  useReveal()

  return (
    <>
      <Nav />
      <main id="top">
        <Hero />
        <Work />
        <OtherWork />
        <Experience />
        <Capabilities />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
