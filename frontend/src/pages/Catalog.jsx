import { useEffect, useState } from "react";
import { api } from "../api";
import ProductsGrid from "../components/catalog/ProductsGrid";
import { ErrorBanner, Spinner } from "../components/ui";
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

  const visible = products.filter((p) => filter === "all" || p.category === filter);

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
              className={`btn btn--outline filter-btn${filter === f.id ? " filter-btn--active" : ""}`}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>

        {loading && <Spinner />}
        {error && <ErrorBanner message={error} />}
        {!loading && !error && <ProductsGrid products={visible} />}
      </div>
    </main>
  );
}
