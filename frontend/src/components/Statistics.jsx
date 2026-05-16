import { useEffect, useState } from "react";
import { api } from "../api";

export default function Statistics() {
  const [stats, setStats] = useState(null);
  const [categoryStats, setCategoryStats] = useState([]);
  const [priceStats, setPriceStats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadStatistics();
  }, []);

  async function loadStatistics() {
    try {
      setLoading(true);
      const [statsData, catStats, priceData] = await Promise.all([
        api.getStatistics(),
        api.getCategoryStats(),
        api.getPriceStats(),
      ]);
      setStats(statsData);
      setCategoryStats(catStats);
      setPriceStats(priceData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <div>Загрузка статистики...</div>;
  if (error) return <div style={{ color: "red" }}>Ошибка: {error}</div>;

  return (
    <div style={{ marginTop: 20 }}>
      <h2>📊 Статистика</h2>

      {/* Основная статистика */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "16px",
          marginBottom: "32px",
        }}
      >
        <div style={statCardStyle}>
          <div style={{ fontSize: "32px", fontWeight: "bold", color: "#FF6B35" }}>
            {stats?.products || 0}
          </div>
          <div style={{ fontSize: "14px", color: "#666", marginTop: "8px" }}>
            Товаров в каталоге
          </div>
        </div>

        <div style={statCardStyle}>
          <div style={{ fontSize: "32px", fontWeight: "bold", color: "#004E89" }}>
            {stats?.categories || 0}
          </div>
          <div style={{ fontSize: "14px", color: "#666", marginTop: "8px" }}>
            Категорий
          </div>
        </div>

        <div style={statCardStyle}>
          <div style={{ fontSize: "32px", fontWeight: "bold", color: "#1B998B" }}>
            {stats?.consultations || 0}
          </div>
          <div style={{ fontSize: "14px", color: "#666", marginTop: "8px" }}>
            Заявок на консультацию
          </div>
        </div>

        <div style={statCardStyle}>
          <div style={{ fontSize: "32px", fontWeight: "bold", color: "#C1121F" }}>
            {stats?.contacts || 0}
          </div>
          <div style={{ fontSize: "14px", color: "#666", marginTop: "8px" }}>
            Контактных сообщений
          </div>
        </div>

        <div style={statCardStyle}>
          <div style={{ fontSize: "32px", fontWeight: "bold", color: "#F77F00" }}>
            ₽ {(stats?.totalInventoryValue || 0).toLocaleString("ru-RU")}
          </div>
          <div style={{ fontSize: "14px", color: "#666", marginTop: "8px" }}>
            Стоимость инвентаря
          </div>
        </div>
      </div>

      {/* Статистика по категориям */}
      <div style={{ marginBottom: "32px" }}>
        <h3>Товары по категориям</h3>
        <table style={tableStyle}>
          <thead>
            <tr style={{ backgroundColor: "#f5f5f5" }}>
              <th style={thStyle}>Категория</th>
              <th style={thStyle}>Количество товаров</th>
            </tr>
          </thead>
          <tbody>
            {categoryStats.map((cat) => (
              <tr key={cat.id} style={{ borderBottom: "1px solid #ddd" }}>
                <td style={tdStyle}>{cat.title}</td>
                <td style={tdStyle}>{cat.productCount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Статистика по ценам */}
      <div>
        <h3>Анализ цен по категориям</h3>
        <table style={tableStyle}>
          <thead>
            <tr style={{ backgroundColor: "#f5f5f5" }}>
              <th style={thStyle}>Категория</th>
              <th style={thStyle}>Кол-во</th>
              <th style={thStyle}>Сумма (₽)</th>
              <th style={thStyle}>Средняя (₽)</th>
              <th style={thStyle}>Мин (₽)</th>
              <th style={thStyle}>Макс (₽)</th>
            </tr>
          </thead>
          <tbody>
            {priceStats.map((stat, idx) => (
              <tr key={idx} style={{ borderBottom: "1px solid #ddd" }}>
                <td style={tdStyle}>{stat.category}</td>
                <td style={tdStyle}>{stat.count}</td>
                <td style={tdStyle}>{stat.total.toLocaleString("ru-RU")}</td>
                <td style={tdStyle}>{stat.average.toLocaleString("ru-RU")}</td>
                <td style={tdStyle}>{stat.min.toLocaleString("ru-RU")}</td>
                <td style={tdStyle}>{stat.max.toLocaleString("ru-RU")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const statCardStyle = {
  padding: "16px",
  borderRadius: "8px",
  backgroundColor: "#f9f9f9",
  border: "1px solid #eee",
  textAlign: "center",
};

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse",
  marginTop: "12px",
  backgroundColor: "#fff",
  border: "1px solid #ddd",
};

const thStyle = {
  padding: "12px",
  textAlign: "left",
  fontWeight: "bold",
  color: "#333",
};

const tdStyle = {
  padding: "12px",
  textAlign: "left",
  color: "#666",
};
