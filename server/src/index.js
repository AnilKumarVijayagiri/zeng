import express from "express";
import cors from "cors";
import { nanoid } from "nanoid";

const app = express();
app.use(cors());
app.use(express.json());

// In-memory stores (swap to DB in production)
const PRODUCTS = [
  // Aesthetic wear
  { id: "p1", title: "Zen Wave Tee", category: "Aesthetic wear", price: 799, gender: "Unisex", sizes: ["S","M","L","XL"], image: "/images/zen-wave.jpg", fit: "Regular", description: "Minimal wave print, 220 GSM cotton." },
  { id: "p2", title: "Pastel Bloom Tee", category: "Aesthetic wear", price: 899, gender: "Women", sizes: ["S","M","L"], image: "/images/pastel-bloom.jpg", fit: "Regular", description: "Soft pastels with floral line art." },
  // Oversize wear
  { id: "p3", title: "Cloud Nine Oversize", category: "Over Size wear", price: 999, gender: "Unisex", sizes: ["M","L","XL","XXL"], image: "/images/cloud-nine.jpg", fit: "Oversize", description: "Boxy fit, drop-shoulder silhouette." },
  // Drop Shoulder
  { id: "p4", title: "Mono Drop Tee", category: "Drop Shoulder", price: 949, gender: "Men", sizes: ["M","L","XL"], image: "/images/mono-drop.jpg", fit: "Drop Shoulder", description: "Monochrome graphic, 240 GSM." },
  // Hoodies
  { id: "p5", title: "Nocturne Hoodie", category: "Hoodies", price: 1599, gender: "Unisex", sizes: ["S","M","L","XL"], image: "/images/nocturne-hoodie.jpg", fit: "Relaxed", description: "Brushback fleece, kangaroo pocket." },
  // Street wear
  { id: "p6", title: "Gridline Street Tee", category: "Street wear", price: 899, gender: "Men", sizes: ["M","L","XL"], image: "/images/gridline.jpg", fit: "Regular", description: "Geometric grid print." },
  { id: "p7", title: "Neon Skate Tee", category: "Street wear", price: 899, gender: "Unisex", sizes: ["S","M","L","XL"], image: "/images/neon-skate.jpg", fit: "Regular", description: "Neon linework skateboard motif." }
];

const ORDERS = new Map(); // id -> { id, items, total, status, address, method, createdAt }
const CONTACTS = [];      // store contact messages

// Health
app.get("/api/health", (req, res) => res.json({ ok: true }));

// Products list with query filters
app.get("/api/products", (req, res) => {
  const { q, category, gender, minPrice, maxPrice, sort } = req.query;
  let list = [...PRODUCTS];
  if (category) list = list.filter(p => p.category.toLowerCase() === String(category).toLowerCase());
  if (gender) list = list.filter(p => p.gender.toLowerCase() === String(gender).toLowerCase());
  if (q) {
    const s = String(q).toLowerCase();
    list = list.filter(p => p.title.toLowerCase().includes(s) || p.description.toLowerCase().includes(s));
  }
  if (minPrice) list = list.filter(p => p.price >= Number(minPrice));
  if (maxPrice) list = list.filter(p => p.price <= Number(maxPrice));
  if (sort === "price-asc") list.sort((a,b) => a.price - b.price);
  if (sort === "price-desc") list.sort((a,b) => b.price - a.price);
  res.json(list);
});

// Single product
app.get("/api/products/:id", (req, res) => {
  const p = PRODUCTS.find(x => x.id === req.params.id);
  if (!p) return res.status(404).json({ error: "Not found" });
  res.json(p);
});

// Mock login (email only)
app.post("/api/auth/login", (req, res) => {
  const { email, name } = req.body;
  if (!email) return res.status(400).json({ error: "Email required" });
  res.json({ token: "local-" + nanoid(12), user: { id: nanoid(8), email, name: name || "User" } });
});

// Contact form
app.post("/api/contact", (req, res) => {
  const { email, phone, message } = req.body;
  if (!email || !message) { return res.status(400).json({ error: "Email and message are required" }); }
  CONTACTS.push({ id: nanoid(8), email, phone, message, receivedAt: new Date().toISOString() });
  console.log("CONTACT:", CONTACTS[CONTACTS.length-1]);
  res.json({ ok: true, message: "Thanks! We’ll get back to you shortly." });
});

// Create order (mock checkout)
app.post("/api/checkout", (req, res) => {
  const { items, address, method } = req.body;
  if (!Array.isArray(items) || items.length === 0) return res.status(400).json({ error: "Cart is empty" });
  const detailed = items.map(it => {
    const p = PRODUCTS.find(x => x.id === it.id);
    if (!p) throw new Error("Invalid product");
    return { ...it, price: p.price, title: p.title };
  });
  const total = detailed.reduce((sum, it) => sum + it.price * (it.qty || 1), 0);
  const id = "ORD-" + nanoid(6).toUpperCase();
  const order = { id, items: detailed, total, status: "Processing", address, method, createdAt: new Date().toISOString() };
  ORDERS.set(id, order);
  res.json({ ok: true, order });
});

// Track order
app.get("/api/orders/:id", (req, res) => {
  const ord = ORDERS.get(req.params.id);
  if (!ord) return res.status(404).json({ error: "Order not found" });
  res.json(ord);
});

// Serve placeholder images (from /public)
app.use("/images", express.static("public/images"));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Zeng API running at http://localhost:${PORT}`));
