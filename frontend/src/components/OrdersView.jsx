import { useState } from "react";
import { money, ORDER_STATUSES, productImage } from "../data";

export default function OrdersView({
  cart,
  customers,
  orders,
  reports,
  cartTotal,
  onCartInc,
  onCartDec,
  onCartRemove,
  onPlaceOrder,
  onLoadReports,
  onLoadOrders,
  onStatusChange,
  lockedCustomer,
  canManageOrders = false,
}) {
  const [customerId, setCustomerId] = useState("");
  const cartList = Array.isArray(cart) ? cart : [];
  const customerList = Array.isArray(customers) ? customers : [];
  const orderList = Array.isArray(orders) ? orders : [];
  const bestSellers = Array.isArray(reports?.bestSellers) ? reports.bestSellers : [];
  const revenue = Array.isArray(reports?.revenue) ? reports.revenue : [];

  const totalBooked = orderList.reduce((sum, order) => sum + Number(order.totalAmount || 0), 0);
  const pendingCount = orderList.filter((order) => order.status === "PENDING").length;
  const bookedCustomers = new Set(
    orderList.map((order) => order.customer?.email || order.customer?.id).filter(Boolean),
  ).size;

  const handleCheckout = (e) => {
    e.preventDefault();
    const checkoutCustomerId = lockedCustomer?.id || customerId;
    if (!checkoutCustomerId) return;
    onPlaceOrder(checkoutCustomerId);
    setCustomerId("");
  };

  const fmtDate = (date) =>
    new Date(date).toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });

  return (
    <section className="tab-content active">
      {canManageOrders && (
        <div className="dashboard-metrics-row order-metrics-row">
          <article className="metric-card">
            <span className="metric-lbl">Bookings</span>
            <strong className="metric-value">{orderList.length}</strong>
            <span className="metric-desc">Total curtain orders</span>
          </article>
          <article className="metric-card">
            <span className="metric-lbl">Booked Revenue</span>
            <strong className="metric-value">{money(totalBooked)}</strong>
            <span className="metric-desc">From loaded invoices</span>
          </article>
          <article className="metric-card">
            <span className="metric-lbl">Customers</span>
            <strong className="metric-value">{bookedCustomers}</strong>
            <span className="metric-desc">Unique booking profiles</span>
          </article>
          <article className="metric-card">
            <span className="metric-lbl">Pending</span>
            <strong className="metric-value">{pendingCount}</strong>
            <span className="metric-desc">Need confirmation</span>
          </article>
        </div>
      )}

      <div className="split-dashboard-layout">
        <div className="dashboard-card panel-left sticky-panel">
          <div className="panel-header">
            <div>
              <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.4rem", fontWeight: 600 }}>
                Shopping Desk
              </h3>
              <p style={{ fontSize: "0.82rem", color: "var(--text-secondary)" }}>
                Review curtain selections and place bookings
              </p>
            </div>
            <span className="checkout-total-price">{money(cartTotal)}</span>
          </div>

          <div className="cart-items-container">
            {cartList.length === 0 ? (
              <div className="empty-state" style={{ padding: "2.5rem 1.5rem" }}>
                <p style={{ fontSize: "0.85rem" }}>Cart is empty. Add curtains from the Shop.</p>
              </div>
            ) : (
              cartList.map((item) => (
                <div className="cart-row-item" key={item.id}>
                  <div className="cart-item-main">
                    <img className="cart-item-thumb" src={productImage(item)} alt={item.name} />
                    <div className="cart-item-details">
                      <strong className="cart-item-name">{item.name}</strong>
                      <small className="cart-item-pricing">
                        {item.quantity} x {money(item.price)} = <strong>{money(item.quantity * item.price)}</strong>
                      </small>
                    </div>
                  </div>
                  <div className="cart-quantity-controls">
                    <button className="btn-icon-action compact" onClick={() => onCartDec(item.id)} type="button">-</button>
                    <span>{item.quantity}</span>
                    <button className="btn-icon-action compact" onClick={() => onCartInc(item.id)} type="button">+</button>
                    <button className="btn-icon-action compact delete-btn" onClick={() => onCartRemove(item.id)} type="button">x</button>
                  </div>
                </div>
              ))
            )}
          </div>

          <form className="cart-checkout-form" onSubmit={handleCheckout}>
            {lockedCustomer ? (
              <div className="user-profile-badge">
                <div className="avatar-circle">
                  {(lockedCustomer.name || lockedCustomer.email || "C")[0].toUpperCase()}
                </div>
                <div className="user-meta">
                  <strong>{lockedCustomer.name || "Customer"}</strong>
                  <small>{lockedCustomer.email}</small>
                </div>
              </div>
            ) : (
              <div className="form-input-group">
                <label>Select customer *</label>
                <select
                  className="atelier-form checkout-select"
                  value={customerId}
                  onChange={(e) => setCustomerId(e.target.value)}
                  required
                >
                  <option value="">Choose customer</option>
                  {customerList.map((customer) => (
                    <option key={customer.id} value={customer.id}>
                      {customer.name} ({customer.email})
                    </option>
                  ))}
                </select>
              </div>
            )}
            {lockedCustomer === null && !canManageOrders && (
              <div className="empty-state checkout-warning">
                <p>Your customer profile is not linked yet. Ask the admin to create a matching customer email.</p>
              </div>
            )}
            <button type="submit" className="btn-primary form-submit-btn" style={{ marginTop: "1rem" }}>
              Place Curtain Booking
            </button>
          </form>
        </div>

        <div className="dashboard-card panel-right">
          <div className="panel-header">
            <div>
              <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.4rem", fontWeight: 600 }}>
                {canManageOrders ? "Atelier Intelligence" : "Your Orders"}
              </h3>
              <p style={{ fontSize: "0.82rem", color: "var(--text-secondary)" }}>
                {canManageOrders ? "Revenue stats and best sellers" : "Track your curtain bookings"}
              </p>
            </div>
            {canManageOrders && <button className="btn-outline btn-small" onClick={onLoadReports}>Load Reports</button>}
          </div>

          {canManageOrders && reports ? (
            <div className="reports-grid" style={{ marginBottom: "2rem" }}>
              <div className="report-panel-card">
                <div className="report-card-title">Top Sellers</div>
                <div className="report-rows-list">
                  {bestSellers.length ? bestSellers.map((row, index) => (
                    <div className="report-data-row" key={`${row[0]}-${index}`}>
                      <strong>{row[0]}</strong>
                      <span>{row[1]} units</span>
                    </div>
                  )) : <p style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>No data</p>}
                </div>
              </div>
              <div className="report-panel-card">
                <div className="report-card-title">Category Revenue</div>
                <div className="report-rows-list">
                  {revenue.length ? revenue.map((row, index) => (
                    <div className="report-data-row" key={`${row[0]}-${index}`}>
                      <strong>{row[0]}</strong>
                      <span>{money(row[1])}</span>
                    </div>
                  )) : <p style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>No data</p>}
                </div>
              </div>
            </div>
          ) : canManageOrders ? (
            <div className="empty-state" style={{ marginBottom: "2rem" }}>
              <p>Click "Load Reports" to inspect best sellers and revenue.</p>
            </div>
          ) : null}

          <div className="panel-header" style={{ marginTop: "1rem" }}>
            <div>
              <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.4rem", fontWeight: 600 }}>
                {canManageOrders ? "Booking Ledger" : "Order History"}
              </h3>
              <p style={{ fontSize: "0.82rem", color: "var(--text-secondary)" }}>
                {canManageOrders ? "See who booked and what curtains they ordered" : "See your booked curtains and status"}
              </p>
            </div>
            <button className="btn-outline btn-small" onClick={() => onLoadOrders()}>
              Refresh Orders
            </button>
          </div>

          <div className="orders-log-list">
            {orderList.length === 0 ? (
              <div className="empty-state">
                <p>No bookings loaded yet.</p>
              </div>
            ) : (
              orderList.map((order) => {
                const customer = order.customer || {};
                const customerName = customer.name || `Customer #${customer.id || "?"}`;
                const items = Array.isArray(order.items) ? order.items : [];
                return (
                  <div className="order-log-card" key={order.id}>
                    <div className="order-log-header">
                      <div className="order-id-date">
                        <strong>Invoice #{order.id}</strong>
                        <small>{fmtDate(order.orderDate)}</small>
                      </div>
                      {canManageOrders ? (
                        <select
                          className={`order-log-status-select order-status-${order.status}`}
                          value={order.status}
                          onChange={(e) => onStatusChange(order.id, e.target.value)}
                        >
                          {ORDER_STATUSES.map((status) => (
                            <option key={status} value={status}>
                              {status.charAt(0) + status.slice(1).toLowerCase()}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <span className={`order-log-status-select order-status-${order.status}`}>
                          {String(order.status || "PENDING").charAt(0) + String(order.status || "PENDING").slice(1).toLowerCase()}
                        </span>
                      )}
                    </div>

                    <div className="order-log-body">
                      <div className="order-log-customer">
                        <span>{canManageOrders ? "Booked by" : "Customer"}</span>
                        <strong>{customerName}</strong>
                        <span className="booking-contact-line">{customer.email || "No email on profile"}</span>
                        {canManageOrders && (
                          <span className="booking-contact-line">
                            {customer.phone || customer.address || "No phone/address saved"}
                          </span>
                        )}
                      </div>
                      <div className="order-log-totals">
                        <span>Total</span>
                        <strong>{money(order.totalAmount)}</strong>
                      </div>
                    </div>

                    <div className="order-items-list">
                      {items.length ? items.map((item) => {
                        const product = item.product || {};
                        const unitPrice = item.unitPrice ?? item.price ?? product.price ?? 0;
                        const quantity = Number(item.quantity || 1);
                        return (
                          <div className="order-item-row" key={item.id || `${order.id}-${product.id}`}>
                            <img
                              className="order-item-thumb"
                              src={productImage(product)}
                              alt={product.name || "Curtain product"}
                            />
                            <div className="order-item-copy">
                              <strong>{product.name || "Curtain panel"}</strong>
                              <span>{product.category?.name || product.material || "Custom curtain"} - Qty {quantity}</span>
                            </div>
                            <div className="order-item-price">
                              <span>{money(unitPrice)}</span>
                              <strong>{money(Number(unitPrice) * quantity)}</strong>
                            </div>
                          </div>
                        );
                      }) : (
                        <div className="empty-state order-items-empty">
                          <p>Items were not returned for this booking.</p>
                        </div>
                      )}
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
