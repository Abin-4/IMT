import { useState } from 'react'
import './App.css'
import Footer from './Componets/Footer/Footer'
import Header from './Componets/Header/Header'
import { Route, Router, Routes } from 'react-router-dom'
import Home from './Componets/Home/Home'
import PhysicalMining from './Componets/Physicalmining/PhysicalMining'
import CryptoMining from './Componets/Cryptomining/CryptoMining'
import About from './Componets/About/About'
import Blog from './Componets/Blog/Blog'
import Services from './Componets/Services/Services'
import Contacts from './Componets/Contacts/Contacts'

function App() {

  return (
    <>
    <div>
      <Header/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/PhysicalMining' element={<PhysicalMining/>}/>
        <Route path='/CryptoMining' element={<CryptoMining/>}/>
        <Route path='/blog' element={<Blog/>}/>
        <Route path='/Services' element={<Services/>}/>
        <Route path='/Contact' element={<Contacts/>}/>
      </Routes>
      <Footer/>
    </div>
    </>
  )
}

export default App
