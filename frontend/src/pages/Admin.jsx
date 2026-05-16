import { useEffect, useState } from "react";
import { api, isAuthenticated, isAdmin, setToken } from "../api";
import Statistics from "../components/Statistics";
import "../styles/contacts.css";

const emptyForm = { name: "", description: "", price_rub: "", category_id: "" };

export default function Admin() {
  const [authed, setAuthed] = useState(isAuthenticated());
  const [isAdminUser, setIsAdminUser] = useState(isAdmin());
  const [activeTab, setActiveTab] = useState("products");
  const [loginForm, setLoginForm] = useState({ username: "", password: "" });
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [createForm, setCreateForm] = useState(emptyForm);
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(authed);
  const [loginSubmitting, setLoginSubmitting] = useState(false);

  async function load() {
    console.log("Loading admin data...");
    const data = await api.getAdminData();
    console.log("Admin data loaded:", data);
    setProducts(data.products || []);
    setCategories(data.categories || []);
  }

  useEffect(() => {
    if (!authed) return;
    load()
      .catch((err) => setMessage({ type: "error", text: err.message }))
      .finally(() => setLoading(false));
  }, [authed]);

  useEffect(() => {
    if (categories.length && !createForm.category_id) {
      setCreateForm((f) => ({ ...f, category_id: String(categories[0].id) }));
      console.log("Category initialized to:", categories[0].id);
    }
  }, [categories, createForm.category_id]);

  async function handleLogin(e) {
    e.preventDefault();
    setLoginSubmitting(true);
    setMessage(null);
    try {
      console.log("Logging in...");
      const response = await api.login(loginForm.username, loginForm.password);
      console.log("Login response:", response);
      const { token, role } = response;
      if (!token) {
        throw new Error("Server did not return a token");
      }
      if (role !== "admin") {
        throw new Error("Вы не администратор. Доступ запрещён.");
      }
      setToken(token, role);
      console.log("Token set, loading data...");
      setAuthed(true);
      setIsAdminUser(true);
      setLoading(true);
      await load();
    } catch (err) {
      console.error("Login error:", err);
      setMessage({ type: "error", text: err.message });
    } finally {
      setLoginSubmitting(false);
      setLoading(false);
    }
  }

  function handleLogout() {
    setToken(null);
    setAuthed(false);
    setIsAdminUser(false);
    setProducts([]);
    setCategories([]);
    setMessage(null);
  }

  async function handleCreate(e) {
    e.preventDefault();
    setMessage(null);
    try {
      console.log("Creating product with form:", createForm);
      await api.createProduct({
        name: createForm.name,
        description: createForm.description,
        price_rub: Number(createForm.price_rub),
        category_id: Number(createForm.category_id),
      });
      const firstCatId = categories[0]?.id || "";
      setCreateForm({ ...emptyForm, category_id: String(firstCatId) });
      setMessage({ type: "success", text: "Товар создан" });
      await load();
    } catch (err) {
      console.error("Create error:", err);
      setMessage({ type: "error", text: err.message });
    }
  }

  async function handleUpdate(e, product) {
    e.preventDefault();
    setMessage(null);
    const form = new FormData(e.target);
    try {
      console.log("Updating product", product.id, "with data");
      await api.updateProduct(product.id, {
        name: form.get("name"),
        description: form.get("description"),
        price_rub: Number(form.get("price_rub")),
        category_id: Number(form.get("category_id")),
      });
      setMessage({ type: "success", text: `Товар #${product.id} обновлён` });
      await load();
    } catch (err) {
      console.error("Update error:", err);
      setMessage({ type: "error", text: err.message });
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Удалить товар?")) return;
    setMessage(null);
    try {
      await api.deleteProduct(id);
      setMessage({ type: "success", text: "Товар удалён" });
      await load();
    } catch (err) {
      setMessage({ type: "error", text: err.message });
    }
  }

  if (!authed) {
    return (
      <main className="section">
        <div className="container">
          <h1>Вход в админ-панель</h1>
        
          {message && (
            <p className={`form__message form__message--${message.type}`}>{message.text}</p>
          )}

          <form className="form" onSubmit={handleLogin} style={{ maxWidth: 400 }}>
            <div className="form__field">
              <label htmlFor="username">Логин</label>
              <input
                type="text"
                id="username"
                required
                value={loginForm.username}
                onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
              />
            </div>
            <div className="form__field">
              <label htmlFor="password">Пароль</label>
              <input
                type="password"
                id="password"
                required
                value={loginForm.password}
                onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
              />
            </div>
            <button type="submit" className="btn btn--primary" disabled={loginSubmitting}>
              {loginSubmitting ? "Вход…" : "Войти"}
            </button>
          </form>
        </div>
      </main>
    );
  }

  if (loading) {
    return (
      <main className="section">
        <div className="container">Загрузка…</div>
      </main>
    );
  }

  return (
    <main className="section">
      <div className="container">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h1 style={{ margin: 0 }}>Админ-панель</h1>
          <button type="button" className="btn btn--outline" onClick={handleLogout}>
            Выйти
          </button>
        </div>

        {message && (
          <p className={`form__message form__message--${message.type}`}>{message.text}</p>
        )}

        {/* Вкладки */}
        <div style={{ display: "flex", gap: "8px", marginTop: "20px", borderBottom: "2px solid #f0f0f0" }}>
          <button
            onClick={() => setActiveTab("products")}
            style={{
              padding: "12px 20px",
              border: "none",
              backgroundColor: activeTab === "products" ? "#FF6B35" : "transparent",
              color: activeTab === "products" ? "#fff" : "#666",
              cursor: "pointer",
              fontSize: "16px",
              fontWeight: activeTab === "products" ? "bold" : "normal",
            }}
          >
            📦 Товары
          </button>
          <button
            onClick={() => setActiveTab("stats")}
            style={{
              padding: "12px 20px",
              border: "none",
              backgroundColor: activeTab === "stats" ? "#FF6B35" : "transparent",
              color: activeTab === "stats" ? "#fff" : "#666",
              cursor: "pointer",
              fontSize: "16px",
              fontWeight: activeTab === "stats" ? "bold" : "normal",
            }}
          >
            📊 Статистика
          </button>
        </div>

        {/* Вкладка - Товары */}
        {activeTab === "products" && (
          <>
            <h2>Создать товар</h2>
            <form className="form" onSubmit={handleCreate} style={{ marginBottom: 20 }}>
              <div className="form__field">
                <label>Название</label>
                <input
                  type="text"
                  maxLength={255}
                  required
                  value={createForm.name}
                  onChange={(e) => setCreateForm({ ...createForm, name: e.target.value })}
                />
              </div>
              <div className="form__field">
                <label>Описание</label>
                <textarea
                  rows={3}
                  maxLength={1000}
                  required
                  value={createForm.description}
                  onChange={(e) => setCreateForm({ ...createForm, description: e.target.value })}
                />
              </div>
              <div className="form__field">
                <label>Цена (руб)</label>
                <input
                  type="number"
                  min={0}
                  required
                  value={createForm.price_rub}
                  onChange={(e) => setCreateForm({ ...createForm, price_rub: e.target.value })}
                />
              </div>
              <div className="form__field">
                <label>Категория</label>
                <select
                  required
                  value={createForm.category_id}
                  onChange={(e) => setCreateForm({ ...createForm, category_id: e.target.value })}
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.title}
                    </option>
                  ))}
                </select>
              </div>
              <button type="submit" className="btn btn--primary">
                Создать
              </button>
            </form>

            <h2>Список товаров</h2>
            {products.map((p) => (
              <div key={p.id} style={{ marginBottom: 24 }}>
                <form
                  className="form"
                  onSubmit={(e) => handleUpdate(e, p)}
                  style={{ marginBottom: 16 }}
                >
                  <div className="form__field">
                    <label>ID: {p.id}</label>
                  </div>
                  <div className="form__field">
                    <label>Название</label>
                    <input
                      type="text"
                      name="name"
                      defaultValue={p.name}
                      maxLength={255}
                      required
                    />
                  </div>
                  <div className="form__field">
                    <label>Описание</label>
                    <textarea
                      name="description"
                      rows={3}
                      maxLength={1000}
                      defaultValue={p.description}
                      required
                    />
                  </div>
                  <div className="form__field">
                    <label>Цена (руб)</label>
                    <input
                      type="number"
                      name="price_rub"
                      min={0}
                      defaultValue={p.price_rub}
                      required
                    />
                  </div>
                  <div className="form__field">
                    <label>Категория</label>
                    <select name="category_id" defaultValue={p.category_id} required>
                      {categories.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <button type="submit" className="btn btn--primary">
                    Сохранить
                  </button>
                </form>
                <button
                  type="button"
                  className="btn btn--outline"
                  onClick={() => handleDelete(p.id)}
                >
                  Удалить
                </button>
              </div>
            ))}
          </>
        )}

        {/* Вкладка - Статистика */}
        {activeTab === "stats" && <Statistics />}
      </div>
    </main>
  );
}
