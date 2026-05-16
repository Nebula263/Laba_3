import { useState } from "react";
import { api } from "../api";
import "../styles/contacts.css";

export default function Contacts() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [message, setMessage] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setMessage(null);
    try {
      await api.submitContact(form);
      setMessage({
        type: "success",
        text: "Сообщение сохранено. Мы ответим на указанную почту.",
      });
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setMessage({ type: "error", text: err.message });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="section">
      <div className="container">
        <h1>Свяжитесь с нами</h1>
        <p className="section__subtitle">
          Оставьте сообщение — мы ответим и подберём решение для вашего автомобиля.
        </p>

        {message && (
          <p className={`form__message form__message--${message.type}`}>{message.text}</p>
        )}

        <div className="grid-2">
          <div>
            <form className="form" onSubmit={handleSubmit}>
              <div className="form__field">
                <label htmlFor="name">Имя</label>
                <input
                  type="text"
                  id="name"
                  maxLength={255}
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div className="form__field">
                <label htmlFor="email">Электронная почта</label>
                <input
                  type="email"
                  id="email"
                  maxLength={255}
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
              <div className="form__field">
                <label htmlFor="message">Сообщение</label>
                <textarea
                  id="message"
                  rows={4}
                  maxLength={2000}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </div>
              <button type="submit" className="btn btn--primary" disabled={submitting}>
                {submitting ? "Отправка…" : "Отправить"}
              </button>
            </form>
          </div>
          <div>
            <h2>Контакты</h2>
            <p>
              <strong>Адрес:</strong> г. Нижний Новгород, ул. Горького, д. 12
            </p>
            <p>
              <strong>Телефон:</strong> +7 (900) 000-00-00
            </p>
            <p>
              <strong>Время работы:</strong> Пн–Сб, 10:00–20:00
            </p>
            <h3>Как нас найти</h3>
            <p>
              Мы находимся в 5 минутах ходьбы от станции метро «Горьковская». На территории
              есть удобная парковка для клиентов.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
