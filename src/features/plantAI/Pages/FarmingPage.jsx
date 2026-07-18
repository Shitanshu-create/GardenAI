import { useState } from "react";
import compostMethods from "../data/compostMethods";
import CompostMethodCard from "../Components/CompostMethodCard";
import SoilHealthSection from "./Sections/SoilHealthSection";
import IrrigationSection from "./Sections/IrrigationSection";
import CropRotationSection from "./Sections/CropRotationSection";
import PestControlSection from "./Sections/PestControlSection";
import SeasonalCalendarSection from "./Sections/SeasonalCalendarSection";
import IndoorGardeningSection from "./Sections/IndoorGardeningSection";

const CompostSection = () => (
  <div className="compost-section">
    <div className="compost-header">
      <div className="compost-header-icon">♻️</div>
      <div>
        <h2>Home Composting Methods</h2>
        <p>
          Transform kitchen scraps and garden waste into rich, nutrient-dense compost —
          your garden's best friend. Choose the method that suits your space, time, and lifestyle.
        </p>
      </div>
    </div>

    <div className="compost-stats-row">
      {[
        { icon: "🌱", value: "6 Methods", label: "Covered" },
        { icon: "⏱️", value: "2 wks – 12 mo", label: "Turnaround Range" },
        { icon: "🪣", value: "Indoor & Outdoor", label: "Space Options" },
        { icon: "💪", value: "Beginner to Pro", label: "Skill Levels" },
        { icon: "🌍", value: "100% Natural", label: "Zero Waste" },
      ].map((s, i) => (
        <div key={i} className="compost-stat-card">
          <div className="stat-icon">{s.icon}</div>
          <div className="stat-value">{s.value}</div>
          <div className="stat-label">{s.label}</div>
        </div>
      ))}
    </div>

    <div className="compost-methods-grid">
      {compostMethods.map((method) => (
        <CompostMethodCard key={method.id} method={method} />
      ))}
    </div>
  </div>
);

const farmingTabs = [
  { id: "overview", label: "Overview", icon: "fa-th-large" },
  { id: "compost", label: "Compost Making", icon: "fa-recycle" },
  { id: "soil", label: "Soil Health", icon: "fa-layer-group" },
  { id: "irrigation", label: "Irrigation", icon: "fa-tint" },
  { id: "rotation", label: "Crop Rotation", icon: "fa-sync" },
  { id: "pest", label: "Pest Control", icon: "fa-bug" },
  { id: "season", label: "Seasonal Calendar", icon: "fa-calendar-alt" },
  { id: "indoor", label: "Indoor Farming", icon: "fa-lightbulb" },
];

const FarmingPage = () => {
  const [activeTab, setActiveTab] = useState("overview");

  const overviewCards = [
    { icon: "♻️", title: "Compost Making", desc: "6 proven home composting methods for rich soil", tab: "compost" },
    { icon: "🌱", title: "Soil Health", desc: "Test, enrich and manage your soil fertility", tab: "soil" },
    { icon: "💧", title: "Irrigation", desc: "Water management strategies for large plots", tab: "irrigation" },
    { icon: "🌾", title: "Crop Rotation", desc: "Maximize yields and prevent disease naturally", tab: "rotation" },
    { icon: "🐛", title: "Pest Control", desc: "Organic & integrated pest management", tab: "pest" },
    { icon: "📅", title: "Seasonal Calendar", desc: "Plan crops for every season in your zone", tab: "season" },
    { icon: "💡", title: "Indoor Farming", desc: "Grow plants inside using controlled environments", tab: "indoor" },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case "compost": return <CompostSection />;
      case "soil": return <SoilHealthSection />;
      case "irrigation": return <IrrigationSection />;
      case "rotation": return <CropRotationSection />;
      case "pest": return <PestControlSection />;
      case "season": return <SeasonalCalendarSection />;
      case "indoor": return <IndoorGardeningSection />;
      default:
        return (
          <div className="farming-overview-grid">
            {overviewCards.map((card, i) => (
              <div
                key={i}
                className="farming-overview-card"
                onClick={() =>
                  card.tab !== "overview" && setActiveTab(card.tab)
                }
              >
                <div className="ov-icon">{card.icon}</div>
                <h3>{card.title}</h3>
                <p>{card.desc}</p>

                {card.tab !== "overview" && (
                  <div className="overview-cta">
                    Tap to explore <i className="fas fa-arrow-right"></i>
                  </div>
                )}
              </div>
            ))}
          </div>
        );
    }
  };

  return (
    <div className="farming-container">
      
      <div className="farming-hero">
        <div className="farming-hero-content">
          <i className="fas fa-tractor hero-icon"></i>
          <div>
            <h1>Farming Hub</h1>
            <p>
              Everything you need to scale up your farm — from composting to soil
              health, irrigation, and beyond.
            </p>
          </div>
        </div>
      </div>

      <div className="farming-nav-tabs">
        {farmingTabs.map((tab) => (
          <button
            key={tab.id}
            className={`farming-tab ${activeTab === tab.id ? "active" : ""}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <i className={`fas ${tab.icon}`}></i> {tab.label}
          </button>
        ))}
      </div>

      {renderTabContent()}
    </div>
  );
};

export default FarmingPage;