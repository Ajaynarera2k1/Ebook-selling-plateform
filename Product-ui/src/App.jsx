import React from 'react'
import { BrowserRouter ,Routes ,Route } from 'react-router-dom'
import Product from './Components/Product'
import Home from './Components/Home'

const App = () => {
  return (
    <BrowserRouter>
            <Routes>
                 <Route path='/' element={ <Home /> }/>
                 <Route path='/products' element={ <Product /> }/>
            </Routes>
    </BrowserRouter>
   
  )
}

export default App