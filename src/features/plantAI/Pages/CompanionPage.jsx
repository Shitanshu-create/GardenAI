import { useState } from "react";
import companionData from "../data/companionData";

const CompanionPage = () => {
  const [selectedPlant, setSelectedPlant] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredPlants = companionData.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const active = selectedPlant ? companionData.find((p) => p.name === selectedPlant) : null;

  return (
    <div style={{ padding: "1.5rem 0 3rem" }}>
      <div className="companion-hero">
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <span style={{ fontSize: "2.5rem" }}>🤝</span>
            <div>
              <h1>Companion Planting Guide</h1>
              <p>Discover which plants thrive together — and which to keep apart</p>
            </div>
          </div>
        </div>
      </div>

      <div style={{ marginBottom: "2rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.8rem", marginBottom: "1.5rem" }}>
          <i className="fas fa-search" style={{ color: "#6b8c5c" }}></i>
          <input type="text" className="input-field-custom" placeholder="Search plants…"
            value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
            style={{ maxWidth: "320px" }} />
        </div>

        <div className="companion-plant-grid">
          {filteredPlants.map((plant) => (
            <div key={plant.name}
              className={`companion-plant-chip${selectedPlant === plant.name ? " active" : ""}`}
              onClick={() => setSelectedPlant(selectedPlant === plant.name ? null : plant.name)}>
              <img src={plant.image} alt={plant.name}
                onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
                style={{ width: "40px", height: "40px", borderRadius: "50%", objectFit: "cover" }} />
              <span style={{ width: "40px", height: "40px", borderRadius: "50%", background: "#e8f5e9", display: "none", alignItems: "center", justifyContent: "center", fontSize: "1.3rem", flexShrink: 0 }}>{plant.emoji}</span>
              <span style={{ fontWeight: 600, fontSize: "0.85rem", color: selectedPlant === plant.name ? "white" : "#1e2f23" }}>
                {plant.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {!active && (
        <div style={{ textAlign: "center", padding: "3rem", color: "#6b8c5c" }}>
          <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🌿</div>
          <h3 style={{ color: "#2b5e3b", marginBottom: "0.5rem" }}>Select a Plant Above</h3>
          <p>Click any plant to see its best companions and plants to avoid.</p>
        </div>
      )}

      {active && (
        <div className="companion-detail-section">
          <div className="companion-detail-header">
            <img src={active.image} alt={active.name}
              onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
              style={{ width: "70px", height: "70px", borderRadius: "1.2rem", objectFit: "cover" }} />
            <span style={{ width: "70px", height: "70px", borderRadius: "1.2rem", background: "#e8f5e9", display: "none", alignItems: "center", justifyContent: "center", fontSize: "2.5rem", flexShrink: 0 }}>{active.emoji}</span>
            <div>
              <h2 style={{ fontSize: "1.8rem", fontWeight: 700, color: "#1e2f23" }}>{active.name}</h2>
              <p style={{ color: "#5a7345" }}>Companion planting relationships</p>
            </div>
          </div>

          <div className="companion-columns">
            <div className="companion-col friends">
              <div className="companion-col-header friends">
                <i className="fas fa-heart"></i>
                <span>Best Friends ({active.companions.length})</span>
              </div>
              {active.companions.map((c, i) => (
                <div key={i} className="companion-row friends">
                  <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                    <div className="companion-dot friends"></div>
                    <span style={{ fontWeight: 600, color: "#1e2f23" }}>{c.name}</span>
                  </div>
                  <p style={{ fontSize: "0.8rem", color: "#5a7345", marginTop: "0.2rem", paddingLeft: "1.3rem" }}>{c.reason}</p>
                </div>
              ))}
            </div>

            <div className="companion-col enemies">
              <div className="companion-col-header enemies">
                <i className="fas fa-ban"></i>
                <span>Keep Apart ({active.enemies.length})</span>
              </div>
              {active.enemies.length === 0 ? (
                <div style={{ padding: "1rem", textAlign: "center", color: "#6b8c5c", fontSize: "0.85rem" }}>
                  <i className="fas fa-check-circle" style={{ marginRight: "0.3rem" }}></i>
                  No known enemies — this plant is a universal companion!
                </div>
              ) : (
                active.enemies.map((e, i) => (
                  <div key={i} className="companion-row enemies">
                    <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                      <div className="companion-dot enemies"></div>
                      <span style={{ fontWeight: 600, color: "#1e2f23" }}>{e.name}</span>
                    </div>
                    <p style={{ fontSize: "0.8rem", color: "#8b4a4a", marginTop: "0.2rem", paddingLeft: "1.3rem" }}>{e.reason}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CompanionPage;
