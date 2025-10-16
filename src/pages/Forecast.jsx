import { useState } from "react";
import axios from "axios";

function Forecast() {
  const [city, setCity] = useState("");
  const [forecast, setForecast] = useState([]);
  const [unit, setUnit] = useState("metric");
  const [loading, setLoading] = useState(false);

  const apiKey = "052b896fee0c859c9d3faa3f7203b68a";

  const fetchForecast = async () => {
    if (!city) return;
    setLoading(true);
    try {
      const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=${unit}`;
      const res = await axios.get(url);
      setForecast(res.data.list.slice(0, 10));
      setLoading(false);
      document.body.className = res.data.list[0].weather[0].main.toLowerCase();
    } catch (error) {
      console.error(error);
      setLoading(false);
      alert("City not found!");
    }
  };

  const toggleUnit = () => setUnit(prev => prev === "metric" ? "imperial" : "metric");

  return (
    <div className="container">
      <h1>5-Day Forecast</h1>
      <input
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={fetchForecast}>Search</button>
      <button onClick={toggleUnit}>Toggle °C/°F</button>

      {loading && <p>Loading...</p>}

      <div className="forecast-grid">
        {forecast.map((item, i) => (
          <div key={i} className="card">
            <p>{item.dt_txt}</p>
            <img
              src={`http://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
              alt="weather icon"
            />
            <p>Temp: {item.main.temp}°{unit === "metric" ? "C" : "F"}</p>
            <p>Condition: {item.weather[0].description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Forecast;
