import LocationForm from "../Components/LocationForm";
import { usePlant } from "../hooks/usePlant";

const HomePage = () => {
  const { userLocationData, handleLocationSubmit } = usePlant();

  return (
    <div className="home-container">

  
      <div className="home-header">
        <h1 className="home-title">Garden Guru AI</h1>
        <p className="home-subtitle">
          Your intelligent companion for thriving plants 🌱
        </p>
      </div>

      <LocationForm onLocationSubmit={handleLocationSubmit} />

      {userLocationData && (
        <div className="location-box">
          <p className="location-text">
            🌍 <strong>Personalized for {userLocationData.location}</strong> — 
            Get seasonal planting calendars & pest alerts based on your climate zone.
          </p>
        </div>
      )}

      
      <div className="home-info-card">
        <p className="info-title">
          ✨ AI-powered insights & personalized calendar
        </p>
        <p className="info-text">
          Discover the perfect plants for your space, get seasonal advice, and watch your garden thrive.
        </p>
      </div>

    </div>
  );
};

export default HomePage;