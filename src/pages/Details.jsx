import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function Details() {
  const { city } = useParams();
  const [weather, setWeather] = useState(null);
  const [unit, setUnit] = useState("metric");
  const [loading, setLoading] = useState(false);

  const apiKey = "052b896fee0c859c9d3faa3f7203b68a";

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=${unit}`;
        const res = await axios.get(url);
        setWeather(res.data);
        setLoading(false);
        document.body.className = res.data.weather[0].main.toLowerCase();
      } catch (error) {
        console.error(error);
        setLoading(false);
        alert("City not found!");
      }
    };
    fetchData();
  }, [city, unit]);

  if (loading) return <p>Loading...</p>;
  if (!weather) return null;

  const toggleUnit = () => setUnit((prev) => (prev === "metric" ? "imperial" : "metric"));

  return (
    <div className="container">
      <h2>Weather Details: {city}</h2>
      <button onClick={toggleUnit}>Toggle °C/°F</button>
      <img
        src={`http://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
        alt="weather icon"
      />
      <p>Temperature: {weather.main.temp}°{unit === "metric" ? "C" : "F"}</p>
      <p>Feels Like: {weather.main.feels_like}°{unit === "metric" ? "C" : "F"}</p>
      <p>Humidity: {weather.main.humidity}%</p>
      <p>Wind Speed: {weather.wind.speed} {unit === "metric" ? "m/s" : "mph"}</p>
      <p>Sunrise: {new Date(weather.sys.sunrise * 1000).toLocaleTimeString()}</p>
      <p>Sunset: {new Date(weather.sys.sunset * 1000).toLocaleTimeString()}</p>
    </div>
  );
}

export default Details;
