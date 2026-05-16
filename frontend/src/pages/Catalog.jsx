import { useEffect, useState } from "react";
import { api } from "../api";
import "../styles/catalog.css";

const FILTERS = [
  { id: "all", label: "Все" },
  { id: "headunit", label: "Магнитолы" },
  { id: "speaker", label: "Акустика" },
  { id: "amp", label: "Усилители" },
];

export default function Catalog() {
  const [products, setProducts] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    api
      .getProducts()
      .then(setProducts)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const visible = products.filter(
    (p) => filter === "all" || p.category === filter
  );

  function handleAdd(btn) {
    btn.textContent = "Добавлено ✓";
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = "Добавить к заявке";
      btn.disabled = false;
    }, 2000);
  }

  return (
    <main className="section">
      <div className="container">
        <h1>Каталог оборудования</h1>
        <p className="section__subtitle">Выберите категорию, чтобы отфильтровать товары.</p>

        <div className="filters">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              className={`btn btn--outline filter-btn${
                filter === f.id ? " filter-btn--active" : ""
              }`}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>

        {loading && <p>Загрузка…</p>}
        {error && <p className="form__message form__message--error">{error}</p>}

        <div className="products">
          {visible.map((p) => (
            <article key={p.id} className="product-card" data-category={p.category}>
              <h2>{p.name}</h2>
              <p>{p.description}</p>
              <p className="product-card__price">
                {p.price_rub.toLocaleString("ru-RU")} ₽
              </p>
              <button
                type="button"
                className="btn btn--primary product-card__btn"
                onClick={(e) => handleAdd(e.currentTarget)}
              >
                Добавить к заявке
              </button>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
