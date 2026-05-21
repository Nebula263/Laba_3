import { useState } from "react";
import { api } from "../api";
import HeroSection from "../components/home/HeroSection";
import ConsultationModal from "../components/home/ConsultationModal";
import { Message } from "../components/ui";

const FEATURES = [
  {
    title: "Профессиональная установка",
    description:
      "Опытные мастера с сертификацией по установке акустических систем любой сложности.",
  },
  {
    title: "Гарантия качества",
    description:
      "Официальные поставки оборудования и расширенная гарантия на выполненные работы.",
  },
  {
    title: "Индивидуальный подход",
    description: "Подбор решений под ваш автомобиль и музыкальные предпочтения.",
  },
];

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
        <HeroSection onConsultationClick={() => setModalOpen(true)} />

        {message && (
          <div className="container" style={{ marginTop: "1rem" }}>
            <Message message={message} />
          </div>
        )}

        <section className="section">
          <div className="container">
            <h2>Почему выбирают нас</h2>
            <div className="features">
              {FEATURES.map((feature) => (
                <div key={feature.title} className="feature-card">
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <ConsultationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        form={form}
        onFormChange={setForm}
        onSubmit={handleSubmit}
        submitting={submitting}
        message={message}
      />
    </>
  );
}
