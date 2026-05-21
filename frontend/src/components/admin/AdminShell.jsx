import { Message } from "../ui";

const TABS = [
  { id: "products", label: "Товары" },
  { id: "stats", label: "Статистика" },
];

function tabStyle(isActive) {
  return {
    padding: "12px 20px",
    border: "none",
    backgroundColor: isActive ? "#FF6B35" : "transparent",
    color: isActive ? "#fff" : "#666",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: isActive ? "bold" : "normal",
  };
}

export default function AdminShell({
  message,
  activeTab,
  onTabChange,
  onLogout,
  productsPanel,
  statisticsPanel,
}) {
  return (
    <main className="section">
      <div className="container">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <h1 style={{ margin: 0 }}>Админ-панель</h1>
          <button type="button" className="btn btn--outline" onClick={onLogout}>
            Выйти
          </button>
        </div>

        <Message message={message} />

        <div
          style={{
            display: "flex",
            gap: "8px",
            marginTop: "20px",
            borderBottom: "2px solid #f0f0f0",
          }}
        >
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              style={tabStyle(activeTab === tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === "products" && productsPanel}
        {activeTab === "stats" && statisticsPanel}
      </div>
    </main>
  );
}
