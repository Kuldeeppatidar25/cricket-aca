import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Facilities from './components/Facilities'
import Coaches from './components/Coaches'
import Admission from './components/Admission'
import Footer from './components/Footer'

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Facilities />
      <Coaches />
      <Admission />
      <Footer />
    </div>
  )
}

export default App
