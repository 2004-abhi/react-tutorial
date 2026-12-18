import React from 'react'
import Contact from './Contact'
import Services from './Services'
import Navbar from './Navbar'
import Home from './Home'
import About from './About'
import "/src/App.css"
import { BrowserRouter,Route,Routes } from 'react-router-dom'
const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/Home' element={<About/>}/>
        <Route path='/Contact' element={<Contact/>}/>
        <Route path='/Serv' element={<Services/>}/>
       
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App