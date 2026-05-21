import { Message } from "../ui";

export default function ContactForm({ form, message, submitting, onChange, onSubmit }) {
  return (
    <form className="form" onSubmit={onSubmit}>
      <Message message={message} />
      <div className="form__field">
        <label htmlFor="name">Имя</label>
        <input
          type="text"
          id="name"
          maxLength={255}
          required
          value={form.name}
          onChange={(e) => onChange({ ...form, name: e.target.value })}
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
          onChange={(e) => onChange({ ...form, email: e.target.value })}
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
          onChange={(e) => onChange({ ...form, message: e.target.value })}
        />
      </div>
      <button type="submit" className="btn btn--primary" disabled={submitting}>
        {submitting ? "Отправка…" : "Отправить"}
      </button>
    </form>
  );
}
