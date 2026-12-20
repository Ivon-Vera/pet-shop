import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { CartContext } from '../context/CartContextDefinition'
import CartItem from '../components/CartItem'

function Cart() {
  const { cart, vaciarCarrito } = useContext(CartContext)

  if (cart.length === 0) {
    return (
      <section className="cart-page empty-cart">

        <div className="empty-cart-icon">
          🛒
        </div>

        <h1>Tu carrito está vacío</h1>

        <p>
          Todavía no agregaste ningún producto.
        </p>

        <Link
          to="/productos"
          className="primary-button"
        >
          Explorar productos
        </Link>

      </section>
    )
  }

  const total = cart.reduce((acumulador, producto) => {
    return acumulador + producto.precio * producto.cantidad
  }, 0)

  const cantidadProductos = cart.reduce((acumulador, producto) => {
    return acumulador + producto.cantidad
  }, 0)

  return (
    <section className="cart-page">

      <div className="cart-header">

        <div>
          <span className="section-label">
            TU COMPRA
          </span>

          <h1>Mi carrito</h1>

          <p>
            {cantidadProductos}{' '}
            {cantidadProductos === 1
              ? 'producto seleccionado'
              : 'productos seleccionados'}
          </p>
        </div>

        <div className="cart-header-icon">
          🛒
        </div>

      </div>

      <div className="cart-content">

        <div className="cart-products">

          {cart.map((producto) => (
            <CartItem
              key={producto.id}
              producto={producto}
            />
          ))}

        </div>

        <aside className="cart-summary">

          <span className="section-label">
            RESUMEN
          </span>

          <h2>Resumen de compra</h2>

          <div className="summary-line">
            <span>Productos</span>
            <span>{cantidadProductos}</span>
          </div>

          <div className="summary-divider"></div>

          <div className="summary-total">
            <span>Total</span>

            <strong>
              ${total}
            </strong>
          </div>

          <Link
            to="/checkout"
            className="checkout-button"
          >
            Finalizar compra
            <span>→</span>
          </Link>

          <button
            className="clear-cart-button"
            onClick={vaciarCarrito}
          >
            Vaciar carrito
          </button>

        </aside>

      </div>

    </section>
  )
}

export default Cart