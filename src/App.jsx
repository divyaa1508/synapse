import SmoothScroll from './components/SmoothScroll'
import Navbar from './components/Navbar'
import CustomCursor from './components/CustomCursor'
import TravelCard from './components/TravelCard'
import Hero from './sections/Hero'
import ProductShowcase from './sections/ProductShowcase'
import BeyondSection from './sections/BeyondSection'
import SelectedWork from './sections/SelectedWork'
import ArchiveSection from './sections/ArchiveSection'
import FinalCTA from './sections/FinalCTA'
import Footer from './sections/Footer'

export default function App() {
  return (
    <SmoothScroll>
      <Navbar />
      <main>
        <Hero />
        <ProductShowcase />
        {/* Beyond + Work + Archive share one rounded black frame, like in the video */}
        <div className="dark-stack">
          <BeyondSection />
          <SelectedWork />
          <ArchiveSection />
        </div>
        <FinalCTA />
      </main>
      <Footer />
      {/* must stay after the sections (its ScrollTrigger depends on the showcase pin) */}
      <TravelCard />
      <CustomCursor />
    </SmoothScroll>
  )
}