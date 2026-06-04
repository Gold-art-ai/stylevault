export const API_BASE =
  import.meta.env.VITE_API_BASE ||
  "";
export const money = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

export const PRODUCT_IMAGES = [
  "https://images.pexels.com/photos/12106036/pexels-photo-12106036.jpeg?auto=compress&cs=tinysrgb&w=900",
  "https://images.pexels.com/photos/17460307/pexels-photo-17460307.jpeg?auto=compress&cs=tinysrgb&w=900",
  "https://images.pexels.com/photos/33684672/pexels-photo-33684672.jpeg?auto=compress&cs=tinysrgb&w=900",
  "https://images.pexels.com/photos/23110026/pexels-photo-23110026.jpeg?auto=compress&cs=tinysrgb&w=900",
  "https://images.pexels.com/photos/6529316/pexels-photo-6529316.jpeg?auto=compress&cs=tinysrgb&w=900",
  "https://images.pexels.com/photos/33684672/pexels-photo-33684672.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "https://images.pexels.com/photos/12106036/pexels-photo-12106036.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "https://images.pexels.com/photos/17460307/pexels-photo-17460307.jpeg?auto=compress&cs=tinysrgb&w=1200",
];

export const HERO_IMAGE =
  "https://images.pexels.com/photos/33684672/pexels-photo-33684672.jpeg?auto=compress&cs=tinysrgb&w=1200";

export const demoCategories = [
  { id: 1, name: "Sheer Curtains",   description: "Lightweight light-filtering curtains" },
  { id: 2, name: "Blackout Curtains",description: "Full light-blocking panels" },
  { id: 3, name: "Linen Curtains",   description: "Natural textured linen" },
  { id: 4, name: "Velvet Curtains",  description: "Rich dramatic interiors" },
  { id: 5, name: "Outdoor Curtains", description: "Weather-resistant patio curtains" },
];

const rawProducts = [
  ["Ivory Cloud Panel",     "Ivory",         "Sheer Curtains",   89.99, 30, "140x260cm", "Silk Blend"],
  ["Pearl Voile Drape",     "Pearl White",   "Sheer Curtains",   74.99, 25, "140x240cm", "Polyester"],
  ["Blush Whisper Panel",   "Blush",         "Sheer Curtains",   94.99, 18, "140x280cm", "Voile"],
  ["Midnight Seal Panel",   "Charcoal",      "Blackout Curtains",129.99,20, "140x260cm", "Thermal Microfiber"],
  ["Eclipse Room Darkener", "Slate Grey",    "Blackout Curtains",159.99,15, "200x260cm", "Velour Layered"],
  ["Onyx Thermal Curtain",  "Black",         "Blackout Curtains",144.99,12, "140x240cm", "Polyester-Cotton"],
  ["Natural Linen Cascade", "Natural",       "Linen Curtains",  179.99, 22, "140x260cm", "100% Belgian Linen"],
  ["Sandstone Linen Panel", "Sandstone",     "Linen Curtains",  189.99, 10, "140x280cm", "Flax Linen"],
  ["Fog Linen Drape",       "Fog Grey",      "Linen Curtains",  199.99,  8, "200x260cm", "Linen-Viscose"],
  ["Royal Emerald Velvet",  "Emerald",       "Velvet Curtains", 249.99,  6, "140x260cm", "Cotton Velvet"],
  ["Noir Velvet Statement", "Midnight Black","Velvet Curtains", 279.99,  4, "140x280cm", "Plush Velvet"],
  ["Bordeaux Velvet Panel", "Bordeaux",      "Velvet Curtains", 299.99,  5, "200x260cm", "Heavy Velvet"],
  ["Coastal Breeze Panel",  "Off White",     "Outdoor Curtains",119.99, 20, "140x240cm", "Acrylic Canvas"],
  ["Terra Patio Drape",     "Terracotta",    "Outdoor Curtains",134.99, 14, "200x240cm", "Teflon-Coated Polyester"],
  ["Sage Garden Curtain",   "Sage Green",    "Outdoor Curtains",109.99, 18, "140x240cm", "Water-Repellent Canvas"],
];

export const demoProducts = rawProducts.map(
  ([name, color, categoryName, price, stockQuantity, dimensions, material], idx) => ({
    id: idx + 1, name, brand: "StyleVault", color, price, stockQuantity,
    dimensions, material,
    category: demoCategories.find((c) => c.name === categoryName),
  })
);

export const demoCustomers = [
  { id: 1, name: "Eleanor Vance",   email: "eleanor@vance.com",        phone: "+1 (555) 902-1234", address: "742 Evergreen Terrace, Springfield" },
  { id: 2, name: "Arthur Pendelton",email: "arthur@pendelton.net",      phone: "+1 (555) 304-5829", address: "10 Downing St, London" },
  { id: 3, name: "Clara Oswald",    email: "clara.oswald@gmail.com",    phone: "+1 (555) 830-4920", address: "42 Gallifrey Ave, Cardiff" },
];

export const demoOrders = [
export const products = [
  {
    id: 1001,
    orderDate: new Date(Date.now() - 86400000 * 2).toISOString(),
    status: "DELIVERED",
    totalAmount: 359.98,
    customer: demoCustomers[0],
    items: [{ id: 1, price: 179.99, quantity: 2, product: demoProducts[6] }],
    id: 1,
    name: "Classic Velvet Drapes",
    price: 145.00,
    image: "https://images.unsplash.com/photo-1517522434521-82e1c944813f?q=80&w=800",
  },
  {
    id: 1002,
    orderDate: new Date(Date.now() - 86400000).toISOString(),
    status: "PENDING",
    totalAmount: 249.99,
    customer: demoCustomers[1],
    items: [{ id: 2, price: 249.99, quantity: 1, product: demoProducts[9] }],
    id: 2,
    name: "Sheer Natural Linen",
    price: 68.00,
    image: "https://images.unsplash.com/photo-1549490349-8643362247b5?q=80&w=800",
  },
  {
    id: 3,
    name: "Modern Geometric Panels",
    price: 92.50,
    image: "https://images.unsplash.com/photo-1574182245530-967d9b3831af?q=80&w=800",
  }
];

export const ORDER_STATUSES = ["PENDING","CONFIRMED","SHIPPED","DELIVERED","CANCELLED"];

export const money = (v) =>
  `$${Number(v || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export const productImage = (product = {}) => {
  const key = `${product.category?.name || ""} ${product.material || ""} ${product.color || ""}`.toLowerCase();
  if (key.includes("sheer") || key.includes("voile")) return PRODUCT_IMAGES[0];
  if (key.includes("blackout") || key.includes("thermal")) return PRODUCT_IMAGES[1];
  if (key.includes("linen") || key.includes("flax")) return PRODUCT_IMAGES[2];
  if (key.includes("velvet") || key.includes("velour")) return PRODUCT_IMAGES[3];
  if (key.includes("outdoor") || key.includes("patio") || key.includes("canvas")) return PRODUCT_IMAGES[4];
  return PRODUCT_IMAGES[(Number(product.id || 1) - 1) % PRODUCT_IMAGES.length];
};

export async function apiFetch(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    credentials: "include",
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options,
  });
  const text = await res.text();
  let data = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = text;
    }
  }
  if (!res.ok) throw new Error(data?.error || data?.message || `HTTP ${res.status}`);
  return data;
}

export const unwrapPage = (p) => (Array.isArray(p) ? p : p?.content || []);
