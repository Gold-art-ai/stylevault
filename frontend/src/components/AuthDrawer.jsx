import { useState } from "react";

export default function AuthDrawer({ open, onClose, user, onLogin, onLogout, onRegister }) {
  const [mode, setMode]      = useState("login");
  const [name, setName]      = useState("");
  const [email, setEmail]    = useState("admin@stylevault.com");
  const [password, setPass]  = useState("admin123");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (mode === "register") {
      await onRegister(name, email, password);
      setMode("login");
      return;
    }
    await onLogin(email, password);
  };

  return (
    <aside className={`auth-drawer${open ? " open" : ""}`} aria-label="Auth Drawer">
      <div className="drawer-header">
        <div>
          <h3 className="drawer-title">Identity Manager</h3>
          <p className="drawer-subtitle">
            {user ? `Authenticated: ${(user.role || "").replace("ROLE_", "")}` : "Sign-in required"}
          </p>
        </div>
        <button className="btn-close" onClick={onClose} aria-label="Close">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      </div>

      {user ? (
        <div className="drawer-logout-panel">
          <div className="user-profile-badge">
            <div className="avatar-circle">{(user.email || "A")[0].toUpperCase()}</div>
            <div className="user-meta">
              <strong>{user.email}</strong>
              <small>{(user.role || "ADMIN").replace("ROLE_", "")}</small>
            </div>
          </div>
          <button className="btn-outline danger-btn" style={{ width: "100%" }} onClick={onLogout}>
            Terminate Session
          </button>
        </div>
      ) : (
        <form className="drawer-form" onSubmit={handleSubmit}>
          {mode === "register" && (
            <div className="form-input-group">
              <label>Name</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} required style={{ padding: "0.8rem 1rem", border: "1px solid var(--border-color)", borderRadius: "var(--radius-sm)", background: "var(--bg-secondary)", outline: "none", width: "100%" }} />
            </div>
          )}
          <div className="form-input-group">
            <label>Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required style={{ padding: "0.8rem 1rem", border: "1px solid var(--border-color)", borderRadius: "var(--radius-sm)", background: "var(--bg-secondary)", outline: "none", width: "100%" }} />
          </div>
          <div className="form-input-group">
            <label>Password</label>
            <input type="password" value={password} onChange={(e) => setPass(e.target.value)} required style={{ padding: "0.8rem 1rem", border: "1px solid var(--border-color)", borderRadius: "var(--radius-sm)", background: "var(--bg-secondary)", outline: "none", width: "100%" }} />
          </div>
          <button type="submit" className="btn-primary" style={{ marginTop: "0.5rem", width: "100%" }}>
            {mode === "register" ? "Create Customer Account" : "Authenticate"}
          </button>
          <button type="button" className="btn-text-only" onClick={() => setMode(mode === "login" ? "register" : "login")}>
            {mode === "login" ? "Create a customer account" : "Back to sign in"}
          </button>
        </form>
      )}
    </aside>
  );
}
