import { useState } from "react";
import { money, productImage } from "../data";
import { HERO_IMAGE } from "../data";

export default function ShopView({ products, categories, productCount, onAddToCart }) {
  const [search, setSearch]         = useState("");
  const [category, setCategory]     = useState("all");
  const [sort, setSort]             = useState("name:asc");
  const [lowStockOnly, setLowStock] = useState(false);
  const productList = Array.isArray(products) ? products : [];
  const categoryList = Array.isArray(categories) ? categories : [];

  const filtered = productList
    .filter((p) => {
      const haystack = `${p.name} ${p.brand} ${p.color} ${p.material} ${p.category?.name}`.toLowerCase();
      const matchSearch   = haystack.includes(search.toLowerCase());
      const matchCategory = category === "all" || p.category?.name === category;
      const matchStock    = !lowStockOnly || Number(p.stockQuantity) <= 6;
      return matchSearch && matchCategory && matchStock;
    })
    .sort((a, b) => {
      const [key, dir] = sort.split(":");
      let va = a[key] ?? "";
      let vb = b[key] ?? "";
      const result = typeof va === "number" ? va - vb : String(va).localeCompare(String(vb));
      return dir === "desc" ? -result : result;
    });

  return (
    <section className="tab-content active">
      {/* ── Hero ── */}
      <div className="shop-hero">
        <div className="hero-body">
          <span className="hero-pretitle">Soft Interiors, Sharp Operations</span>
          <h1 className="hero-title">Curated curtain collections designed for everyday luxury.</h1>
          <p className="hero-subtitle">
            Browse fine selections of linens, velvets and sheer drapes — seed orders directly
            into the inventory system and inspect retail performance.
          </p>
          <div className="hero-actions">
            <button className="btn-primary" onClick={() => document.getElementById("searchInput")?.focus()}>
              Explore Atelier
            </button>
            <button className="btn-outline" onClick={() => {}}>
              Operations Snapshot
            </button>
          </div>
        </div>

        <div className="hero-gallery">
          <div className="gallery-card">
            <img src={HERO_IMAGE} alt="Elegant room with natural drapes" />
            <div className="gallery-floating-stat">
              <span className="stat-num">{productCount}</span>
              <span className="stat-lbl">Premium fabrics seeded</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Toolbar ── */}
      <div className="toolbar">
        <div className="search-input-wrapper">
          <svg className="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            id="searchInput"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search draperies, brands, colors…"
            aria-label="Search products"
          />
        </div>

        <div className="select-group">
          <div className="custom-select-wrapper">
            <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Filter by category">
              <option value="all">All Categories</option>
              {categoryList.map((c) => (
                <option key={c.id} value={c.name}>{c.name}</option>
              ))}
            </select>
          </div>

          <div className="custom-select-wrapper">
            <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort products">
              <option value="name:asc">Name A–Z</option>
              <option value="name:desc">Name Z–A</option>
              <option value="price:asc">Price: Low–High</option>
              <option value="price:desc">Price: High–Low</option>
              <option value="stockQuantity:asc">Stock: Low–High</option>
              <option value="stockQuantity:desc">Stock: High–Low</option>
            </select>
          </div>

          <button
            className={`pill-button${lowStockOnly ? " active" : ""}`}
            onClick={() => setLowStock((v) => !v)}
          >
            <span>Low Stock</span>
            <span className="pill-dot" />
          </button>
        </div>
      </div>

      {/* ── Products grid ── */}
      <div className="section-title-wrapper">
        <span className="section-kicker">Catalog</span>
        <h2 className="section-main-title">Storefront Collection</h2>
      </div>

      <div className="products-grid-container" aria-live="polite">
        {filtered.length === 0 ? (
          <div className="empty-state" style={{ gridColumn: "1/-1" }}>
            <p>No products match your current filters.</p>
          </div>
        ) : (
          filtered.map((p) => {
            const low = Number(p.stockQuantity) <= 6;
            return (
              <article key={p.id} className="product-card">
                <figure>
                  <img src={productImage(p)} alt={p.name} loading="lazy" />
                  <span className={`stock-chip${low ? " low" : ""}`}>
                    {p.stockQuantity ?? 0} in stock
                  </span>
                </figure>
                <div className="product-body">
                  <div className="product-title-row">
                    <h3>{p.name}</h3>
                    <span className="price">{money(p.price)}</span>
                  </div>
                  <div className="product-meta-tags">
                    <span>{p.category?.name || "Uncategorized"}</span>
                    <span>{p.color || "Classic"}</span>
                    <span>{p.material || "Linen"}</span>
                    <span>{p.dimensions || "Custom"}</span>
                  </div>
                  <button className="add-cart-btn" onClick={() => onAddToCart(p.id)}>
                    Add to cart
                  </button>
                </div>
              </article>
            );
          })
        )}
      </div>
    </section>
  );
}
