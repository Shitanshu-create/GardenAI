import React from "react";
import { usePlant } from "../../hooks/usePlant";

const SeasonalCalendarSection = () => {
  const { navigateTo } = usePlant();

  return (
    <div className="farming-content-section" style={{ animation: "fadeSlideUp 0.4s ease-out" }}>
      <div className="compost-header" style={{ background: "linear-gradient(120deg, #e8f5e9, #c8e6c9)", borderColor: "#a5d6a7" }}>
        <div className="compost-header-icon" style={{ background: "#4caf50" }}>
          <span>📅</span>
        </div>
        <div>
          <h2>Seasonal Planning</h2>
          <p>Successful farming requires thinking a season ahead. Know what to plant and when.</p>
        </div>
      </div>

      <div style={{ textAlign: "center", padding: "3rem", background: "white", borderRadius: "1.2rem", boxShadow: "var(--shadow-sm)", border: "1px solid #e9efdf" }}>
        <h3 style={{ color: "#2b5e3b", marginBottom: "1rem", fontSize: "1.4rem" }}>Interactive Calendar Dashboard</h3>
        <p style={{ color: "#5a7345", marginBottom: "2rem", maxWidth: "500px", margin: "0 auto 2rem" }}>
          We have built a dedicated, highly detailed interactive planting calendar that breaks down tasks month by month for sowing, transplanting, and harvesting.
        </p>
        <button className="btn-garden" onClick={() => navigateTo("calendar")} style={{ background: "#4caf50", padding: "0.8rem 2.5rem", fontSize: "1.1rem" }}>
          <i className="fas fa-calendar-alt"></i> Go to Full Calendar
        </button>
      </div>

    </div>
  );
};

export default SeasonalCalendarSection;
