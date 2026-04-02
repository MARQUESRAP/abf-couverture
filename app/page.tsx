import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Services from '@/components/Services'
import Realisations from '@/components/Realisations'
import WhyUs from '@/components/WhyUs'
import Reviews from '@/components/Reviews'
import ZoneIntervention from '@/components/ZoneIntervention'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Services />
      <Realisations />
      <WhyUs />
      <Reviews />
      <ZoneIntervention />
      <Contact />
      <Footer />
    </main>
  )
}
