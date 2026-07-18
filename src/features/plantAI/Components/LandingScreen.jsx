const LandingScreen = ({ onSelectMode }) => (
  <div className="landing-screen">
    <div className="landing-bg-dots" />
    <div className="landing-content">
      <h1 style={{ fontSize: "clamp(2rem, 7vw, 3.6rem)", fontWeight: 600, color: "#2b5e3b", marginBottom: "2rem" }}>
        What would you like to do today?
      </h1>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "2rem", marginTop: "1rem" }}>
        <div onClick={() => onSelectMode("farming")} className="choice-card">
          <i className="fas fa-tractor" style={{ fontSize: "3rem", color: "#6b8c5c", marginBottom: "1rem" }}></i>
          <h2 style={{ fontSize: "1.8rem", fontWeight: 600, color: "#2b5e3b" }}>Farming</h2>
          <p style={{ color: "#4f6b3c" }}>Scale up & field crops</p>
        </div>
        <div onClick={() => onSelectMode("gardening")} className="choice-card">
          <i className="fas fa-seedling" style={{ fontSize: "3rem", color: "#6b8c5c", marginBottom: "1rem" }}></i>
          <h2 style={{ fontSize: "1.8rem", fontWeight: 600, color: "#2b5e3b" }}>Gardening</h2>
          <p style={{ color: "#4f6b3c" }}>Home & backyard joy</p>
        </div>
      </div>
    </div>
  </div>
);

export default LandingScreen;
