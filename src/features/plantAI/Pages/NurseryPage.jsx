import { useState } from "react";

const nurseryPlants = [
  { id: 1,  name: "Monstera Deliciosa",  emoji: "🌿", category: "Indoor",    price: 349, originalPrice: 499,  tag: "Bestseller",    size: "Medium", pot: "Ceramic",    stock: 12, rating: 4.8, reviews: 124, care: "Easy",     badge: "hot"  },
  { id: 2,  name: "Snake Plant",         emoji: "🪴", category: "Indoor",    price: 199, originalPrice: 199,  tag: "Air Purifier",  size: "Small",  pot: "Nursery",    stock: 28, rating: 4.9, reviews: 210, care: "Easy",     badge: "top"  },
  { id: 3,  name: "Peace Lily",          emoji: "🌸", category: "Indoor",    price: 279, originalPrice: 350,  tag: "Low Light",     size: "Medium", pot: "Ceramic",    stock: 9,  rating: 4.7, reviews: 87,  care: "Easy",     badge: "sale" },
  { id: 4,  name: "Fiddle Leaf Fig",     emoji: "🌳", category: "Indoor",    price: 699, originalPrice: 899,  tag: "Statement",     size: "Large",  pot: "Terracotta", stock: 4,  rating: 4.6, reviews: 53,  care: "Moderate", badge: "sale" },
  { id: 5,  name: "Bougainvillea",       emoji: "🌺", category: "Outdoor",   price: 299, originalPrice: 299,  tag: "Flowering",     size: "Medium", pot: "Nursery",    stock: 15, rating: 4.8, reviews: 96,  care: "Easy",     badge: null   },
  { id: 6,  name: "Tulsi (Holy Basil)",  emoji: "🌱", category: "Herb",      price: 79,  originalPrice: 79,   tag: "Medicinal",     size: "Small",  pot: "Nursery",    stock: 40, rating: 4.9, reviews: 310, care: "Easy",     badge: "top"  },
  { id: 7,  name: "Aloe Vera",           emoji: "🌵", category: "Succulent", price: 149, originalPrice: 199,  tag: "Healing",       size: "Small",  pot: "Terracotta", stock: 22, rating: 4.8, reviews: 178, care: "Easy",     badge: "sale" },
  { id: 8,  name: "Bird of Paradise",    emoji: "🦜", category: "Outdoor",   price: 899, originalPrice: 1099, tag: "Exotic",        size: "Large",  pot: "Ceramic",    stock: 3,  rating: 4.7, reviews: 41,  care: "Moderate", badge: "sale" },
  { id: 9,  name: "Money Plant",         emoji: "💚", category: "Indoor",    price: 129, originalPrice: 129,  tag: "Lucky",         size: "Small",  pot: "Nursery",    stock: 35, rating: 4.9, reviews: 260, care: "Easy",     badge: "top"  },
  { id: 10, name: "Lavender",            emoji: "💜", category: "Herb",      price: 189, originalPrice: 249,  tag: "Fragrant",      size: "Small",  pot: "Terracotta", stock: 17, rating: 4.7, reviews: 93,  care: "Moderate", badge: "sale" },
  { id: 11, name: "Rubber Plant",        emoji: "🌿", category: "Indoor",    price: 399, originalPrice: 499,  tag: "Trendy",        size: "Medium", pot: "Ceramic",    stock: 8,  rating: 4.6, reviews: 67,  care: "Easy",     badge: "hot"  },
  { id: 12, name: "Cactus Mix",          emoji: "🌵", category: "Succulent", price: 99,  originalPrice: 99,   tag: "Drought-Hardy", size: "Small",  pot: "Terracotta", stock: 50, rating: 4.8, reviews: 145, care: "Easy",     badge: null   },
];

const categories  = ["All", "Indoor", "Outdoor", "Herb", "Succulent"];
const sortOptions = ["Popular", "Price: Low to High", "Price: High to Low", "Rating"];
const potOptions  = ["All", "Ceramic", "Terracotta", "Nursery"];
const careOptions = ["All", "Easy", "Moderate"];

const heroBadges = [
  { icon: "🌿", label: "200+ Varieties" },
  { icon: "🚚", label: "Free Delivery" },
  { icon: "💯", label: "Healthy Guarantee" },
];

const NurseryPage = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy]                 = useState("Popular");
  const [potFilter, setPotFilter]           = useState("All");
  const [careFilter, setCareFilter]         = useState("All");
  const [searchQuery, setSearchQuery]       = useState("");
  const [cart, setCart]                     = useState([]);
  const [addedId, setAddedId]               = useState(null);
  const [showCart, setShowCart]             = useState(false);
  const [wishlist, setWishlist]             = useState([]);

  const handleAddToCart = (plant) => {
    setCart((prev) => {
      const exists = prev.find((p) => p.id === plant.id);
      if (exists) return prev.map((p) => p.id === plant.id ? { ...p, qty: p.qty + 1 } : p);
      return [...prev, { ...plant, qty: 1 }];
    });
    setAddedId(plant.id);
    setTimeout(() => setAddedId(null), 1200);
  };

  const toggleWishlist = (id) =>
    setWishlist((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);

  const updateQty = (id, delta) =>
    setCart((prev) => prev.map((c) => c.id === id ? { ...c, qty: Math.max(1, c.qty + delta) } : c));

  const removeFromCart = (id) =>
    setCart((prev) => prev.filter((c) => c.id !== id));

  const totalCartItems = cart.reduce((s, p) => s + p.qty, 0);
  const totalCartValue = cart.reduce((s, p) => s + p.price * p.qty, 0);

  const filtered = nurseryPlants
    .filter((p) => activeCategory === "All" || p.category === activeCategory)
    .filter((p) => potFilter  === "All" || p.pot  === potFilter)
    .filter((p) => careFilter === "All" || p.care === careFilter)
    .filter((p) =>
      !searchQuery ||
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tag.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === "Price: Low to High") return a.price - b.price;
      if (sortBy === "Price: High to Low") return b.price - a.price;
      if (sortBy === "Rating")             return b.rating - a.rating;
      return b.reviews - a.reviews;
    });

  return (
    <div className="nursery-page">

      {/* ── Hero ── */}
      <div className="nursery-hero">
        <div className="nursery-hero-dots" />

        <div className="nursery-hero-text">
          <p className="nursery-hero-eyebrow">🌱 Green Nursery</p>
          <h1 className="nursery-hero-title">
            Fresh Plants,<br />Delivered to You
          </h1>
          <p className="nursery-hero-sub">
            Hand-picked, healthy plants. Free delivery on orders above ₹499.
          </p>
        </div>

        <div className="nursery-hero-badges">
          {heroBadges.map((item) => (
            <div key={item.label} className="nursery-hero-badge-card">
              <span className="nursery-hero-badge-icon">{item.icon}</span>
              <span className="nursery-hero-badge-label">{item.label}</span>
            </div>
          ))}
        </div>

        <button className="nursery-cart-btn" onClick={() => setShowCart(true)}>
          🛒 Cart
          {totalCartItems > 0 && (
            <span className="nursery-cart-count">{totalCartItems}</span>
          )}
        </button>
      </div>

      {/* ── Search + Sort ── */}
      <div className="nursery-search-row">
        <div className="nursery-search-wrap">
          <i className="fas fa-search nursery-search-icon" />
          <input
            className="input-field-custom nursery-search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search plants..."
          />
        </div>
        <select
          className="input-field-custom nursery-sort-select"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          {sortOptions.map((o) => <option key={o}>{o}</option>)}
        </select>
      </div>

      {/* ── Category Pills + Sub-filters ── */}
      <div className="nursery-filter-row">
        <div className="nursery-category-pills">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`nursery-pill${activeCategory === cat ? " nursery-pill--active" : ""}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="nursery-sub-filters">
          <select
            className="input-field-custom nursery-sub-select"
            value={potFilter}
            onChange={(e) => setPotFilter(e.target.value)}
          >
            {potOptions.map((o) => (
              <option key={o} value={o}>{o === "All" ? "Pot: All" : o}</option>
            ))}
          </select>
          <select
            className="input-field-custom nursery-sub-select"
            value={careFilter}
            onChange={(e) => setCareFilter(e.target.value)}
          >
            {careOptions.map((o) => (
              <option key={o} value={o}>{o === "All" ? "Care: All" : o}</option>
            ))}
          </select>
        </div>
      </div>

      {/* ── Results count ── */}
      <p className="nursery-results-count">
        Showing <strong>{filtered.length}</strong> plant{filtered.length !== 1 ? "s" : ""}
      </p>

      {/* ── Plant Grid ── */}
      {filtered.length === 0 ? (
        <div className="nursery-empty">
          <i className="fas fa-leaf nursery-empty-icon" />
          <p>No plants found. Try a different filter 🌿</p>
        </div>
      ) : (
        <div className="nursery-grid">
          {filtered.map((plant) => {
            const inCart   = cart.find((c) => c.id === plant.id);
            const isWished = wishlist.includes(plant.id);
            const discount = plant.originalPrice > plant.price
              ? Math.round(((plant.originalPrice - plant.price) / plant.originalPrice) * 100)
              : 0;

            const addBtnClass = [
              "btn-garden nursery-add-btn",
              addedId === plant.id ? "nursery-add-btn--added"
                : inCart           ? "nursery-add-btn--in-cart"
                : "",
            ].join(" ").trim();

            return (
              <div key={plant.id} className="plant-card nursery-plant-card">

                {plant.badge && (
                  <span className={`nursery-badge nursery-badge--${plant.badge}`}>
                    {plant.badge === "hot"  && "🔥 Hot"}
                    {plant.badge === "top"  && "⭐ Top Rated"}
                    {plant.badge === "sale" && "🏷️ Sale"}
                  </span>
                )}

                <button
                  className="nursery-wishlist-btn"
                  onClick={() => toggleWishlist(plant.id)}
                >
                  {isWished ? "❤️" : "🤍"}
                </button>

                <div className="nursery-plant-emoji-wrap">
                  <span className="nursery-plant-emoji">{plant.emoji}</span>
                </div>

                <div className="nursery-plant-body">
                  <p className="nursery-plant-meta">{plant.category} · {plant.tag}</p>
                  <h3 className="nursery-plant-name">{plant.name}</h3>

                  <div className="nursery-chip-row">
                    <span className="nursery-chip">📦 {plant.size}</span>
                    <span className="nursery-chip">🪴 {plant.pot}</span>
                    <span className="nursery-chip">💧 {plant.care}</span>
                  </div>

                  <div className="nursery-rating-row">
                    <span className="nursery-stars">
                      {"★".repeat(Math.round(plant.rating))}
                      {"☆".repeat(5 - Math.round(plant.rating))}
                    </span>
                    <span className="nursery-rating-text">
                      {plant.rating} ({plant.reviews})
                    </span>
                    {plant.stock < 10 && (
                      <span className="nursery-low-stock">Only {plant.stock} left!</span>
                    )}
                  </div>

                  <div className="nursery-price-row">
                    <div className="nursery-price-group">
                      <span className="nursery-price">₹{plant.price}</span>
                      {discount > 0 && (
                        <>
                          <span className="nursery-original-price">₹{plant.originalPrice}</span>
                          <span className="nursery-discount">-{discount}%</span>
                        </>
                      )}
                    </div>
                    <button className={addBtnClass} onClick={() => handleAddToCart(plant)}>
                      {addedId === plant.id
                        ? "✓ Added!"
                        : inCart
                        ? `In Cart (${inCart.qty})`
                        : "+ Add"}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ── Cart Drawer ── */}
      {showCart && (
        <div className="nursery-overlay" onClick={() => setShowCart(false)}>
          <div className="nursery-drawer" onClick={(e) => e.stopPropagation()}>

            <div className="nursery-drawer-header">
              <div>
                <h2 className="nursery-drawer-title">🛒 Your Cart</h2>
                <p className="nursery-drawer-subtitle">
                  {totalCartItems} item{totalCartItems !== 1 ? "s" : ""}
                </p>
              </div>
              <button className="nursery-drawer-close" onClick={() => setShowCart(false)}>
                ×
              </button>
            </div>

            <div className="nursery-drawer-body">
              {cart.length === 0 ? (
                <div className="nursery-cart-empty">
                  <span className="nursery-cart-empty-icon">🌱</span>
                  <p className="nursery-cart-empty-title">Your cart is empty</p>
                  <p className="nursery-cart-empty-sub">Add some plants to get started!</p>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="nursery-cart-item">
                    <div className="nursery-cart-item-emoji">{item.emoji}</div>
                    <div className="nursery-cart-item-info">
                      <p className="nursery-cart-item-name">{item.name}</p>
                      <p className="nursery-cart-item-price">₹{item.price} × {item.qty}</p>
                    </div>
                    <div className="nursery-cart-qty-controls">
                      <button className="nursery-qty-btn" onClick={() => updateQty(item.id, -1)}>−</button>
                      <span className="nursery-qty-val">{item.qty}</span>
                      <button className="nursery-qty-btn" onClick={() => updateQty(item.id, +1)}>+</button>
                      <button
                        className="nursery-qty-btn nursery-qty-btn--remove"
                        onClick={() => removeFromCart(item.id)}
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="nursery-drawer-footer">
                <div className={`nursery-delivery-banner ${totalCartValue < 499 ? "nursery-delivery-banner--warn" : "nursery-delivery-banner--ok"}`}>
                  {totalCartValue < 499
                    ? `🚚 Add ₹${499 - totalCartValue} more for free delivery!`
                    : "✅ You qualify for free delivery!"}
                </div>
                <div className="nursery-cart-total-row">
                  <span className="nursery-cart-total-label">Total</span>
                  <span className="nursery-cart-total-value">₹{totalCartValue}</span>
                </div>
                <button className="btn-garden nursery-checkout-btn">
                  Proceed to Checkout →
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default NurseryPage;
