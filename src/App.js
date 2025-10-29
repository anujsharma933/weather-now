import React, { useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [locationName, setLocationName] = useState("");

  // Helper: map weather codes to icons and text
  const getWeatherInfo = (code) => {
    const map = {
      0: { icon: "☀️", desc: "Clear sky" },
      1: { icon: "🌤️", desc: "Mainly clear" },
      2: { icon: "⛅", desc: "Partly cloudy" },
      3: { icon: "☁️", desc: "Overcast" },
      45: { icon: "🌫️", desc: "Foggy" },
      48: { icon: "🌫️", desc: "Depositing rime fog" },
      51: { icon: "🌦️", desc: "Light drizzle" },
      61: { icon: "🌧️", desc: "Rain showers" },
      71: { icon: "🌨️", desc: "Snowfall" },
      95: { icon: "⛈️", desc: "Thunderstorm" },
    };
    return map[code] || { icon: "❓", desc: "Unknown weather" };
  };

  const fetchWeather = async (lat, lon, name = "") => {
    const res = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`
    );
    const data = await res.json();
    setWeather(data.current_weather);
    setLocationName(name || `${lat.toFixed(3)}, ${lon.toFixed(3)}`);
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!city) return;
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?city=${city}&format=json`
      );
      const data = await res.json();
      if (data.length > 0) {
        const { lat, lon, display_name } = data[0];
        fetchWeather(lat, lon, display_name.split(",")[0]);
      } else {
        alert("City not found");
      }
    } catch (err) {
      alert("Failed to fetch data");
    }
  };

  const handleLocation = () => {
    navigator.geolocation.getCurrentPosition((pos) => {
      const { latitude, longitude } = pos.coords;
      fetchWeather(latitude, longitude, "Your Location");
    });
  };

  return (
    <div className="app">
      <h1>Weather Now</h1>

      <form className="search-form" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Enter city (e.g., London)"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button type="submit">Search</button>
        <button type="button" onClick={handleLocation}>
          Use my location
        </button>
      </form>

      {weather && (
        <div className="card">
          <h2>{locationName}</h2>
          <p className="time">As of: {new Date().toLocaleString()}</p>

          <div className="temp">
            {getWeatherInfo(weather.weathercode).icon} {weather.temperature}°C
          </div>
          <p className="desc">{getWeatherInfo(weather.weathercode).desc}</p>

          <div className="meta">
            <div>💨 Wind: {weather.windspeed} km/h</div>
            <div>🧭 Direction: {weather.winddirection}°</div>
            <div>🕒 Timezone: Asia/Kolkata</div>
          </div>
        </div>
      )}

      <p className="attribution">
        Powered by Open-Meteo & OpenStreetMap
      </p>
    </div>
  );
}

export default App;
