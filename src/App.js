// import React, { useState } from "react";
// import WeatherCard from "./WeatherCard";
// import "./App.css";

// function App() {
//   const [query, setQuery] = useState("");
//   const [weatherData, setWeatherData] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [err, setErr] = useState(null);


//   const searchCity = async (e) => {
//     e?.preventDefault();
//     if (!query) return;
//     setLoading(true);
//     setErr(null);
//     setWeatherData(null);

//     try {
    
//       const geoRes = await fetch(
//         `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
//           query
//         )}&count=1`
//       );
//       if (!geoRes.ok) throw new Error("Failed to lookup location");
//       const geoJson = await geoRes.json();
//       if (!geoJson.results || geoJson.results.length === 0) {
//         throw new Error("Location not found");
//       }
//       const { latitude, longitude, name, country, timezone } = geoJson.results[0];

     
//       const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&temperature_unit=celsius&windspeed_unit=kmh&timezone=${encodeURIComponent(
//         timezone || "auto"
//       )}`;
//       const wRes = await fetch(weatherUrl);
//       if (!wRes.ok) throw new Error("Failed to fetch weather");
//       const wJson = await wRes.json();

//       if (!wJson.current_weather) throw new Error("No current weather available");

//       setWeatherData({
//         place: `${name}, ${country}`,
//         timezone: wJson.timezone || timezone || "auto",
//         current: wJson.current_weather,
//       });
//     } catch (error) {
//       setErr(error.message || "Unknown error");
//     } finally {
//       setLoading(false);
//     }
//   };

  
//   const useMyLocation = () => {
//     if (!navigator.geolocation) {
//       setErr("Geolocation not supported by this browser.");
//       return;
//     }
//     setLoading(true);
//     setErr(null);
//     setWeatherData(null);

//     navigator.geolocation.getCurrentPosition(
//       async (pos) => {
//         try {
//           const lat = pos.coords.latitude;
//           const lon = pos.coords.longitude;

          
//           const geoRes = await fetch(
//             `https://geocoding-api.open-meteo.com/v1/search?latitude=${lat}&longitude=${lon}&count=1`
//           );
//           const geoJson = await geoRes.json();
//           const place = geoJson?.results?.[0]
//             ? `${geoJson.results[0].name}, ${geoJson.results[0].country}`
//             : `${lat.toFixed(3)}, ${lon.toFixed(3)}`;

//           const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&temperature_unit=celsius&windspeed_unit=kmh&timezone=auto`;
//           const wRes = await fetch(weatherUrl);
//           const wJson = await wRes.json();

//           if (!wJson.current_weather) throw new Error("No current weather available");

//           setWeatherData({
//             place,
//             timezone: wJson.timezone || "auto",
//             current: wJson.current_weather,
//           });
//         } catch (error) {
//           setErr(error.message || "Failed to fetch weather for your location");
//         } finally {
//           setLoading(false);
//         }
//       },
//       (err) => {
//         setLoading(false);
//         setErr("Geolocation permission denied or unavailable.");
//       }
//     );
//   };

//   return (
//     <div className="app">
//       <h1>Weather Now</h1>

//       <form onSubmit={searchCity} className="search-form">
//         <input
//           value={query}
//           onChange={(e) => setQuery(e.target.value)}
//           placeholder="Enter city (e.g., London)"
//           aria-label="City name"
//         />
//         <button type="submit" disabled={loading}>Search</button>
//         <button type="button" onClick={useMyLocation} disabled={loading}>
//           Use my location
//         </button>
//       </form>

//       {loading && <p className="status">Loading…</p>}
//       {err && <p className="error">Error: {err}</p>}
//       {weatherData && <WeatherCard data={weatherData} />}
//       <footer className="attribution">
//         Powered by Open-Meteo (no API key required). :contentReference[oaicite:4]{index=4}
//       </footer>
//     </div>
//   );
// }

// export default App;
import React, { useState } from "react";
import WeatherCard from "./WeatherCard";
import "./App.css";

function App() {
  const [query, setQuery] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);

  // Search city weather
  const searchCity = async (e) => {
    e?.preventDefault();
    if (!query) return;
    setLoading(true);
    setErr(null);
    setWeatherData(null);

    try {
      // Geocode city
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
          query
        )}&count=1`
      );
      if (!geoRes.ok) throw new Error("Failed to lookup location");
      const geoJson = await geoRes.json();
      if (!geoJson.results || geoJson.results.length === 0) {
        throw new Error("Location not found");
      }

      const { latitude, longitude, name, country, timezone } =
        geoJson.results[0];

      // Fetch weather
      const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&temperature_unit=celsius&windspeed_unit=kmh&timezone=${encodeURIComponent(
        timezone || "auto"
      )}`;
      const wRes = await fetch(weatherUrl);
      if (!wRes.ok) throw new Error("Failed to fetch weather");
      const wJson = await wRes.json();

      if (!wJson.current_weather)
        throw new Error("No current weather available");

      setWeatherData({
        place: `${name}, ${country}`,
        timezone: wJson.timezone || timezone || "auto",
        current: wJson.current_weather,
      });
    } catch (error) {
      setErr(error.message || "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  // Get weather using device location
  const useMyLocation = () => {
    if (!navigator.geolocation) {
      setErr("Geolocation not supported by this browser.");
      return;
    }

    setLoading(true);
    setErr(null);
    setWeatherData(null);

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const lat = pos.coords.latitude;
          const lon = pos.coords.longitude;

          // Reverse geocode to get name
          const geoRes = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?latitude=${lat}&longitude=${lon}&count=1`
          );
          const geoJson = await geoRes.json();
          const place = geoJson?.results?.[0]
            ? `${geoJson.results[0].name}, ${geoJson.results[0].country}`
            : `${lat.toFixed(3)}, ${lon.toFixed(3)}`;

          // Fetch weather
          const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&temperature_unit=celsius&windspeed_unit=kmh&timezone=auto`;
          const wRes = await fetch(weatherUrl);
          const wJson = await wRes.json();

          if (!wJson.current_weather)
            throw new Error("No current weather available");

          setWeatherData({
            place,
            timezone: wJson.timezone || "auto",
            current: wJson.current_weather,
          });
        } catch (error) {
          setErr(error.message || "Failed to fetch weather for your location");
        } finally {
          setLoading(false);
        }
      },
      (err) => {
        setLoading(false);
        setErr("Geolocation permission denied or unavailable.");
      }
    );
  };

  return (
    <div className="app">
      <h1>Weather Now</h1>

      <form onSubmit={searchCity} className="search-form">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Enter city (e.g., London)"
          aria-label="City name"
        />
        <button type="submit" disabled={loading}>
          Search
        </button>
        <button type="button" onClick={useMyLocation} disabled={loading}>
          Use my location
        </button>
      </form>

      {loading && <p className="status">Loading…</p>}
      {err && <p className="error">Error: {err}</p>}
      {weatherData && <WeatherCard data={weatherData} />}

      <footer className="attribution">
        Powered by Open-Meteo (no API key required).
      </footer>
    </div>
  );
}

export default App;
