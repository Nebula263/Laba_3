import { useEffect, useState } from "react";
import { api } from "../api";

const emptyForm = { name: "", description: "", price_rub: "", category_id: "" };

export function useAdminProducts(authed, onMessage) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [createForm, setCreateForm] = useState(emptyForm);
  const [loading, setLoading] = useState(authed);

  async function load() {
    const data = await api.getAdminData();
    setProducts(data.products || []);
    setCategories(data.categories || []);
  }

  useEffect(() => {
    if (!authed) return;
    setLoading(true);
    load()
      .catch((err) => onMessage({ type: "error", text: err.message }))
      .finally(() => setLoading(false));
  }, [authed]);

  useEffect(() => {
    if (categories.length && !createForm.category_id) {
      setCreateForm((f) => ({ ...f, category_id: String(categories[0].id) }));
    }
  }, [categories, createForm.category_id]);

  async function createProduct(e) {
    e.preventDefault();
    onMessage(null);
    try {
      await api.createProduct({
        name: createForm.name,
        description: createForm.description,
        price_rub: Number(createForm.price_rub),
        category_id: Number(createForm.category_id),
      });
      const firstCatId = categories[0]?.id || "";
      setCreateForm({ ...emptyForm, category_id: String(firstCatId) });
      onMessage({ type: "success", text: "Товар создан" });
      await load();
    } catch (err) {
      onMessage({ type: "error", text: err.message });
    }
  }

  async function updateProduct(e, product) {
    e.preventDefault();
    onMessage(null);
    const form = new FormData(e.target);
    try {
      await api.updateProduct(product.id, {
        name: form.get("name"),
        description: form.get("description"),
        price_rub: Number(form.get("price_rub")),
        category_id: Number(form.get("category_id")),
      });
      onMessage({ type: "success", text: `Товар #${product.id} обновлён` });
      await load();
    } catch (err) {
      onMessage({ type: "error", text: err.message });
    }
  }

  async function deleteProduct(id) {
    if (!window.confirm("Удалить товар?")) return;
    onMessage(null);
    try {
      await api.deleteProduct(id);
      onMessage({ type: "success", text: "Товар удалён" });
      await load();
    } catch (err) {
      onMessage({ type: "error", text: err.message });
    }
  }

  return {
    products,
    categories,
    createForm,
    setCreateForm,
    loading,
    createProduct,
    updateProduct,
    deleteProduct,
  };
}
