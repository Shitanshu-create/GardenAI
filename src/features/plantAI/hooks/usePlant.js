import { useContext } from "react";
import { PlantContext } from "../plant.context";
import { getPlantRecommendations } from "../Services/plant.api";

export const usePlant = () => {
  const context = useContext(PlantContext);
  const {
    currentPage, setCurrentPage,
    fade, setFade,
    userMode, setUserMode,
    userLocationData, setUserLocationData,
    selectedPlant, setSelectedPlant,
    recommendedPlants, setRecommendedPlants,
    loadingRecs, setLoadingRecs,
    filterCategory, setFilterCategory,
    globalSearch, setGlobalSearch,
    advancedFilters, setAdvancedFilters,
  } = context;

  const navigateTo = (page) => {
    setFade(true);
    setTimeout(() => {
      setCurrentPage(page);
      setSelectedPlant(null);
      setTimeout(() => setFade(false), 20);
    }, 180);
  };

  const handleModeSelect = (mode) => {
    setUserMode(mode);
    navigateTo(mode === "farming" ? "farming" : "home");
  };

  const fetchRecommendations = async (location) => {
    setLoadingRecs(true);
    try {
      const data = await getPlantRecommendations({ location });
      if (data.plantReports) {
        const formatted = data.plantReports.map(report => ({
          ...report,
          id: `ai-${report._id || Math.random()}`,
          name: report.plantName,
          image: `https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=400&h=300&fit=crop`,
          seasonal: report.seasonal || "Seasonal",
          water: report.plantWaterRequirement,
          sunlight: report.plantSunlightRequirement,
          climate: report.plantClimate,
          zone: `${report.plantClimate} zone`,
        }));
        setRecommendedPlants(formatted);
      }
    } catch (err) {
      console.error("Failed to fetch recommendations:", err);
      const errorMessage = err.response?.data?.error || err.message;
      if (errorMessage.includes("Quota exceeded") || errorMessage.includes("429")) {
        alert("⚠️ AI Quota Exceeded: The Google Gemini API free tier has reached its rate limit right now (20 requests per day). Please wait a while before requesting more plant generations.");
      } else {
        alert("Failed to generate plants: " + errorMessage);
      }
    }
    setLoadingRecs(false);
  };

  const handleLocationSubmit = (data) => {
    setUserLocationData(data);
    fetchRecommendations(data.location);
  };

  return {
    currentPage, navigateTo,
    fade,
    userMode, handleModeSelect,
    userLocationData, handleLocationSubmit,
    selectedPlant, setSelectedPlant,
    recommendedPlants, loadingRecs,
    filterCategory, setFilterCategory,
    globalSearch, setGlobalSearch,
    advancedFilters, setAdvancedFilters,
    setUserLocationData,
  };
};
