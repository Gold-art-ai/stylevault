import { useState } from "react";
import { money } from "../data";

export default function InventoryView({
  products, categories, onCreateProduct, onUpdateProduct, onDeleteProduct
}) {
  const [editId, setEditId] = useState(null);
  const [form, setForm]     = useState({ name:"", brand:"StyleVault", color:"", material:"", dimensions:"", price:"", stockQuantity:"", categoryId:"" });
  const productList = Array.isArray(products) ? products : [];
  const categoryList = Array.isArray(categories) ? categories : [];

  const totalStock = productList.reduce((s, p) => s + Number(p.stockQuantity || 0), 0);
  const totalValue = productList.reduce((s, p) => s + Number(p.stockQuantity || 0) * Number(p.price || 0), 0);
  const lowCount   = productList.filter((p) => Number(p.stockQuantity) <= 6).length;

  const catTotals = categoryList.map((cat) => {
    const t = productList.filter((p) => p.category?.name === cat.name)
      .reduce((s, p) => s + Number(p.price || 0) * Number(p.stockQuantity || 0), 0);
    return { name: cat.name, total: t };
  });
  const maxVal = Math.max(...catTotals.map((c) => c.total), 1);

  const resetForm = () => {
    setEditId(null);
    setForm({ name:"", brand:"StyleVault", color:"", material:"", dimensions:"", price:"", stockQuantity:"", categoryId:"" });
  };

  const startEdit = (p) => {
    setEditId(p.id);
    setForm({
      name: p.name || "", brand: p.brand || "StyleVault", color: p.color || "",
      material: p.material || "", dimensions: p.dimensions || "",
      price: p.price || "", stockQuantity: p.stockQuantity || "",
      categoryId: p.category?.id || "",
    });
    document.getElementById("pName")?.focus();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = { ...form, price: Number(form.price), stockQuantity: Number(form.stockQuantity) };
    const catId = payload.categoryId;
    delete payload.categoryId;

    if (editId) {
      onUpdateProduct(editId, catId, payload);
    } else {
      onCreateProduct(catId, payload);
    }
    resetForm();
  };

  const set = (k, v) => setForm((prev) => ({ ...prev, [k]: v }));

  return (
    <section className="tab-content active">
      {/* Metrics */}
      <div className="dashboard-metrics-row">
        {[
          ["Catalog Items", productList.length, "Active seeded fabrics"],
          ["Stock Panels",  totalStock,      "Total rolls in inventory"],
          ["Valuation",     money(totalValue),"Estimated wholesale value"],
          ["Low Stock",     lowCount,         "Needs restock attention"],
        ].map(([lbl, val, desc]) => (
          <article className="metric-card" key={lbl}>
            <span className="metric-lbl">{lbl}</span>
            <strong className="metric-value">{val}</strong>
            <span className="metric-desc">{desc}</span>
          </article>
        ))}
      </div>

      <div className="split-dashboard-layout">
        {/* Left — Charts + Table */}
        <div className="dashboard-card panel-left">
          <div className="panel-header">
            <div>
              <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.4rem", fontWeight: 600 }}>Inventory Valuation</h3>
              <p style={{ fontSize: "0.82rem", color: "var(--text-secondary)" }}>Stock values by category</p>
            </div>
          </div>

          <div className="valuation-bar-chart">
            {catTotals.map((c) => (
              <div className="bar-item" key={c.name}>
                <div className="bar-info"><strong>{c.name}</strong><span>{money(c.total)}</span></div>
                <div className="bar-track">
                  <div className="bar-fill" style={{ width: `${(c.total / maxVal) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>

          {/* Product table */}
          <div className="panel-header" style={{ marginTop: "2rem" }}>
            <div>
              <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.4rem", fontWeight: 600 }}>Product Catalog</h3>
              <p style={{ fontSize: "0.82rem", color: "var(--text-secondary)" }}>Edit or remove records</p>
            </div>
          </div>

          <div className="table-scroll-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th><th>Product</th><th>Category</th><th>Details</th><th>Price</th><th>Stock</th><th className="actions-header">Actions</th>
                </tr>
              </thead>
              <tbody>
                {productList.map((p) => (
                  <tr key={p.id}>
                    <td><strong>#{p.id}</strong></td>
                    <td>
                      <span className="cell-title">{p.name}</span>
                      <span className="cell-subtitle">{p.brand || "StyleVault"}</span>
                    </td>
                    <td><span className="product-meta-tags"><span>{p.category?.name || "—"}</span></span></td>
                    <td>
                      <span className="cell-title">{p.material || "Linen"}</span>
                      <span className="cell-subtitle">{p.color || "Classic"} / {p.dimensions || "N/A"}</span>
                    </td>
                    <td><strong>{money(p.price)}</strong></td>
                    <td>
                      <span className={`stock-chip${Number(p.stockQuantity) <= 6 ? " low" : ""}`} style={{ position: "static", display: "inline-block" }}>
                        {p.stockQuantity ?? 0}
                      </span>
                    </td>
                    <td>
                      <div className="cell-actions-row">
                        <button className="btn-icon-action" title="Edit" onClick={() => startEdit(p)}>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                            <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                          </svg>
                        </button>
                        <button className="btn-icon-action delete-btn" title="Delete" onClick={() => onDeleteProduct(p.id)}>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right — Form */}
        <div className="dashboard-card panel-right sticky-panel">
          <div className="panel-header">
            <div>
              <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.4rem", fontWeight: 600 }}>
                {editId ? `Editing #${editId}` : "Seeding Atelier"}
              </h3>
              <p style={{ fontSize: "0.82rem", color: "var(--text-secondary)" }}>
                {editId ? "Modify catalog item" : "Create new product record"}
              </p>
            </div>
            {editId && <button className="btn-text-only" onClick={resetForm}>Cancel</button>}
          </div>

          <form className="atelier-form" onSubmit={handleSubmit}>
            <div className="form-input-group">
              <label htmlFor="pName">Product Name *</label>
              <input id="pName" type="text" value={form.name} onChange={(e) => set("name", e.target.value)} required />
            </div>

            <div className="form-grid-2">
              <div className="form-input-group">
                <label>Brand</label>
                <input type="text" value={form.brand} onChange={(e) => set("brand", e.target.value)} />
              </div>
              <div className="form-input-group">
                <label>Category *</label>
                <select value={form.categoryId} onChange={(e) => set("categoryId", e.target.value)} required>
                  <option value="">Choose…</option>
                  {categoryList.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
            </div>

            <div className="form-grid-3">
              <div className="form-input-group">
                <label>Color</label>
                <input type="text" value={form.color} onChange={(e) => set("color", e.target.value)} />
              </div>
              <div className="form-input-group">
                <label>Material</label>
                <input type="text" value={form.material} onChange={(e) => set("material", e.target.value)} />
              </div>
              <div className="form-input-group">
                <label>Dimensions</label>
                <input type="text" value={form.dimensions} onChange={(e) => set("dimensions", e.target.value)} />
              </div>
            </div>

            <div className="form-grid-2">
              <div className="form-input-group">
                <label>Price ($) *</label>
                <input type="number" min="0" step="0.01" value={form.price} onChange={(e) => set("price", e.target.value)} required />
              </div>
              <div className="form-input-group">
                <label>Stock *</label>
                <input type="number" min="0" value={form.stockQuantity} onChange={(e) => set("stockQuantity", e.target.value)} required />
              </div>
            </div>

            <button type="submit" className="btn-primary form-submit-btn">
              {editId ? "Update Catalog Item" : "Save Catalog Item"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
