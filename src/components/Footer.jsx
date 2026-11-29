import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-column">
          <h3 className="footer-logo">PropertyFlow</h3>
          <p className="footer-text">
            Каталог квартир и домов в России. Удобный поиск по городу, комнатам,
            цене и метро.
          </p>
        </div>

        <div className="footer-column">
          <h4 className="footer-heading">Разделы</h4>
          <ul className="footer-links">
            <li>
              <Link to="/">Каталог</Link>
            </li>
            <li>
              <Link to="/favorites">Избранное</Link>
            </li>
            <li>
              <Link to="/contacts">Контакты</Link>
            </li>
            <li>
              <Link to="/about">О проекте</Link>
            </li>
          </ul>
        </div>

        <div className="footer-column">
          <h4 className="footer-heading">Контакты</h4>
          <ul className="footer-links">
            <li>info@PropertyFlow.ru</li>
            <li>+7 (999) 666-67-67</li>
            <li>Москва, ул. Пушкина, 67</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} PropertyFlow. Все права защищены.</p>
      </div>
    </footer>
  );
}

export default Footer;
