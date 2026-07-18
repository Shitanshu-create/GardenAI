import React, { useState } from "react";

const cropGroups = [
  {
    id: 1,
    icon: "🍅",
    label: "Heavy Feeders",
    color: "#e65100",
    bg: "#fff8e1",
    border: "#ffe082",
    crops: ["Tomatoes", "Corn", "Cabbage", "Broccoli", "Brussels Sprouts", "Kale", "Peppers", "Squash", "Eggplant"],
    needs: "High Nitrogen",
    tip: "Plant after legumes — they'll have fixed nitrogen into the soil from the previous year.",
  },
  {
    id: 2,
    icon: "🥕",
    label: "Light Feeders",
    color: "#558b2f",
    bg: "#f1f8e9",
    border: "#aed581",
    crops: ["Carrots", "Beets", "Onions", "Parsnips", "Radishes", "Turnips", "Potatoes", "Garlic"],
    needs: "Moderate Potassium",
    tip: "Plant after heavy feeders. Root crops loosen and aerate the soil naturally.",
  },
  {
    id: 3,
    icon: "🫘",
    label: "Nitrogen Fixers",
    color: "#283593",
    bg: "#e8eaf6",
    border: "#9fa8da",
    crops: ["Peas", "Beans", "Clover", "Lentils", "Soybeans", "Vetch", "Alfalfa", "Chickpeas"],
    needs: "Low – Self-sustaining",
    tip: "Leave roots in soil after harvest — they continue releasing nitrogen even after the plant is gone.",
  },
  {
    id: 4,
    icon: "🥬",
    label: "Leafy Greens",
    color: "#00695c",
    bg: "#e0f2f1",
    border: "#80cbc4",
    crops: ["Lettuce", "Spinach", "Chard", "Arugula", "Endive", "Cress", "Chives", "Herbs"],
    needs: "Low – Quick cycling",
    tip: "Great 'filler' crops. Short growing cycles let you plant them between rotations as soil recovers.",
  },
];

const rotationPlan = [
  { year: "Year 1", bed1: "🍅 Heavy Feeders", bed2: "🫘 Legumes", bed3: "🥕 Root Crops", bed4: "🥬 Leafy Greens" },
  { year: "Year 2", bed1: "🫘 Legumes", bed2: "🥕 Root Crops", bed3: "🥬 Leafy Greens", bed4: "🍅 Heavy Feeders" },
  { year: "Year 3", bed1: "🥕 Root Crops", bed2: "🥬 Leafy Greens", bed3: "🍅 Heavy Feeders", bed4: "🫘 Legumes" },
  { year: "Year 4", bed1: "🥬 Leafy Greens", bed2: "🍅 Heavy Feeders", bed3: "🫘 Legumes", bed4: "🥕 Root Crops" },
];

const soilTips = [
  { icon: "🧪", title: "Test Your Soil", desc: "Perform a soil test every 1–2 years. Knowing your pH and nutrient levels lets you amend only what's needed." },
  { icon: "♻️", title: "Add Organic Matter", desc: "Incorporate compost or well-rotted manure annually. This feeds the soil food web and boosts water retention." },
  { icon: "🌿", title: "Cover Crops", desc: "Never leave soil bare. Between rotations, plant clover, vetch, or winter rye to protect and enrich the soil." },
  { icon: "🚫", title: "Reduce Tillage", desc: "Excessive tilling destroys mycorrhizal fungi networks. Use no-till or minimal-till methods wherever possible." },
  { icon: "🚷", title: "Avoid Compaction", desc: "Design permanent walkways. Walking on planting beds compresses soil, limiting root growth and water penetration." },
  { icon: "🌻", title: "Practice Diversity", desc: "Intercropping and companion planting (e.g., marigolds near brassicas) deter pests and enrich the ecosystem." },
];

const mistakes = [
  { icon: "⚠️", text: "Rotating only by crop name, not by botanical family — nightshades share pest risks (tomato, pepper, eggplant, potato)." },
  { icon: "⚠️", text: "Returning to the same spot in less than 3 years — many soil-borne diseases persist for 2–3 growing seasons." },
  { icon: "⚠️", text: "Skipping legumes — without nitrogen fixers, your soil will slowly become depleted of nitrogen over time." },
  { icon: "⚠️", text: "Ignoring cover crops in winter — bare soil loses nutrients to rain runoff and wind erosion." },
];

const CropRotationSection = () => {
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
        <div className="compost-header-icon" style={{ background: "#ffb300" }}>
          <span>🌾</span>
        </div>
        <div>
          <h2>Crop Rotation</h2>
          <p>Prevent soil depletion, break pest lifecycles, and maximize yields by rotating crop families across a structured 4-year plan.</p>
        </div>
      </div>

      {/* Stats Row */}
      <div className="compost-stats-row" style={{ marginBottom: "2rem" }}>
        {[
          { icon: "📅", value: "4-Year Plan", label: "Recommended Cycle" },
          { icon: "🧬", value: "4 Groups", label: "Crop Families" },
          { icon: "🔬", value: "3+ Years", label: "Pest Lockout Period" },
          { icon: "🌱", value: "30–50%", label: "Yield Boost Potential" },
          { icon: "💪", value: "Natural", label: "Zero Chemicals Needed" },
        ].map((s, i) => (
          <div key={i} className="compost-stat-card">
            <div className="stat-icon">{s.icon}</div>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Crop Group Cards */}
      <h3 style={{ color: "#33691e", marginBottom: "1rem" }}>The 4 Crop Groups</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1.2rem", marginBottom: "2rem" }}>
        {cropGroups.map((group) => (
          <div
            key={group.id}
            onClick={() => toggleCard(group.id)}
            style={{
              background: group.bg,
              border: `2px solid ${isOpen(group.id) ? group.color : group.border}`,
              borderRadius: "1rem",
              padding: "1.2rem",
              cursor: "pointer",
              transition: "transform 0.2s, box-shadow 0.2s",
              boxShadow: isOpen(group.id) ? `0 4px 16px ${group.border}` : "none",
              transform: isOpen(group.id) ? "translateY(-3px)" : "none",
            }}
          >
            <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>{group.icon}</div>
            <h4 style={{ color: group.color, margin: "0 0 0.3rem" }}>{group.id}. {group.label}</h4>
            <p style={{ fontSize: "0.75rem", color: "#616161", margin: "0 0 0.5rem" }}>
              <strong>Nutrient Need:</strong> {group.needs}
            </p>
            {isOpen(group.id) && (
              <div style={{ marginTop: "0.8rem", borderTop: `1px solid ${group.border}`, paddingTop: "0.8rem" }}>
                <p style={{ fontSize: "0.78rem", fontWeight: 600, color: group.color, marginBottom: "0.4rem" }}>Crops:</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.3rem", marginBottom: "0.8rem" }}>
                  {group.crops.map((crop) => (
                    <span key={crop} style={{ background: "white", border: `1px solid ${group.border}`, borderRadius: "1rem", padding: "0.15rem 0.6rem", fontSize: "0.7rem", color: group.color }}>
                      {crop}
                    </span>
                  ))}
                </div>
                <p style={{ fontSize: "0.75rem", color: "#424242", fontStyle: "italic" }}>💡 {group.tip}</p>
              </div>
            )}
            {!isOpen(group.id) && (
              <p style={{ fontSize: "0.72rem", color: "#9e9e9e", margin: 0 }}>Click to expand ↓</p>
            )}
          </div>
        ))}
      </div>

      {/* 4-Year Rotation Table */}
      <h3 style={{ color: "#33691e", marginBottom: "1rem" }}>📅 4-Year Rotation Schedule</h3>
      <div style={{ overflowX: "auto", marginBottom: "2rem" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.85rem" }}>
          <thead>
            <tr style={{ background: "#f9fbe7" }}>
              {["", "Bed 1", "Bed 2", "Bed 3", "Bed 4"].map((h) => (
                <th key={h} style={{ padding: "0.8rem", textAlign: "left", color: "#33691e", borderBottom: "2px solid #c5e1a5" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rotationPlan.map((row, i) => (
              <tr key={i} style={{ background: i % 2 === 0 ? "white" : "#fafff5" }}>
                <td style={{ padding: "0.8rem", fontWeight: 700, color: "#f57f17", borderBottom: "1px solid #e8f5e9" }}>{row.year}</td>
                <td style={{ padding: "0.8rem", borderBottom: "1px solid #e8f5e9" }}>{row.bed1}</td>
                <td style={{ padding: "0.8rem", borderBottom: "1px solid #e8f5e9" }}>{row.bed2}</td>
                <td style={{ padding: "0.8rem", borderBottom: "1px solid #e8f5e9" }}>{row.bed3}</td>
                <td style={{ padding: "0.8rem", borderBottom: "1px solid #e8f5e9" }}>{row.bed4}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Soil Health Tips */}
      <h3 style={{ color: "#33691e", marginBottom: "1rem" }}>🌱 Soil Health Best Practices</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1rem", marginBottom: "2rem" }}>
        {soilTips.map((tip, i) => (
          <div key={i} style={{ background: "white", border: "1px solid #e8f5e9", borderRadius: "0.8rem", padding: "1rem", boxShadow: "0 2px 6px rgba(0,0,0,0.04)" }}>
            <span style={{ fontSize: "1.5rem" }}>{tip.icon}</span>
            <h4 style={{ color: "#2e7d32", margin: "0.4rem 0 0.3rem", fontSize: "0.9rem" }}>{tip.title}</h4>
            <p style={{ fontSize: "0.8rem", color: "#616161", margin: 0 }}>{tip.desc}</p>
          </div>
        ))}
      </div>

      {/* Common Mistakes */}
      <h3 style={{ color: "#c62828", marginBottom: "0.8rem" }}>🚫 Common Crop Rotation Mistakes</h3>
      <div style={{ background: "#fff8f8", border: "1px solid #ffcdd2", borderRadius: "1rem", padding: "1.2rem" }}>
        <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
          {mistakes.map((m, i) => (
            <li key={i} style={{ display: "flex", gap: "0.6rem", marginBottom: i < mistakes.length - 1 ? "0.7rem" : 0, fontSize: "0.85rem", color: "#424242", alignItems: "flex-start" }}>
              <span>{m.icon}</span>
              <span>{m.text}</span>
            </li>
          ))}
        </ul>
      </div>

    </div>
  );
};

export default CropRotationSection;

