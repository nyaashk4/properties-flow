import "./About.css";

function About() {
  return (
    <main className="about-page">
      <h1>О проекте</h1>
      <p className="about-lead">
        «PropertyFlow» — учебный проект, каталог квартир и домов в России. Здесь
        можно искать объекты по городу, комнатам, цене и метро, сохранять в
        избранное и смотреть расположение на карте.
      </p>

      <section className="about-section">
        <h2>Что умеет</h2>
        <ul>
          <li>Поиск по названию, городу и району</li>
          <li>Фильтры: город, комнаты, цена, площадь, метро</li>
          <li>Сортировка: цена, площадь, близость к метро</li>
          <li>Пагинация каталога</li>
          <li>Избранное с сохранением между сессиями</li>
          <li>Карта с маркерами объектов</li>
          <li>Галерея фото на странице объекта</li>
        </ul>
      </section>

      <section className="about-section">
        <h2>Технологии</h2>
        <ul>
          <li>React 19 + Vite</li>
          <li>React Router</li>
          <li>TanStack Query</li>
          <li>Context API + useReducer</li>
          <li>Яндекс.Карты</li>
          <li>Netlify</li>
        </ul>
      </section>
    </main>
  );
}

export default About;
