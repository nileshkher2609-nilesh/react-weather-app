import React from "react";

const WeatherCard = ({ data }) => {
  // if (!data) return null;

  const { name, main, weather } = data;

  return (
    <div className="mt-5 bg-white/20 p-5 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold">{name}</h2>

      <h1 className="text-4xl font-semibold">{Math.round(main.temp)}°C</h1>

      <p className="text-lg">{weather[0].description}</p>

      <p>Humidity: {main.humidity}%</p>
      <img
        src={`https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`}
        alt="weather icon"
      />
    </div>
  );
};

export default WeatherCard;
