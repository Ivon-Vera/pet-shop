import { Link } from 'react-router-dom'

function Item(props) {
  return (
    <article className="product-card">

      <div className="product-image">
        <img
          src={props.producto.imagen}
          alt={props.producto.nombre}
        />
      </div>

      <div className="product-info">

        <span className="product-category">
          {props.producto.categoria}
        </span>

        <h3>{props.producto.nombre}</h3>

        <p className="product-description">
          {props.producto.descripcion}
        </p>

        <div className="product-footer">

          <div>
            <p className="product-price">
              ${props.producto.precio}
            </p>

            <p className="product-stock">
              ● Stock: {props.producto.stock}
            </p>
          </div>

        <Link
  className="product-button"
  to={`/producto/${props.producto.id}`}
>
  Comprar
  <span>→</span>
</Link>

        </div>

      </div>

    </article>
  )
}

export default Item