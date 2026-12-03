import React from 'react'
import './App.css'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Navbar from './components/Navbar/Navbar'
import Home from './components/pages/Home'
import About from './components/pages/About/About'
import Events from './components/pages/Events/Events'
import Socials from './components/pages/Socials/Socials'
import Contact from './components/pages/Contact/Contact'
import Footer from './components/Footer/Footer'
import SuccessPage from './components/pages/SuccessPage'
import VideoPage from './components/pages/VideoPage/VideoPage'
import Gallery from './components/pages/Gallery/Gallery'

function App() {
 
  

  return (
    <>
   <BrowserRouter>
   <Navbar />
   <Routes>
   <Route path="/" element={<Home />} />
   <Route path="about" element={<About />} />
   <Route path="events" element={<Events />} />
   <Route path="socials" element={<Socials />} />
   <Route path="gallery" element={<Gallery />} />
   <Route path="contact" element={<Contact />} />
   <Route path="/success" element={<SuccessPage />} />
   <Route path="/video" element={<VideoPage />} />
 
  
   </Routes>
   <Footer />
   </BrowserRouter>
      
    </>
  )
}

export default App
