import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import Header from './components/Header.jsx'
import HeroAbout from './components/HeroAbout.jsx'
import Footer from './components/Footer.jsx'
import HeroProyectos from './components/heroProyectos.jsx'
import HeroSkills from './components/HeroSkills.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div className='px-5 md:px-55  dark:bg-background-dark'> 
      <Header />
      <HeroAbout />
      <HeroProyectos />
      <HeroSkills />
      <Footer/>
    </div>

  </StrictMode>,
)
