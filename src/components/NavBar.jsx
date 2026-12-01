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
            end
            className={({ isActive }) =>
              isActive ? "navbar-link active" : "navbar-link"
            }
          >
            Каталог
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
            to="/profile"
            className={({ isActive }) =>
              isActive ? "navbar-link active" : "navbar-link"
            }
          >
            Мои объявления
          </NavLink>
        </nav>

        <div className="navbar-auth">
          <NavLink to="/add-property" className="navbar-add-btn">
            + Разместить
          </NavLink>

          {isAuthenticated ? (
            <>
              <NavLink to="/profile" className="navbar-user">
                <span className="navbar-avatar">
                  {user.name.charAt(0).toUpperCase()}
                </span>
                <span className="navbar-user-name">{user.name}</span>
              </NavLink>
              <button type="button" className="navbar-logout" onClick={logout}>
                Выйти
              </button>
            </>
          ) : (
            <NavLink to="/login" className="navbar-login">
              Войти
            </NavLink>
          )}
        </div>
      </div>
    </header>
  );
}

export default NavBar;
