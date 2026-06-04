import { useState } from "react";
import { money } from "../data";

export default function CustomersView({
  customers, topSpenders, onLoadCustomers, onUpdateCustomer, onDeleteCustomer
}) {
  const [editId, setEditId] = useState(null);
  const [form, setForm]     = useState({ name: "", email: "", phone: "", address: "" });
  const customerList = Array.isArray(customers) ? customers : [];
  const spenderList = Array.isArray(topSpenders) ? topSpenders : [];

  const resetForm = () => { setEditId(null); setForm({ name: "", email: "", phone: "", address: "" }); };

  const startEdit = (c) => {
    setEditId(c.id);
    setForm({ name: c.name || "", email: c.email || "", phone: c.phone || "", address: c.address || "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editId) { onUpdateCustomer(editId, form); }
    resetForm();
  };

  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  const initials = (name) => name.split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2);

  return (
    <section className="tab-content active">
      <div className="split-dashboard-layout">
        {/* Left — list */}
        <div className="dashboard-card panel-left">
          <div className="panel-header">
            <div>
              <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.4rem", fontWeight: 600 }}>CRM Directory</h3>
              <p style={{ fontSize: "0.82rem", color: "var(--text-secondary)" }}>Customer profiles</p>
            </div>
            <button className="btn-outline btn-small" onClick={onLoadCustomers}>Load CRM Records</button>
          </div>

          {/* Top Spenders */}
          {spenderList.length > 0 && (
            <div className="leaderboard-wrapper">
              <span className="leaderboard-kicker">Top Spenders</span>
              <div className="leaderboard-cards-grid">
                {spenderList.slice(0, 3).map((sp, i) => {
                  const name = sp.name || sp[1] || `Customer #${sp.id || sp[0]}`;
                  const total = sp.totalSpending || sp[2] || sp.totalAmount || 0;
                  return (
                    <div className="spender-card" key={i}>
                      <span className="spender-rank">{i + 1}</span>
                      <div className="spender-avatar">{initials(name)}</div>
                      <span className="spender-name">{name}</span>
                      <span className="spender-total">{money(total)}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Profiles list */}
          <div className="customers-list-wrapper">
            {customerList.length === 0 ? (
              <div className="empty-state"><p>Click "Load CRM Records" to retrieve profiles</p></div>
            ) : (
              customerList.map((c) => (
                <div className="customer-row-card" key={c.id}>
                  <div className="customer-card-meta">
                    <h4>{c.name}</h4>
                    <small>
                      <span><strong>ID:</strong> #{c.id}</span>
                      <span>|</span>
                      <span>{c.email}</span>
                      {c.phone && <><span>|</span><span>{c.phone}</span></>}
                    </small>
                  </div>
                  <div className="customer-actions">
                    <button className="btn-icon-action" title="Edit" onClick={() => startEdit(c)}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                        <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                      </svg>
                    </button>
                    <button className="btn-icon-action delete-btn" title="Delete" onClick={() => onDeleteCustomer(c.id)}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                      </svg>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right — form */}
        <div className="dashboard-card panel-right sticky-panel">
          <div className="panel-header">
            <div>
              <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.4rem", fontWeight: 600 }}>
                {editId ? `Editing Profile #${editId}` : "Customer Details"}
                {editId ? `Modify Profile #${editId}` : "Customer Profile"}
              </h3>
              <p style={{ fontSize: "0.82rem", color: "var(--text-secondary)" }}>
                {editId ? "Update existing record" : "Select a record to view details"}
                {editId ? "Update contact or delivery info" : "Select a user to manage their profile"}
              </p>
            </div>
            {editId && <button className="btn-text-only" onClick={resetForm}>Cancel</button>}
          </div>

          {editId ? (
            <form className="atelier-form" onSubmit={handleSubmit}>
              <div className="form-input-group">
                <label>Full Name *</label>
                <input type="text" value={form.name} onChange={(e) => set("name", e.target.value)} required />
              </div>
              <div className="form-input-group">
                <label>Email *</label>
                <input type="email" value={form.email} onChange={(e) => set("email", e.target.value)} required />
              </div>
              <div className="form-input-group">
                <label>Phone</label>
                <input type="tel" value={form.phone} onChange={(e) => set("phone", e.target.value)} />
              </div>
              <div className="form-input-group">
                <label>Address</label>
                <input type="text" value={form.address} onChange={(e) => set("address", e.target.value)} />
              </div>
              <button type="submit" className="btn-primary form-submit-btn">
                Update Profile
              </button>
            </form>
          ) : (
            <div className="empty-state" style={{ height: "100%", display: "flex", alignItems: "center", justifyContent: "center", opacity: 0.6 }}>
              <p>Select a customer record from the list to view or edit their profile details.</p>
              <p>Profiles appear here automatically when customers register.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
