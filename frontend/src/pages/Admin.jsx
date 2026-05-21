import { useState } from "react";
import { useAdminAuth } from "../hooks/useAdminAuth";
import { useAdminProducts } from "../hooks/useAdminProducts";
import AdminLoginForm from "../components/admin/AdminLoginForm";
import AdminShell from "../components/admin/AdminShell";
import ProductCreateForm from "../components/admin/ProductCreateForm";
import ProductList from "../components/admin/ProductList";
import AdminStatistics from "../components/admin/AdminStatistics";
import { Spinner } from "../components/ui";
import "../styles/contacts.css";

export default function Admin() {
  const [message, setMessage] = useState(null);
  const [activeTab, setActiveTab] = useState("products");
  const [statsActive, setStatsActive] = useState(false);

  const auth = useAdminAuth(setMessage);
  const products = useAdminProducts(auth.authed, setMessage);

  function handleTabChange(tabId) {
    setActiveTab(tabId);
    if (tabId === "stats") setStatsActive(true);
  }

  if (!auth.authed) {
    return (
      <AdminLoginForm
        message={message}
        form={auth.loginForm}
        onChange={(field, value) =>
          auth.setLoginForm({ ...auth.loginForm, [field]: value })
        }
        onSubmit={auth.login}
        submitting={auth.submitting}
      />
    );
  }

  if (products.loading) {
    return (
      <main className="section">
        <div className="container">
          <Spinner />
        </div>
      </main>
    );
  }

  return (
    <AdminShell
      message={message}
      activeTab={activeTab}
      onTabChange={handleTabChange}
      onLogout={auth.logout}
      productsPanel={
        <>
          <ProductCreateForm
            form={products.createForm}
            categories={products.categories}
            onChange={(field, value) =>
              products.setCreateForm({ ...products.createForm, [field]: value })
            }
            onSubmit={products.createProduct}
          />
          <ProductList
            products={products.products}
            categories={products.categories}
            onUpdate={products.updateProduct}
            onDelete={products.deleteProduct}
          />
        </>
      }
      statisticsPanel={<AdminStatistics active={statsActive} />}
    />
  );
}
