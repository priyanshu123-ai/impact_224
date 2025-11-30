import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import './index.css'
import Layout from './Pages/Layout'
import Services from './Pages/Service'
import About from './Pages/About'
import Portfolio from './Pages/Portfolio'
import Contact from './Pages/Contact'

const App = () => {
  return (
    <div>
<Layout>
      <Routes>

        <Route path='/' element = {<Home />}/>
        <Route path='/services' element = {<Services />}/>
        <Route path='/about' element = {<About />}/>
        <Route path='/portfolio' element={<Portfolio />}/>
        <Route path = '/contact' element = {<Contact />}/>
      </Routes>

      </Layout>


    </div>
  )
}

export default App