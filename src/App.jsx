import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './pages/Layout'
import Food from './pages/Food'
import Shop from './pages/Shop'
import AboutUs from './pages/AboutUs'
import Contacts from './pages/Contacts'
import HomePage from './pages/Home'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Layout/>}>
          <Route index element={<HomePage/>}/>
          <Route path='food' element={<Food/>}/>
          <Route path='shop' element={<Shop/>}/>
          <Route path='about' element={<AboutUs/>}/>
          <Route path='contact' element={<Contacts/>}/>
        </Route>
      </Routes>
    </div>
  )
}

export default App