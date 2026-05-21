import { useStatistics } from "../../hooks/useStatistics";
import { ErrorBanner, Spinner } from "../ui";

const formatRub = (value) => `₽ ${Number(value || 0).toLocaleString("ru-RU")}`;

function StatsTable({ title, headers, rows }) {
  return (
    <div style={{ marginBottom: "32px" }}>
      <h3>{title}</h3>
      <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "12px" }}>
        <thead>
          <tr style={{ backgroundColor: "#f5f5f5" }}>
            {headers.map((h) => (
              <th
                key={h}
                style={{
                  padding: "12px",
                  textAlign: "left",
                  fontWeight: "bold",
                  borderBottom: "2px solid #ddd",
                }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => (
            <tr key={idx}>
              {row.map((cell, i) => (
                <td
                  key={i}
                  style={{ padding: "12px", borderBottom: "1px solid #ddd" }}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function StatsCards({ aggregate }) {
  const cards = [
    { value: aggregate.products, label: "Товаров в каталоге", color: "#FF6B35" },
    { value: aggregate.categories, label: "Категорий", color: "#004E89" },
    {
      value: formatRub(aggregate.totalInventoryValue),
      label: "Стоимость инвентаря",
      color: "#F77F00",
    },
  ];

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: "16px",
        marginBottom: "32px",
      }}
    >
      {cards.map((card) => (
        <div
          key={card.label}
          style={{
            padding: "24px",
            backgroundColor: "#fff",
            border: "1px solid #eee",
            borderRadius: "8px",
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: "32px", fontWeight: "bold", color: card.color }}>
            {card.value}
          </div>
          <div style={{ fontSize: "14px", color: "#666", marginTop: "8px" }}>
            {card.label}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function AdminStatistics({ active }) {
  const { aggregate, categoryStats, priceStats, loading, error } = useStatistics(active);

  return (
    <div style={{ marginTop: 20 }}>
      <h2>Статистика</h2>
      {loading && <Spinner />}
      {error && <ErrorBanner message={error} />}
      {aggregate && !loading && (
        <>
          <StatsCards aggregate={aggregate} />
          <StatsTable
            title="Товары по категориям"
            headers={["Категория", "Кол-во"]}
            rows={categoryStats.map((c) => [c.title, c.productCount])}
          />
          <StatsTable
            title="Анализ цен"
            headers={["Категория", "Кол-во", "Сумма (₽)", "Средняя (₽)", "Мин (₽)", "Макс (₽)"]}
            rows={priceStats.map((s) => [
              s.category,
              s.count,
              Number(s.total).toLocaleString("ru-RU"),
              Number(s.average).toLocaleString("ru-RU"),
              Number(s.min).toLocaleString("ru-RU"),
              Number(s.max).toLocaleString("ru-RU"),
            ])}
          />
        </>
      )}
    </div>
  );
}
