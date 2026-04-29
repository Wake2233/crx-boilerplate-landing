import Navbar    from '../components/Navbar'
import Hero      from '../components/Hero'
import Problem   from '../components/Problem'
import Features  from '../components/Features'
import CodeStart from '../components/CodeStart'
import Pricing   from '../components/Pricing'
import Faq       from '../components/Faq'
import CtaBanner from '../components/CtaBanner'
import Footer    from '../components/Footer'

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Features />
        <CodeStart />
        <Pricing />
        <Faq />
        <CtaBanner />
      </main>
      <Footer />
    </>
  )
}
