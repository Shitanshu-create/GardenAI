import { useEffect } from "react";
import { PlantProvider } from "./plant.context";
import { usePlant } from "./hooks/usePlant";
import LandingScreen from "./Components/LandingScreen";
import HomePage from "./Pages/HomePage";
import ExplorePage from "./Pages/ExplorePage";
import FarmingPage from "./Pages/FarmingPage";
import WeatherPage from "./Pages/WeatherPage";
import CalendarPage from "./Pages/CalendarPage";
import ChatPage from "./Pages/ChatPage";
import CompanionPage from "./Pages/CompanionPage";
import NurseryPage from "./Pages/NurseryPage";
import PlantDetailModal from "./Components/PlantDetailModal";
import RecommendationCard from "./Components/RecommendationCard";
import "./styles/Home.css";

const PlantAppInner = () => {
  const {
    currentPage,
    fade,
    userMode,
    selectedPlant,
    setSelectedPlant,
    recommendedPlants,
    loadingRecs,
    userLocationData,
    globalSearch,
    setGlobalSearch,
    navigateTo,
  } = usePlant();

  const renderActivePage = () => {
    switch (currentPage) {
      case "landing":
        return <LandingScreen onSelectMode={(mode) => navigateTo(mode === "farming" ? "farming" : "home")} />;
      case "farming":
        return <FarmingPage />;
      case "home":
        return (
          <>
            <HomePage />
            {loadingRecs && (
              <div style={{ textAlign: "center", padding: "3rem" }}>
                <i className="fas fa-spinner fa-spin" style={{ fontSize: "2rem", color: "#6b8c5c" }}></i>
                <p style={{ marginTop: "1rem", color: "#5a7345" }}>AI is analyzing your climate conditions...</p>
              </div>
            )}
            {recommendedPlants.length > 0 && (
              <div className="recommended-section" style={{ padding: "1rem 2rem 3rem" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "2rem" }}>
                  <div style={{ background: "#2b5e3b", color: "white", padding: "0.8rem", borderRadius: "1rem" }}>
                    <i className="fas fa-magic"></i>
                  </div>
                  <div>
                    <h2 style={{ fontSize: "1.8rem", fontWeight: 700, color: "#1e2f23" }}>Recommended for You</h2>
                    <p style={{ color: "#5a7345" }}>Based on the climate in {userLocationData?.location}</p>
                  </div>
                </div>
                <div className="plants-grid">
                  {recommendedPlants.map((plant) => (
                    <RecommendationCard key={plant.id} plant={plant} onClick={() => setSelectedPlant(plant)} />
                  ))}
                </div>
              </div>
            )}
          </>
        );
      case "explore":
        return <ExplorePage />;
      case "weather":
        return <WeatherPage />;
      case "calendar":
        return <CalendarPage />;
      case "chat":
        return <ChatPage />;
      case "companion":
        return <CompanionPage />;
      case "nursery":
        return <NurseryPage />;
      default:
        return null;
    }
  };

  const showNav = currentPage !== "landing";

  return (
    <div>
      {showNav && (
        <nav className="navbar">
          <div className="nav-inner">
            <div className="nav-logo" onClick={() => navigateTo(userMode === "farming" ? "farming" : "home")} style={{ cursor: "pointer" }}>
              <i className="fas fa-seedling" style={{ color: "#2b5e3b" }}></i>
              <span>Garden Guru AI</span>
            </div>
            <div className="nav-links">
              {userMode === "farming" ? (
                <>
                  <span className={`nav-link${currentPage === "farming" ? " active" : ""}`} onClick={() => navigateTo("farming")}>
                    <i className="fas fa-tractor" style={{ marginRight: "0.3rem" }}></i>Farming Hub
                  </span>
                  <span className={`nav-link${currentPage === "weather" ? " active" : ""}`} onClick={() => navigateTo("weather")}>Weather</span>
                  <span className={`nav-link${currentPage === "calendar" ? " active" : ""}`} onClick={() => navigateTo("calendar")}>Calendar</span>
                  <span className={`nav-link${currentPage === "chat" ? " active" : ""}`} onClick={() => navigateTo("chat")}>AI Chat</span>
                  <span className={`nav-link${currentPage === "companion" ? " active" : ""}`} onClick={() => navigateTo("companion")}>Companions</span>
                  <span className={`nav-link${currentPage === "explore" ? " active" : ""}`} onClick={() => navigateTo("explore")}>Explore Plants</span>
                  <span className={`nav-link${currentPage === "nursery" ? " active" : ""}`} onClick={() => navigateTo("nursery")}>Nursery</span>
                  <span className="nav-link" onClick={() => navigateTo("landing")}>Switch Mode</span>
                </>
              ) : (
                <>
                  <span className={`nav-link${currentPage === "home" ? " active" : ""}`} onClick={() => navigateTo("home")}>Home</span>
                  <span className={`nav-link${currentPage === "weather" ? " active" : ""}`} onClick={() => navigateTo("weather")}>Weather</span>
                  <span className={`nav-link${currentPage === "calendar" ? " active" : ""}`} onClick={() => navigateTo("calendar")}>Calendar</span>
                  <span className={`nav-link${currentPage === "chat" ? " active" : ""}`} onClick={() => navigateTo("chat")}>AI Chat</span>
                  <span className={`nav-link${currentPage === "companion" ? " active" : ""}`} onClick={() => navigateTo("companion")}>Companions</span>
                  <span className={`nav-link${currentPage === "explore" ? " active" : ""}`} onClick={() => navigateTo("explore")}>Explore Plants</span>
                  <span className={`nav-link${currentPage === "nursery" ? " active" : ""}`} onClick={() => navigateTo("nursery")}>Nursery</span>
                  <span className="nav-link" onClick={() => navigateTo("landing")}>Switch Mode</span>
                </>
              )}
            </div>
          </div>
        </nav>
      )}

      {currentPage === "explore" && (
        <div className="search-filter-row">
          <div style={{ display: "flex", alignItems: "center", gap: "0.8rem", width: "100%", maxWidth: "400px" }}>
            <i className="fas fa-search" style={{ color: "#6b8c5c" }}></i>
            <input
              type="text"
              placeholder="Search plants, tags, or climates..."
              value={globalSearch}
              onChange={(e) => setGlobalSearch(e.target.value)}
              className="search-input"
              style={{ width: "100%" }}
            />
          </div>
        </div>
      )}

      <div className={`page-content${fade ? " fade-out" : ""}`}>
        {renderActivePage()}
      </div>

      {selectedPlant && (
        <PlantDetailModal plant={selectedPlant} onClose={() => setSelectedPlant(null)} />
      )}
    </div>
  );
};

export const PlantApp = () => (
    <PlantProvider>
        <PlantAppInner />
    </PlantProvider>
);

export default PlantApp;
