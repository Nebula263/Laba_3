import { Button, FormField, CategoryField } from "../ui";

export default function ProductCreateForm({ form, categories, onChange, onSubmit }) {
  return (
    <div style={{ marginBottom: 20, marginTop: 20 }}>
      <h2>Создать товар</h2>
      <form className="form" onSubmit={onSubmit}>
        <FormField
          label="Название"
          value={form.name}
          onChange={(v) => onChange("name", v)}
          maxLength={255}
          required
        />
        <FormField
          label="Описание"
          type="textarea"
          value={form.description}
          onChange={(v) => onChange("description", v)}
          rows={3}
          maxLength={1000}
          required
        />
        <FormField
          label="Цена (руб)"
          type="number"
          value={form.price_rub}
          onChange={(v) => onChange("price_rub", v)}
          min={0}
          required
        />
        <CategoryField
          categories={categories}
          value={form.category_id}
          onChange={(v) => onChange("category_id", v)}
          required
        />
        <Button type="submit">Создать</Button>
      </form>
    </div>
  );
}
