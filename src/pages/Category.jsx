
import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { collection, getDocs, query, where } from 'firebase/firestore'
import { db } from '../firebase/db'
import Item from '../components/Item'

function Category() {
  const { categoria } = useParams()

  const [productos, setProductos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const cargarProductos = async () => {
      setCargando(true)
      setError(null)

      try {
        const productosRef = collection(db, 'productos')

        const consulta = query(
          productosRef,
          where('categoria', '==', categoria)
        )

        const respuesta = await getDocs(consulta)

        const productosFirebase = respuesta.docs.map((documento) => {
          return {
            id: documento.id,
            ...documento.data()
          }
        })

        setProductos(productosFirebase)
      } catch (error) {
        console.error(error)
        setError('No se pudieron cargar los productos')
      } finally {
        setCargando(false)
      }
    }

    cargarProductos()
  }, [categoria])

  if (cargando) {
    return <p>Cargando productos...</p>
  }

  if (error) {
    return <p>{error}</p>
  }

  return (
    <section className="catalog-section">
      <h1>Categoría: {categoria}</h1>

      {productos.length === 0 ? (
        <p>No hay productos en esta categoría.</p>
      ) : (
        <div className="product-list">
          {productos.map((producto) => (
            <Item key={producto.id} producto={producto} />
          ))}
        </div>
      )}
    </section>
  )
}

export default Category
