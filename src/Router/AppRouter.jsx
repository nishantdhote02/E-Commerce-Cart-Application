import React from 'react'
import { Route, Routes } from 'react-router'
import Home from '../../Screens.jsx/Home'
import Cart from '../../Screens.jsx/Cart'
import Product from '../../Screens.jsx/Product'
import Productdetail from '../../Screens.jsx/Productdetail'

const AppRouter = () => {
  return (
    <div>
        <Routes>
           <Route path='/' element={<Home/>}/>
           <Route path='/cart' element={<Cart/>}/>
           <Route path='/products/:id' element={<Productdetail/>}/>
        </Routes>
    </div>
  )
}

export default AppRouter