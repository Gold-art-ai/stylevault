import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import "./App.css";
import Header from "./components/Header";
import ShopView from "./components/ShopView";
import InventoryView from "./components/InventoryView";
import CustomersView from "./components/CustomersView";
import OrdersView from "./components/OrdersView";
import AuthDrawer from "./components/AuthDrawer";
import Toast from "./components/Toast";
import {
  apiFetch,
  demoCategories,
  demoProducts,
  unwrapPage,
} from "./data";

const asList = (value, fallback = []) => {
  const unwrapped = unwrapPage(value);
  return Array.isArray(unwrapped) ? unwrapped : fallback;
};

const roleOf = (user) => (user?.role || "").replace("ROLE_", "");

const ADMIN_TABS = [
  { id: "inventory", label: "Inventory" },
  { id: "customers", label: "Customers" },
  { id: "orders", label: "Orders & Reports" },
];

const CUSTOMER_TABS = [
  { id: "shop", label: "Shop" },
  { id: "orders", label: "Cart & Orders" },
];

function App() {
  const [activeTab, setActiveTab] = useState("login");
  const [products, setProducts] = useState(demoProducts);
  const [categories, setCategories] = useState(demoCategories);
  const [customers, setCustomers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [reports, setReports] = useState(null);
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [loading, setLoading] = useState(false);
  const toastTimer = useRef(null);
  const userRole = roleOf(user);
  const isAdmin = userRole === "ADMIN";
  const isCustomer = userRole === "CUSTOMER";
  const portalTabs = isAdmin ? ADMIN_TABS : isCustomer ? CUSTOMER_TABS : [];

  const notify = useCallback((message) => {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(""), 3200);
  }, []);

  const runApi = useCallback(
    async (action, successMessage) => {
      try {
        const result = await action();
        if (successMessage) notify(successMessage);
        return result;
      } catch (error) {
        const message = error?.message || "Request failed";
        if (message.includes("401") || message.includes("403")) {
          setAuthOpen(true);
          notify("Please sign in with an authorized account.");
        } else {
          notify(message);
        }
        throw error;
      }
    },
    [notify],
  );

  const loadCatalog = useCallback(async () => {
    setLoading(true);
    try {
      const [categoryData, productData] = await Promise.all([
        apiFetch("/api/categories"),
        apiFetch("/api/products?page=0&size=100&sortBy=id&direction=asc"),
      ]);
      const nextCategories = asList(categoryData);
      const nextProducts = asList(productData);
      setCategories(nextCategories.length ? nextCategories : demoCategories);
      setProducts(nextProducts.length ? nextProducts : demoProducts);
      notify("Catalog synced with backend.");
    } catch {
      setCategories(demoCategories);
      setProducts(demoProducts);
      notify("Backend unavailable. Showing demo catalog.");
    } finally {
      setLoading(false);
    }
  }, [notify]);

  const loadCustomers = useCallback(async () => {
    return await runApi(async () => {
      const customerData = await apiFetch("/api/customers");
      setCustomers(asList(customerData));
      return asList(customerData);
    }, "Customer records loaded.");
  }, [runApi]);

  const loadOrders = useCallback(async (customerId) => {
    return await runApi(async () => {
      const path = customerId
        ? `/api/orders/customer/${customerId}?page=0&size=50`
        : "/api/orders?page=0&size=50&sortBy=orderDate&direction=desc";
      const data = await apiFetch(path);
      setOrders(asList(data));
      return asList(data);
    }, "Orders loaded.");
  }, [runApi]);

  const loadReports = useCallback(async () => {
    return await runApi(async () => {
      const [bestSellers, revenue] = await Promise.all([
        apiFetch("/api/orders/best-sellers?top=5"),
        apiFetch("/api/orders/revenue-by-category"),
      ]);
      setReports({ bestSellers: bestSellers || [], revenue: revenue || [] });
      return { bestSellers: bestSellers || [], revenue: revenue || [] };
    }, "Reports loaded.");
  }, [runApi]);

  const loadUser = useCallback(async () => {
    try {
      setUser(await apiFetch("/api/auth/me"));
    } catch {
      setUser(null);
    }
  }, []);

  useEffect(() => {
    const startup = window.setTimeout(() => {
      loadCatalog();
      loadUser();
    }, 0);
    return () => window.clearTimeout(startup);
  }, [loadCatalog, loadUser]);

  useEffect(() => {
    const portalSwitch = window.setTimeout(() => {
      if (!user) {
        setActiveTab("login");
        setCustomers([]);
        setOrders([]);
        setReports(null);
        return;
      }
      const role = roleOf(user);
      setActiveTab(role === "ADMIN" ? "inventory" : "shop");
      loadCustomers()
        .then((loadedCustomers) => {
          if (role === "ADMIN") {
            loadOrders().catch(() => {});
            loadReports().catch(() => {});
            return;
          }
          const match = loadedCustomers.find(
            (customer) => customer.email?.toLowerCase() === user.email?.toLowerCase(),
          );
          if (match?.id) {
            loadOrders(match.id).catch(() => {});
          } else {
            const fallbackName = user.email?.split("@")[0]?.replace(/[._-]+/g, " ") || "StyleVault Customer";
            apiFetch("/api/customers", {
              method: "POST",
              body: JSON.stringify({ name: fallbackName, email: user.email }),
            })
              .then((created) => {
                setCustomers((current) => [...current, created]);
                loadOrders(created.id).catch(() => {});
                notify("Customer profile linked to your account.");
              })
              .catch(() => {
                setOrders([]);
                notify("Customer profile not found yet. Ask admin to link your email.");
              });
          }
        })
        .catch(() => {});
    }, 0);
    return () => window.clearTimeout(portalSwitch);
  }, [loadCustomers, loadOrders, loadReports, notify, user]);

  const topSpenders = useMemo(() => {
    const customerList = Array.isArray(customers) ? customers : [];
    return customerList
      .filter((customer) => Number(customer.totalSpending || customer.totalAmount || 0) > 0)
      .sort((a, b) => Number(b.totalSpending || b.totalAmount || 0) - Number(a.totalSpending || a.totalAmount || 0));
  }, [customers]);

  const cartTotal = useMemo(
    () => cart.reduce((sum, item) => sum + Number(item.price || 0) * item.quantity, 0),
    [cart],
  );

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);

  const currentCustomer = useMemo(() => {
    if (!isCustomer) return null;
    return customers.find((customer) => customer.email?.toLowerCase() === user.email?.toLowerCase()) || null;
  }, [customers, isCustomer, user]);

  const customerOrders = useMemo(() => {
    if (!isCustomer) return orders;
    return orders.filter((order) => order.customer?.email?.toLowerCase() === user.email?.toLowerCase());
  }, [isCustomer, orders, user]);

  const addToCart = (productId) => {
    const product = products.find((item) => item.id === productId);
    if (!product) return;
    setCart((current) => {
      const existing = current.find((item) => item.id === productId);
      if (existing) {
        return current.map((item) =>
          item.id === productId ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...current, { ...product, quantity: 1 }];
    });
    notify(`${product.name} added to cart.`);
  };

  const updateCartQuantity = (productId, delta) => {
    setCart((current) =>
      current
        .map((item) => (item.id === productId ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0),
    );
  };

  const createProduct = async (categoryId, payload) => {
    await runApi(async () => {
      const created = await apiFetch(`/api/products/category/${categoryId}`, {
        method: "POST",
        body: JSON.stringify(payload),
      });
      setProducts((current) => [...current, created]);
    }, "Product created.");
  };

  const updateProduct = async (id, categoryId, payload) => {
    await runApi(async () => {
      const category = categories.find((item) => String(item.id) === String(categoryId));
      const updated = await apiFetch(`/api/products/${id}`, {
        method: "PUT",
        body: JSON.stringify({ ...payload, category }),
      });
      setProducts((current) => current.map((product) => (product.id === id ? updated : product)));
    }, "Product updated.");
  };

  const deleteProduct = async (id) => {
    if (!window.confirm("Delete this catalog item?")) return;
    await runApi(async () => {
      await apiFetch(`/api/products/${id}`, { method: "DELETE" });
      setProducts((current) => current.filter((product) => product.id !== id));
      setCart((current) => current.filter((item) => item.id !== id));
    }, "Product deleted.");
  };

  const createCustomer = async (payload) => {
    await runApi(async () => {
      const created = await apiFetch("/api/customers", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      setCustomers((current) => [...current, created]);
    }, "Customer saved.");
  };

  const updateCustomer = async (id, payload) => {
    await runApi(async () => {
      const updated = await apiFetch(`/api/customers/${id}`, {
        method: "PUT",
        body: JSON.stringify(payload),
      });
      setCustomers((current) => current.map((customer) => (customer.id === id ? updated : customer)));
    }, "Customer updated.");
  };

  const deleteCustomer = async (id) => {
    if (!window.confirm("Delete this customer profile?")) return;
    await runApi(async () => {
      await apiFetch(`/api/customers/${id}`, { method: "DELETE" });
      setCustomers((current) => current.filter((customer) => customer.id !== id));
    }, "Customer deleted.");
  };

  const placeOrder = async (customerId) => {
    if (cart.length === 0) {
      notify("Add products before placing an order.");
      return;
    }
    await runApi(async () => {
      const items = Object.fromEntries(cart.map((item) => [item.id, item.quantity]));
      const created = await apiFetch(`/api/orders/place/${customerId}`, {
        method: "POST",
        body: JSON.stringify(items),
      });
      setOrders((current) => [created, ...current]);
      setCart([]);
      await loadCatalog();
      await loadOrders(isCustomer ? customerId : undefined);
    }, "Order placed.");
  };

  const updateOrderStatus = async (id, status) => {
    await runApi(async () => {
      await apiFetch(`/api/orders/${id}/status?status=${encodeURIComponent(status)}`, {
        method: "PATCH",
      });
      setOrders((current) => current.map((order) => (order.id === id ? { ...order, status } : order)));
    }, "Order status updated.");
  };

  const login = async (email, password) => {
    await runApi(async () => {
      const data = await apiFetch("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      setUser(data);
      setAuthOpen(false);
    }, "Signed in.");
  };

  const register = async (name, email, password) => {
    await runApi(async () => {
      await apiFetch("/api/auth/register", {
        method: "POST",
        body: JSON.stringify({ name, email, password }),
      });
      const data = await apiFetch("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      setUser(data);
      await loadCustomers().catch(() => {});
      setAuthOpen(false);
    }, "Customer account created.");
  };

  const logout = async () => {
    await runApi(async () => {
      await apiFetch("/api/auth/logout", { method: "POST" });
      setUser(null);
      setAuthOpen(false);
    }, "Signed out.");
  };

  const renderView = () => {
    if (!user) {
      return (
        <section className="portal-gate">
          <div className="portal-gate-copy">
            <span className="section-kicker">Secure Portal</span>
            <h1 className="hero-title">Sign in to continue to StyleVault.</h1>
            <p className="hero-subtitle">
              Admins manage inventory, customers, orders, and reports. Customers browse the atelier,
              build a cart, and place orders through their own storefront.
            </p>
            <div className="hero-actions">
              <button className="btn-primary" onClick={() => setAuthOpen(true)}>Open Login</button>
              <button className="btn-outline" onClick={loadCatalog}>Check Backend Catalog</button>
            </div>
          </div>
          <div className="portal-cards">
            <article className="metric-card">
              <span className="metric-lbl">Admin Portal</span>
              <strong className="metric-value">Ops</strong>
              <span className="metric-desc">Inventory, CRM, orders, reports</span>
            </article>
            <article className="metric-card">
              <span className="metric-lbl">Customer Portal</span>
              <strong className="metric-value">Shop</strong>
              <span className="metric-desc">Storefront, cart, checkout, order history</span>
            </article>
          </div>
        </section>
      );
    }

    if (activeTab === "inventory") {
      if (!isAdmin) return null;
      return (
        <InventoryView
          products={products}
          categories={categories}
          onCreateProduct={createProduct}
          onUpdateProduct={updateProduct}
          onDeleteProduct={deleteProduct}
        />
      );
    }
    if (activeTab === "customers") {
      if (!isAdmin) return null;
      return (
        <CustomersView
          customers={customers}
          topSpenders={topSpenders}
          onLoadCustomers={loadCustomers}
          onCreateCustomer={createCustomer}
          onUpdateCustomer={updateCustomer}
          onDeleteCustomer={deleteCustomer}
        />
      );
    }
    if (activeTab === "orders") {
      return (
        <OrdersView
          cart={cart}
          customers={isAdmin ? customers : currentCustomer ? [currentCustomer] : []}
          orders={isAdmin ? orders : customerOrders}
          reports={reports}
          cartTotal={cartTotal}
          onCartInc={(id) => updateCartQuantity(id, 1)}
          onCartDec={(id) => updateCartQuantity(id, -1)}
          onCartRemove={(id) => setCart((current) => current.filter((item) => item.id !== id))}
          onPlaceOrder={placeOrder}
          onLoadReports={loadReports}
          onLoadOrders={() => loadOrders(isCustomer ? currentCustomer?.id : undefined)}
          onStatusChange={updateOrderStatus}
          lockedCustomer={isCustomer ? currentCustomer : null}
          canManageOrders={isAdmin}
        />
      );
    }
    if (!isCustomer) return null;
    return (
      <ShopView
        products={products}
        categories={categories}
        productCount={products.length}
        onAddToCart={addToCart}
      />
    );
  };

  return (
    <div className="app-shell">
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={cartCount}
        onCartClick={() => setActiveTab("orders")}
        onProfileClick={() => setAuthOpen(true)}
        onRefresh={loadCatalog}
        isAuthed={Boolean(user)}
        tabs={portalTabs}
      />
      <main className="content-container">
        {loading && <p className="sr-only">Loading catalog</p>}
        {renderView()}
      </main>
      <AuthDrawer
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        user={user}
        onLogin={login}
        onLogout={logout}
        onRegister={register}
      />
      <Toast message={toast} />
    </div>
  );
}

export default App;
