
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Navbar from './Components/Navbar/Navbar'
import Shop from './Pages/Shop'
import ShopCategory from './Pages/ShopCategory'
import Product from './Pages/Product'
import Cart from './Pages/Cart'
import Login from './Pages/Login'
import Footer from './Components/Footer/Footer'
import men_banner from './Components/assets/Bannar/men_banner.webp'
import women_banner from './Components/assets/Bannar/women_banner.webp'
import kid_banner from './Components/assets/Bannar/kids_banner.webp'

function App() {
  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<Shop />} />
          <Route path='/mens' element={<ShopCategory category="men" banner={men_banner}/>}  />
          <Route path='/womens' element={<ShopCategory category="women" banner={women_banner}/>}  />
          <Route path='/kids' element={<ShopCategory  category="kids" banner={kid_banner}/>} />
          <Route path='/product' element={<Product />}>
            <Route path=':productId' element={<Product />} />
          </Route>
          <Route path='/cart' element={<Cart />} />
          <Route path='/login' element={<Login />} />
        </Routes>
        <Footer/>
      </BrowserRouter>
    </div>
  )
}

export default App
