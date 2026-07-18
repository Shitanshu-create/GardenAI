import { useState } from "react";

const LocationForm = ({ onLocationSubmit }) => {
  const [location, setLocation] = useState("");
  const [name, setName] = useState("");
  const [submittedData, setSubmittedData] = useState(null);
  const [showToast, setShowToast] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!location.trim() && !name.trim()) {
      alert("Please enter at least your location or name to continue 🌍");
      return;
    }
    const formData = {
      name: name.trim() || "Gardener",
      location: location.trim() || "your garden",
      timestamp: new Date().toLocaleString(),
    };
    setSubmittedData(formData);
    if (onLocationSubmit) onLocationSubmit(formData);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2500);
  };

  return (
    <>
      <div className="location-form-card" style={{ marginBottom: "2rem" }}>
        <div className="form-header-accent">
          <h3 style={{ color: "white", fontSize: "1.3rem", fontWeight: 600, display: "flex", alignItems: "center", gap: "0.6rem" }}>
            <i className="fas fa-map-marker-alt"></i>
            Where's your garden?
          </h3>
          <p style={{ color: "#cde2d4", fontSize: "0.85rem", marginTop: "0.25rem" }}>
            Tell us your location for personalized gardening tips
          </p>
        </div>
        <form onSubmit={handleSubmit} style={{ padding: "1.5rem 1.8rem 1.8rem" }}>
          <div style={{ marginBottom: "1.2rem" }}>
            <label style={{ fontWeight: 600, fontSize: "0.85rem", color: "#2b5e3b", marginBottom: "0.4rem", display: "block" }}>
              <i className="fas fa-user" style={{ marginRight: "0.4rem", fontSize: "0.8rem" }}></i> Your name (optional)
            </label>
            <input type="text" className="input-field-custom" placeholder="e.g., Emily, Farmer John"
              value={name} onChange={(e) => setName(e.target.value)} style={{ background: "#fefef7" }} />
          </div>
          <div style={{ marginBottom: "1.2rem" }}>
            <label style={{ fontWeight: 600, fontSize: "0.85rem", color: "#2b5e3b", marginBottom: "0.4rem", display: "block" }}>
              <i className="fas fa-location-dot" style={{ marginRight: "0.4rem" }}></i> Location / City / Zone
            </label>
            <input type="text" className="input-field-custom" placeholder="e.g., Austin, Texas | London, UK | Zone 7b"
              value={location} onChange={(e) => setLocation(e.target.value)} required />
            <div className="location-hint-text">
              <i className="fas fa-leaf"></i> We'll use this to suggest seasonal plants
            </div>
          </div>
          <button type="submit" className="btn-garden" style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem" }}>
            <i className="fas fa-seedling"></i> Get personalized insights
          </button>
        </form>
        {submittedData && (
          <div style={{ padding: "0 1.8rem 1.5rem 1.8rem", borderTop: "1px solid #e9efdf" }}>
            <div style={{ background: "#f4f9ef", borderRadius: "1rem", padding: "0.8rem 1rem", fontSize: "0.85rem" }}>
              <p style={{ fontWeight: 600, color: "#2b5e3b", marginBottom: "0.3rem" }}>
                <i className="fas fa-check-circle" style={{ color: "#6b8c5c" }}></i> Welcome, {submittedData.name}!
              </p>
              <p style={{ color: "#5a7345" }}>📍 We'll tailor recommendations for <strong>{submittedData.location}</strong></p>
              <p style={{ fontSize: "0.7rem", color: "#8ba77a", marginTop: "0.3rem" }}>✨ AI garden assistant activated</p>
            </div>
          </div>
        )}
      </div>
      <div className={`toast-message${showToast ? " show" : ""}`}>
        ✨ Location saved! Personalizing your garden experience
      </div>
    </>
  );
};

export default LocationForm;
