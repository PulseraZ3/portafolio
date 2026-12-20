import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import Header from './components/Header.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div className='px-5 lg:px-30'> 
      <Header className='sticky top-0 z-50bg-white/80 dark:bg-gray-950/80 backdrop-blur-md'/>
    </div>
  </StrictMode>,
)
