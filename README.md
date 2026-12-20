# 🐾 PetShop

## Descripción del proyecto

PetShop es una tienda online de productos para mascotas que desarrollé utilizando React y JavaScript.

La idea del proyecto es que los usuarios puedan recorrer los productos disponibles, ver sus características, agregarlos al carrito y realizar una compra sin necesidad de registrarse.

Para guardar los productos y las compras utilicé Firebase y Cloud Firestore.

## Tecnologías utilizadas

- React
- JavaScript
- Vite
- React Router DOM
- Firebase y Cloud Firestore
- CSS

## Funcionalidades

La aplicación cuenta con las siguientes funcionalidades:

- Visualización de los productos disponibles.
- Navegación por diferentes categorías.
- Consulta del detalle de cada producto.
- Selección de cantidades según el stock disponible.
- Agregado de productos al carrito.
- Eliminación de productos del carrito.
- Cálculo de subtotales y total de compra.
- Formulario para completar los datos del comprador.
- Finalización de compras sin necesidad de registrarse.
- Guardado de las compras en Firebase.
- Comprobante de compra con el número de orden generado.

## Organización del proyecto

Para organizar el proyecto fui separando el código según la función que cumple cada parte.

Dentro de `components` están los componentes que utilizo para mostrar los productos, el carrito, el contador de cantidades y el formulario de compra.

En `pages` tengo las diferentes pantallas de la aplicación, como el inicio, los productos, las categorías, el carrito y el checkout.

También creé una carpeta `context` para manejar el carrito de compras y compartir su información entre los componentes sin tener que pasar los datos manualmente de uno a otro.

En `firebase` tengo los archivos necesarios para conectar la aplicación con Firestore y realizar las consultas para obtener los productos y guardar las órdenes.

Por último, los archivos principales `App.jsx` y `main.jsx` se encargan de organizar la aplicación y configurar su funcionamiento.

## Cómo ejecutar el proyecto

Para poder probar la aplicación en otra computadora hay que seguir estos pasos:

1. Descargar el proyecto desde GitHub:

```bash
git clone https://github.com/Ivon-Vera/pet-shop.git
```

2. Entrar a la carpeta:

```bash
cd pet-shop
```

3. Instalar las dependencias:

```bash
npm install
```

4. Crear un archivo `.env` en la carpeta principal y completar los datos de configuración de Firebase.

5. Ejecutar el proyecto:

```bash
npm run dev
```

Luego se puede abrir en el navegador la dirección que muestra Vite en la terminal.

## Configuración de Firebase

Para conectar la aplicación con Firebase es necesario completar las siguientes variables en el archivo `.env`:

```env
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

Utilicé Cloud Firestore para guardar los productos en la colección `productos` y las compras realizadas en la colección `orders`.

El archivo `.env` contiene los datos de configuración y está excluido del repositorio de GitHub.

## Sobre el desarrollo

Este proyecto me permitió poner en práctica los conocimientos que fui aprendiendo sobre React y JavaScript. Durante su desarrollo trabajé con componentes, props, hooks, Context API, rutas y conexión con una base de datos utilizando Firebase.