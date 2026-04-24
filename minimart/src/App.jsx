import React from 'react'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import { BrowserRouter,Routes,Route} from 'react-router-dom'
import Products from './pages/Products'
import Protected from './components/Protected'
import AdminHome from './pages/AdminHome'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
function App() {
  
  return (
   <BrowserRouter>

    <Routes>

      <Route path='/' element={<Home/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/register' element={<Register/>}/>
      <Route path='/products' element={<Protected><Products/></Protected>}/>
      <Route path='/admin' element={<Protected><AdminHome/></Protected>}/>
      <Route path='/cart' element={<Protected><Cart/></Protected>}/>
      <Route path='/checkout' element={<Protected><Checkout/></Protected>}/>

    </Routes>
   
   </BrowserRouter>
  )
}

export default App
