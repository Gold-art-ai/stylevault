export const money = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

export const products = [
  {
    id: 1,
    name: "Classic Velvet Drapes",
    price: 145.00,
    image: "https://images.unsplash.com/photo-1517522434521-82e1c944813f?q=80&w=800",
  },
  {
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