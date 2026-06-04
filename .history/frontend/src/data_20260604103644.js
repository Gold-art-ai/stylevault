export const money = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

export const HERO_IMAGE = "https://images.unsplash.com/photo-1517522434521-82e1c944813f?auto=format&fit=crop&q=80&w=1200";

export const productImage = (p) => p?.image || "https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&q=80&w=400";

export const ORDER_STATUSES = ["PENDING", "CONFIRMED", "SHIPPED", "DELIVERED", "CANCELLED"];

export const demoCategories = [
  { id: 1, name: "Luxury Velvet" },
  { id: 2, name: "Natural Linen" },
  { id: 3, name: "Minimalist Sheer" }
];

export const products = [
  {
    id: 1,
    name: "Classic Velvet Drapes",
    price: 145.00,
    image: "https://images.unsplash.com/photo-1517522434521-82e1c944813f?q=80&w=800",
    stockQuantity: 10, // Example stock quantity
    category: { id: 1, name: "Luxury Velvet" },
    brand: "StyleVault",
    color: "Deep Burgundy",
    material: "Velvet",
  },
  {
    id: 2,
    name: "Sheer Natural Linen",
    price: 68.00,
    image: "https://images.unsplash.com/photo-1549490349-8643362247b5?q=80&w=800",
    stockQuantity: 4,
    category: { id: 2, name: "Linen" }
  },
  {
    id: 3,
    name: "Modern Geometric Panels",
    price: 92.50,
    image: "https://images.unsplash.com/photo-1574182245530-967d9b3831af?q=80&w=800",
    stockQuantity: 15,
    category: { id: 3, name: "Modern" }
  }
];

export const unwrapPage = (data) => {
  if (data && data.content && Array.isArray(data.content)) return data.content;
  return data;
};

export const apiFetch = async (url, options = {}) => {
  const response = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options
  });
  if (response.status === 204) return null;
  if (!response.ok) throw new Error(`API Error: ${response.status}`);
  return response.json();
};