import { useState } from "react";
import "./App.css";
import { WeatherDetail } from "./components/WeatherDetail";

function WeatherApp() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const API_KEY = import.meta.env.VITE_OPENWEATHER_KEY;
  const searchweather = async (e) => {
    e.preventDefault();

    // basic validation
    if (!city.trim()) {
      setError("Please enter a city name");
      setWeather(null);
      return;
    }
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          city
        )}units=metric&appid=${API_KEY}`
      );
      if (!response.ok) {
        if (response.status === 404) {
          setError("City not found");
        }
        throw new Error("Something went wrong");
      }
      const data = await response.json();
      setWeather(data);
    } catch (err) {
      console.error(err);
      setError(err.message);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="app">
      <h1 className="title">Weather App</h1>
      <h2 className="">Get current weather for any city</h2>

      <form className="form" onSubmit={searchweather}>
        <input
          type="text"
          placeholder="Enter City..."
          className="input"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          disabled={loading}
        />
        <button type="submit" className="button" disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </button>
      </form>
      {/* Error message */}
      {error && <p className="error">{error}</p>}

      {/* Weather result */}
      {weather && (
        <div className="card">
          <h2 className="city">{weather.name}</h2>
          <p className="temp">{Math.round(weather.main.temp)}°C</p>
          <p className="desc">{weather.weather[0].description}</p>

          <div className="row">
            <WeatherDetail
              label="Humidity"
              value={`${weather.main.humidity}%`}
            />
            <WeatherDetail label="Wind" value={`${weather.wind.speed} m/s`} />
          </div>
        </div>
      )}
      <p>You typed: {city}</p>
    </div>
  );
}

export default WeatherApp;
