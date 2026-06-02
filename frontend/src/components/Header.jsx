export default function Header({ activeTab, setActiveTab, cartCount, onCartClick, onProfileClick, onRefresh, isAuthed, tabs = [] }) {
  return (
    <header className="topbar">
      {/* Brand */}
      <a className="brand" href="#" onClick={(e) => { e.preventDefault(); setActiveTab("shop"); }}>
        <div className="brand-logo">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2L2 7l10 5 10-5-10-5z"/>
            <path d="M2 17l10 5 10-5"/>
            <path d="M2 12l10 5 10-5"/>
          </svg>
        </div>
        <div className="brand-text">
          <span className="brand-title">StyleVault</span>
          <span className="brand-subtitle">Curtain Atelier</span>
        </div>
      </a>

      {/* Nav tabs */}
      <nav className="nav-tabs" aria-label="Primary Navigation">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`tab-btn${activeTab === tab.id ? " active" : ""}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      {/* Actions */}
      <div className="header-actions">
        <button className="icon-button" onClick={onRefresh} title="Refresh data" aria-label="Refresh">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21.5 2v4h-4M21.5 6A10 10 0 1 0 19 15"/>
          </svg>
        </button>

        <button className="icon-button" onClick={onProfileClick} title="Identity Manager" aria-label="Open auth drawer">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
            <circle cx="12" cy="7" r="4"/>
          </svg>
          <span className={`dot-indicator${isAuthed ? " active" : ""}`} />
        </button>

        <button className="cart-pill-button" onClick={onCartClick} aria-label="View Cart" disabled={!isAuthed}>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
            <line x1="3" y1="6" x2="21" y2="6"/>
            <path d="M16 10a4 4 0 0 1-8 0"/>
          </svg>
          <span className="cart-badge">{cartCount}</span>
        </button>
      </div>
    </header>
  );
}
