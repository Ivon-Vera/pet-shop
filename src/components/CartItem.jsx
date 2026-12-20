import { useContext } from 'react'
import { CartContext } from '../context/CartContextDefinition'

function CartItem(props) {
  const { eliminarDelCarrito } = useContext(CartContext)

  const subtotal = props.producto.precio * props.producto.cantidad

  const eliminar = () => {
    eliminarDelCarrito(props.producto.id)
  }

  return (
    <div>
      <h2>{props.producto.nombre}</h2>

      <p>
        Cantidad: {props.producto.cantidad}
      </p>

      <p>
        Precio: ${props.producto.precio}
      </p>

      <p>
        Subtotal: ${subtotal}
      </p>

      <button onClick={eliminar}>
        Eliminar
      </button>
    </div>
  )
}

export default CartItem