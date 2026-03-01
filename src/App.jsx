import { useState } from 'react'
import './App.css'
import Navigation from './Components/navigation/Navigation'
import Hero from './Components/hero/Hero'
import About from './Components/about/About'
import Skill from './Components/skill/Skill'
import Project from './Components/project/Project'
import Expience from './Components/exprience/Expience'
import Contact from './Components/contact/Contact'
import Footer from './Components/footer/Footer'
import ChatBot from './Components/chatbot/ChatBot'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='main_container'>
        <div className="left-container">
          <Navigation />
        </div>
        <div className="right-container">
          <Hero />
          <About />
          <Skill />
          <Project />
          <Expience />
          <Contact />
          <Footer />
        </div>
        <div>
          <ChatBot />
        </div>
      </div>
    </>
  )
}

export default App
