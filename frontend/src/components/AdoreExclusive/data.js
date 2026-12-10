// Yahan saara static content hai — icons, promo cards, products.
// Baad me isse API se bhi replace kar sakte ho, components change nahi karne padenge.

export const categories = [
  { id: 1, name: "Bed Sheets", sub: "Soft & Premium", icon: "🛏️", slug: "bed-sheets" },
  { id: 2, name: "Curtains", sub: "Stylish & Elegant", icon: "🪟", slug: "curtains" },
  { id: 3, name: "Cushion Covers", sub: "Decor & Comfort", icon: "🛋️", slug: "cushion-covers" },
  { id: 4, name: "Blankets", sub: "Cozy & Warm", icon: "🧣", slug: "blankets" },
  { id: 5, name: "Table Linen", sub: "Dining Elegance", icon: "🍽️", slug: "table-linen" },
  { id: 6, name: "Combo Offers", sub: "Best Value Deals", icon: "🎁", slug: "combo-offers" },
];

export const promoCards = [
  {
    id: 1,
    label: "NEW ARRIVALS",
    title: "Summer Collection",
    button: "EXPLORE NOW",
    link: "/category/bed-sheets",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80",
  },
  {
    id: 2,
    label: "CURTAIN COLLECTION",
    title: "Dress Your Windows",
    button: "SHOP CURTAINS",
    link: "/category/curtains",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80",
  },
  {
    id: 3,
    label: "COMBO OFFERS",
    title: "Buy More, Save More",
    button: "VIEW OFFERS",
    link: "/category/combo-offers",
    image: "/combo-offer.svg",
  },
];

export const heroSlides = [
  {
    id: 1,
    eyebrow: "COMFORT STARTS HERE",
    title: "Premium Bed Sheets, Curtains & More",
    subtitle: "Transform your space with elegance and comfort.",
    button: "SHOP NOW",
    image:
      "https://images.unsplash.com/photo-1616627561950-9f746e330187?w=900&q=80",
  },
  {
    id: 2,
    eyebrow: "NEW SEASON",
    title: "Curtains That Dress Every Window",
    subtitle: "Light, elegant fabrics for every room.",
    button: "SHOP CURTAINS",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&q=80",
  },
  {
    id: 3,
    eyebrow: "LIMITED TIME",
    title: "Combo Offers — Buy More, Save More",
    subtitle: "Bundle bedsheets, cushions & curtains at best prices.",
    button: "VIEW OFFERS",
    image:
      "https://images.unsplash.com/photo-1600166898405-da9535204843?w=900&q=80",
  },
];
export const products = [
  {
    id: 1,
    name: "Floral Blue Bedsheet Set",
    price: 1299,
    oldPrice: 1799,
    image: "https://images.unsplash.com/photo-1616627561950-9f746e330187?w=600&q=80",
    description:
      "Premium 100% cotton bedsheet set with a soft floral blue print. Includes 1 double bedsheet + 2 pillow covers. Breathable fabric, fade-resistant colors, perfect for everyday luxury.",
    defaultReviews: [
      { id: 1, name: "Priya S.", rating: 5, comment: "Fabric quality is amazing, colors haven't faded even after washes." },
      { id: 2, name: "Rohit M.", rating: 4, comment: "Good product, slightly smaller pillow covers than expected." },
    ],
  },
  {
    id: 2,
    name: "Cream Linen Curtain Pair",
    price: 899,
    oldPrice: 1199,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80",
    description:
      "Elegant cream linen curtains, set of 2 panels. Lets in soft natural light while maintaining privacy. Machine washable, wrinkle-resistant fabric with reinforced eyelets.",
    defaultReviews: [
      { id: 1, name: "Anjali K.", rating: 5, comment: "Perfect fit for my living room windows, looks premium." },
    ],
  },
  {
    id: 3,
    name: "Cushion Cover Set of 5",
    price: 599,
    oldPrice: 899,
    image: "https://images.unsplash.com/photo-1600166898405-da9535204843?w=600&q=80",
    description:
      "Set of 5 decorative cushion covers in coordinated tones. Hidden zip closure, durable cotton-blend fabric. Ideal for sofas and bedroom accent pillows.",
    defaultReviews: [
      { id: 1, name: "Sneha T.", rating: 4, comment: "Nice colors, matched my sofa well." },
    ],
  },
  {
    id: 4,
    name: "Soft Winter Blanket",
    price: 1499,
    oldPrice: 1999,
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80",
    description:
      "Ultra-soft double-layer winter blanket, lightweight yet warm. Hypoallergenic material, machine washable. Available in a cozy neutral tone that fits any bedroom decor.",
    defaultReviews: [
      { id: 1, name: "Karan V.", rating: 5, comment: "Super warm and soft, worth the price." },
      { id: 2, name: "Meera J.", rating: 5, comment: "Best blanket I've bought online." },
    ],
  },
];
// Har category ke apne products — bas "image" wali line me URL daal do,
// naya box add karna ho toh ek naya { } object copy-paste karke id/name/price/image badal do.
export const categoryProducts = {
  "bed-sheets": [
    { id: "bs-1", name: "Floral Blue Bedsheet Set", price: 1299, oldPrice: 1799, image: "https://images.unsplash.com/photo-1616627561950-9f746e330187?w=400&q=80" },
    { id: "bs-2", name: "Plain White Cotton Sheet", price: 999, oldPrice: 1399, image: "https://images.unsplash.com/photo-1522771930-78848d9293e8?w=400&q=80" },
    { id: "bs-3", name: "Grey Striped Bedsheet", price: 1099, oldPrice: 1499, image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400&q=80" },
    { id: "bs-4", name: "Pastel Pink Sheet Set", price: 1199, oldPrice: 1599, image: "https://imgs.search.brave.com/6YlKQnSUpuMgZ4P6gemlRHom-v6ax5aHocWdlna7yEM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9ldmVy/bGFzdGluZ2ZhYnJp/Yy5jb20vY2RuL3No/b3AvZmlsZXMvYXJk/ZW4tcGFzdGVsLWJl/ZGRpbmctc2V0LXBp/bmstYmVkZGluZy1z/ZXQtZXZlci1sYXN0/aW5nLXNvbGlkMDQ4/LXBrLW1lZC00cGMt/ZmxhdC0xODA2NjIw/LmpwZz92PTE3Njc0/NTc5MzEmd2lkdGg9/MTA4MA" },
  ],
  "curtains": [
    { id: "ct-1", name: "Cream Linen Curtain Pair", price: 899, oldPrice: 1199, image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&q=80" },
    { id: "ct-2", name: "Navy Blackout Curtains", price: 1099, oldPrice: 1499, image: "https://imgs.search.brave.com/Zrm4RDqUmjsrTsfUq6d9nQLWZqbNW7LDOa3mU5khXNM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/dGVycnlzZmFicmlj/cy5jby51ay9jZG4v/c2hvcC9maWxlcy9T/VVBFUlNPRlROQVZZ/XzI4MHguanBnP3Y9/MTc0ODk0MDYzOQ" },
    { id: "ct-3", name: "Sheer White Curtains", price: 699, oldPrice: 999, image: "https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=400&q=80" },
    { id: "ct-4", name: "Beige Printed Curtains", price: 949, oldPrice: 1299, image: "https://imgs.search.brave.com/5z7Fn3xzxBFhE-j6660UPrFVSUoTQAgxnHDTSuMznqI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9qdWRn/ZW1lLmltZ2l4Lm5l/dC91cmJhbi1zcGFj/ZS1ob21lLWZ1cm5p/c2hpbmcvMTcwODA1/MjgyM19faW1nXzMx/NTJfX29yaWdpbmFs/LmpwZWc_YXV0bz1m/b3JtYXQmdz01MDA" },
  ],
  "cushion-covers": [
    { id: "cc-1", name: "Cushion Cover Set of 5", price: 599, oldPrice: 899, image: "https://images.unsplash.com/photo-1600166898405-da9535204843?w=400&q=80" },
    { id: "cc-2", name: "Velvet Cushion Cover", price: 349, oldPrice: 499, image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=400&q=80" },
    { id: "cc-3", name: "Geometric Print Covers", price: 449, oldPrice: 649, image: "https://images.unsplash.com/photo-1567016432779-094069958ea5?w=400&q=80" },
    { id: "cc-4", name: "Linen Cushion Cover Pair", price: 399, oldPrice: 599, image: "https://images.unsplash.com/photo-1540638349517-3abd5afc5847?w=400&q=80" },
  ],
  "blankets": [
    { id: "bl-1", name: "Soft Winter Blanket", price: 1499, oldPrice: 1999, image: "https://imgs.search.brave.com/vYxOnhJPJdWH_0nd46X0NZtzHmFUMep15w-vJ79R1HI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/bHVsbGFidXliZWQu/Y29tL2Nkbi9zaG9w/L2ZpbGVzL2Y4Y2E0/M2VlMDBlMTA3ZTZh/NjhlMzgxNzU5Y2U5/NGIuanBnP3Y9MTY5/NTUwMjkyNyZ3aWR0/aD0xNDQ1" },
    { id: "bl-2", name: "Fleece Throw Blanket", price: 799, oldPrice: 1099, image: "https://imgs.search.brave.com/Rl2zGB6xEhgUICm-dTBZjDBJs9YQ9b8E0WurJLy102g/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMtbmEuc3NsLWlt/YWdlcy1hbWF6b24u/Y29tL2ltYWdlcy9J/LzgxQWFxOGNDcW1M/LmpwZw" },
    { id: "bl-3", name: "Wool Blend Blanket", price: 1799, oldPrice: 2299, image: "https://imgs.search.brave.com/-0ehroAMHpzKhiW1JqZpMYGmMzBkTy5x9ULy3bXtMyY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jYi5z/Y2VuZTcuY29tL2lz/L2ltYWdlL0NyYXRl/L0Zpc2hlcm1uS250/UldUaHdHQmU3MHg1/NVJPRjIzLyR3ZWJf/cGxwX2NhcmQkLzI2/MDUwNTA5MTM0MS9G/aXNoZXJtbktudFJX/VGh3R0JlNzB4NTVS/T0YyMy5qcGc" },
    { id: "bl-4", name: "Cotton Summer Blanket", price: 899, oldPrice: 1199, image: "https://imgs.search.brave.com/MNKUs7h5OPigsf6aA9sVs_ECraZIDgh5b4HjfOb17nc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/ODF5c2FkU3hOMUwu/anBn" },
  ],
  "combo-offers": [
    { id: "co-1", name: "Bedsheet + Cushion Combo", price: 1699, oldPrice: 2399, image: "https://imgs.search.brave.com/FO4ayGa_4sqhR4pvbd-ABcmlrQC7ectAHium-oWx9m4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTQy/MzAxNTU1Mi9waG90/by9jbG9zZXVwLXZp/ZXctb2YtYmVkLXdp/dGgtYmVhdXRpZnVs/LXNpbGstbGluZW5z/LmpwZz9zPTYxMng2/MTImdz0wJms9MjAm/Yz1EWDhWT3Z2eHZJ/QmlKZEx2QWZ0THhk/bURUbkpNdmNUd0FH/aVhYQmZyQm9rPQ" },
    { id: "co-2", name: "Curtain + Cushion Combo", price: 1249, oldPrice: 1799, image: "https://imgs.search.brave.com/S969jtNUwjgc5jpNioeovPJNMhqe0CuojIqFgUtsqk0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jb3J0/aW5haW5kaWEuY29t/L2Nkbi9zaG9wL2Zp/bGVzL2N1cnRhaW5j/dXNoaW9uY29tYm9f/MmE2NzQ2MWMtNWY5/MS00OTJkLTllYjAt/MzA0MzlhODNkYzFm/X21lZGl1bS5qcGc_/dj0xNzE4MDIyNDkw" },
    { id: "co-3", name: "Full Bedroom Combo Set", price: 2999, oldPrice: 3999, image: "https://imgs.search.brave.com/KOQn-u0SNtEn3LveQ8VI-SgUGJZwCJCRhueN3Wd-rfw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/ZG90cGUuaW4vbG9u/Z3RhaWwvc3RvcmUt/aXRlbXMvNTE0NTI5/Ni80TWc0TEo1NS53/ZWJw" },
    { id: "co-4", name: "Blanket + Sheet Combo", price: 2199, oldPrice: 2899, image: "https://imgs.search.brave.com/BW9JHlf5nxEFrh9dzeedTSgG6RaBwBxsOWUc-of7AXA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NzFvSkc3bGFTNUwu/anBn" },
  ],
};