export default function HeroSection({ onConsultationClick }) {
  return (
    <section className="hero">
      <div className="hero__overlay" />
      <div className="container hero__content">
        <h1>Наш магазин — Ваш Автозвук!</h1>
        <p>
          Погрузитесь в мир кристально чистого звука: премиальные аудиосистемы для
          вашего автомобиля, которые превратят каждую поездку в музыкальное путешествие.
        </p>
        <button type="button" className="btn btn--primary" onClick={onConsultationClick}>
          Записаться на консультацию
        </button>
      </div>
    </section>
  );
}
