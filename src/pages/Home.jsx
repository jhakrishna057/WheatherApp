import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Home() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [unit, setUnit] = useState("metric"); // metric = °C, imperial = °F
  const [history, setHistory] = useState([]);

  const apiKey = "052b896fee0c859c9d3faa3f7203b68a";

  const fetchWeather = async (searchCity = city) => {
    if (!searchCity) return;
    setLoading(true);
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${searchCity}&appid=${apiKey}&units=${unit}`;
      const res = await axios.get(url);
      setWeather(res.data);
      setLoading(false);

      // Update search history
      setHistory((prev) => {
        const newHistory = [searchCity, ...prev.filter(c => c !== searchCity)];
        return newHistory.slice(0, 5); // keep last 5
      });

      // Update body class for background
      document.body.className = res.data.weather[0].main.toLowerCase();

    } catch (error) {
      console.error(error);
      setLoading(false);
      alert("City not found!");
    }
  };

  // Toggle unit
  const toggleUnit = () => {
    setUnit((prev) => (prev === "metric" ? "imperial" : "metric"));
  };

  // Refetch weather if unit changes
  useEffect(() => {
    if (weather) fetchWeather(weather.name);
  }, [unit]);

  return (
    <div className="container">
      <h1>Weather App</h1>
      <input
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={() => fetchWeather()}>Search</button>
      <button onClick={toggleUnit}>Toggle °C/°F</button>

      {history.length > 0 && (
        <div className="history">
          <p>Recent Searches:</p>
          {history.map((c, i) => (
            <button key={i} onClick={() => fetchWeather(c)}>{c}</button>
          ))}
        </div>
      )}

      {loading && <p>Loading...</p>}

      {weather && !loading && (
        <div className="card">
          <h2>{weather.name}</h2>
          <img
            src={`http://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt="weather icon"
          />
          <p>Temp: {weather.main.temp}°{unit === "metric" ? "C" : "F"}</p>
          <p>Condition: {weather.weather[0].description}</p>
          <Link to={`/details/${weather.name}`}>View Details</Link>
        </div>
      )}
    </div>
  );
}

export default Home;
