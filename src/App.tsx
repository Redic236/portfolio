import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Guestbook from './components/Guestbook'
import Footer from './components/Footer'
import Analytics from './components/Analytics'

function App() {
  return (
    <div className="bg-gunmetal-950 text-gunmetal-50">
      <Header />
      <Hero />
      <About />
      <Projects />
      <Contact />
      <Guestbook />
      <Footer />
      <Analytics />
    </div>
  )
}

export default App
