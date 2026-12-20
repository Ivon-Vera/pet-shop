
import Item from './Item'

function ItemList(props) {
  const { productos, cargando, error } = props

  if (cargando) {
    return <p>Cargando productos...</p>
  }

  if (error) {
    return <p>{error}</p>
  }

  if (productos.length === 0) {
    return <p>No hay productos disponibles.</p>
  }

  return (
  <div className="product-list">
      {productos.map((producto) => {
        return (
          <Item
            key={producto.id}
            producto={producto}
          />
        )
      })}
    </div>
  )
}

export default ItemList
