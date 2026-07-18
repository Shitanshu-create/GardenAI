import React, { useState } from "react";
import axios from "axios";

const IndoorGardeningSection = () => {
  const [plantName, setPlantName] = useState("");
  const [loading, setLoading] = useState(false);
  const [planData, setPlanData] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  const handleGeneratePlan = async (e) => {
    e.preventDefault();
    if (!plantName.trim()) return;

    setLoading(true);
    setErrorMsg("");
    setPlanData(null);

    try {
      // Assuming your api is running locally, we need the correct base URL
      // If deployed, this might need to use environment variables
      const response = await axios.post("http://localhost:3000/api/plantReport/indoor-plan", { plantName });
      
      const data = response.data;

      if (!data.isLegal) {
        setErrorMsg(data.errorMessage || "I'm sorry, I cannot provide instructions for growing this plant.");
      } else {
        setPlanData(data);
      }
    } catch (error) {
      console.error("Error fetching indoor plan:", error);
      setErrorMsg("Failed to generate plan. Please ensure the server is running and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="farming-content-section" style={{ animation: "fadeSlideUp 0.4s ease-out" }}>
      <div className="compost-header">
        <div className="compost-header-icon" style={{ background: "#9c27b0" }}>
          <span>💡</span>
        </div>
        <div>
          <h2>Indoor & Controlled Environment</h2>
          <p>Get AI-powered, step-by-step instructions for growing your favorite plants indoors.</p>
        </div>
      </div>

      <div style={{ background: "white", padding: "1.5rem", borderRadius: "1.2rem", boxShadow: "var(--shadow-sm)", border: "1px solid #f3e5f5", marginBottom: "2rem" }}>
        <h3 style={{ color: "#7b1fa2", marginBottom: "1rem" }}>Generate an Indoor Growing Guide</h3>
        <form onSubmit={handleGeneratePlan} style={{ display: "flex", gap: "1rem", marginBottom: "1rem" }}>
          <input 
            type="text" 
            placeholder="Enter a plant name (e.g. Tomato, Basil)" 
            value={plantName}
            onChange={(e) => setPlantName(e.target.value)}
            style={{ flex: 1, padding: "0.8rem", borderRadius: "0.5rem", border: "1px solid #ccc", outline: "none" }}
          />
          <button 
            type="submit" 
            disabled={loading || !plantName.trim()}
            style={{ 
              padding: "0.8rem 1.5rem", 
              borderRadius: "0.5rem", 
              background: loading ? "#ce93d8" : "#9c27b0", 
              color: "white", 
              border: "none", 
              cursor: loading ? "not-allowed" : "pointer",
              fontWeight: "bold"
            }}
          >
            {loading ? "Generating..." : "Generate Guide"}
          </button>
        </form>

        {errorMsg && (
          <div style={{ padding: "1rem", background: "#ffebee", color: "#c62828", borderRadius: "0.5rem", marginTop: "1rem" }}>
            <i className="fas fa-exclamation-triangle" style={{ marginRight: "0.5rem" }}></i>
            {errorMsg}
          </div>
        )}

        {planData && (
          <div style={{ marginTop: "2rem", padding: "1.5rem", border: "1px solid #e1bee7", borderRadius: "0.8rem", background: "#fafafa" }}>
            <h3 style={{ color: "#4a148c", marginBottom: "1.5rem", borderBottom: "2px solid #e1bee7", paddingBottom: "0.5rem" }}>
              Indoor Growing Plan: {plantName}
            </h3>
            
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1.5rem" }}>
              <div style={{ background: "white", padding: "1rem", borderRadius: "0.5rem", boxShadow: "0 2px 4px rgba(0,0,0,0.05)" }}>
                <strong style={{ color: "#7b1fa2", display: "block", marginBottom: "0.3rem" }}><i className="fas fa-sun"></i> Lighting:</strong>
                <p style={{ margin: 0, fontSize: "0.9rem", color: "#424242" }}>{planData.lighting}</p>
              </div>
              <div style={{ background: "white", padding: "1rem", borderRadius: "0.5rem", boxShadow: "0 2px 4px rgba(0,0,0,0.05)" }}>
                <strong style={{ color: "#e65100", display: "block", marginBottom: "0.3rem" }}><i className="fas fa-thermometer-half"></i> Temperature:</strong>
                <p style={{ margin: 0, fontSize: "0.9rem", color: "#424242" }}>{planData.temperature}</p>
              </div>
              <div style={{ background: "white", padding: "1rem", borderRadius: "0.5rem", boxShadow: "0 2px 4px rgba(0,0,0,0.05)" }}>
                <strong style={{ color: "#0277bd", display: "block", marginBottom: "0.3rem" }}><i className="fas fa-tint"></i> Humidity:</strong>
                <p style={{ margin: 0, fontSize: "0.9rem", color: "#424242" }}>{planData.humidity}</p>
              </div>
              <div style={{ background: "white", padding: "1rem", borderRadius: "0.5rem", boxShadow: "0 2px 4px rgba(0,0,0,0.05)" }}>
                <strong style={{ color: "#558b2f", display: "block", marginBottom: "0.3rem" }}><i className="fas fa-seedling"></i> Medium & Nutrients:</strong>
                <p style={{ margin: 0, fontSize: "0.9rem", color: "#424242" }}>{planData.medium} / {planData.nutrients}</p>
              </div>
            </div>

            <div>
              <strong style={{ color: "#333", fontSize: "1.1rem", marginBottom: "1rem", display: "block" }}>Step-by-Step Guide:</strong>
              <ol style={{ paddingLeft: "1.2rem", margin: 0, color: "#424242", lineHeight: "1.8" }}>
                {planData.steps && planData.steps.map((step, index) => (
                  <li key={index} style={{ marginBottom: "0.5rem" }}>{step}</li>
                ))}
              </ol>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default IndoorGardeningSection;
