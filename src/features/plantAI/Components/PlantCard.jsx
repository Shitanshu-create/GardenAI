const PlantCard = ({ plant, onClick }) => (
  <div className="plant-card" onClick={() => onClick(plant)}>
    <div style={{ position: "relative" }}>
      <img src={plant.image} alt={plant.name}
        style={{ width: "100%", height: "220px", objectFit: "cover", borderBottom: "2px solid #e9efdf" }} />
      <div style={{
        position: "absolute", top: "0.7rem", right: "0.7rem",
        background: "rgba(43,94,59,0.82)", borderRadius: "40px",
        padding: "0.2rem 0.65rem", fontSize: "0.68rem", fontWeight: 600, color: "white",
      }}>
        {plant.climate}
      </div>
    </div>
    <div style={{ padding: "1rem 1.2rem 1.3rem" }}>
      <h3 style={{ fontSize: "1.25rem", fontWeight: 700, color: "#2b5e3b" }}>{plant.name}</h3>
      <div style={{ display: "flex", gap: "0.6rem", margin: "0.6rem 0 0.5rem", fontSize: "0.72rem" }}>
        <span title="Sunlight" style={{ display: "flex", alignItems: "center", gap: "0.25rem", color: "#b45309" }}>
          <i className="fas fa-sun"></i> {plant.sunlight}
        </span>
        <span style={{ color: "#d0d7c7" }}>·</span>
        <span title="Water" style={{ display: "flex", alignItems: "center", gap: "0.25rem", color: "#0369a1" }}>
          <i className="fas fa-tint"></i> {plant.water}
        </span>
      </div>
      <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.5rem", flexWrap: "wrap" }}>
        <span style={{ background: "#eef3e4", padding: "0.25rem 0.75rem", borderRadius: "40px", fontSize: "0.75rem", fontWeight: 500, color: "#3d5a2e" }}>
          {plant.tag}
        </span>
        <span style={{ background: "#f1f3ea", padding: "0.25rem 0.75rem", borderRadius: "40px", fontSize: "0.7rem", fontWeight: 500, color: "#5a7345" }}>
          <i className="fas fa-tag"></i> {plant.category}
        </span>
      </div>
      <div style={{
        marginTop: "0.9rem", background: "#f4f9ef", borderRadius: "0.7rem",
        padding: "0.5rem 0.8rem", display: "flex", alignItems: "center", gap: "0.5rem",
        border: "1px dashed #b8d4a4",
      }}>
        <i className="fas fa-robot" style={{ color: "#6b8c5c", fontSize: "0.8rem" }}></i>
        <span style={{ fontSize: "0.75rem", color: "#3d6b2e", fontWeight: 500 }}>Click for AI climate care guide</span>
        <i className="fas fa-arrow-right" style={{ color: "#6b8c5c", fontSize: "0.7rem", marginLeft: "auto" }}></i>
      </div>
    </div>
  </div>
);

export default PlantCard;
