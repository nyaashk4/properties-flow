import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import useUserProperties from "../hooks/useUserProperties";
import useFavorites from "../hooks/useFavorites";
import formatRooms from "../utils/formatRooms";
import "./Profile.css";

function Profile() {
  const { user, logout } = useAuth();
  const { properties, removeProperty } = useUserProperties();
  const { favorites } = useFavorites();
  const { showToast } = useToast();

  function handleRemove(id) {
    removeProperty(id);
    showToast("Объявление удалено", "error");
  }

  return (
    <main className="profile-page">
      <h1>Личный кабинет</h1>

      <div className="profile-card">
        <div className="profile-avatar">
          {user.name.charAt(0).toUpperCase()}
        </div>

        <div className="profile-card-info">
          <h2>{user.name}</h2>
          <p>{user.email}</p>
          <div className="profile-stats">
            <span>
              <strong>{properties.length}</strong> объявлений
            </span>
            <span>
              <strong>{favorites.length}</strong> в избранном
            </span>
          </div>
        </div>

        <button type="button" className="profile-logout" onClick={logout}>
          Выйти
        </button>
      </div>

      <section className="profile-section">
        <div className="profile-section-header">
          <h2>Мои объявления</h2>
          <span className="profile-section-count">{properties.length}</span>
        </div>

        {properties.length === 0 ? (
          <p className="profile-empty">
            Вы еще не разместили ни одного объявления. Нажмите «+ Разместить» в
            шапке.
          </p>
        ) : (
          <ul className="my-listings">
            {properties.map((item) => (
              <li key={item.id} className="my-listing">
                <Link to={`/properties/${item.id}`} className="my-listing-link">
                  <div className="my-listing-image">
                    {item.image ? (
                      <img src={item.image} alt={item.title} loading="lazy" />
                    ) : (
                      <div className="my-listing-image-placeholder">
                        Нет фото
                      </div>
                    )}
                  </div>
                  <div className="my-listing-body">
                    <h3 className="my-listing-title">{item.title}</h3>
                    <p className="my-listing-location">
                      {item.city}, {item.district}
                    </p>
                    <ul className="my-listing-features">
                      <li>{item.area} м²</li>
                      <li>{formatRooms(item.rooms)}</li>
                      {item.metroMinutes !== undefined && (
                        <li>Ⓜ️ {item.metroMinutes} мин</li>
                      )}
                    </ul>
                    <p className="my-listing-price">
                      {item.price.toLocaleString("ru-RU")} ₽
                    </p>
                  </div>
                </Link>

                <div className="my-listing-actions">
                  <Link
                    to={`/edit-property/${item.id}`}
                    className="my-listing-edit"
                  >
                    Изменить
                  </Link>
                  <button
                    type="button"
                    className="my-listing-remove"
                    onClick={() => handleRemove(item.id)}
                  >
                    Удалить
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}

export default Profile;
