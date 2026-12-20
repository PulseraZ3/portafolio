import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import Header from './components/Header.jsx'
import HeroAbout from './components/HeroAbout.jsx'
import Footer from './components/Footer.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div className='px-5 md:px-55  dark:bg-background-dark'> 
      <Header className='sticky top-0 z-50bg-white/80 dark:bg-gray-950/80 backdrop-blur-md'/>
      <HeroAbout />
      <Footer/>
    </div>

  </StrictMode>,
)
