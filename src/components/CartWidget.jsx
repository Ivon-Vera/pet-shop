import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { CartContext } from '../context/CartContextDefinition'

function CartWidget() {
  const { cart } = useContext(CartContext)

  const cantidadTotal = cart.reduce((total, item) => {
    return total + item.cantidad
  }, 0)

  return (
    <Link to="/cart">
      🛒 {cantidadTotal}
    </Link>
  )
}

export default CartWidget