import About from './components/About'
import Contact from './components/Contact'
import Experience from './components/Experience'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import InterestAreas from './components/InterestAreas'
import Projects from './components/Projects'
import TechStack from './components/TechStack'

function App() {
  return (
    <div className="min-h-screen bg-[#07020f] text-zinc-100">
      <Header />
      <main>
        <Hero />
        <About />
        <InterestAreas />
        <TechStack />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
