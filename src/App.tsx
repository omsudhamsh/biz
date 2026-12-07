import { LazyMotion, domAnimation } from 'framer-motion'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { HowItWorks } from './components/HowItWorks'
import { LandRecords } from './components/LandRecords'
import { Navbar } from './components/Navbar'
import { OtherServices } from './components/OtherServices'
import { PriceChart } from './components/PriceChart'
import { Services } from './components/Services'
import { StickyCallBar } from './components/StickyCallBar'
import { VisitUs } from './components/VisitUs'
import { ui } from './data/i18n'
import { LanguageProvider, useLanguage } from './hooks/useLanguage'
import { useLenis } from './hooks/useLenis'

function Site() {
  const { tr } = useLanguage()
  useLenis()

  return (
    <div className="min-h-svh bg-bg">
      <a href="#main" className="skip-link">
        {tr(ui.skipToContent)}
      </a>
      <Navbar />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <Hero />
        <Services />
        <LandRecords />
        <OtherServices />
        <HowItWorks />
        <PriceChart />
        <VisitUs />
      </main>
      <Footer />
      <StickyCallBar />
    </div>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      <LazyMotion features={domAnimation} strict>
        <Site />
      </LazyMotion>
    </LanguageProvider>
  )
}
