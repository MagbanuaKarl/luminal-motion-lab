import './index.css'
import Cursor        from './components/Cursor'
import Nav           from './components/Nav'
import Hero          from './components/Hero'
import Marquee       from './components/Marquee'
import ScrollSection from './components/ScrollSection'
import FeaturesSection from './components/FeaturesSection'
import Outro         from './components/Outro'
import Footer        from './components/Footer'

export default function App() {
  return (
    <>
      {/* Grain overlay */}
      <div className="grain" aria-hidden="true" />

      {/* Custom cursor */}
      <Cursor />

      {/* Fixed nav */}
      <Nav />

      {/* Page sections */}
      <main>
        <Hero />
        <Marquee />
        <ScrollSection />
        <FeaturesSection />
        <Outro />
      </main>

      <Footer />
    </>
  )
}
