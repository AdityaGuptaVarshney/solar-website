import Header from './components/Header'
import Hero from './components/Hero'
import Highlight from './components/Highlight'
import SleekSection from './components/SleekSection'
import EndCTA from './components/EndCTA'
import Footer from './components/Footer'
import { SAVE, INSTALL, GRID, APP, POWER, END } from './data/content'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Highlight data={SAVE} eager />
        <SleekSection />
        <Highlight data={INSTALL} />
        <Highlight data={GRID} />
        <Highlight data={APP} alt />
        <Highlight data={POWER} />
        <EndCTA data={END} />
      </main>
      <Footer />
    </>
  )
}
