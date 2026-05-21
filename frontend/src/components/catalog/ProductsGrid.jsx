export default function ProductsGrid({ products }) {
  return (
    <div className="products">
      {products.map((p) => (
        <article key={p.id} className="product-card" data-category={p.category}>
          <h2>{p.name}</h2>
          <p>{p.description}</p>
          <p className="product-card__price">{p.price_rub.toLocaleString("ru-RU")} ₽</p>
          <button type="button" className="btn btn--primary product-card__btn">
            Добавить к заявке
          </button>
        </article>
      ))}
    </div>
  );
}
