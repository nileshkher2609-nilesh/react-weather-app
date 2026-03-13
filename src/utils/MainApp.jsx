import { useState, useEffect } from "react";
import SearchBar from "../components/SearchBar";
import WeatherCard from "../components/WeatherCard";

function MainApp() {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState(null);

  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
  useEffect(() => {
    if (!city) return;
    const fetchWeatherData = async () => {
      try {
        setError(null);
        const res = await fetch (`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`)
        const data = await res.json()

        if (data.cod == 404) {
            setError("Some Error Occured")
            setWeatherData(null)
        } else {
            setWeatherData(data)
        }

      } catch (error) {
        setError("Something Went Wrong!!!")
      }
    };
    fetchWeatherData()
  }, [city]);
  return(
    <div className="p-5 text-center">
        <SearchBar onSearch ={setCity}/>
        {error && <p className="text-red-500">{error}</p>}
        {weatherData && <WeatherCard data={weatherData} />}
    </div>
  )
}

export default MainApp;
