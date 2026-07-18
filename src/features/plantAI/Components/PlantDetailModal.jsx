import { useState, useEffect } from "react";
import { getPlantCare } from "../Services/plant.api";

const PlantDetailModal = ({ plant, onClose }) => {
  const [advice, setAdvice] = useState(plant.aiCare || null);
  const [loading, setLoading] = useState(false);

  const fetchAdvice = async () => {
    if (advice && !advice.error) return;
    setLoading(true);
    try {
      const data = await getPlantCare({
        plantName: plant.name || plant.plantName,
        category: plant.category,
      });
      setAdvice(data.plantCare);
    } catch {
      setAdvice({ error: "Could not load AI advice. Please try again." });
    }
    setLoading(false);
  };

  useEffect(() => {
    if (!plant.aiCare) fetchAdvice();
  }, [plant]);

  const waterColor = { "Very low": "#e8f5e9", Low: "#c8e6c9", "Low-moderate": "#dcedc8", Moderate: "#fff9c4", "Moderate-high": "#ffe0b2", High: "#ffccbc" };
  const waterBg = waterColor[plant.water] || "#e8f5e9";

  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)", zIndex: 999, display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem" }}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: "white", borderRadius: "2rem", maxWidth: "760px", width: "100%", maxHeight: "90vh", overflowY: "auto", boxShadow: "0 30px 60px rgba(0,0,0,0.25)" }}>
        <div style={{ position: "relative" }}>
          <img src={plant.image} alt={plant.name || plant.plantName} style={{ width: "100%", height: "240px", objectFit: "cover", borderRadius: "2rem 2rem 0 0" }} />
          <button onClick={onClose} style={{ position: "absolute", top: "1rem", right: "1rem", background: "rgba(0,0,0,0.5)", border: "none", color: "white", borderRadius: "50%", width: "36px", height: "36px", fontSize: "1.1rem", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
          <div style={{ position: "absolute", bottom: "1rem", left: "1.2rem", background: "rgba(43,94,59,0.85)", borderRadius: "40px", padding: "0.3rem 1rem", color: "white", fontSize: "0.78rem", fontWeight: 600 }}>
            {plant.category} · {plant.seasonal}
          </div>
        </div>

        <div style={{ padding: "1.5rem 2rem 2rem" }}>
          <h2 style={{ fontSize: "2rem", fontWeight: 700, color: "#1e2f23", marginBottom: "0.3rem" }}>{plant.name || plant.plantName}</h2>
          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "1.5rem" }}>
            <span style={{ background: "#eef3e4", padding: "0.25rem 0.8rem", borderRadius: "40px", fontSize: "0.78rem", fontWeight: 600, color: "#2b5e3b" }}>{plant.tag}</span>
            <span style={{ background: "#e8f0fb", padding: "0.25rem 0.8rem", borderRadius: "40px", fontSize: "0.78rem", fontWeight: 600, color: "#1a3a6b" }}>Zone {plant.zone}</span>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0.8rem", marginBottom: "1.8rem" }}>
            {[
              { icon: "fa-sun", label: "Sunlight", value: plant.sunlight, bg: "#fffde7", color: "#f57f17" },
              { icon: "fa-tint", label: "Water needs", value: plant.water, bg: waterBg, color: "#2b5e3b" },
              { icon: "fa-thermometer-half", label: "Climate", value: plant.climate, bg: "#fce4ec", color: "#880e4f" },
            ].map((stat) => (
              <div key={stat.label} style={{ background: stat.bg, borderRadius: "1rem", padding: "0.9rem 1rem", textAlign: "center" }}>
                <i className={`fas ${stat.icon}`} style={{ color: stat.color, fontSize: "1.2rem", marginBottom: "0.4rem", display: "block" }}></i>
                <div style={{ fontSize: "0.68rem", color: "#5a7345", fontWeight: 600, marginBottom: "0.2rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>{stat.label}</div>
                <div style={{ fontSize: "0.88rem", fontWeight: 700, color: "#1e2f23" }}>{stat.value}</div>
              </div>
            ))}
          </div>

          <div style={{ background: "linear-gradient(120deg, #f1f8e9, #f9fff4)", borderRadius: "1.4rem", padding: "1.4rem", border: "1px solid #c5e0b0" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "1rem" }}>
              <div style={{ background: "#2b5e3b", borderRadius: "50%", width: "32px", height: "32px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <i className="fas fa-robot" style={{ color: "white", fontSize: "0.85rem" }}></i>
              </div>
              <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#2b5e3b" }}>AI Climate Care Guide</h3>
              <button onClick={fetchAdvice} title="Refresh AI advice" style={{ marginLeft: "auto", background: "none", border: "1px solid #6b8c5c", borderRadius: "40px", padding: "0.2rem 0.7rem", fontSize: "0.75rem", color: "#2b5e3b", cursor: "pointer" }}>
                <i className="fas fa-sync-alt"></i> Refresh
              </button>
            </div>

            {loading && (
              <div style={{ textAlign: "center", padding: "2rem", color: "#6b8c5c" }}>
                <i className="fas fa-spinner fa-spin" style={{ fontSize: "1.5rem", marginBottom: "0.5rem", display: "block" }}></i>
                <p style={{ fontSize: "0.85rem" }}>Generating personalized care guide…</p>
              </div>
            )}

            {!loading && advice && !advice.error && (
              <div style={{ display: "grid", gap: "0.9rem" }}>
                {[
                  { icon: "fa-cloud-sun", label: "Climate & temperature", value: advice.climate, color: "#e65100" },
                  { icon: "fa-tint", label: "Watering schedule", value: advice.watering, color: "#0277bd" },
                  { icon: "fa-layer-group", label: "Soil requirements", value: advice.soil, color: "#5d4037" },
                  { icon: "fa-bug", label: "Pests & diseases", value: advice.pests, color: "#6a1b9a" },
                  { icon: "fa-calendar-check", label: "Harvest / bloom time", value: advice.harvest, color: "#2b5e3b" },
                ].map((item) => (
                  <div key={item.label} style={{ display: "flex", gap: "0.8rem", alignItems: "flex-start" }}>
                    <div style={{ minWidth: "30px", height: "30px", background: "white", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid #d4e8c2", marginTop: "0.1rem" }}>
                      <i className={`fas ${item.icon}`} style={{ color: item.color, fontSize: "0.78rem" }}></i>
                    </div>
                    <div>
                      <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "#5a7345", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "0.15rem" }}>{item.label}</div>
                      <div style={{ fontSize: "0.88rem", color: "#1e2f23", lineHeight: 1.5 }}>{item.value}</div>
                    </div>
                  </div>
                ))}
                {advice.tips && (
                  <div>
                    <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "#5a7345", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "0.5rem" }}>
                      <i className="fas fa-lightbulb" style={{ color: "#f57f17", marginRight: "0.3rem" }}></i> Top growing tips
                    </div>
                    {advice.tips.map((tip, i) => (
                      <div key={i} style={{ display: "flex", gap: "0.6rem", alignItems: "flex-start", marginBottom: "0.4rem" }}>
                        <span style={{ background: "#2b5e3b", color: "white", borderRadius: "50%", width: "18px", height: "18px", fontSize: "0.65rem", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: "0.1rem" }}>{i + 1}</span>
                        <span style={{ fontSize: "0.87rem", color: "#1e2f23", lineHeight: 1.5 }}>{tip}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {!loading && advice?.error && (
              <div style={{ color: "#c62828", fontSize: "0.85rem", padding: "0.5rem" }}>
                <i className="fas fa-exclamation-circle"></i> {advice.error}
              </div>
            )}

            {!loading && !advice && (
              <button onClick={fetchAdvice} className="btn-garden" style={{ width: "100%" }}>
                <i className="fas fa-seedling"></i> Load AI Care Guide
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlantDetailModal;
