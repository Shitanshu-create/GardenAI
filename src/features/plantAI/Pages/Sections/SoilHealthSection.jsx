import React, { useState } from "react";

const soilTypes = [
  {
    id: 1, icon: "🟤", label: "Clay Soil",
    color: "#6d4c41", bg: "#efebe9", border: "#bcaaa4",
    traits: ["Holds water well", "Rich in nutrients", "Heavy & compacts easily", "Slow to warm in spring"],
    fix: "Add coarse sand, grit, and compost. Raised beds work great. Never work when wet.",
    plants: ["Roses", "Asters", "Dahlias", "Willows"],
  },
  {
    id: 2, icon: "🟡", label: "Sandy Soil",
    color: "#f57f17", bg: "#fff8e1", border: "#ffe082",
    traits: ["Drains very fast", "Low nutrient retention", "Lightweight & easy to work", "Warms quickly in spring"],
    fix: "Add lots of organic matter (compost, manure) annually. Mulch heavily to retain moisture.",
    plants: ["Lavender", "Rosemary", "Succulents", "Carrots"],
  },
  {
    id: 3, icon: "🌿", label: "Loamy Soil",
    color: "#2e7d32", bg: "#e8f5e9", border: "#a5d6a7",
    traits: ["Ideal balance of sand, silt & clay", "Retains moisture and drains well", "Easy to work", "Nutrient rich"],
    fix: "The gold standard! Maintain it yearly with 1–2 inches of compost to keep it productive.",
    plants: ["Most vegetables", "Flowers", "Fruits", "Trees"],
  },
  {
    id: 4, icon: "⚫", label: "Silty Soil",
    color: "#455a64", bg: "#eceff1", border: "#b0bec5",
    traits: ["Smooth texture, holds moisture", "Moderate fertility", "Prone to compaction & runoff", "Great for most plants when not compacted"],
    fix: "Minimize foot traffic. Add coarse organic matter to improve structure and aeration.",
    plants: ["Shrubs", "Climbers", "Grasses", "Wetland plants"],
  },
];

const phGuide = [
  { range: "< 5.5", label: "Very Acidic", color: "#c62828", bg: "#ffebee", crops: "Blueberries, Azaleas", fix: "Add lime to raise pH" },
  { range: "5.5 – 6.5", label: "Slightly Acidic", color: "#ef6c00", bg: "#fff8e1", crops: "Potatoes, Strawberries, Tomatoes", fix: "Ideal for most vegetables" },
  { range: "6.5 – 7.0", label: "Neutral (Ideal)", color: "#2e7d32", bg: "#e8f5e9", crops: "Most vegetables & flowers", fix: "✅ Perfect — maintain with compost!" },
  { range: "7.0 – 7.5", label: "Slightly Alkaline", color: "#1565c0", bg: "#e3f2fd", crops: "Lavender, Asparagus, Beet", fix: "Add sulfur or acidic fertilizer" },
  { range: "> 7.5", label: "Very Alkaline", color: "#6a1b9a", bg: "#f3e5f5", crops: "Lilac, Clematis", fix: "Add sulfur, peat moss, or acidic compost" },
];

const amendments = [
  { icon: "🍂", name: "Compost", benefit: "Improves structure, drainage, and water retention. Adds a full spectrum of nutrients." },
  { icon: "🪱", name: "Worm Castings", benefit: "Premium organic fertilizer. Boosts microbial life and releases nutrients slowly." },
  { icon: "🧪", name: "Lime", benefit: "Raises soil pH (reduces acidity). Also adds calcium and magnesium." },
  { icon: "🌋", name: "Sulfur", benefit: "Lowers soil pH (reduces alkalinity). Works slowly — apply months before planting." },
  { icon: "🪨", name: "Perlite / Sand", benefit: "Improves drainage in heavy clay soils. Prevents waterlogging and root rot." },
  { icon: "🌿", name: "Green Manure", benefit: "Grow mustard or buckwheat then dig it in. Adds nitrogen and organic matter in one step." },
  { icon: "🐓", name: "Aged Manure", benefit: "Rich in nitrogen. Always use aged/composted — fresh manure can burn plant roots." },
  { icon: "🐟", name: "Fish Emulsion", benefit: "Fast-acting liquid fertilizer. Great for leafy greens needing a nitrogen boost mid-season." },
];

const soilTestSteps = [
  "Wait until soil is slightly moist (not wet). Never test immediately after rain.",
  "Dig 4–6 inch holes in 5–8 spots across your garden. This ensures a representative sample.",
  "Mix all samples in a clean bucket. Remove roots, rocks, and large debris.",
  "Let the sample air dry at room temperature for 24 hours before testing.",
  "Use a home test kit (NPK + pH) or send to a university extension lab for full analysis.",
  "Record the results. Compare yearly to track how your amendments are improving the soil.",
];

const SoilHealthSection = () => {
  const [openCards, setOpenCards] = useState([]);

  const toggleCard = (id) => {
    setOpenCards((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const isOpen = (id) => openCards.includes(id);

  return (
    <div className="farming-content-section" style={{ animation: "fadeSlideUp 0.4s ease-out" }}>

      {/* Header */}
      <div className="compost-header">
        <div className="compost-header-icon" style={{ background: "#8d6e63" }}>
          <span>🌱</span>
        </div>
        <div>
          <h2>Soil Health & Fertility</h2>
          <p>Healthy soil is the foundation of a thriving garden. Learn how to test, amend, and maintain the perfect environment for your plants' roots.</p>
        </div>
      </div>

      {/* Stats */}
      <div className="compost-stats-row" style={{ marginBottom: "2rem" }}>
        {[
          { icon: "🧪", value: "pH 6.5–7", label: "Ideal for most crops" },
          { icon: "🪱", value: "1 Billion+", label: "Microbes per teaspoon" },
          { icon: "🍂", value: "5% OM", label: "Ideal organic matter" },
          { icon: "💧", value: "Loam", label: "Perfect soil texture" },
          { icon: "✅", value: "Yearly", label: "Test & amend cycle" },
        ].map((s, i) => (
          <div key={i} className="compost-stat-card">
            <div className="stat-icon">{s.icon}</div>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Soil Types */}
      <h3 style={{ color: "#5d4037", marginBottom: "1rem" }}>🌍 Know Your Soil Type</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: "1.2rem", marginBottom: "2rem" }}>
        {soilTypes.map((type) => (
          <div
            key={type.id}
            onClick={() => toggleCard(type.id)}
            style={{
              background: type.bg,
              border: `2px solid ${isOpen(type.id) ? type.color : type.border}`,
              borderRadius: "1rem", padding: "1.2rem", cursor: "pointer",
              transition: "transform 0.2s, box-shadow 0.2s",
              transform: isOpen(type.id) ? "translateY(-3px)" : "none",
              boxShadow: isOpen(type.id) ? `0 4px 16px ${type.border}` : "none",
            }}
          >
            <div style={{ fontSize: "2rem", marginBottom: "0.4rem" }}>{type.icon}</div>
            <h4 style={{ color: type.color, margin: "0 0 0.4rem" }}>{type.label}</h4>
            {isOpen(type.id) ? (
              <div style={{ borderTop: `1px solid ${type.border}`, paddingTop: "0.8rem", marginTop: "0.4rem" }}>
                <p style={{ fontSize: "0.75rem", fontWeight: 600, color: type.color, margin: "0 0 0.3rem" }}>Traits:</p>
                <ul style={{ paddingLeft: "1rem", margin: "0 0 0.6rem", fontSize: "0.75rem", color: "#424242" }}>
                  {type.traits.map((t) => <li key={t}>{t}</li>)}
                </ul>
                <p style={{ fontSize: "0.75rem", fontWeight: 600, color: "#2e7d32", margin: "0 0 0.2rem" }}>🔧 Fix:</p>
                <p style={{ fontSize: "0.75rem", color: "#424242", margin: "0 0 0.6rem" }}>{type.fix}</p>
                <p style={{ fontSize: "0.75rem", fontWeight: 600, color: type.color, margin: "0 0 0.3rem" }}>Works for:</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.3rem" }}>
                  {type.plants.map((p) => (
                    <span key={p} style={{ background: "white", border: `1px solid ${type.border}`, borderRadius: "1rem", padding: "0.15rem 0.6rem", fontSize: "0.7rem", color: type.color }}>{p}</span>
                  ))}
                </div>
              </div>
            ) : (
              <p style={{ fontSize: "0.72rem", color: "#9e9e9e", margin: 0 }}>Click to expand ↓</p>
            )}
          </div>
        ))}
      </div>

      {/* pH Guide Table */}
      <h3 style={{ color: "#5d4037", marginBottom: "1rem" }}>🧪 Soil pH Reference Guide</h3>
      <div style={{ overflowX: "auto", marginBottom: "2rem" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.82rem" }}>
          <thead>
            <tr style={{ background: "#efebe9" }}>
              {["pH Range", "Level", "Best Crops", "Action"].map((h) => (
                <th key={h} style={{ padding: "0.8rem", textAlign: "left", color: "#5d4037", borderBottom: "2px solid #bcaaa4" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {phGuide.map((row, i) => (
              <tr key={i} style={{ background: row.bg }}>
                <td style={{ padding: "0.7rem", borderBottom: "1px solid #efebe9", fontWeight: 700, color: row.color }}>{row.range}</td>
                <td style={{ padding: "0.7rem", borderBottom: "1px solid #efebe9", color: row.color, fontWeight: 600 }}>{row.label}</td>
                <td style={{ padding: "0.7rem", borderBottom: "1px solid #efebe9" }}>{row.crops}</td>
                <td style={{ padding: "0.7rem", borderBottom: "1px solid #efebe9", fontStyle: "italic", color: "#555" }}>{row.fix}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Amendments Grid */}
      <h3 style={{ color: "#5d4037", marginBottom: "1rem" }}>🪴 Soil Amendments Explained</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1rem", marginBottom: "2rem" }}>
        {amendments.map((a, i) => (
          <div key={i} style={{ background: "white", border: "1px solid #d7ccc8", borderRadius: "0.8rem", padding: "1rem", boxShadow: "0 2px 6px rgba(0,0,0,0.04)" }}>
            <span style={{ fontSize: "1.4rem" }}>{a.icon}</span>
            <h4 style={{ color: "#4e342e", margin: "0.4rem 0 0.3rem", fontSize: "0.9rem" }}>{a.name}</h4>
            <p style={{ fontSize: "0.8rem", color: "#616161", margin: 0 }}>{a.benefit}</p>
          </div>
        ))}
      </div>

      {/* Soil Testing Steps */}
      <h3 style={{ color: "#5d4037", marginBottom: "1rem" }}>🔬 How to Test Your Soil (Step by Step)</h3>
      <div style={{ background: "#fafafa", border: "1px solid #d7ccc8", borderRadius: "1rem", padding: "1.5rem", marginBottom: "1.5rem" }}>
        <ol style={{ paddingLeft: "1.2rem", margin: 0, color: "#424242", lineHeight: "2" }}>
          {soilTestSteps.map((step, i) => (
            <li key={i} style={{ marginBottom: "0.4rem", fontSize: "0.87rem" }}>{step}</li>
          ))}
        </ol>
      </div>

      {/* Pro Tip */}
      <div className="compost-tip-box" style={{ background: "#eefeeb", borderColor: "#a3d9a5" }}>
        <i className="fas fa-check-circle" style={{ color: "#2b5e3b" }}></i>
        <span style={{ color: "#1a3a20" }}><strong>Pro Tip:</strong> Never work your soil when it's wet! Tilling or digging soaking wet soil destroys its structure and creates compaction that can last for years.</span>
      </div>
    </div>
  );
};

export default SoilHealthSection;
