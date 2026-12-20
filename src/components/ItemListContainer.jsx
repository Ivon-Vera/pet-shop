
import { useState, useEffect } from 'react'
import ItemList from './ItemList'
import { obtenerProductos } from '../firebase/db'

function ItemListContainer() {
  const [productos, setProductos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const cargarProductos = async () => {
      try {
        const resultado = await obtenerProductos()
        setProductos(resultado)
      } catch (error) {
        console.error(error)
        setError('No se pudieron cargar los productos')
      } finally {
        setCargando(false)
      }
    }

    cargarProductos()
  }, [])

  return (
    <section className="catalog-section">
  <h2>Productos disponibles</h2>

      <ItemList
        productos={productos}
        cargando={cargando}
        error={error}
      />
    </section>
  )
}

export default ItemListContainer
