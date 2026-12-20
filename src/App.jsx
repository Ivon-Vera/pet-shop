
import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import './App.css'

import Navbar from './components/Navbar'

const Home = lazy(() => import('./pages/Home'))
const Products = lazy(() => import('./pages/Products'))
const ItemDetail = lazy(() => import('./pages/ItemDetail'))
const Cart = lazy(() => import('./pages/Cart'))
const Category = lazy(() => import('./pages/Category'))
const Checkout = lazy(() => import('./pages/Checkout'))

function App() {
  return (
    <>
      <Navbar titulo="🐶 Todo para tu mascota" />

      <Suspense fallback={<p>Cargando página...</p>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/productos" element={<Products />} />
          <Route path="/producto/:id" element={<ItemDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/categoria/:categoria" element={<Category />} />
        </Routes>
      </Suspense>
    </>
  )
}

export default App
