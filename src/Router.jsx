import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Coffeelist from './pages/Coffeelist'

const Router = () => {
  return (
   <Routes>
    <Route element={<Coffeelist/>}path='/'/>

    
   </Routes>
  )
}

export default Router
