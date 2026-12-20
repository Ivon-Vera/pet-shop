import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '../firebase/db'
import ItemDetail from './ItemDetail'

function ItemDetailContainer() {
  const { id } = useParams()

  const [producto, setProducto] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

useEffect(() => {
  const cargarProducto = async () => {
    setCargando(true)
    setProducto(null)
    setError(null)

    try {
      const productoRef = doc(db, 'productos', id)
      const respuesta = await getDoc(productoRef)

        if (respuesta.exists()) {
          setProducto({
            id: respuesta.id,
            ...respuesta.data()
          })
        } else {
          setError('El producto no existe')
        }
      } catch (error) {
        console.error(error)
        setError('No se pudo cargar el producto')
      } finally {
        setCargando(false)
      }
    }

    cargarProducto()
  }, [id])

  if (cargando) {
    return <p className="loader">Cargando producto...</p>
  }

  if (error) {
    return (
      <section className="mensaje">
        <h1>{error}</h1>
      </section>
    )
  }

  return <ItemDetail producto={producto} />
}

export default ItemDetailContainer