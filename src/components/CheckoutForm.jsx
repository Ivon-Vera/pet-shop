import { useContext, useState } from 'react'
import { CartContext } from '../context/CartContextDefinition'
import { crearOrden } from '../firebase/db'

function CheckoutForm() {
  const { cart, vaciarCarrito } = useContext(CartContext)

  const [comprador, setComprador] = useState({
    nombre: '',
    email: '',
    telefono: ''
  })

  const [ordenId, setOrdenId] = useState(null)
  const [totalCompra, setTotalCompra] = useState(0)
  const [productosComprados, setProductosComprados] = useState([])
  const [cargando, setCargando] = useState(false)
  const [progreso, setProgreso] = useState(0)
  const [error, setError] = useState(null)

  const total = cart.reduce((acumulador, producto) => {
    return acumulador + producto.precio * producto.cantidad
  }, 0)

  const handleChange = (evento) => {
    setComprador({
      ...comprador,
      [evento.target.name]: evento.target.value
    })
  }

  const handleSubmit = async (evento) => {
  evento.preventDefault()

  if (cargando) return

  if (cart.length === 0) {
    setError('Tu carrito está vacío. Agregá productos antes de comprar.')
    return
  }

  setCargando(true)
  setError(null)
  setProgreso(0)

    try {
      const productosCompra = [...cart]
      setProductosComprados(productosCompra)
      const orden = {
        comprador: comprador,

        productos: cart.map((producto) => {
          return {
            id: producto.id,
            nombre: producto.nombre,
            precio: producto.precio,
            cantidad: producto.cantidad
          }
        }),

        total: total
      }

      const id = await crearOrden(orden)

      setTotalCompra(total)

      const duracion = 3500
      const intervalo = 35
      const pasos = duracion / intervalo
      const aumento = 100 / pasos

      let progresoActual = 0

      const animacion = setInterval(() => {
        progresoActual += aumento

        if (progresoActual >= 100) {
          progresoActual = 100

          clearInterval(animacion)

          setTimeout(() => {
            setOrdenId(id)
            setCargando(false)
            vaciarCarrito()
          }, 500)
        }

        setProgreso(progresoActual)
      }, intervalo)

    } catch (error) {
      console.error(error)

      setError(
        'No se pudo completar la compra. Intentá nuevamente.'
      )

      setCargando(false)
    }
  }

  /*
   * PANTALLA DE ÉXITO
   */

  if (ordenId) {
    return (
      <section className="purchase-success">

        <div className="success-explosion">

          <span>✦</span>
          <span>✧</span>
          <span>✦</span>
          <span>✧</span>
          <span>✦</span>
          <span>✧</span>

        </div>

        <div className="success-icon">
          ✓
        </div>

        <span className="section-label">
          COMPRA CONFIRMADA
        </span>

        <h1>
          ¡Ya es tuya! ✨
        </h1>

        <p className="success-message">
          Gracias por tu compra,{' '}
          <strong>{comprador.nombre}</strong>.
        </p>

        <div className="ticket">

          <div className="ticket-header">

            <span>🐾</span>

            <div>
              <h2>PetShop</h2>
              <p>Comprobante de compra</p>
            </div>

          </div>

          <div className="ticket-divider"></div>

          <div className="ticket-order">

            <span>Número de orden</span>

            <strong>
              #{ordenId}
            </strong>

          </div>

          <div className="ticket-products">

            {productosComprados.map((producto) => (
              <div
                className="ticket-product"
                key={producto.id}
              >

                <div>
                  <strong>
                    {producto.nombre}
                  </strong>

                  <span>
                    x{producto.cantidad}
                  </span>
                </div>

                <span>
                  ${producto.precio * producto.cantidad}
                </span>

              </div>
            ))}

          </div>

          <div className="ticket-divider"></div>

          <div className="ticket-total">

            <span>Total</span>

            <strong>
              ${totalCompra}
            </strong>

          </div>

          <div className="ticket-footer">
            Gracias por elegir PetShop 🐾
          </div>

        </div>

      </section>
    )
  }

  /*
   * PANTALLA DE CARGA
   */

  if (cargando) {
    return (
      <section className="purchase-loading">

        <div className="loading-orbit">

          <div className="loading-paw">
            🐾
          </div>

        </div>

        <span className="section-label">
          PROCESANDO COMPRA
        </span>

        <h1>
          Ya casi es tuya ✨
        </h1>

        <p>
          Estamos preparando todo para vos...
        </p>

        <div className="progress-container">

          <div className="progress-top">

            <span>
              Procesando pedido
            </span>

            <strong>
              {Math.round(progreso)}%
            </strong>

          </div>

          <div className="progress-bar">

            <div
              className="progress-fill"
              style={{
                width: `${progreso}%`
              }}
            ></div>

          </div>

        </div>

        <div className="loading-dots">
          <span></span>
          <span></span>
          <span></span>
        </div>

      </section>
    )
  }

  /*
   * FORMULARIO
   */

  return (
    <section className="checkout-page">

      <div className="checkout-intro">

        <span className="section-label">
          PETSHOP CHECKOUT
        </span>

        <h1>
          Finalizá tu compra
        </h1>

        <p>
          Completá tus datos y prepararemos tu pedido.
        </p>

      </div>

      <form
        className="checkout-form"
        onSubmit={handleSubmit}
      >

        <div className="form-header">

          <div className="form-icon">
            ✦
          </div>

          <div>
            <h2>
              Datos del comprador
            </h2>

            <p>
              Necesitamos estos datos para generar tu pedido.
            </p>
          </div>

        </div>

        <div className="form-field">

          <label>
            Nombre completo
          </label>

          <input
            type="text"
            name="nombre"
            value={comprador.nombre}
            onChange={handleChange}
            placeholder="Tu nombre"
            required
          />

        </div>

        <div className="form-field">

          <label>
            Email
          </label>

          <input
            type="email"
            name="email"
            value={comprador.email}
            onChange={handleChange}
            placeholder="tu@email.com"
            required
          />

        </div>

        <div className="form-field">

          <label>
            Teléfono
          </label>

          <input
            type="tel"
            name="telefono"
            value={comprador.telefono}
            onChange={handleChange}
            placeholder="Tu teléfono"
            required
          />

        </div>

        <div className="checkout-total">

          <span>
            Total de tu compra
          </span>

          <strong>
            ${total}
          </strong>

        </div>

        {error && (
          <div className="checkout-error">
            {error}
          </div>
        )}

        <button
          type="submit"
          className="purchase-button"
          disabled={cargando}
        >
          Confirmar compra
          <span>→</span>
        </button>

      </form>

    </section>
  )
}

export default CheckoutForm