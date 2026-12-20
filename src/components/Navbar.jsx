import { Link, NavLink } from 'react-router-dom'
import CartWidget from './CartWidget'

function Navbar(props) {
  const titulo = props.titulo.replace('🐶', '').trim()

  return (
    <nav className="main-navbar">

      <Link to="/" className="navbar-logo">
        <span className="logo-dog">
          🐶
        </span>

        <span className="logo-text">
          {titulo}
        </span>
      </Link>

      <div className="navbar-links">

        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? 'nav-link active' : 'nav-link'
          }
        >
          Inicio
        </NavLink>

        <NavLink
          to="/productos"
          className={({ isActive }) =>
            isActive ? 'nav-link active' : 'nav-link'
          }
        >
          Todos los productos
        </NavLink>

        <NavLink
          to="/categoria/Juguetes"
          className={({ isActive }) =>
            isActive ? 'nav-link active' : 'nav-link'
          }
        >
          Juguetes
        </NavLink>

        <NavLink
          to="/categoria/Descanso"
          className={({ isActive }) =>
            isActive ? 'nav-link active' : 'nav-link'
          }
        >
          Descanso
        </NavLink>

        <NavLink
          to="/categoria/Paseo"
          className={({ isActive }) =>
            isActive ? 'nav-link active' : 'nav-link'
          }
        >
          Paseo
        </NavLink>

      </div>

      <div className="navbar-cart">
        <CartWidget />
      </div>

    </nav>
  )
}

export default Navbar