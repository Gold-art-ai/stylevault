export const money = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

export const HERO_IMAGE = "/sheer_curtains_1.png";

const CURTAIN_IMAGES = {
  sheer: [
    "/sheer_curtains_1.png",
    "/sheer_curtains_2.png",
    "/linen_curtains_1.png"
  ],
  blackout: [
    "/blackout_curtains_1.png",
    "/velvet_curtains_1.png",
    "/sheer_curtains_2.png"
  ],
  linen: [
    "/linen_curtains_1.png",
    "/sheer_curtains_1.png",
    "/outdoor_curtains_1.png"
  ],
  velvet: [
    "/velvet_curtains_1.png",
    "/blackout_curtains_1.png",
    "/linen_curtains_1.png"
  ],
  outdoor: [
    "/outdoor_curtains_1.png",
    "/sheer_curtains_1.png",
    "/linen_curtains_1.png"
  ],
  default: "/linen_curtains_1.png"
};

export const productImage = (p) => {
  if (p?.image) return p.image;
  
  const categoryName = (p?.category?.name || "").toLowerCase();
  const id = p?.id || 0;
  
  let list = [];
  if (categoryName.includes("sheer")) {
    list = CURTAIN_IMAGES.sheer;
  } else if (categoryName.includes("blackout") || categoryName.includes("dark")) {
    list = CURTAIN_IMAGES.blackout;
  } else if (categoryName.includes("linen")) {
    list = CURTAIN_IMAGES.linen;
  } else if (categoryName.includes("velvet")) {
    list = CURTAIN_IMAGES.velvet;
  } else if (categoryName.includes("outdoor") || categoryName.includes("patio")) {
    list = CURTAIN_IMAGES.outdoor;
  }
  
  if (list.length > 0) {
    return list[id % list.length];
  }
  
  return CURTAIN_IMAGES.default;
};

export const ORDER_STATUSES = ["PENDING", "CONFIRMED", "SHIPPED", "DELIVERED", "CANCELLED"];

export const demoCategories = [
  { id: 1, name: "Luxury Velvet" },
  { id: 2, name: "Natural Linen" },
  { id: 3, name: "Minimalist Sheer" }
];

export const demoProducts = [
  {
    id: 1,
    name: "Classic Velvet Drapes",
    price: 145.00,
    image: "/velvet_curtains_1.png",
    stockQuantity: 10,
    category: { id: 1, name: "Luxury Velvet" },
    brand: "StyleVault",
    color: "Deep Burgundy",
    material: "Velvet",
  },
  {
    id: 2,
    name: "Sheer Natural Linen",
    price: 68.00,
    image: "/linen_curtains_1.png",
    stockQuantity: 4,
    category: { id: 2, name: "Linen" }
  },
  {
    id: 3,
    name: "Modern Geometric Panels",
    price: 92.50,
    image: "/sheer_curtains_1.png",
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