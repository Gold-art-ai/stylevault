import { useState, useEffect, useMemo } from "react";
import { money, productImage } from "../data";
import { HERO_IMAGE } from "../data";

const PAGE_SIZES = [6, 12, 24];

export default function ShopView({ products, categories, productCount, onAddToCart }) {
  const [search, setSearch]         = useState("");
  const [category, setCategory]     = useState("all");
  const [sort, setSort]             = useState("name:asc");
  const [lowStockOnly, setLowStock] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize]     = useState(12);
  const productList = Array.isArray(products) ? products : [];
  const categoryList = Array.isArray(categories) ? categories : [];

  // Reset to page 1 whenever any filter/sort changes
  useEffect(() => {
    setCurrentPage(1);
  }, [search, category, sort, lowStockOnly, pageSize]);

  const filtered = useMemo(() => productList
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
    }), [productList, search, category, sort, lowStockOnly]);

  // Pagination calculations
  const totalItems = filtered.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const startIdx = (safePage - 1) * pageSize;
  const endIdx = Math.min(startIdx + pageSize, totalItems);
  const paginatedProducts = filtered.slice(startIdx, endIdx);

  // Build visible page numbers (max 7 with ellipsis)
  const getPageNumbers = () => {
    const pages = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (safePage > 3) pages.push("…");
      const start = Math.max(2, safePage - 1);
      const end = Math.min(totalPages - 1, safePage + 1);
      for (let i = start; i <= end; i++) pages.push(i);
      if (safePage < totalPages - 2) pages.push("…");
      pages.push(totalPages);
    }
    return pages;
  };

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

      {/* ── Products grid header ── */}
      <div className="section-title-wrapper">
        <span className="section-kicker">Catalog</span>
        <div className="section-title-row">
          <h2 className="section-main-title">Storefront Collection</h2>
          <span className="results-count">
            {totalItems === 0
              ? "No results"
              : `Showing ${startIdx + 1}–${endIdx} of ${totalItems} product${totalItems !== 1 ? "s" : ""}`}
          </span>
        </div>
      </div>

      <div className="products-grid-container" aria-live="polite">
        {paginatedProducts.length === 0 ? (
          <div className="empty-state" style={{ gridColumn: "1/-1" }}>
            <p>No products match your current filters.</p>
          </div>
        ) : (
          paginatedProducts.map((p) => {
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

      {/* ── Pagination ── */}
      {totalItems > 0 && (
        <nav className="pagination-bar" aria-label="Product pagination">
          <div className="pagination-info">
            <div className="custom-select-wrapper page-size-select">
              <select
                value={pageSize}
                onChange={(e) => setPageSize(Number(e.target.value))}
                aria-label="Products per page"
              >
                {PAGE_SIZES.map((size) => (
                  <option key={size} value={size}>
                    {size} per page
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="pagination-controls">
            <button
              className="pagination-btn pagination-prev"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={safePage <= 1}
              aria-label="Previous page"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
              <span>Prev</span>
            </button>

            <div className="pagination-pages">
              {getPageNumbers().map((page, i) =>
                page === "…" ? (
                  <span key={`ellipsis-${i}`} className="pagination-ellipsis">…</span>
                ) : (
                  <button
                    key={page}
                    className={`pagination-page-btn${page === safePage ? " active" : ""}`}
                    onClick={() => setCurrentPage(page)}
                    aria-label={`Go to page ${page}`}
                    aria-current={page === safePage ? "page" : undefined}
                  >
                    {page}
                  </button>
                )
              )}
            </div>

            <button
              className="pagination-btn pagination-next"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={safePage >= totalPages}
              aria-label="Next page"
            >
              <span>Next</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </nav>
      )}
    </section>
  );
}
