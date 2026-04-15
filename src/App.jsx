
import Header from './components/Header'
import Hero from './components/Hero'
import FeatureGrid from './components/FeatureGrid'
import SearchPreview from './components/SearchPreview'
import Steps from './components/Steps'
import Pricing from './components/Pricing'
import Faq from './components/Faq'
import Footer from './components/Footer'
import BottomCTA from './components/bottomCTA'

function App() {
  return (
    <div className="page-shell text-slate-100">
      <Header />
      <div className="layout-container px-4 sm:px-6 lg:px-8">
        <main className="mt-10 space-y-16">
          <Hero />
          <FeatureGrid />
          <SearchPreview />
          <Steps />
          <Pricing />
          <Faq />
          <BottomCTA />
        </main>
      </div>
      <Footer />
    </div>
  )
}

export default App
