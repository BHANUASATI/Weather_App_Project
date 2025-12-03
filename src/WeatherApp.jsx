import { useState, useEffect } from "react";
import { Sun, Moon, Cloud, Wind, Droplets, Eye, Gauge, Sunrise, Sunset } from "lucide-react";
import "./WeatherApp.css";

export default function WeatherApp() {
  const [city, setCity] = useState("London");
  const [searchInput, setSearchInput] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isDark, setIsDark] = useState(false);
  const API_KEY = "26f4853dfbb57b605f98ff88f1fa19e0";

  const getWeatherIcon = (iconCode) => {
    const icons = {
      "01d": "☀️",
      "01n": "🌙",
      "02d": "⛅",
      "02n": "☁️",
      "03d": "☁️",
      "03n": "☁️",
      "04d": "☁️",
      "04n": "☁️",
      "09d": "🌧️",
      "09n": "🌧️",
      "10d": "🌦️",
      "10n": "🌧️",
      "11d": "⛈️",
      "11n": "⛈️",
      "13d": "❄️",
      "13n": "❄️",
      "50d": "🌫️",
      "50n": "🌫️",
    };
    return icons[iconCode] || "☁️";
  };

  const convertUnixToTime = (unixTime) => {
    return new Date(unixTime * 1000).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  const fetchWeather = async (cityName) => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`
      );
      if (!response.ok) throw new Error("City not found");
      const data = await response.json();
      setWeather(data);
    } catch (err) {
      setError(err.message);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather(city);
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") setIsDark(true);
  }, []);

  useEffect(() => {
    localStorage.setItem("theme", isDark ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
  }, [isDark]);

  const handleSearch = () => {
    if (searchInput.trim()) {
      setCity(searchInput);
      fetchWeather(searchInput);
      setSearchInput("");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <div className={`weather-container ${isDark ? "dark" : "light"}`}>
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <h1 className="app-title">WeatherHub</h1>
          <button
            className="theme-toggle"
            onClick={() => setIsDark(!isDark)}
            aria-label="Toggle theme"
          >
            {isDark ? <Sun size={24} /> : <Moon size={24} />}
          </button>
        </div>
      </header>

      <main className="main-content">
        {/* Search Section */}
        <section className="search-section">
          <div className="search-container">
            <input
              type="text"
              placeholder="Search for a city..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyPress={handleKeyPress}
              className="search-input"
            />
            <button onClick={handleSearch} className="search-button">
              Search
            </button>
          </div>
        </section>

        {/* Loading State */}
        {loading && (
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Loading weather data...</p>
          </div>
        )}

        {/* Error State */}
        {error && <div className="error-message">⚠️ {error}</div>}

        {/* Weather Display */}
        {weather && !loading && (
          <div className="weather-content">
            {/* Main Weather Card */}
            <section className="main-weather-card">
              <div className="weather-top">
                <div className="weather-info-left">
                  <h2 className="city-name">
                    {weather.name}, {weather.sys.country}
                  </h2>
                  <p className="weather-description">
                    {weather.weather[0].description.charAt(0).toUpperCase() +
                      weather.weather[0].description.slice(1)}
                  </p>
                </div>
                <div className="weather-icon-large">
                  {getWeatherIcon(weather.weather[0].icon)}
                </div>
              </div>

              <div className="temperature-section">
                <span className="temperature">
                  {Math.round(weather.main.temp)}°C
                </span>
                <div className="temp-details">
                  <p>
                    <span>Feels Like:</span> {Math.round(weather.main.feels_like)}°C
                  </p>
                  <p>
                    <span>Min:</span> {Math.round(weather.main.temp_min)}°C |{" "}
                    <span>Max:</span> {Math.round(weather.main.temp_max)}°C
                  </p>
                </div>
              </div>
            </section>

            {/* Weather Details Grid */}
            <section className="weather-details-grid">
              {/* Humidity Card */}
              <div className="detail-card">
                <div className="detail-icon humidity">
                  <Droplets size={24} />
                </div>
                <div className="detail-content">
                  <p className="detail-label">Humidity</p>
                  <p className="detail-value">{weather.main.humidity}%</p>
                </div>
              </div>

              {/* Wind Speed Card */}
              <div className="detail-card">
                <div className="detail-icon wind">
                  <Wind size={24} />
                </div>
                <div className="detail-content">
                  <p className="detail-label">Wind Speed</p>
                  <p className="detail-value">{weather.wind.speed.toFixed(1)} m/s</p>
                </div>
              </div>

              {/* Pressure Card */}
              <div className="detail-card">
                <div className="detail-icon pressure">
                  <Gauge size={24} />
                </div>
                <div className="detail-content">
                  <p className="detail-label">Pressure</p>
                  <p className="detail-value">{weather.main.pressure} hPa</p>
                </div>
              </div>

              {/* Visibility Card */}
              <div className="detail-card">
                <div className="detail-icon visibility">
                  <Eye size={24} />
                </div>
                <div className="detail-content">
                  <p className="detail-label">Visibility</p>
                  <p className="detail-value">
                    {(weather.visibility / 1000).toFixed(1)} km
                  </p>
                </div>
              </div>

              {/* Sunrise Card */}
              <div className="detail-card">
                <div className="detail-icon sunrise">
                  <Sunrise size={24} />
                </div>
                <div className="detail-content">
                  <p className="detail-label">Sunrise</p>
                  <p className="detail-value">
                    {convertUnixToTime(weather.sys.sunrise)}
                  </p>
                </div>
              </div>

              {/* Sunset Card */}
              <div className="detail-card">
                <div className="detail-icon sunset">
                  <Sunset size={24} />
                </div>
                <div className="detail-content">
                  <p className="detail-label">Sunset</p>
                  <p className="detail-value">
                    {convertUnixToTime(weather.sys.sunset)}
                  </p>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Empty State */}
        {!weather && !loading && !error && (
          <div className="empty-state">
            <Cloud size={48} />
            <p>Enter a city name to get started</p>
          </div>
        )}
      </main>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');

        :root {
          --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          --secondary-gradient: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
          --light-bg: #f0f4f8;
          --light-card-bg: #ffffff;
          --light-text: #1a1a1a;
          --light-text-secondary: #666666;
          --light-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          --light-border: #e0e0e0;
          
          --dark-bg: #0f1419;
          --dark-card-bg: #1a1f2e;
          --dark-text: #ffffff;
          --dark-text-secondary: #b0b0b0;
          --dark-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
          --dark-border: #2a3342;
        }
          

        .weather-container {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          transition: background-color 0.3s ease;
        }

        .weather-container.light {
          background: var(--light-bg);
          color: var(--light-text);
        }

        .weather-container.dark {
          background: var(--dark-bg);
          color: var(--dark-text);
        }

        /* Header */
        .header {
          background: var(--primary-gradient);
          padding: 1.5rem 2rem;
          box-shadow: 0 5px 20px rgba(102, 126, 234, 0.4);
        }

        .header-content {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .app-title {
          font-size: 2.5rem;
          font-weight: 700;
          color: white;
          letter-spacing: -0.5px;
        }

        .theme-toggle {
          background: rgba(255, 255, 255, 0.2);
          border: 2px solid rgba(255, 255, 255, 0.3);
          color: white;
          padding: 0.7rem;
          border-radius: 12px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
          font-size: 1.2rem;
        }

        .theme-toggle:hover {
          background: rgba(255, 255, 255, 0.3);
          transform: scale(1.05);
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        }

        /* Main Content */
        .main-content {
          flex: 1;
          max-width: 1200px;
          margin: 0 auto;
          padding: 2rem;
          width: 100%;
        }

        /* Search Section */
        .search-section {
          margin-bottom: 3rem;
        }

        .search-container {
          display: flex;
          gap: 1rem;
          max-width: 500px;
        }

        .search-input {
          flex: 1;
          padding: 1rem;
          border: 2px solid;
          border-color: var(--light-border);
          border-radius: 12px;
          font-size: 1rem;
          font-family: 'Poppins', sans-serif;
          transition: all 0.3s ease;
          background: var(--light-card-bg);
          color: var(--light-text);
        }

        .weather-container.dark .search-input {
          background: var(--dark-card-bg);
          color: var(--dark-text);
          border-color: var(--dark-border);
        }

        .search-input:focus {
          outline: none;
          border-color: #667eea;
          box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
        }

        .search-button {
          padding: 1rem 2rem;
          background: var(--primary-gradient);
          color: white;
          border: none;
          border-radius: 12px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 5px 15px rgba(102, 126, 234, 0.3);
        }

        .search-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(102, 126, 234, 0.4);
        }

        .search-button:active {
          transform: translateY(0);
        }

        /* Loading State */
        .loading-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 4rem 2rem;
          gap: 1.5rem;
        }

        .spinner {
          width: 50px;
          height: 50px;
          border: 4px solid;
          border-color: var(--light-border);
          border-top-color: #667eea;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }

        .weather-container.dark .spinner {
          border-color: var(--dark-border);
          border-top-color: #667eea;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .loading-container p {
          font-size: 1.1rem;
          color: var(--light-text-secondary);
        }

        .weather-container.dark .loading-container p {
          color: var(--dark-text-secondary);
        }

        /* Error Message */
        .error-message {
          background: rgba(245, 87, 108, 0.1);
          border-left: 4px solid #f5576c;
          padding: 1rem;
          border-radius: 8px;
          color: #f5576c;
          font-weight: 500;
          margin-bottom: 2rem;
          animation: slideDown 0.3s ease;
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Weather Content */
        .weather-content {
          animation: fadeIn 0.5s ease;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        /* Main Weather Card */
        .main-weather-card {
          background: var(--light-card-bg);
          border-radius: 20px;
          padding: 2.5rem;
          margin-bottom: 2rem;
          box-shadow: var(--light-shadow);
          border: 1px solid var(--light-border);
          transition: all 0.3s ease;
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(240, 244, 248, 0.5) 100%);
        }

        .weather-container.dark .main-weather-card {
          background: linear-gradient(135deg, rgba(26, 31, 46, 0.8) 0%, rgba(15, 20, 25, 0.8) 100%);
          box-shadow: var(--dark-shadow);
          border-color: var(--dark-border);
        }

        .weather-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 2rem;
          gap: 2rem;
        }

        .weather-info-left h2 {
          font-size: 2rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
        }

        .weather-description {
          font-size: 1.1rem;
          color: var(--light-text-secondary);
        }

        .weather-container.dark .weather-description {
          color: var(--dark-text-secondary);
        }

        .weather-icon-large {
          font-size: 5rem;
          animation: float 3s ease-in-out infinite;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        .temperature-section {
          display: flex;
          align-items: flex-end;
          gap: 2rem;
        }

        .temperature {
          font-size: 4rem;
          font-weight: 700;
          background: var(--primary-gradient);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .temp-details {
          font-size: 1rem;
          color: var(--light-text-secondary);
        }

        .weather-container.dark .temp-details {
          color: var(--dark-text-secondary);
        }

        .temp-details p {
          margin: 0.3rem 0;
        }

        .temp-details span {
          font-weight: 600;
          color: var(--light-text);
        }

        .weather-container.dark .temp-details span {
          color: var(--dark-text);
        }

        /* Weather Details Grid */
        .weather-details-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1.5rem;
          margin-top: 2rem;
        }

        .detail-card {
          background: var(--light-card-bg);
          border-radius: 15px;
          padding: 1.5rem;
          display: flex;
          align-items: center;
          gap: 1.5rem;
          box-shadow: var(--light-shadow);
          border: 1px solid var(--light-border);
          transition: all 0.3s ease;
          cursor: pointer;
        }

        .weather-container.dark .detail-card {
          background: var(--dark-card-bg);
          box-shadow: var(--dark-shadow);
          border-color: var(--dark-border);
        }

        .detail-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 15px 40px rgba(102, 126, 234, 0.2);
        }

        .weather-container.dark .detail-card:hover {
          box-shadow: 0 15px 40px rgba(102, 126, 234, 0.15);
        }

        .detail-icon {
          width: 50px;
          height: 50px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 1.5rem;
          flex-shrink: 0;
        }

        .detail-icon.humidity {
          background: linear-gradient(135deg, #667eea, #764ba2);
        }

        .detail-icon.wind {
          background: linear-gradient(135deg, #f093fb, #f5576c);
        }

        .detail-icon.pressure {
          background: linear-gradient(135deg, #4facfe, #00f2fe);
        }

        .detail-icon.visibility {
          background: linear-gradient(135deg, #fa709a, #fee140);
        }

        .detail-icon.sunrise {
          background: linear-gradient(135deg, #ffa400, #ff6b00);
        }

        .detail-icon.sunset {
          background: linear-gradient(135deg, #ff6b6b, #feca57);
        }

        .detail-content {
          flex: 1;
        }

        .detail-label {
          font-size: 0.9rem;
          color: var(--light-text-secondary);
          margin-bottom: 0.5rem;
          font-weight: 500;
        }

        .weather-container.dark .detail-label {
          color: var(--dark-text-secondary);
        }

        .detail-value {
          font-size: 1.4rem;
          font-weight: 700;
          color: var(--light-text);
        }

        .weather-container.dark .detail-value {
          color: var(--dark-text);
        }

        /* Empty State */
        .empty-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 4rem 2rem;
          gap: 1rem;
          color: var(--light-text-secondary);
        }

        .weather-container.dark .empty-state {
          color: var(--dark-text-secondary);
        }

        .empty-state p {
          font-size: 1.2rem;
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .app-title {
            font-size: 1.8rem;
          }

          .header {
            padding: 1.2rem 1.5rem;
          }

          .main-content {
            padding: 1.5rem;
          }

          .search-container {
            max-width: 100%;
            flex-direction: column;
          }

          .search-input, .search-button {
            width: 100%;
          }

          .main-weather-card {
            padding: 1.5rem;
          }

          .weather-top {
            flex-direction: column;
            align-items: center;
            text-align: center;
            gap: 1rem;
          }

          .weather-icon-large {
            font-size: 4rem;
          }

          .temperature {
            font-size: 3rem;
          }

          .temperature-section {
            flex-direction: column;
            gap: 1rem;
          }

          .weather-details-grid {
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 1rem;
          }

          .detail-card {
            padding: 1rem;
            gap: 1rem;
          }

          .detail-icon {
            width: 45px;
            height: 45px;
          }

          .detail-value {
            font-size: 1.1rem;
          }
        }

        @media (max-width: 480px) {
          .app-title {
            font-size: 1.5rem;
          }

          .header-content {
            gap: 1rem;
          }

          .main-content {
            padding: 1rem;
          }

          .main-weather-card {
            padding: 1rem;
            margin-bottom: 1.5rem;
          }

          .weather-info-left h2 {
            font-size: 1.5rem;
          }

          .weather-description {
            font-size: 0.95rem;
          }

          .temperature {
            font-size: 2.5rem;
          }

          .weather-icon-large {
            font-size: 3.5rem;
          }

          .temp-details {
            font-size: 0.9rem;
          }

          .weather-details-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 0.8rem;
          }

          .detail-card {
            padding: 0.8rem;
            gap: 0.8rem;
            flex-direction: column;
            text-align: center;
          }

          .detail-icon {
            width: 40px;
            height: 40px;
          }

          .detail-label {
            font-size: 0.8rem;
          }

          .detail-value {
            font-size: 1rem;
          }
        }
      `}</style>
    </div>
  );
}