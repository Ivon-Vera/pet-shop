import { getFirestore, collection, getDocs, addDoc,
  serverTimestamp } from 'firebase/firestore'

import app from './config'

export const db = getFirestore(app)

export const obtenerProductos = async () => {
  const productosRef = collection(db, 'productos')

  const resultado = await getDocs(productosRef)

  const productos = resultado.docs.map((documento) => {
    return {
      id: documento.id,
      ...documento.data()
    }
  })

  return productos
}
export const crearOrden = async (orden) => {
  const ordersRef = collection(db, 'orders')

  const documento = await addDoc(ordersRef, {
    ...orden,
    fecha: serverTimestamp()
  })

  return documento.id
}
