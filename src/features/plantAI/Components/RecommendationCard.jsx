const RecommendationCard = ({ plant, onClick }) => {
  const plantImage = plant.image && !plant.image.includes("source.unsplash.com")
    ? plant.image
    : `https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=400&h=300&fit=crop`;

  return (
    <div className="plant-card" onClick={onClick}>
      <div style={{ position: "relative" }}>
        <img src={plantImage} alt={plant.name || plant.plantName}
          style={{ width: "100%", height: "220px", objectFit: "cover", borderBottom: "2px solid #e9efdf" }} />
        <div style={{
          position: "absolute", top: "0.7rem", right: "0.7rem",
          background: "rgba(43,94,59,0.92)", borderRadius: "40px",
          padding: "0.25rem 0.8rem", fontSize: "0.72rem", fontWeight: 700, color: "white",
          boxShadow: "0 4px 10px rgba(0,0,0,0.2)"
        }}>
          <i className="fas fa-magic" style={{ marginRight: "0.3rem" }}></i>
          AI Pick
        </div>
      </div>
      <div style={{ padding: "1.2rem" }}>
        <h3 style={{ fontSize: "1.3rem", fontWeight: 700, color: "#2b5e3b" }}>{plant.name || plant.plantName}</h3>
        <p style={{ fontSize: "0.85rem", color: "#5a7345", margin: "0.4rem 0 0.8rem", lineHeight: 1.4 }}>
          {plant.plantDescription ? plant.plantDescription.substring(0, 80) + "..." : "A great plant for your climate zone."}
        </p>
        <div style={{ display: "flex", gap: "0.6rem", fontSize: "0.75rem", marginBottom: "0.8rem" }}>
          <span style={{ display: "flex", alignItems: "center", gap: "0.3rem", color: "#b45309" }}>
            <i className="fas fa-sun"></i> {plant.sunlight}
          </span>
          <span style={{ color: "#d0d7c7" }}>·</span>
          <span style={{ display: "flex", alignItems: "center", gap: "0.3rem", color: "#0369a1" }}>
            <i className="fas fa-tint"></i> {plant.water}
          </span>
        </div>
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          <span style={{ background: "#eef3e4", padding: "0.25rem 0.75rem", borderRadius: "40px", fontSize: "0.7rem", fontWeight: 600, color: "#2b5e3b" }}>
            {plant.tag}
          </span>
          <span style={{ background: "#f1f3ea", padding: "0.25rem 0.75rem", borderRadius: "40px", fontSize: "0.7rem", fontWeight: 500, color: "#5a7345" }}>
            {plant.category}
          </span>
        </div>
      </div>
    </div>
  );
};

export default RecommendationCard;
