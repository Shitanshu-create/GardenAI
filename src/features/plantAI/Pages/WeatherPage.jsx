import { useState, useEffect } from "react";
import { usePlant } from "../hooks/usePlant";

const WeatherPage = () => {
  const { userLocationData } = usePlant();
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [locationName, setLocationName] = useState("");

  const fetchWeather = async (locationStr) => {
    setLoading(true);
    setError(null);
    try {
      const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(locationStr)}&count=1&language=en&format=json`);
      const geoData = await geoRes.json();
      if (!geoData.results || geoData.results.length === 0) {
        setError("Location not found. Try a different city name.");
        setLoading(false);
        return;
      }
      const { latitude, longitude, name, country } = geoData.results[0];
      setLocationName(`${name}, ${country}`);

      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,weather_code&timezone=auto&forecast_days=7`
      );
      const weatherData = await weatherRes.json();

      setWeather({
        temp: weatherData.current.temperature_2m,
        humidity: weatherData.current.relative_humidity_2m,
        windSpeed: weatherData.current.wind_speed_10m,
        weatherCode: weatherData.current.weather_code,
      });

      const days = weatherData.daily.time.map((date, i) => ({
        date,
        maxTemp: weatherData.daily.temperature_2m_max[i],
        minTemp: weatherData.daily.temperature_2m_min[i],
        precipitation: weatherData.daily.precipitation_sum[i],
        weatherCode: weatherData.daily.weather_code[i],
      }));
      setForecast(days);
    } catch {
      setError("Failed to fetch weather data. Please try again.");
    }
    setLoading(false);
  };

  useEffect(() => {
    if (userLocationData?.location) {
      fetchWeather(userLocationData.location);
    }
  }, [userLocationData]);

  const getWeatherInfo = (code) => {
    if (code <= 1) return { icon: "fa-sun", label: "Clear Sky", color: "#f57f17", tip: "Great day for outdoor planting and garden work!" };
    if (code <= 3) return { icon: "fa-cloud-sun", label: "Partly Cloudy", color: "#ff9800", tip: "Good conditions for transplanting seedlings." };
    if (code <= 48) return { icon: "fa-smog", label: "Foggy", color: "#78909c", tip: "Moisture-loving plants will thrive. Delay watering." };
    if (code <= 57) return { icon: "fa-cloud-rain", label: "Drizzle", color: "#42a5f5", tip: "Natural watering! Skip the sprinklers today." };
    if (code <= 67) return { icon: "fa-cloud-showers-heavy", label: "Rain", color: "#1565c0", tip: "Move potted plants under cover. Check drainage." };
    if (code <= 77) return { icon: "fa-snowflake", label: "Snow", color: "#90caf9", tip: "Protect tender plants with mulch or frost cloth!" };
    if (code <= 82) return { icon: "fa-cloud-showers-heavy", label: "Heavy Rain", color: "#0d47a1", tip: "⚠️ Risk of waterlogging. Ensure proper drainage." };
    if (code <= 86) return { icon: "fa-snowflake", label: "Heavy Snow", color: "#64b5f6", tip: "❄️ Bring frost-sensitive plants indoors!" };
    return { icon: "fa-bolt", label: "Thunderstorm", color: "#6a1b9a", tip: "⚡ Stay indoors. Secure garden structures." };
  };

  const getGardenAdvice = () => {
    if (!weather) return [];
    const advice = [];
    if (weather.temp > 30) advice.push({ icon: "🔥", text: "High heat alert — water plants early morning or evening to reduce evaporation.", type: "warning" });
    if (weather.temp < 5) advice.push({ icon: "🥶", text: "Frost risk! Cover sensitive plants tonight with frost cloth or move pots indoors.", type: "warning" });
    if (weather.humidity > 80) advice.push({ icon: "💧", text: "High humidity — watch for fungal diseases. Improve air circulation around plants.", type: "info" });
    if (weather.humidity < 30) advice.push({ icon: "🏜️", text: "Very dry air — mist tropical plants and increase watering frequency.", type: "info" });
    if (weather.windSpeed > 25) advice.push({ icon: "💨", text: "Strong winds — stake tall plants and secure lightweight pots.", type: "warning" });
    if (weather.temp >= 15 && weather.temp <= 25 && weather.humidity >= 40 && weather.humidity <= 70)
      advice.push({ icon: "🌟", text: "Perfect growing conditions! Great day for planting, transplanting, or garden maintenance.", type: "success" });
    if (advice.length === 0) advice.push({ icon: "🌿", text: "Moderate conditions today. Good for general garden maintenance.", type: "success" });
    return advice;
  };

  const [manualLocation, setManualLocation] = useState("");

  return (
    <div style={{ padding: "1.5rem 0 3rem" }}>
      <div className="weather-hero">
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "0.5rem" }}>
            <i className="fas fa-cloud-sun" style={{ fontSize: "2.5rem", color: "rgba(255,255,255,0.9)" }}></i>
            <div>
              <h1>Garden Weather</h1>
              <p>Real-time weather insights tailored for your garden</p>
            </div>
          </div>
        </div>
      </div>

      {!userLocationData && (
        <div className="weather-prompt-card">
          <i className="fas fa-map-marker-alt" style={{ fontSize: "2rem", color: "#6b8c5c", marginBottom: "1rem" }}></i>
          <h3 style={{ color: "#2b5e3b", marginBottom: "0.5rem" }}>Set Your Location</h3>
          <p style={{ color: "#5a7345", marginBottom: "1rem", fontSize: "0.9rem" }}>Enter a city name to get gardening weather data</p>
          <div style={{ display: "flex", gap: "0.8rem", maxWidth: "400px", margin: "0 auto" }}>
            <input type="text" className="input-field-custom" placeholder="e.g. London, Delhi, Austin"
              value={manualLocation} onChange={(e) => setManualLocation(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && manualLocation.trim() && fetchWeather(manualLocation.trim())} />
            <button className="btn-garden" onClick={() => manualLocation.trim() && fetchWeather(manualLocation.trim())}>
              <i className="fas fa-search"></i>
            </button>
          </div>
        </div>
      )}

      {loading && (
        <div style={{ textAlign: "center", padding: "4rem", color: "#6b8c5c" }}>
          <i className="fas fa-spinner fa-spin" style={{ fontSize: "2rem", marginBottom: "1rem", display: "block" }}></i>
          <p>Fetching weather data…</p>
        </div>
      )}

      {error && (
        <div style={{ textAlign: "center", padding: "2rem", color: "#c62828" }}>
          <i className="fas fa-exclamation-triangle" style={{ fontSize: "1.5rem", marginBottom: "0.5rem", display: "block" }}></i>
          <p>{error}</p>
        </div>
      )}

      {weather && !loading && (
        <>
          <div className="weather-current-grid">
            <div className="weather-main-card">
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
                <i className="fas fa-map-marker-alt" style={{ color: "#2b5e3b" }}></i>
                <span style={{ fontWeight: 600, color: "#2b5e3b" }}>{locationName}</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
                <i className={`fas ${getWeatherInfo(weather.weatherCode).icon}`} style={{ fontSize: "3.5rem", color: getWeatherInfo(weather.weatherCode).color }}></i>
                <div>
                  <div style={{ fontSize: "3rem", fontWeight: 700, color: "#1e2f23" }}>{Math.round(weather.temp)}°C</div>
                  <div style={{ color: "#5a7345", fontWeight: 500 }}>{getWeatherInfo(weather.weatherCode).label}</div>
                </div>
              </div>
              <p style={{ marginTop: "1rem", background: "#f4f9ef", borderRadius: "1rem", padding: "0.8rem 1rem", fontSize: "0.85rem", color: "#2b5e3b", border: "1px dashed #c5e0b0" }}>
                🌱 {getWeatherInfo(weather.weatherCode).tip}
              </p>
            </div>

            <div className="weather-stats-col">
              {[
                { icon: "fa-thermometer-half", label: "Temperature", value: `${Math.round(weather.temp)}°C`, color: "#e65100" },
                { icon: "fa-tint", label: "Humidity", value: `${weather.humidity}%`, color: "#0277bd" },
                { icon: "fa-wind", label: "Wind Speed", value: `${weather.windSpeed} km/h`, color: "#5a7345" },
              ].map((s) => (
                <div key={s.label} className="weather-stat-chip">
                  <i className={`fas ${s.icon}`} style={{ color: s.color, fontSize: "1.1rem" }}></i>
                  <div>
                    <div style={{ fontSize: "0.68rem", color: "#6b8c5c", fontWeight: 600, textTransform: "uppercase" }}>{s.label}</div>
                    <div style={{ fontSize: "1.1rem", fontWeight: 700, color: "#1e2f23" }}>{s.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="weather-advice-section">
            <h3 style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "1rem" }}>
              <i className="fas fa-seedling" style={{ color: "#2b5e3b" }}></i>
              <span style={{ color: "#1e2f23", fontWeight: 700 }}>Garden Advice for Today</span>
            </h3>
            <div style={{ display: "grid", gap: "0.8rem" }}>
              {getGardenAdvice().map((a, i) => (
                <div key={i} className={`weather-advice-card ${a.type}`}>
                  <span style={{ fontSize: "1.3rem" }}>{a.icon}</span>
                  <span>{a.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="weather-forecast-section">
            <h3 style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "1.5rem" }}>
              <i className="fas fa-calendar-week" style={{ color: "#2b5e3b" }}></i>
              <span style={{ color: "#1e2f23", fontWeight: 700 }}>7-Day Forecast</span>
            </h3>
            <div className="forecast-grid">
              {forecast.map((day) => {
                const info = getWeatherInfo(day.weatherCode);
                const dayName = new Date(day.date).toLocaleDateString("en-US", { weekday: "short" });
                const dateStr = new Date(day.date).toLocaleDateString("en-US", { month: "short", day: "numeric" });
                return (
                  <div key={day.date} className="forecast-card">
                    <div style={{ fontWeight: 700, color: "#2b5e3b", fontSize: "0.9rem" }}>{dayName}</div>
                    <div style={{ fontSize: "0.7rem", color: "#6b8c5c" }}>{dateStr}</div>
                    <i className={`fas ${info.icon}`} style={{ fontSize: "1.8rem", color: info.color, margin: "0.8rem 0" }}></i>
                    <div style={{ fontSize: "0.78rem", color: "#5a7345", fontWeight: 500, marginBottom: "0.5rem" }}>{info.label}</div>
                    <div style={{ display: "flex", gap: "0.3rem", alignItems: "baseline", justifyContent: "center" }}>
                      <span style={{ fontSize: "1.1rem", fontWeight: 700, color: "#e65100" }}>{Math.round(day.maxTemp)}°</span>
                      <span style={{ fontSize: "0.8rem", color: "#90a4ae" }}>/</span>
                      <span style={{ fontSize: "0.9rem", color: "#78909c" }}>{Math.round(day.minTemp)}°</span>
                    </div>
                    {day.precipitation > 0 && (
                      <div style={{ fontSize: "0.7rem", color: "#0277bd", marginTop: "0.4rem" }}>
                        <i className="fas fa-tint" style={{ marginRight: "0.2rem" }}></i>{day.precipitation}mm
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default WeatherPage;
