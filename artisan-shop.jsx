import { useState, useEffect, useRef } from "react";

// ── SAMPLE PRODUCTS ──────────────────────────────────────────────
const PRODUCTS = [
  {
    id: 1, category: "Pencil Art",
    name: "Portrait on Demand", price: 599,
    desc: "Custom pencil portrait – just send your photo. Delivered in 5–7 days.",
    emoji: "✏️", badge: "Bestseller", rating: 4.9, reviews: 38,
    colors: ["#f5e6c8", "#d4b896"],
  },
  {
    id: 2, category: "Pencil Art",
    name: "Couple Sketch", price: 899,
    desc: "Two-person pencil art, A4 size, hand-signed by the artist.",
    emoji: "💑", badge: "Romantic", rating: 5.0, reviews: 21,
    colors: ["#fde8d8", "#e8b99a"],
  },
  {
    id: 3, category: "Pencil Art",
    name: "Pet Portrait", price: 749,
    desc: "Your furry friend immortalised in graphite. Custom & one-of-a-kind.",
    emoji: "🐾", badge: "Cute", rating: 4.8, reviews: 45,
    colors: ["#e8f5e9", "#a5d6a7"],
  },
  {
    id: 4, category: "Tassels",
    name: "Boho Wall Tassel Set", price: 349,
    desc: "Set of 5 handwoven tassels in earthy tones. Perfect wall décor.",
    emoji: "🪢", badge: "Handmade", rating: 4.7, reviews: 29,
    colors: ["#fff3e0", "#ffcc80"],
  },
  {
    id: 5, category: "Tassels",
    name: "Silk Thread Bookmark", price: 149,
    desc: "Elegant silk-thread tassel bookmarks. Pack of 3.",
    emoji: "🎀", badge: "Gift Idea", rating: 4.6, reviews: 17,
    colors: ["#fce4ec", "#f48fb1"],
  },
  {
    id: 6, category: "Keychains",
    name: "Name Keychain – Custom", price: 199,
    desc: "Your name or initials on a handcrafted resin keychain.",
    emoji: "🔑", badge: "Personalised", rating: 4.9, reviews: 63,
    colors: ["#e8eaf6", "#9fa8da"],
  },
  {
    id: 7, category: "Keychains",
    name: "Couple Keychain Pair", price: 299,
    desc: "Matching pair – King & Queen or custom text. Great gift!",
    emoji: "💞", badge: "Couple", rating: 4.8, reviews: 34,
    colors: ["#fdf0f8", "#ce93d8"],
  },
  {
    id: 8, category: "Keychains",
    name: "Photo Resin Keychain", price: 249,
    desc: "Your favourite photo sealed in crystal-clear resin. Wallet-sized memory.",
    emoji: "📸", badge: "New", rating: 4.7, reviews: 11,
    colors: ["#e0f7fa", "#80deea"],
  },
];

const CATEGORIES = ["All", "Pencil Art", "Tassels", "Keychains"];

// ── STYLES ───────────────────────────────────────────────────────
const G = {
  bg: "#fdf8f2",
  paper: "#fffcf7",
  ink: "#2c1810",
  muted: "#8a7060",
  accent: "#c0392b",
  gold: "#d4a017",
  border: "#e8ddd0",
  card: "#ffffff",
  success: "#27ae60",
};

const font = "'Cormorant Garamond', 'Georgia', serif";
const sansFont = "'DM Sans', 'Segoe UI', sans-serif";

// ── UTILITY ──────────────────────────────────────────────────────
const toast = (msg, setT) => {
  setT(msg);
  setTimeout(() => setT(""), 2500);
};

// ── STARS ────────────────────────────────────────────────────────
const Stars = ({ r }) => (
  <span style={{ color: G.gold, fontSize: 13 }}>
    {"★".repeat(Math.floor(r))}{"☆".repeat(5 - Math.floor(r))}
  </span>
);

// ── NAVBAR ───────────────────────────────────────────────────────
function Navbar({ page, setPage, cart, wishlist, user, setUser }) {
  const [menu, setMenu] = useState(false);
  return (
    <nav style={{
      position: "sticky", top: 0, zIndex: 100,
      background: "rgba(253,248,242,0.97)", backdropFilter: "blur(8px)",
      borderBottom: `1px solid ${G.border}`,
      padding: "0 24px", display: "flex", alignItems: "center",
      justifyContent: "space-between", height: 60,
      fontFamily: sansFont,
    }}>
      <div
        onClick={() => setPage("shop")}
        style={{ cursor: "pointer", fontFamily: font, fontSize: 22, fontWeight: 700, color: G.ink, letterSpacing: 1 }}
      >
        🎨 <span style={{ color: G.accent }}>Hari</span>Arts
      </div>
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <NavBtn label="Shop" active={page === "shop"} onClick={() => setPage("shop")} />
        <NavBtn
          label={`♡ ${wishlist.length}`}
          active={page === "wishlist"}
          onClick={() => setPage("wishlist")}
        />
        <NavBtn
          label={`🛒 ${cart.reduce((a, c) => a + c.qty, 0)}`}
          active={page === "cart"}
          onClick={() => setPage("cart")}
          highlight
        />
        {user
          ? <NavBtn label={`Hi, ${user.name.split(" ")[0]}`} active={page === "orders"} onClick={() => setPage("orders")} />
          : <NavBtn label="Login" active={page === "auth"} onClick={() => setPage("auth")} />}
        {user && (
          <button onClick={() => { setUser(null); setPage("shop"); }} style={{
            background: "none", border: "none", cursor: "pointer",
            color: G.muted, fontSize: 12, fontFamily: sansFont,
          }}>Logout</button>
        )}
      </div>
    </nav>
  );
}

function NavBtn({ label, active, onClick, highlight }) {
  return (
    <button onClick={onClick} style={{
      background: active ? G.accent : highlight ? G.gold : "transparent",
      color: active || highlight ? "#fff" : G.ink,
      border: active || highlight ? "none" : `1px solid ${G.border}`,
      borderRadius: 20, padding: "5px 14px", fontSize: 13,
      fontFamily: sansFont, cursor: "pointer", fontWeight: active ? 600 : 400,
      transition: "all .2s",
    }}>{label}</button>
  );
}

// ── AUTH PAGE ────────────────────────────────────────────────────
function AuthPage({ setUser, setPage }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "", phone: "" });
  const [err, setErr] = useState("");

  const handle = () => {
    if (!form.email || !form.password) return setErr("Please fill all fields.");
    if (mode === "register" && !form.name) return setErr("Name is required.");
    setErr("");
    const u = {
      name: form.name || form.email.split("@")[0],
      email: form.email, phone: form.phone,
    };
    setUser(u);
    setPage("shop");
  };

  return (
    <div style={{ minHeight: "80vh", display: "flex", alignItems: "center", justifyContent: "center", background: G.bg }}>
      <div style={{
        background: G.card, border: `1px solid ${G.border}`,
        borderRadius: 16, padding: "40px 36px", width: "100%", maxWidth: 400,
        boxShadow: "0 8px 40px rgba(44,24,16,.08)", fontFamily: sansFont,
      }}>
        <h2 style={{ fontFamily: font, fontSize: 28, color: G.ink, marginBottom: 4, textAlign: "center" }}>
          {mode === "login" ? "Welcome back 👋" : "Join HariArts ✨"}
        </h2>
        <p style={{ color: G.muted, fontSize: 13, textAlign: "center", marginBottom: 28 }}>
          {mode === "login" ? "Sign in to your account" : "Create your free account"}
        </p>

        {mode === "register" && (
          <Field label="Full Name" value={form.name} onChange={v => setForm({ ...form, name: v })} placeholder="Your name" />
        )}
        <Field label="Email" value={form.email} onChange={v => setForm({ ...form, email: v })} placeholder="you@email.com" type="email" />
        {mode === "register" && (
          <Field label="Phone" value={form.phone} onChange={v => setForm({ ...form, phone: v })} placeholder="10-digit mobile" type="tel" />
        )}
        <Field label="Password" value={form.password} onChange={v => setForm({ ...form, password: v })} placeholder="••••••••" type="password" />

        {err && <p style={{ color: G.accent, fontSize: 12, marginBottom: 12 }}>⚠ {err}</p>}

        <button onClick={handle} style={primaryBtn}>
          {mode === "login" ? "Sign In →" : "Create Account →"}
        </button>

        <p style={{ textAlign: "center", marginTop: 16, fontSize: 13, color: G.muted }}>
          {mode === "login" ? "New here? " : "Have an account? "}
          <span
            onClick={() => setMode(mode === "login" ? "register" : "login")}
            style={{ color: G.accent, cursor: "pointer", fontWeight: 600 }}
          >
            {mode === "login" ? "Create account" : "Sign in"}
          </span>
        </p>
      </div>
    </div>
  );
}

function Field({ label, value, onChange, placeholder, type = "text" }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: G.ink, marginBottom: 5, textTransform: "uppercase", letterSpacing: .8 }}>
        {label}
      </label>
      <input
        type={type} value={value} placeholder={placeholder}
        onChange={e => onChange(e.target.value)}
        style={{
          width: "100%", padding: "10px 14px", borderRadius: 8,
          border: `1px solid ${G.border}`, background: G.bg,
          fontFamily: sansFont, fontSize: 14, color: G.ink,
          outline: "none", boxSizing: "border-box",
        }}
      />
    </div>
  );
}

const primaryBtn = {
  width: "100%", padding: "13px 0", background: G.accent, color: "#fff",
  border: "none", borderRadius: 10, fontSize: 15, fontWeight: 600,
  fontFamily: sansFont, cursor: "pointer", marginTop: 4, letterSpacing: .5,
};

// ── SHOP PAGE ────────────────────────────────────────────────────
function ShopPage({ cart, setCart, wishlist, setWishlist, setToast, user, setPage }) {
  const [cat, setCat] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = PRODUCTS.filter(p =>
    (cat === "All" || p.category === cat) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const addCart = (p) => {
    setCart(prev => {
      const ex = prev.find(x => x.id === p.id);
      return ex ? prev.map(x => x.id === p.id ? { ...x, qty: x.qty + 1 } : x)
        : [...prev, { ...p, qty: 1 }];
    });
    toast(`Added "${p.name}" to cart 🛒`, setToast);
  };

  const toggleWish = (p) => {
    setWishlist(prev =>
      prev.find(x => x.id === p.id) ? prev.filter(x => x.id !== p.id) : [...prev, p]
    );
  };

  return (
    <div style={{ background: G.bg, minHeight: "100vh", paddingBottom: 60 }}>
      {/* Hero */}
      <div style={{
        background: `linear-gradient(135deg, #2c1810 0%, #5a2d1e 50%, #8b4513 100%)`,
        color: "#fff", textAlign: "center", padding: "60px 24px 50px",
        position: "relative", overflow: "hidden",
      }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle at 20% 50%, rgba(212,160,23,.15) 0%, transparent 60%), radial-gradient(circle at 80% 20%, rgba(192,57,43,.2) 0%, transparent 50%)" }} />
        <p style={{ fontFamily: sansFont, fontSize: 12, letterSpacing: 4, color: "rgba(255,255,255,.6)", marginBottom: 12, textTransform: "uppercase" }}>Handcrafted with ❤️</p>
        <h1 style={{ fontFamily: font, fontSize: "clamp(32px,6vw,56px)", fontWeight: 700, marginBottom: 12, lineHeight: 1.15 }}>
          Art you can <em>feel</em>
        </h1>
        <p style={{ fontFamily: sansFont, fontSize: 15, color: "rgba(255,255,255,.75)", maxWidth: 480, margin: "0 auto 28px" }}>
          Custom pencil portraits, handwoven tassels & personalised keychains — made just for you.
        </p>
        <input
          value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search products…"
          style={{
            padding: "12px 20px", borderRadius: 30, border: "none",
            fontFamily: sansFont, fontSize: 14, width: "100%", maxWidth: 360,
            outline: "none", color: G.ink,
          }}
        />
      </div>

      {/* Category tabs */}
      <div style={{ display: "flex", gap: 10, padding: "24px 24px 8px", overflowX: "auto", justifyContent: "center", flexWrap: "wrap" }}>
        {CATEGORIES.map(c => (
          <button key={c} onClick={() => setCat(c)} style={{
            padding: "8px 20px", borderRadius: 20, fontSize: 13, fontFamily: sansFont,
            fontWeight: cat === c ? 600 : 400,
            background: cat === c ? G.ink : "transparent",
            color: cat === c ? "#fff" : G.ink,
            border: `1px solid ${cat === c ? G.ink : G.border}`,
            cursor: "pointer", whiteSpace: "nowrap",
          }}>{c}</button>
        ))}
      </div>

      {/* Product Grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
        gap: 24, padding: "20px 24px", maxWidth: 1100, margin: "0 auto",
      }}>
        {filtered.map(p => (
          <ProductCard
            key={p.id} p={p}
            inWish={!!wishlist.find(x => x.id === p.id)}
            onCart={() => { if (!user) { setPage("auth"); } else addCart(p); }}
            onWish={() => toggleWish(p)}
          />
        ))}
      </div>
      {filtered.length === 0 && (
        <p style={{ textAlign: "center", color: G.muted, fontFamily: sansFont, padding: 40 }}>
          No products found. Try a different search!
        </p>
      )}
    </div>
  );
}

function ProductCard({ p, inWish, onCart, onWish }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        background: G.card, borderRadius: 16, overflow: "hidden",
        border: `1px solid ${G.border}`,
        boxShadow: hov ? "0 12px 40px rgba(44,24,16,.14)" : "0 2px 12px rgba(44,24,16,.06)",
        transform: hov ? "translateY(-4px)" : "none",
        transition: "all .25s", fontFamily: sansFont, position: "relative",
      }}
    >
      {/* Product visual */}
      <div style={{
        height: 180, background: `linear-gradient(135deg, ${p.colors[0]}, ${p.colors[1]})`,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 64, position: "relative",
      }}>
        {p.emoji}
        {/* Badge */}
        <span style={{
          position: "absolute", top: 12, left: 12,
          background: G.ink, color: "#fff", fontSize: 10,
          padding: "3px 10px", borderRadius: 12, fontWeight: 600, letterSpacing: .5,
        }}>{p.badge}</span>
        {/* Wishlist */}
        <button onClick={onWish} style={{
          position: "absolute", top: 10, right: 12,
          background: inWish ? G.accent : "rgba(255,255,255,.85)",
          border: "none", borderRadius: "50%", width: 34, height: 34,
          cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center",
          boxShadow: "0 2px 8px rgba(0,0,0,.1)", transition: "all .2s",
        }}>
          {inWish ? "♥" : "♡"}
        </button>
      </div>

      <div style={{ padding: "16px 18px 18px" }}>
        <p style={{ fontSize: 11, color: G.muted, textTransform: "uppercase", letterSpacing: 1, marginBottom: 4 }}>
          {p.category}
        </p>
        <h3 style={{ fontFamily: font, fontSize: 19, color: G.ink, marginBottom: 6, fontWeight: 700 }}>
          {p.name}
        </h3>
        <p style={{ fontSize: 13, color: G.muted, lineHeight: 1.5, marginBottom: 12 }}>
          {p.desc}
        </p>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
          <Stars r={p.rating} />
          <span style={{ fontSize: 12, color: G.muted }}>({p.reviews})</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontFamily: font, fontSize: 22, fontWeight: 700, color: G.ink }}>
            ₹{p.price}
          </span>
          <button onClick={onCart} style={{
            background: G.accent, color: "#fff", border: "none",
            padding: "9px 18px", borderRadius: 24, fontSize: 13, fontWeight: 600,
            cursor: "pointer", fontFamily: sansFont,
          }}>Add to Cart</button>
        </div>
      </div>
    </div>
  );
}

// ── WISHLIST PAGE ────────────────────────────────────────────────
function WishlistPage({ wishlist, setWishlist, cart, setCart, setToast, user, setPage }) {
  const addCart = (p) => {
    if (!user) return setPage("auth");
    setCart(prev => {
      const ex = prev.find(x => x.id === p.id);
      return ex ? prev.map(x => x.id === p.id ? { ...x, qty: x.qty + 1 } : x)
        : [...prev, { ...p, qty: 1 }];
    });
    toast(`Moved to cart 🛒`, setToast);
  };

  if (wishlist.length === 0) return (
    <EmptyState icon="♡" msg="Your wishlist is empty" sub="Tap ♡ on any product to save it here." />
  );

  return (
    <PageWrap title="My Wishlist" sub={`${wishlist.length} item${wishlist.length > 1 ? "s" : ""} saved`}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px,1fr))", gap: 20 }}>
        {wishlist.map(p => (
          <div key={p.id} style={{
            background: G.card, border: `1px solid ${G.border}`, borderRadius: 14,
            overflow: "hidden", fontFamily: sansFont,
          }}>
            <div style={{ height: 130, background: `linear-gradient(135deg,${p.colors[0]},${p.colors[1]})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 52 }}>
              {p.emoji}
            </div>
            <div style={{ padding: "14px 16px" }}>
              <h3 style={{ fontFamily: font, fontSize: 18, color: G.ink, marginBottom: 4 }}>{p.name}</h3>
              <p style={{ color: G.ink, fontWeight: 600, fontSize: 16, marginBottom: 12 }}>₹{p.price}</p>
              <div style={{ display: "flex", gap: 8 }}>
                <button onClick={() => addCart(p)} style={{ flex: 1, ...smallBtn(G.accent) }}>Add to Cart</button>
                <button onClick={() => setWishlist(w => w.filter(x => x.id !== p.id))} style={smallBtn("#ddd", G.ink)}>✕</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </PageWrap>
  );
}

// ── CART PAGE ────────────────────────────────────────────────────
function CartPage({ cart, setCart, setPage, user }) {
  const update = (id, delta) => {
    setCart(prev => prev.map(x => x.id === id ? { ...x, qty: Math.max(1, x.qty + delta) } : x));
  };
  const remove = (id) => setCart(prev => prev.filter(x => x.id !== id));
  const total = cart.reduce((a, c) => a + c.price * c.qty, 0);
  const shipping = total > 999 ? 0 : 60;

  if (cart.length === 0) return (
    <EmptyState icon="🛒" msg="Your cart is empty" sub="Add something beautiful to get started." />
  );

  return (
    <PageWrap title="Your Cart" sub={`${cart.reduce((a, c) => a + c.qty, 0)} items`}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr min(360px,100%)", gap: 28, alignItems: "start" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {cart.map(item => (
            <div key={item.id} style={{
              background: G.card, border: `1px solid ${G.border}`, borderRadius: 14,
              padding: "16px 18px", display: "flex", gap: 16, alignItems: "center",
              fontFamily: sansFont,
            }}>
              <div style={{
                width: 72, height: 72, borderRadius: 10, flexShrink: 0,
                background: `linear-gradient(135deg,${item.colors[0]},${item.colors[1]})`,
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32,
              }}>{item.emoji}</div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 11, color: G.muted, textTransform: "uppercase", letterSpacing: .8 }}>{item.category}</p>
                <h4 style={{ fontFamily: font, fontSize: 17, color: G.ink, margin: "2px 0 6px" }}>{item.name}</h4>
                <p style={{ fontWeight: 700, color: G.ink }}>₹{item.price} × {item.qty} = <span style={{ color: G.accent }}>₹{item.price * item.qty}</span></p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <QtyBtn onClick={() => update(item.id, -1)}>−</QtyBtn>
                  <span style={{ fontWeight: 700, minWidth: 18, textAlign: "center" }}>{item.qty}</span>
                  <QtyBtn onClick={() => update(item.id, 1)}>+</QtyBtn>
                </div>
                <button onClick={() => remove(item.id)} style={{
                  background: "none", border: "none", color: G.muted, fontSize: 12, cursor: "pointer",
                }}>Remove</button>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 16, padding: "24px", fontFamily: sansFont, position: "sticky", top: 80 }}>
          <h3 style={{ fontFamily: font, fontSize: 22, color: G.ink, marginBottom: 20 }}>Order Summary</h3>
          <SummaryRow label="Subtotal" val={`₹${total}`} />
          <SummaryRow label="Shipping" val={shipping === 0 ? "Free 🎉" : `₹${shipping}`} />
          {shipping > 0 && <p style={{ fontSize: 11, color: G.muted, margin: "-8px 0 12px" }}>Free shipping on orders above ₹999</p>}
          <div style={{ borderTop: `1px solid ${G.border}`, margin: "16px 0", paddingTop: 16 }}>
            <SummaryRow label="Total" val={`₹${total + shipping}`} bold />
          </div>
          <button
            onClick={() => user ? setPage("shipping") : setPage("auth")}
            style={{ ...primaryBtn, marginTop: 8 }}
          >
            {user ? "Proceed to Shipping →" : "Login to Checkout →"}
          </button>
          <p style={{ textAlign: "center", fontSize: 12, color: G.muted, marginTop: 12 }}>
            🔒 Secure checkout. No hidden charges.
          </p>
        </div>
      </div>
    </PageWrap>
  );
}

function QtyBtn({ onClick, children }) {
  return (
    <button onClick={onClick} style={{
      width: 28, height: 28, borderRadius: 6, border: `1px solid ${G.border}`,
      background: G.bg, cursor: "pointer", fontSize: 16, fontWeight: 700,
      display: "flex", alignItems: "center", justifyContent: "center",
    }}>{children}</button>
  );
}

function SummaryRow({ label, val, bold }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10, fontFamily: sansFont }}>
      <span style={{ color: G.muted, fontSize: 14 }}>{label}</span>
      <span style={{ fontWeight: bold ? 700 : 500, fontSize: bold ? 18 : 14, color: G.ink }}>{val}</span>
    </div>
  );
}

// ── SHIPPING PAGE ────────────────────────────────────────────────
function ShippingPage({ setPage, user, shippingAddr, setShippingAddr }) {
  const [form, setForm] = useState(shippingAddr || {
    name: user?.name || "", phone: user?.phone || "",
    line1: "", line2: "", city: "", state: "", pin: "", country: "India",
  });
  const [err, setErr] = useState("");

  const proceed = () => {
    if (!form.name || !form.phone || !form.line1 || !form.city || !form.state || !form.pin)
      return setErr("Please fill all required fields.");
    setErr("");
    setShippingAddr(form);
    setPage("payment");
  };

  const states = ["Tamil Nadu","Maharashtra","Karnataka","Delhi","Kerala","Gujarat","Rajasthan","West Bengal","Andhra Pradesh","Telangana","Uttar Pradesh","Punjab","Haryana","Others"];

  return (
    <PageWrap title="Shipping Address" sub="Where should we send your order?">
      <div style={{ maxWidth: 560, margin: "0 auto" }}>
        <div style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 16, padding: "28px 28px 24px", fontFamily: sansFont }}>
          <Row2>
            <Field label="Full Name *" value={form.name} onChange={v => setForm({ ...form, name: v })} placeholder="Your name" />
            <Field label="Phone *" value={form.phone} onChange={v => setForm({ ...form, phone: v })} placeholder="Mobile number" type="tel" />
          </Row2>
          <Field label="Address Line 1 *" value={form.line1} onChange={v => setForm({ ...form, line1: v })} placeholder="House/Flat No., Street" />
          <Field label="Address Line 2" value={form.line2} onChange={v => setForm({ ...form, line2: v })} placeholder="Landmark, Area (optional)" />
          <Row2>
            <Field label="City *" value={form.city} onChange={v => setForm({ ...form, city: v })} placeholder="City" />
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: G.ink, marginBottom: 5, textTransform: "uppercase", letterSpacing: .8 }}>State *</label>
              <select value={form.state} onChange={e => setForm({ ...form, state: e.target.value })} style={{
                width: "100%", padding: "10px 14px", borderRadius: 8,
                border: `1px solid ${G.border}`, background: G.bg,
                fontFamily: sansFont, fontSize: 14, color: G.ink, outline: "none",
              }}>
                <option value="">Select state</option>
                {states.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
          </Row2>
          <Row2>
            <Field label="PIN Code *" value={form.pin} onChange={v => setForm({ ...form, pin: v })} placeholder="6-digit PIN" type="number" />
            <Field label="Country" value={form.country} onChange={v => setForm({ ...form, country: v })} placeholder="Country" />
          </Row2>

          {err && <p style={{ color: G.accent, fontSize: 12, marginBottom: 12 }}>⚠ {err}</p>}

          <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
            <button onClick={() => setPage("cart")} style={{ ...smallBtn(G.border, G.ink), flex: 1, padding: "12px 0" }}>← Back</button>
            <button onClick={proceed} style={{ ...primaryBtn, flex: 2, marginTop: 0 }}>Continue to Payment →</button>
          </div>
        </div>

        {/* Delivery note */}
        <div style={{ marginTop: 20, background: "#fff8e1", border: `1px solid #ffe082`, borderRadius: 12, padding: "14px 18px", fontFamily: sansFont }}>
          <p style={{ fontSize: 13, color: "#795548" }}>
            📦 <strong>Delivery Timeline:</strong> Pencil art: 5–7 days | Tassels: 3–5 days | Keychains: 2–4 days after order confirmation.
          </p>
        </div>
      </div>
    </PageWrap>
  );
}

function Row2({ children }) {
  return <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>{children}</div>;
}

// ── PAYMENT PAGE ─────────────────────────────────────────────────
function PaymentPage({ cart, setCart, setPage, shippingAddr, setToast, setPage: _sp }) {
  const [mode, setMode] = useState("upi");
  const [upi, setUpi] = useState("");
  const [card, setCard] = useState({ num: "", name: "", exp: "", cvv: "" });
  const [cod, setCod] = useState(false);
  const [placing, setPlacing] = useState(false);
  const [done, setDone] = useState(false);

  const total = cart.reduce((a, c) => a + c.price * c.qty, 0);
  const shipping = total > 999 ? 0 : 60;
  const grand = total + shipping;

  const placeOrder = () => {
    setPlacing(true);
    setTimeout(() => {
      setPlacing(false);
      setDone(true);
      setCart([]);
    }, 2000);
  };

  if (done) return (
    <div style={{ minHeight: "70vh", display: "flex", alignItems: "center", justifyContent: "center", background: G.bg }}>
      <div style={{ textAlign: "center", fontFamily: sansFont, padding: 40 }}>
        <div style={{ fontSize: 72, marginBottom: 16 }}>🎉</div>
        <h2 style={{ fontFamily: font, fontSize: 32, color: G.ink, marginBottom: 8 }}>Order Placed!</h2>
        <p style={{ color: G.muted, fontSize: 15, marginBottom: 6 }}>
          Thank you for your purchase. Your handcrafted item is being prepared with love.
        </p>
        <p style={{ color: G.muted, fontSize: 13, marginBottom: 28 }}>
          A confirmation will be sent to your registered email.
        </p>
        <div style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 12, padding: "16px 24px", display: "inline-block", marginBottom: 28, textAlign: "left" }}>
          <p style={{ fontSize: 13, color: G.muted, marginBottom: 4 }}>Delivering to:</p>
          <p style={{ fontWeight: 600, color: G.ink }}>{shippingAddr?.name}</p>
          <p style={{ fontSize: 13, color: G.muted }}>{shippingAddr?.line1}, {shippingAddr?.city}, {shippingAddr?.state} – {shippingAddr?.pin}</p>
        </div>
        <br />
        <button onClick={() => setPage("shop")} style={{ ...primaryBtn, width: "auto", padding: "12px 32px" }}>
          Continue Shopping →
        </button>
      </div>
    </div>
  );

  const modes = [
    { id: "upi", label: "UPI / GPay / PhonePe", icon: "📱" },
    { id: "card", label: "Credit / Debit Card", icon: "💳" },
    { id: "netbanking", label: "Net Banking", icon: "🏦" },
    { id: "cod", label: "Cash on Delivery", icon: "💰" },
  ];

  return (
    <PageWrap title="Payment" sub="Choose your payment method">
      <div style={{ display: "grid", gridTemplateColumns: "1fr min(340px,100%)", gap: 28, alignItems: "start", maxWidth: 900, margin: "0 auto" }}>
        {/* Payment methods */}
        <div style={{ fontFamily: sansFont }}>
          {modes.map(m => (
            <div key={m.id} onClick={() => setMode(m.id)} style={{
              background: G.card, border: `2px solid ${mode === m.id ? G.accent : G.border}`,
              borderRadius: 14, padding: "16px 20px", marginBottom: 12, cursor: "pointer",
              transition: "all .2s",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontSize: 22 }}>{m.icon}</span>
                <span style={{ fontWeight: 600, color: G.ink }}>{m.label}</span>
                <span style={{ marginLeft: "auto", color: mode === m.id ? G.accent : G.border, fontSize: 20 }}>
                  {mode === m.id ? "●" : "○"}
                </span>
              </div>

              {/* Inline fields */}
              {mode === "upi" && m.id === "upi" && (
                <div style={{ marginTop: 14 }}>
                  <input
                    value={upi} onChange={e => setUpi(e.target.value)}
                    placeholder="yourname@upi"
                    style={{ width: "100%", padding: "10px 14px", borderRadius: 8, border: `1px solid ${G.border}`, fontFamily: sansFont, fontSize: 14, outline: "none", boxSizing: "border-box" }}
                  />
                  <p style={{ fontSize: 11, color: G.muted, marginTop: 6 }}>Supported: GPay, PhonePe, Paytm, BHIM</p>
                </div>
              )}
              {mode === "card" && m.id === "card" && (
                <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 10 }}>
                  <input placeholder="Card Number" value={card.num} onChange={e => setCard({ ...card, num: e.target.value })} maxLength={19}
                    style={cardInput} />
                  <input placeholder="Cardholder Name" value={card.name} onChange={e => setCard({ ...card, name: e.target.value })}
                    style={cardInput} />
                  <div style={{ display: "flex", gap: 10 }}>
                    <input placeholder="MM/YY" value={card.exp} onChange={e => setCard({ ...card, exp: e.target.value })} maxLength={5}
                      style={{ ...cardInput, flex: 1 }} />
                    <input placeholder="CVV" value={card.cvv} onChange={e => setCard({ ...card, cvv: e.target.value })} maxLength={3} type="password"
                      style={{ ...cardInput, flex: 1 }} />
                  </div>
                </div>
              )}
              {mode === "netbanking" && m.id === "netbanking" && (
                <div style={{ marginTop: 14 }}>
                  <select style={{ ...cardInput, width: "100%" }}>
                    <option>Select your bank</option>
                    {["SBI", "HDFC Bank", "ICICI Bank", "Axis Bank", "Kotak", "PNB", "BOB", "Canara Bank"].map(b => <option key={b}>{b}</option>)}
                  </select>
                </div>
              )}
              {mode === "cod" && m.id === "cod" && (
                <p style={{ marginTop: 10, fontSize: 13, color: G.muted }}>
                  Pay ₹{grand} in cash when your order arrives. ₹20 COD fee may apply.
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Summary */}
        <div style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 16, padding: 24, fontFamily: sansFont, position: "sticky", top: 80 }}>
          <h3 style={{ fontFamily: font, fontSize: 20, color: G.ink, marginBottom: 16 }}>Bill Summary</h3>
          {cart.map(item => (
            <div key={item.id} style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 13 }}>
              <span style={{ color: G.muted }}>{item.name} × {item.qty}</span>
              <span style={{ fontWeight: 500 }}>₹{item.price * item.qty}</span>
            </div>
          ))}
          <div style={{ borderTop: `1px solid ${G.border}`, paddingTop: 12, marginTop: 8 }}>
            <SummaryRow label="Subtotal" val={`₹${total}`} />
            <SummaryRow label="Shipping" val={shipping === 0 ? "Free" : `₹${shipping}`} />
            <div style={{ borderTop: `1px dashed ${G.border}`, paddingTop: 10, marginTop: 8 }}>
              <SummaryRow label="Grand Total" val={`₹${grand}`} bold />
            </div>
          </div>

          <button
            onClick={placeOrder}
            disabled={placing}
            style={{ ...primaryBtn, marginTop: 16, opacity: placing ? .7 : 1 }}
          >
            {placing ? "Placing Order…" : `Pay ₹${grand} & Order →`}
          </button>

          <p style={{ textAlign: "center", fontSize: 11, color: G.muted, marginTop: 10 }}>
            🔒 256-bit SSL encrypted checkout
          </p>

          {/* Address recap */}
          {shippingAddr && (
            <div style={{ background: G.bg, borderRadius: 10, padding: "12px 14px", marginTop: 14, fontSize: 12, color: G.muted }}>
              <p style={{ fontWeight: 600, color: G.ink, marginBottom: 2 }}>Delivering to:</p>
              <p>{shippingAddr.name}</p>
              <p>{shippingAddr.line1}{shippingAddr.line2 ? ", " + shippingAddr.line2 : ""}</p>
              <p>{shippingAddr.city}, {shippingAddr.state} – {shippingAddr.pin}</p>
              <span onClick={() => setPage("shipping")} style={{ color: G.accent, cursor: "pointer", fontWeight: 600 }}>Change</span>
            </div>
          )}
        </div>
      </div>
    </PageWrap>
  );
}

const cardInput = {
  padding: "10px 14px", borderRadius: 8, border: `1px solid ${G.border}`,
  fontFamily: sansFont, fontSize: 14, outline: "none", background: G.bg,
};

// ── EMPTY STATE ──────────────────────────────────────────────────
function EmptyState({ icon, msg, sub }) {
  return (
    <div style={{ minHeight: "60vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: sansFont, color: G.muted }}>
      <div style={{ fontSize: 56, marginBottom: 16 }}>{icon}</div>
      <h3 style={{ fontFamily: font, fontSize: 24, color: G.ink, marginBottom: 6 }}>{msg}</h3>
      <p style={{ fontSize: 14 }}>{sub}</p>
    </div>
  );
}

// ── PAGE WRAPPER ─────────────────────────────────────────────────
function PageWrap({ title, sub, children }) {
  return (
    <div style={{ background: G.bg, minHeight: "100vh", padding: "32px 20px 60px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <h2 style={{ fontFamily: font, fontSize: 32, color: G.ink, marginBottom: 4 }}>{title}</h2>
        <p style={{ fontFamily: sansFont, color: G.muted, fontSize: 14, marginBottom: 28 }}>{sub}</p>
        {children}
      </div>
    </div>
  );
}

// ── HELPERS ──────────────────────────────────────────────────────
function smallBtn(bg, color = "#fff") {
  return {
    background: bg, color, border: "none", borderRadius: 8, padding: "8px 14px",
    fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: sansFont,
  };
}

// ── TOAST ────────────────────────────────────────────────────────
function Toast({ msg }) {
  if (!msg) return null;
  return (
    <div style={{
      position: "fixed", bottom: 28, left: "50%", transform: "translateX(-50%)",
      background: G.ink, color: "#fff", padding: "12px 24px", borderRadius: 30,
      fontFamily: sansFont, fontSize: 14, boxShadow: "0 8px 24px rgba(0,0,0,.2)",
      zIndex: 9999, whiteSpace: "nowrap", pointerEvents: "none",
    }}>{msg}</div>
  );
}

// ── FOOTER ───────────────────────────────────────────────────────
function Footer() {
  return (
    <footer style={{ background: G.ink, color: "rgba(255,255,255,.6)", fontFamily: sansFont, fontSize: 12, textAlign: "center", padding: "20px 24px" }}>
      <p>© 2025 <strong style={{ color: "#fff" }}>HariArts</strong> — Handcrafted with ❤️ | Custom orders: DM on Instagram @its_pudhiyapodiyan</p>
    </footer>
  );
}

// ── APP ──────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("shop");
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [toastMsg, setToastMsg] = useState("");
  const [shippingAddr, setShippingAddr] = useState(null);

  return (
    <div style={{ minHeight: "100vh", background: G.bg, fontFamily: sansFont }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,400&family=DM+Sans:wght@400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        button { transition: all .18s; }
        button:hover { filter: brightness(1.08); }
        input, select { transition: border .18s; }
        input:focus, select:focus { border-color: #c0392b !important; }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: #fdf8f2; }
        ::-webkit-scrollbar-thumb { background: #d4a017; border-radius: 10px; }
      `}</style>

      <Navbar page={page} setPage={setPage} cart={cart} wishlist={wishlist} user={user} setUser={setUser} />

      {page === "shop" && <ShopPage cart={cart} setCart={setCart} wishlist={wishlist} setWishlist={setWishlist} setToast={setToastMsg} user={user} setPage={setPage} />}
      {page === "auth" && <AuthPage setUser={setUser} setPage={setPage} />}
      {page === "wishlist" && <WishlistPage wishlist={wishlist} setWishlist={setWishlist} cart={cart} setCart={setCart} setToast={setToastMsg} user={user} setPage={setPage} />}
      {page === "cart" && <CartPage cart={cart} setCart={setCart} setPage={setPage} user={user} />}
      {page === "shipping" && <ShippingPage setPage={setPage} user={user} shippingAddr={shippingAddr} setShippingAddr={setShippingAddr} />}
      {page === "payment" && <PaymentPage cart={cart} setCart={setCart} setPage={setPage} shippingAddr={shippingAddr} setToast={setToastMsg} />}

      <Footer />
      <Toast msg={toastMsg} />
    </div>
  );
}
