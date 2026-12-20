import { Link } from 'react-router-dom'
import ItemCount from './ItemCount'

function ItemDetail({ producto }) {
  return (
    <section className="detalle-producto">
      <div className="detalle-imagen">
        <img
          src={producto.imagen}
          alt={producto.nombre}
        />
      </div>

      <div className="detalle-info">
        <p className="detalle-categoria">
          {producto.categoria}
        </p>

        <h1>{producto.nombre}</h1>

        <p className="detalle-descripcion">
          {producto.descripcion}
        </p>

        <p className="detalle-precio">
          ${producto.precio}
        </p>

        <p className="detalle-stock">
          Stock disponible: {producto.stock}
        </p>

        <ItemCount
          stock={producto.stock}
          producto={producto}
        />

        <Link
          to="/productos"
          className="btn-volver"
        >
          Volver a productos
        </Link>
      </div>
    </section>
  )
}

export default ItemDetail