import { NavLink } from "react-router-dom";
import FavoritesContext from "../context/FavoritesContext";
import { useContext } from "react";
import "./Navbar.css";
import { useAuth } from "../context/AuthContext";

function NavBar() {
  const { favorites } = useContext(FavoritesContext);
  const { isAuthenticated, user, logout } = useAuth();

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <NavLink to="/" className="navbar-logo">
          PropertyFlow
        </NavLink>

        <nav className="navbar-links">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "navbar-link active" : "navbar-link"
            }
          >
            Недвижимость
          </NavLink>

          <NavLink
            to="/favorites"
            className={({ isActive }) =>
              isActive ? "navbar-link active" : "navbar-link"
            }
          >
            Избранное
            <span className="favorites-count">{favorites.length}</span>
          </NavLink>

          <NavLink
            to="/contacts"
            className={({ isActive }) =>
              isActive ? "navbar-link active" : "navbar-link"
            }
          >
            Контакты
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? "navbar-link active" : "navbar-link"
            }
          >
            О проекте
          </NavLink>
        </nav>
      </div>

      <div className="navbar-auth">
        {isAuthenticated ? (
          <>
            <NavLink to="/profile" className="navbar-link">
              {user.name}
            </NavLink>
            <button type="button" className="navbar-link" onClick={logout}>
              Выйти
            </button>
          </>
        ) : (
          <NavLink to="/login" className="navbar-link">
            Войти
          </NavLink>
        )}
      </div>
    </header>
  );
}

export default NavBar;
