import { Link } from "react-router-dom";
import { useCompare } from "../context/CompareContext";
import "./CompareBar.css";

function CompareBar() {
  const { compareItems, removeCompare, clearCompare } = useCompare();

  if (compareItems.length === 0) return null;

  return (
    <div className="compare-bar">
      <div className="compare-bar-items">
        {compareItems.map((item) => (
          <div key={item.id} className="compare-bar-item">
            <img src={item.image} alt={item.title} loading="lazy" />
            <button type="button" onClick={() => removeCompare(item.id)}>
              ×
            </button>
          </div>
        ))}
      </div>
      <div className="compare-bar-actions">
        <button
          type="button"
          className="compare-bar-clear"
          onClick={clearCompare}
        >
          Очистить
        </button>
        <Link to="/compare" className="compare-bar-btn">
          Сравнить ({compareItems.length})
        </Link>
      </div>
    </div>
  );
}

export default CompareBar;
