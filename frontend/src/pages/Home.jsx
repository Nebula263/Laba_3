import { useState } from "react";
import { api } from "../api";

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [message, setMessage] = useState(null);
  const [form, setForm] = useState({ name: "", phone: "", car: "" });
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setMessage(null);
    try {
      await api.submitConsultation(form);
      setMessage({
        type: "success",
        text: "Заявка принята. Мы свяжемся с вами в ближайшее время.",
      });
      setForm({ name: "", phone: "", car: "" });
      setModalOpen(false);
    } catch (err) {
      setMessage({ type: "error", text: err.message });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <main>
        <section className="hero">
          <div className="hero__overlay" />
          <div className="container hero__content">
            <h1>Наш магазин — Ваш Автозвук!</h1>
            <p>
              Погрузитесь в мир кристально чистого звука: премиальные аудиосистемы для
              вашего автомобиля, которые превратят каждую поездку в музыкальное путешествие.
            </p>
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => setModalOpen(true)}
            >
              Записаться на консультацию
            </button>
          </div>
        </section>

        {message && (
          <div className="container" style={{ marginTop: "1rem" }}>
            <p className={`form__message form__message--${message.type}`}>{message.text}</p>
          </div>
        )}

        <section className="section">
          <div className="container">
            <h2>Почему выбирают нас</h2>
            <div className="features">
              <div className="feature-card">
                <h3>Профессиональная установка</h3>
                <p>
                  Опытные мастера с сертификацией по установке акустических систем любой
                  сложности.
                </p>
              </div>
              <div className="feature-card">
                <h3>Гарантия качества</h3>
                <p>
                  Официальные поставки оборудования и расширенная гарантия на выполненные
                  работы.
                </p>
              </div>
              <div className="feature-card">
                <h3>Индивидуальный подход</h3>
                <p>Подбор решений под ваш автомобиль и музыкальные предпочтения.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <div className={`modal${modalOpen ? " modal--open" : ""}`} aria-hidden={!modalOpen}>
        <div className="modal__backdrop" onClick={() => setModalOpen(false)} />
        <div className="modal__dialog">
          <button type="button" className="modal__close" onClick={() => setModalOpen(false)}>
            &times;
          </button>
          <h2>Запись на консультацию</h2>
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
              <label htmlFor="phone">Телефон</label>
              <input
                type="tel"
                id="phone"
                maxLength={64}
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </div>
            <div className="form__field">
              <label htmlFor="car">Марка автомобиля</label>
              <input
                type="text"
                id="car"
                maxLength={255}
                value={form.car}
                onChange={(e) => setForm({ ...form, car: e.target.value })}
              />
            </div>
            <button type="submit" className="btn btn--primary" disabled={submitting}>
              {submitting ? "Отправка…" : "Отправить заявку"}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
