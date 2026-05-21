import { Button, FormField, Message } from "../ui";

export default function AdminLoginForm({ message, form, onChange, onSubmit, submitting }) {
  return (
    <main className="section">
      <div className="container">
        <h1>Вход в админ-панель</h1>
        <Message message={message} />
        <form className="form" onSubmit={onSubmit} style={{ maxWidth: 400 }}>
          <FormField
            label="Логин"
            value={form.username}
            onChange={(v) => onChange("username", v)}
            required
          />
          <FormField
            label="Пароль"
            type="password"
            value={form.password}
            onChange={(v) => onChange("password", v)}
            required
          />
          <Button type="submit" disabled={submitting}>
            {submitting ? "Вход…" : "Войти"}
          </Button>
        </form>
      </div>
    </main>
  );
}
