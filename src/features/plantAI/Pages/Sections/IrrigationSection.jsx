import React, { useState } from "react";

const irrigationMethods = [
  {
    id: 1,
    icon: "💧",
    label: "Drip Irrigation",
    efficiency: "90–95%",
    color: "#0277bd",
    bg: "#e3f2fd",
    border: "#90caf9",
    bestFor: ["Vegetables", "Fruit trees", "Raised beds", "Row crops"],
    pros: ["Delivers water directly to roots", "Reduces weeds (dry surface)", "Prevents leaf diseases", "Highly water efficient"],
    cons: ["Higher upfront cost", "Emitters can clog — needs occasional flushing"],
    tip: "Pair drip lines with a timer and mulch layer. You'll barely need to think about watering again.",
  },
  {
    id: 2,
    icon: "🌊",
    label: "Soaker Hoses",
    efficiency: "80–90%",
    color: "#00695c",
    bg: "#e0f2f1",
    border: "#80cbc4",
    bestFor: ["Dense vegetable rows", "Flower borders", "Garden beds"],
    pros: ["Inexpensive and easy to set up", "Great for long rows", "Works under mulch", "Consistent moisture along the line"],
    cons: ["Less precise than drip", "Pressure inconsistency over long distances"],
    tip: "Place soaker hoses under 2–3 inches of mulch to cut evaporation by up to 70%.",
  },
  {
    id: 3,
    icon: "🌧️",
    label: "Overhead Sprinklers",
    efficiency: "60–75%",
    color: "#5e35b1",
    bg: "#ede7f6",
    border: "#ce93d8",
    bestFor: ["Lawns", "Large farm fields", "Seed germination", "Frost protection"],
    pros: ["Covers large areas quickly", "Good for germinating seeds", "Can simulate rain for crops needing foliar moisture"],
    cons: ["High evaporation, especially midday", "Can promote fungal leaf diseases", "Wastes water on paths/non-plant areas"],
    tip: "Always run overhead sprinklers in the early morning (5–9 AM). Leaves dry out before evening, preventing disease.",
  },
  {
    id: 4,
    icon: "🪣",
    label: "Flood / Furrow",
    efficiency: "50–60%",
    color: "#e65100",
    bg: "#fff8e1",
    border: "#ffcc80",
    bestFor: ["Field crops", "Rice paddies", "Traditional farming"],
    pros: ["No electricity or equipment needed", "Works well for water-loving crops", "Low maintenance"],
    cons: ["Very water intensive", "Risk of soil compaction and erosion", "Uneven water distribution"],
    tip: "Build small earthen ridges (furrows) between rows to guide water. Avoid flooding the root zone excessively.",
  },
];

const wateringSchedule = [
  { crop: "🍅 Tomatoes", freq: "Every 2–3 days", amount: "Deeply (2 inches/wk)", notes: "Inconsistent watering causes blossom-end rot" },
  { crop: "🥕 Carrots", freq: "Every 3–4 days", amount: "Moderate", notes: "Dry spells cause forking and cracking" },
  { crop: "🥬 Lettuce", freq: "Every 1–2 days", amount: "Light & frequent", notes: "Shallow roots dry out quickly" },
  { crop: "🌽 Corn", freq: "Every 3–4 days", amount: "Deep (1–1.5 inch/wk)", notes: "Critical during tasseling and ear fill" },
  { crop: "🫑 Peppers", freq: "Every 2–3 days", amount: "Moderate (1 inch/wk)", notes: "Stress during flowering causes blossom drop" },
  { crop: "🥒 Cucumbers", freq: "Every 1–2 days", amount: "Heavy", notes: "Lack of water causes bitter fruits" },
  { crop: "🌿 Herbs", freq: "Every 3–5 days", amount: "Light", notes: "Most herbs prefer to dry out slightly between waterings" },
  { crop: "🍓 Strawberries", freq: "Every 2–3 days", amount: "Moderate", notes: "Keep crowns dry to avoid crown rot" },
];

const tips = [
  { icon: "⏰", title: "Water in the Morning", desc: "The ideal time is 5–9 AM. Water soaks into the root zone before the sun evaporates it, and leaves dry before nightfall, reducing fungal risk." },
  { icon: "🥕", title: "Water Deep, Not Often", desc: "Deep watering (6–8 inches) pushes roots downward, creating drought-resistant plants. Shallow watering keeps roots near the hot, dry surface." },
  { icon: "🌿", title: "Mulch to Conserve", desc: "A 2–3 inch mulch layer (straw, wood chips, or leaves) reduces soil evaporation by up to 70% and keeps roots cool during summer heat." },
  { icon: "🌧️", title: "Collect Rainwater", desc: "Install a rain barrel under your downspout. Rainwater is naturally pH-balanced, free of chlorine, and plants love it." },
  { icon: "🧑‍🔬", title: "Finger-Test Before Watering", desc: "Stick your finger 2 inches into the soil. If it's still moist, wait. Overwatering is as damaging as underwatering." },
  { icon: "📊", title: "Use a Moisture Meter", desc: "A $10 soil moisture meter takes guesswork out entirely. Perfect for beginners and containers which dry unpredictably." },
];

const IrrigationSection = () => {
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
        <div className="compost-header-icon" style={{ background: "#1e88e5" }}>
          <span>💧</span>
        </div>
        <div>
          <h2>Irrigation & Water Management</h2>
          <p>Efficient watering is crucial for plant health and conserving resources. Deliver water directly to the roots where it's needed most.</p>
        </div>
      </div>

      {/* Stats */}
      <div className="compost-stats-row" style={{ marginBottom: "2rem" }}>
        {[
          { icon: "🚿", value: "95%", label: "Drip efficiency" },
          { icon: "⏰", value: "5–9 AM", label: "Best watering time" },
          { icon: "🌿", value: "70%", label: "Evaporation saved w/ mulch" },
          { icon: "🌧️", value: "Free", label: "Rainwater collection" },
          { icon: "💪", value: "2× Deeper", label: "Roots from deep watering" },
        ].map((s, i) => (
          <div key={i} className="compost-stat-card">
            <div className="stat-icon">{s.icon}</div>
            <div className="stat-value" style={{ color: "#1976d2" }}>{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Irrigation Methods */}
      <h3 style={{ color: "#1565c0", marginBottom: "1rem" }}>Irrigation Systems Compared</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1.2rem", marginBottom: "2rem" }}>
        {irrigationMethods.map((method) => (
          <div
            key={method.id}
            onClick={() => toggleCard(method.id)}
            style={{
              background: method.bg,
              border: `2px solid ${isOpen(method.id) ? method.color : method.border}`,
              borderRadius: "1rem",
              padding: "1.2rem",
              cursor: "pointer",
              transition: "transform 0.2s, box-shadow 0.2s",
              boxShadow: isOpen(method.id) ? `0 4px 16px ${method.border}` : "none",
              transform: isOpen(method.id) ? "translateY(-3px)" : "none",
            }}
          >
            <div style={{ fontSize: "2rem", marginBottom: "0.4rem" }}>{method.icon}</div>
            <h4 style={{ color: method.color, margin: "0 0 0.2rem" }}>{method.label}</h4>
            <p style={{ fontSize: "0.72rem", color: "#616161", margin: "0 0 0.4rem" }}>
              <strong>Efficiency:</strong> {method.efficiency}
            </p>
            {isOpen(method.id) && (
              <div style={{ marginTop: "0.8rem", borderTop: `1px solid ${method.border}`, paddingTop: "0.8rem" }}>
                <p style={{ fontSize: "0.78rem", fontWeight: 600, color: method.color, marginBottom: "0.3rem" }}>Best For:</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.3rem", marginBottom: "0.8rem" }}>
                  {method.bestFor.map((b) => (
                    <span key={b} style={{ background: "white", border: `1px solid ${method.border}`, borderRadius: "1rem", padding: "0.15rem 0.6rem", fontSize: "0.7rem", color: method.color }}>{b}</span>
                  ))}
                </div>
                <p style={{ fontSize: "0.75rem", fontWeight: 600, color: "#2e7d32", marginBottom: "0.2rem" }}>✅ Pros:</p>
                <ul style={{ paddingLeft: "1rem", margin: "0 0 0.6rem", fontSize: "0.75rem", color: "#424242" }}>
                  {method.pros.map((p) => <li key={p}>{p}</li>)}
                </ul>
                <p style={{ fontSize: "0.75rem", fontWeight: 600, color: "#c62828", marginBottom: "0.2rem" }}>⚠️ Cons:</p>
                <ul style={{ paddingLeft: "1rem", margin: "0 0 0.6rem", fontSize: "0.75rem", color: "#424242" }}>
                  {method.cons.map((c) => <li key={c}>{c}</li>)}
                </ul>
                <p style={{ fontSize: "0.75rem", color: "#424242", fontStyle: "italic" }}>💡 {method.tip}</p>
              </div>
            )}
            {!isOpen(method.id) && (
              <p style={{ fontSize: "0.72rem", color: "#9e9e9e", margin: 0 }}>Click to compare ↓</p>
            )}
          </div>
        ))}
      </div>

      {/* Watering Schedule Table */}
      <h3 style={{ color: "#1565c0", marginBottom: "1rem" }}>📋 Watering Schedule by Crop</h3>
      <div style={{ overflowX: "auto", marginBottom: "2rem" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.82rem" }}>
          <thead>
            <tr style={{ background: "#e3f2fd" }}>
              {["Crop", "Frequency", "Amount", "Important Note"].map((h) => (
                <th key={h} style={{ padding: "0.8rem", textAlign: "left", color: "#1565c0", borderBottom: "2px solid #90caf9" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {wateringSchedule.map((row, i) => (
              <tr key={i} style={{ background: i % 2 === 0 ? "white" : "#f5fbff" }}>
                <td style={{ padding: "0.7rem", borderBottom: "1px solid #e3f2fd", fontWeight: 600 }}>{row.crop}</td>
                <td style={{ padding: "0.7rem", borderBottom: "1px solid #e3f2fd" }}>{row.freq}</td>
                <td style={{ padding: "0.7rem", borderBottom: "1px solid #e3f2fd" }}>{row.amount}</td>
                <td style={{ padding: "0.7rem", borderBottom: "1px solid #e3f2fd", color: "#555", fontStyle: "italic" }}>{row.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Watering Tips Grid */}
      <h3 style={{ color: "#1565c0", marginBottom: "1rem" }}>💡 Water-Saving Tips</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: "1rem", marginBottom: "1.5rem" }}>
        {tips.map((tip, i) => (
          <div key={i} style={{ background: "white", border: "1px solid #bbdefb", borderRadius: "0.8rem", padding: "1rem", boxShadow: "0 2px 6px rgba(0,0,0,0.04)" }}>
            <span style={{ fontSize: "1.5rem" }}>{tip.icon}</span>
            <h4 style={{ color: "#0d47a1", margin: "0.4rem 0 0.3rem", fontSize: "0.9rem" }}>{tip.title}</h4>
            <p style={{ fontSize: "0.8rem", color: "#616161", margin: 0 }}>{tip.desc}</p>
          </div>
        ))}
      </div>

      {/* Pro Tip Banner */}
      <div className="compost-tip-box" style={{ background: "#e3f2fd", borderColor: "#90caf9" }}>
        <i className="fas fa-info-circle" style={{ color: "#1976d2" }}></i>
        <span style={{ color: "#0d47a1" }}><strong>Golden Rule:</strong> Water deeply and infrequently. 1–2 inches of water per week, delivered to the root level, is better than small daily sprinkles that never penetrate beyond the top inch.</span>
      </div>
    </div>
  );
};

export default IrrigationSection;
