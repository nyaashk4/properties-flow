import { useAuth } from "../context/AuthContext";
import "./Profile.css";

function Profile() {
  const { user, logout } = useAuth();

  return (
    <main className="profile-page">
      <h1>Личный кабинет</h1>

      <div className="profile-card">
        <div className="profile-avatar">{user.name.charAt(0).toUpperCase()}</div>
        <div>
          <h2>{user.name}</h2>
          <p>{user.email}</p>
        </div>
        <button type="button" className="profile-logout" onClick={logout}>
          Выйти
        </button>
      </div>

      <section className="profile-section">
        <h2>Мои объявления</h2>
        <p className="profile-empty">
          Пока нет объявлений. Здесь будут объекты, которые вы добавите.
        </p>
      </section>

      <section className="profile-section">
        <h2>Сохранённые поиски</h2>
        <p className="profile-empty">
          Пока нет сохранённых поисков. Функция в разработке.
        </p>
      </section>
    </main>
  );
}

export default Profile;