import { Link } from "react-router-dom";
import { useCompare } from "../context/CompareContext";
import formatRooms from "../utils/formatRooms";
import "./ComparePage.css";

function ComparePage() {
  const { compareItems, removeCompare, clearCompare } = useCompare();

  if (compareItems.length === 0) {
    return (
      <main className="compare-page">
        <div className="empty-results">
          <h2>Нет объектов для сравнения</h2>
          <p>Добавьте объекты в сравнение из каталога, чтобы увидеть их характеристики рядом.</p>
          <Link to="/" className="compare-back-btn">Вернуться в каталог</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="compare-page">
      <div className="compare-header">
        <h1>Сравнение объектов</h1>
        <button type="button" className="compare-clear" onClick={clearCompare}>Очистить всё</button>
      </div>

      <div className="compare-table-wrapper">
        <table className="compare-table">
          <thead>
            <tr>
              <th></th>
              {compareItems.map((item) => (
                <th key={item.id}>
                  <div className="compare-card">
                    <button type="button" className="compare-remove" onClick={() => removeCompare(item.id)}>×</button>
                    <img src={item.image} alt={item.title} />
                    <Link to={`/properties/${item.id}`}>{item.title}</Link>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Цена</td>
              {compareItems.map((item) => <td key={item.id}><strong>{item.price.toLocaleString("ru-RU")} ₽</strong></td>)}
            </tr>
            <tr>
              <td>Город</td>
              {compareItems.map((item) => <td key={item.id}>{item.city}</td>)}
            </tr>
            <tr>
              <td>Район</td>
              {compareItems.map((item) => <td key={item.id}>{item.district}</td>)}
            </tr>
            <tr>
              <td>Площадь</td>
              {compareItems.map((item) => <td key={item.id}>{item.area} м²</td>)}
            </tr>
            <tr>
              <td>Комнаты</td>
              {compareItems.map((item) => <td key={item.id}>{formatRooms(item.rooms)}</td>)}
            </tr>
            <tr>
              <td>Тип</td>
              {compareItems.map((item) => <td key={item.id}>{item.type}</td>)}
            </tr>
            <tr>
              <td>Метро</td>
              {compareItems.map((item) => <td key={item.id}>{item.metroMinutes !== undefined ? `Ⓜ️ ${item.metroMinutes} мин` : "—"}</td>)}
            </tr>
          </tbody>
        </table>
      </div>
    </main>
  );
}

export default ComparePage;