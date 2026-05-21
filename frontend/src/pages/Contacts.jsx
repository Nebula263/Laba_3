import { useState } from "react";
import { api } from "../api";
import ContactForm from "../components/contacts/ContactForm";
import ContactInfo from "../components/contacts/ContactInfo";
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

        <div className="grid-2">
          <ContactForm
            form={form}
            message={message}
            submitting={submitting}
            onChange={setForm}
            onSubmit={handleSubmit}
          />
          <ContactInfo />
        </div>
      </div>
    </main>
  );
}
