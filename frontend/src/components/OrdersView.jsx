import { useState } from "react";
import { money, ORDER_STATUSES } from "../data";

export default function OrdersView({
  cart, customers, orders, reports, cartTotal,
  onCartInc, onCartDec, onCartRemove, onPlaceOrder,
  onLoadReports, onLoadOrders, onStatusChange, lockedCustomer, canManageOrders = false
}) {
  const [customerId, setCustomerId] = useState("");
  const cartList = Array.isArray(cart) ? cart : [];
  const customerList = Array.isArray(customers) ? customers : [];
  const orderList = Array.isArray(orders) ? orders : [];
  const bestSellers = Array.isArray(reports?.bestSellers) ? reports.bestSellers : [];
  const revenue = Array.isArray(reports?.revenue) ? reports.revenue : [];

  const handleCheckout = (e) => {
    e.preventDefault();
    const checkoutCustomerId = lockedCustomer?.id || customerId;
    if (!checkoutCustomerId) return;
    onPlaceOrder(checkoutCustomerId);
    setCustomerId("");
  };

  const fmtDate = (d) =>
    new Date(d).toLocaleString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" });

  return (
    <section className="tab-content active">
      <div className="split-dashboard-layout">
        {/* Left — Cart */}
        <div className="dashboard-card panel-left sticky-panel">
          <div className="panel-header">
            <div>
              <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.4rem", fontWeight: 600 }}>Shopping Desk</h3>
              <p style={{ fontSize: "0.82rem", color: "var(--text-secondary)" }}>Review items and place orders</p>
            </div>
            <span className="checkout-total-price">{money(cartTotal)}</span>
          </div>

          <div className="cart-items-container">
            {cartList.length === 0 ? (
              <div className="empty-state" style={{ padding: "2.5rem 1.5rem" }}>
                <p style={{ fontSize: "0.85rem" }}>Cart is empty — add items from the Shop.</p>
              </div>
            ) : (
              cartList.map((item) => (
                <div className="cart-row-item" key={item.id}>
                  <div className="cart-item-details">
                    <strong className="cart-item-name">{item.name}</strong>
                    <small className="cart-item-pricing">
                      {item.quantity} × {money(item.price)} = <strong>{money(item.quantity * item.price)}</strong>
                    </small>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <button className="btn-icon-action" style={{ width: 26, height: 26, fontWeight: "bold" }} onClick={() => onCartDec(item.id)}>−</button>
                    <span style={{ fontWeight: 700, fontSize: "0.9rem", minWidth: 18, textAlign: "center" }}>{item.quantity}</span>
                    <button className="btn-icon-action" style={{ width: 26, height: 26, fontWeight: "bold" }} onClick={() => onCartInc(item.id)}>+</button>
                    <button className="btn-icon-action delete-btn" style={{ width: 26, height: 26, marginLeft: 8 }} onClick={() => onCartRemove(item.id)}>×</button>
                  </div>
                </div>
              ))
            )}
          </div>

          <form className="cart-checkout-form" onSubmit={handleCheckout}>
            {lockedCustomer ? (
              <div className="user-profile-badge">
                <div className="avatar-circle">{(lockedCustomer.name || lockedCustomer.email || "C")[0].toUpperCase()}</div>
                <div className="user-meta">
                  <strong>{lockedCustomer.name || "Customer"}</strong>
                  <small>{lockedCustomer.email}</small>
                </div>
              </div>
            ) : (
              <div className="form-input-group">
                <label>Select Customer *</label>
                <select className="atelier-form" style={{ padding: "0.8rem 1rem", border: "1px solid var(--border-color)", borderRadius: "var(--radius-sm)", background: "var(--bg-secondary)", outline: "none", width: "100%" }} value={customerId} onChange={(e) => setCustomerId(e.target.value)} required>
                  <option value="">— Choose Customer —</option>
                  {customerList.map((c) => <option key={c.id} value={c.id}>{c.name} ({c.email})</option>)}
                </select>
              </div>
            )}
            <button type="submit" className="btn-primary form-submit-btn" style={{ marginTop: "1rem" }}>
              Place Atelier Order
            </button>
          </form>
        </div>

        {/* Right — Reports + Orders */}
        <div className="dashboard-card panel-right">
          <div className="panel-header">
            <div>
              <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.4rem", fontWeight: 600 }}>
                {canManageOrders ? "Atelier Intelligence" : "Your Orders"}
              </h3>
              <p style={{ fontSize: "0.82rem", color: "var(--text-secondary)" }}>
                {canManageOrders ? "Revenue stats and best sellers" : "Track your purchases and checkout history"}
              </p>
            </div>
            {canManageOrders && <button className="btn-outline btn-small" onClick={onLoadReports}>Load Reports</button>}
          </div>

          {/* Reports */}
          {canManageOrders && reports ? (
            <div className="reports-grid" style={{ marginBottom: "2rem" }}>
              <div className="report-panel-card">
                <div className="report-card-title">Top Sellers</div>
                <div className="report-rows-list">
                  {bestSellers.length ? bestSellers.map((r, i) => (
                    <div className="report-data-row" key={i}><strong>{r[0]}</strong><span>{r[1]} units</span></div>
                  )) : <p style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>No data</p>}
                </div>
              </div>
              <div className="report-panel-card">
                <div className="report-card-title">Category Revenue</div>
                <div className="report-rows-list">
                  {revenue.length ? revenue.map((r, i) => (
                    <div className="report-data-row" key={i}><strong>{r[0]}</strong><span>{money(r[1])}</span></div>
                  )) : <p style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>No data</p>}
                </div>
              </div>
            </div>
          ) : canManageOrders ? (
            <div className="empty-state" style={{ marginBottom: "2rem" }}><p>Click "Load Reports"</p></div>
          ) : null}

          {/* Live Orders */}
          <div className="panel-header" style={{ marginTop: "1rem" }}>
            <div>
              <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.4rem", fontWeight: 600 }}>Live Order Log</h3>
              <p style={{ fontSize: "0.82rem", color: "var(--text-secondary)" }}>Track invoices and dispatch</p>
            </div>
            <button className="btn-outline btn-small" onClick={onLoadOrders}>Load Orders</button>
          </div>

          <div className="orders-log-list">
            {orderList.length === 0 ? (
              <div className="empty-state"><p>Click "Load Orders" to see invoices</p></div>
            ) : (
              orderList.map((o) => {
                const custName = o.customer?.name || `Customer #${o.customer?.id || "?"}`;
                const items = o.items?.length
                  ? o.items.map((i) => `${i.quantity}× ${i.product?.name || "Drape"}`).join(", ")
                  : "Items not loaded";
                return (
                  <div className="order-log-card" key={o.id}>
                    <div className="order-log-header">
                      <div className="order-id-date">
                        <strong>Invoice #{o.id}</strong>
                        <small>{fmtDate(o.orderDate)}</small>
                      </div>
                      {canManageOrders ? (
                        <select
                          className={`order-log-status-select order-status-${o.status}`}
                          value={o.status}
                          onChange={(e) => onStatusChange(o.id, e.target.value)}
                        >
                          {ORDER_STATUSES.map((s) => <option key={s} value={s}>{s.charAt(0) + s.slice(1).toLowerCase()}</option>)}
                        </select>
                      ) : (
                        <span className={`order-log-status-select order-status-${o.status}`}>
                          {String(o.status || "PENDING").charAt(0) + String(o.status || "PENDING").slice(1).toLowerCase()}
                        </span>
                      )}
                    </div>
                    <div className="order-log-body">
                      <div className="order-log-customer">
                        <span>Customer</span>
                        <strong>{custName}</strong>
                        <span style={{ fontSize: "0.75rem", color: "var(--text-secondary)", display: "block", marginTop: 4, maxWidth: 320, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                          {items}
                        </span>
                      </div>
                      <div className="order-log-totals">
                        <span>Total</span>
                        <strong>{money(o.totalAmount)}</strong>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
