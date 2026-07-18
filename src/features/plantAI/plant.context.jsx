import { createContext, useState } from "react";

export const PlantContext = createContext();

export const PlantProvider = ({ children }) => {
  const [currentPage, setCurrentPage] = useState("landing");
  const [fade, setFade] = useState(false);
  const [filterCategory, setFilterCategory] = useState("All");
  const [globalSearch, setGlobalSearch] = useState("");
  const [userMode, setUserMode] = useState(null);
  const [userLocationData, setUserLocationData] = useState(null);
  const [selectedPlant, setSelectedPlant] = useState(null);
  const [recommendedPlants, setRecommendedPlants] = useState([]);
  const [loadingRecs, setLoadingRecs] = useState(false);
  const [advancedFilters, setAdvancedFilters] = useState({
    location: "All",
    region: "All",
    water: "All",
    sunlight: "All",
    soil: "All"
  });

  return (
    <PlantContext.Provider
      value={{
        currentPage, setCurrentPage,
        fade, setFade,
        filterCategory, setFilterCategory,
        globalSearch, setGlobalSearch,
        userMode, setUserMode,
        userLocationData, setUserLocationData,
        selectedPlant, setSelectedPlant,
        recommendedPlants, setRecommendedPlants,
        loadingRecs, setLoadingRecs,
        advancedFilters, setAdvancedFilters,
      }}
    >
      {children}
    </PlantContext.Provider>
  );
};
