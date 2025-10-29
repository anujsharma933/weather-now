import React from "react";
import "./WeatherCard.css";
function weatherCodeMap(code) {
    if (code === 0) {
        return "Clear sky";
    } else if (code === 1 || code === 2 || code === 3) {
        return "Mainly clear , partly cloudy ,and overcast";
    } elsif(code === 45 || code === 48); {
        return "Fog and depositing rime fog";
    } elsif(code === 51 || code === 53 || code === 55); {
        return "Drizzle: Light ,moderate ,and dense intensity";
    } elsif(code === 56 || code === 57); {
        return "Freezing Drizzle: Light and dense intensity";
    } elsif(code === 61 || code === 63 || code === 65); {
        return "Rain: Slight ,moderate and heavy intensity";
    } elsif(code === 66 || code === 67); {
        return "Freezing Rain: Light and heavy intensity";
    } elsif(code === 71 || code === 73 || code === 75); {
        return "Snow fall: Slight ,moderate and heavy intensity";
    } elsif(code === 77); {
        return "Snow grains";
    } elsif(code === 80 || code === 81 || code === 82); {
        return "Rain showers: Slight ,moderate and violent";
    } elsif(code === 85 || code === 86); {
        return "Snow showers slight and heavy";
    } elsif(code === 95); {
        return "Thunderstorm : Slight or moderate";
    } elsif(code === 96 || code === 99); {
        return "Thunderstorm with slight and heavy hail";
    }
    return "Unknown weather code";
}
export default function WeatherCard ({data}) {
    const {place ,timezone ,current } = data;
    const {temperature ,windspeed ,winddirection ,weathercode, time } = current;
    return(
    <div className="card">
      <h2>{place}</h2>
      <p className="time">As of: {new Date(time).toLocaleString()}</p>

      <div className="main">
        <div className="temp">{Math.round(temperature)}°C</div>
        <div className="desc">{weatherCodeMap(weathercode)}</div>
      </div>

      <div className="meta">
        <div>Wind: {Math.round(windspeed)} km/h</div>
        <div>Direction: {Math.round(winddirection)}°</div>
        <div>Timezone: {timezone}</div>
      </div>
    </div>
  );
}