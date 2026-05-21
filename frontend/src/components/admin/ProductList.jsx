import { Button } from "../ui";

function ProductEditItem({ product, categories, onUpdate, onDelete }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <form
        className="form"
        onSubmit={(e) => onUpdate(e, product)}
        style={{ marginBottom: 16 }}
      >
        <div className="form__field">
          <label>ID: {product.id}</label>
        </div>
        <div className="form__field">
          <label>Название</label>
          <input type="text" name="name" defaultValue={product.name} maxLength={255} required />
        </div>
        <div className="form__field">
          <label>Описание</label>
          <textarea
            name="description"
            rows={3}
            maxLength={1000}
            defaultValue={product.description}
            required
          />
        </div>
        <div className="form__field">
          <label>Цена (руб)</label>
          <input
            type="number"
            name="price_rub"
            min={0}
            defaultValue={product.price_rub}
            required
          />
        </div>
        <div className="form__field">
          <label>Категория</label>
          <select name="category_id" defaultValue={product.category_id} required>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title}
              </option>
            ))}
          </select>
        </div>
        <Button type="submit">Сохранить</Button>
      </form>
      <Button variant="outline" onClick={() => onDelete(product.id)}>
        Удалить
      </Button>
    </div>
  );
}

export default function ProductList({ products, categories, onUpdate, onDelete }) {
  return (
    <div>
      <h2>Список товаров</h2>
      {products.map((p) => (
        <ProductEditItem
          key={p.id}
          product={p}
          categories={categories}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
