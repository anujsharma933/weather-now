import React from "react";
import { motion } from "framer-motion";
import { WiDaySunny, WiCloud, WiRain, WiSnow, WiThunderstorm } from "react-icons/wi";

const getIcon = (code) => {
  if (code === 0) return <WiDaySunny size={64} className="text-yellow-400" />;
  if (code >= 1 && code <= 3) return <WiCloud size={64} className="text-gray-200" />;
  if (code >= 45 && code <= 67) return <WiRain size={64} className="text-blue-300" />;
  if (code >= 71 && code <= 77) return <WiSnow size={64} className="text-blue-100" />;
  if (code >= 95) return <WiThunderstorm size={64} className="text-yellow-200" />;
  return <WiCloud size={64} className="text-gray-400" />;
};

function WeatherCard({ data }) {
  const { place, current } = data;
  return (
    <motion.div
      className="mt-6 p-6 rounded-xl bg-white/20 backdrop-blur-lg shadow-xl flex flex-col items-center gap-3 text-center"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <h2 className="text-xl font-semibold">{place}</h2>
      <div>{getIcon(current.weathercode)}</div>
      <div className="text-5xl font-bold">{Math.round(current.temperature)}°C</div>
      <p className="text-sm text-white/80">Wind: {current.windspeed} km/h</p>
      <p className="text-xs text-white/60">Time: {current.time}</p>
    </motion.div>
  );
}

export default WeatherCard;
