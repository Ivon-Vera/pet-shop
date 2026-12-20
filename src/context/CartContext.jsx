
import { useState } from 'react'
import { CartContext } from './CartContextDefinition'

export function CartProvider({ children }) {
  const [cart, setCart] = useState([])

  const agregarAlCarrito = (producto, cantidad) => {
    setCart((cartAnterior) => {
      const productoExistente = cartAnterior.find((item) => {
        return item.id === producto.id
      })

      if (productoExistente) {
        return cartAnterior.map((item) => {
          if (item.id === producto.id) {
            return {
              ...item,
              cantidad: item.cantidad + cantidad
            }
          }

          return item
        })
      }

      return [
        ...cartAnterior,
        {
          ...producto,
          cantidad: cantidad
        }
      ]
    })
  }

  const eliminarDelCarrito = (id) => {
    setCart((cartAnterior) => {
      return cartAnterior.filter((item) => {
        return item.id !== id
      })
    })
  }

  const vaciarCarrito = () => {
    setCart([])
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        agregarAlCarrito,
        eliminarDelCarrito,
        vaciarCarrito
      }}
    >
      {children}
    </CartContext.Provider>
  )
}
