import plantsData from "../data/plantsData";
import PlantCard from "../Components/PlantCard";
import { usePlant } from "../hooks/usePlant";

const ExplorePage = () => {
  const {
    filterCategory,
    globalSearch,
    setSelectedPlant,
    advancedFilters,
    setAdvancedFilters,
  } = usePlant();

  const handleFilterChange = (key, value) => {
    setAdvancedFilters((prev) => ({ ...prev, [key]: value }));
  };

  const filteredPlants = plantsData.filter((plant) => {
    const matchesCategory =
      filterCategory === "All" ? true : plant.category === filterCategory;

    const matchesSearch =
      plant.name.toLowerCase().includes(globalSearch.toLowerCase()) ||
      plant.tag.toLowerCase().includes(globalSearch.toLowerCase()) ||
      plant.climate.toLowerCase().includes(globalSearch.toLowerCase());

    const matchesLocation =
      advancedFilters.location === "All"
        ? true
        : (plant.location || "")
            .toLowerCase()
            .includes(advancedFilters.location.toLowerCase());

    const matchesRegion =
      advancedFilters.region === "All"
        ? true
        : (plant.climate || "")
            .toLowerCase()
            .includes(advancedFilters.region.toLowerCase());

    const matchesWater =
      advancedFilters.water === "All"
        ? true
        : (plant.water || "")
            .toLowerCase()
            .includes(advancedFilters.water.toLowerCase());

    const matchesSunlight =
      advancedFilters.sunlight === "All"
        ? true
        : (plant.sunlight || "")
            .toLowerCase()
            .includes(advancedFilters.sunlight.toLowerCase());

    const matchesSoil =
      advancedFilters.soil === "All"
        ? true
        : (plant.soil || "")
            .toLowerCase()
            .includes(advancedFilters.soil.toLowerCase());

    return (
      matchesCategory &&
      matchesSearch &&
      matchesLocation &&
      matchesRegion &&
      matchesWater &&
      matchesSunlight &&
      matchesSoil
    );
  });

  return (
    <div className="explore-container">
      
      {/* Advanced Filters */}
      <div className="filters-box">
        <h3 className="filters-title">
          <i className="fas fa-sliders-h"></i> Advanced Filters
        </h3>

        <div className="filters-grid">
          
          <select
            value={advancedFilters.location}
            onChange={(e) =>
              handleFilterChange("location", e.target.value)
            }
            className="input-field-custom filter-input"
          >
            <option value="All">Location (All)</option>
            <option value="Indoor">Indoor</option>
            <option value="Outdoor">Outdoor</option>
            <option value="Balcony">Balcony</option>
          </select>

          <select
            value={advancedFilters.region}
            onChange={(e) =>
              handleFilterChange("region", e.target.value)
            }
            className="input-field-custom filter-input"
          >
            <option value="All">Region/Climate (All)</option>
            <option value="Tropical">Tropical</option>
            <option value="Temperate">Temperate</option>
            <option value="Arid">Arid / Dry</option>
            <option value="Mediterranean">Mediterranean</option>
            <option value="Cool">Cool / Mountain</option>
          </select>

          <select
            value={advancedFilters.water}
            onChange={(e) =>
              handleFilterChange("water", e.target.value)
            }
            className="input-field-custom filter-input"
          >
            <option value="All">Water Needs (All)</option>
            <option value="Low">Low / Drought Tolerant</option>
            <option value="Moderate">Moderate</option>
            <option value="High">High</option>
          </select>

          <select
            value={advancedFilters.sunlight}
            onChange={(e) =>
              handleFilterChange("sunlight", e.target.value)
            }
            className="input-field-custom filter-input"
          >
            <option value="All">Sunlight (All)</option>
            <option value="Full sun">Full Sun</option>
            <option value="Partial">Partial Shade</option>
            <option value="Shade">Full Shade</option>
          </select>

          <select
            value={advancedFilters.soil}
            onChange={(e) =>
              handleFilterChange("soil", e.target.value)
            }
            className="input-field-custom filter-input"
          >
            <option value="All">Soil Type (All)</option>
            <option value="Loamy">Loamy</option>
            <option value="Sandy">Sandy</option>
            <option value="Clay">Clay</option>
            <option value="Well-drained">Well-drained</option>
          </select>

        </div>
      </div>

      {filteredPlants.length === 0 ? (
        <div className="no-results">
          <i className="fas fa-leaf no-results-icon"></i>
          <p>No plants match. Try another filter or keyword 🌿</p>
        </div>
      ) : (
        <div className="plants-grid">
          {filteredPlants.map((plant) => (
            <PlantCard
              key={plant.id}
              plant={plant}
              onClick={setSelectedPlant}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ExplorePage;