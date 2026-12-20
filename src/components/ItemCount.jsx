import { useState, useContext } from 'react'
import { CartContext } from '../context/CartContextDefinition'

function ItemCount(props) {
  const [cantidad, setCantidad] = useState(1)
  const [agregado, setAgregado] = useState(false)

  const { agregarAlCarrito } = useContext(CartContext)

  if (props.stock <= 0) {
  return <p>Producto sin stock</p>
}
  const aumentar = () => {
    if (cantidad < props.stock) {
      setCantidad(cantidad + 1)
    }
  }

  const disminuir = () => {
    if (cantidad > 1) {
      setCantidad(cantidad - 1)
    }
  }

const agregar = () => {
  if (props.stock <= 0 || cantidad > props.stock) {
    return
  }

  agregarAlCarrito(props.producto, cantidad)
  setAgregado(true)
}

  if (agregado) {
    return (
      <p>Producto agregado al carrito</p>
    )
  }

  return (
    <div>
      <button onClick={disminuir}>
        -
      </button>

      <span>{cantidad}</span>

      <button
  onClick={aumentar}
  disabled={cantidad >= props.stock}
>
  +
</button>

      <button
  onClick={agregar}
  disabled={cantidad < 1 || cantidad > props.stock}
>
  Agregar al carrito
</button>
    </div>
  )
}

export default ItemCount