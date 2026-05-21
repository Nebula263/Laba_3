export function Button({ children, variant = "primary", onClick, disabled, type = "button" }) {
  return (
    <button type={type} className={`btn btn--${variant}`} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}

export function FormField({ label, type = "text", value, onChange, required, ...props }) {
  return (
    <div className="form__field">
      <label>{label}</label>
      {type === "textarea" ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
          {...props}
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
          {...props}
        />
      )}
    </div>
  );
}

export function Message({ message }) {
  if (!message) return null;
  return (
    <p className={`form__message form__message--${message.type}`}>{message.text}</p>
  );
}

export function ErrorBanner({ message }) {
  if (!message) return null;
  return (
    <div
      className="error-banner"
      style={{
        padding: "16px",
        marginBottom: "16px",
        backgroundColor: "#fee",
        color: "#c00",
        borderRadius: "4px",
        border: "1px solid #fcc",
      }}
    >
      {message}
    </div>
  );
}

export function Spinner() {
  return (
    <div style={{ padding: "40px", textAlign: "center", color: "#999", fontSize: "16px" }}>
      Загрузка…
    </div>
  );
}

export function CategoryField({ categories, value, onChange, required }) {
  return (
    <div className="form__field">
      <label>Категория</label>
      <select value={value} onChange={(e) => onChange(e.target.value)} required={required}>
        {categories.map((c) => (
          <option key={c.id} value={c.id}>
            {c.title}
          </option>
        ))}
      </select>
    </div>
  );
}
