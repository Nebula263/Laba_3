import { Message } from "../ui";

export default function ConsultationModal({
  isOpen,
  onClose,
  form,
  onFormChange,
  onSubmit,
  submitting,
  message,
}) {
  return (
    <div className={`modal${isOpen ? " modal--open" : ""}`} aria-hidden={!isOpen}>
      <div className="modal__backdrop" onClick={onClose} />
      <div className="modal__dialog">
        <button type="button" className="modal__close" onClick={onClose}>
          &times;
        </button>
        <h2>Запись на консультацию</h2>
        <Message message={message} />
        <form className="form" onSubmit={onSubmit}>
          <div className="form__field">
            <label htmlFor="consultation-name">Имя</label>
            <input
              type="text"
              id="consultation-name"
              maxLength={255}
              required
              value={form.name}
              onChange={(e) => onFormChange({ ...form, name: e.target.value })}
            />
          </div>
          <div className="form__field">
            <label htmlFor="consultation-phone">Телефон</label>
            <input
              type="tel"
              id="consultation-phone"
              maxLength={255}
              required
              value={form.phone}
              onChange={(e) => onFormChange({ ...form, phone: e.target.value })}
            />
          </div>
          <div className="form__field">
            <label htmlFor="consultation-car">Модель автомобиля</label>
            <input
              type="text"
              id="consultation-car"
              maxLength={255}
              required
              value={form.car}
              onChange={(e) => onFormChange({ ...form, car: e.target.value })}
            />
          </div>
          <button type="submit" className="btn btn--primary" disabled={submitting}>
            {submitting ? "Отправка…" : "Записаться"}
          </button>
        </form>
      </div>
    </div>
  );
}
