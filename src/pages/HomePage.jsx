import Hero from '../components/Hero'
import SelectedWork from '../components/SelectedWork'
import Experience from '../components/Experience'
import Research from '../components/Research'
import Competitions from '../components/Competitions'
import Background from '../components/Background'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

export default function HomePage() {
  return (
    <>
      <main id="main-content" className="flex-1">
        <Hero />
        <SelectedWork />
        <Experience />
        <Research />
        <Competitions />
        <Background />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
