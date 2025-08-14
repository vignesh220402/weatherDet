import React, { useState } from 'react';
import axios from 'axios';
import './WeatherApp.css';

const WeatherApp = () => {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // OpenWeatherMap API key - you should replace this with your own API key
  const API_KEY = '5f472b7acba333cd8a035ea85a0d4d4c'; // Example API key

  const fetchWeather = async () => {
    if (!city.trim()) {
      setError('Please enter a city name');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`);
      setWeatherData(response.data);
      setLoading(false)

    } catch (err) {
      setError('City not found or API error. Please try again.', err.response.data.message);
      setWeatherData(null);
      setLoading(false)
    }

  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      fetchWeather();
    }
  };
  const handleReset = () => {
    setCity("")
    setError("")
    setWeatherData(null)
  }
  if (weatherData && weatherData.main.temp > 30) {
    document.body.style.backgroundColor = " rgba(188, 8, 8, 0.7)";
  }
  else if(weatherData&&weatherData.main.temp>5&&weatherData.main.temp<=30){
     document.body.style.backgroundColor = " rgba(43, 175, 43, 0.31)";
  }
  else{
    document.body.style.backgroundColor = "";
  }
  return (
    <div className="weather-container">
      <h1>Get Your Weather</h1>

      <div className="search-container">
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <button onClick={fetchWeather}>Search</button>

      </div>

      {loading && <div className="loading">Loading weather data...</div>}

      {error && <div className="error">{error}</div>}

      {weatherData && (
        <div className="weather-info">
          <h2>{weatherData.name}, {weatherData.sys.country}</h2>

          <div className="weather-main">
            <img
              src={`http://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
              alt={weatherData.weather[0].description}
            />
            <div className="temperature">
              {Math.round(weatherData.main.temp)}°C
            </div>
          </div>

          <div className="weather-description">
            {weatherData.weather[0].description}
          </div>

          <div className="weather-details">
            <div className="detail">
              <span className="label">Min/Max:</span>
              <span className="value">
                {Math.round(weatherData.main.temp_min)}°C / {Math.round(weatherData.main.temp_max)}°C
              </span>
            </div>

            <div className="detail">
              <span className="label">Humidity:</span>
              <span className="value">{weatherData.main.humidity}%</span>
            </div>

            <div className="detail">
              <span className="label">Wind:</span>
              <span className="value">{weatherData.wind.speed} m/s</span>
            </div>
          </div>
          <button onClick={handleReset} className='reset'>Reset</button>
        </div>
      )}
    </div>
  );
};

export default WeatherApp;