import React, { useState, useEffect } from 'react';
import { Search, CloudMoon, Loader2, ThermometerSun, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { getWeather, searchCities } from './api/weather';
import CurrentWeather from './components/CurrentWeather';
import Forecast from './components/Forecast';
import HistoryView from './components/HistoryView';

function App() {
  const [query, setQuery] = useState('New York');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [activeTab, setActiveTab] = useState('current'); // 'current' or 'history'

  useEffect(() => {
    handleSearch(query);
  }, []);

  const handleSearch = async (city) => {
    setLoading(true);
    setError(null);
    setSuggestions([]);
    try {
      const data = await getWeather(city);
      setWeatherData(data);
    } catch (err) {
      setError(err.response?.data?.error?.message || 'Failed to fetch weather data. Please check your API key.');
    } finally {
      setLoading(false);
    }
  };

  const onInputChange = async (e) => {
    const value = e.target.value;
    setQuery(value);
    if (value.length >= 3) {
      const results = await searchCities(value);
      setSuggestions(results);
    } else {
      setSuggestions([]);
    }
  };

  return (
    <div className="container min-h-screen relative z-10">
      <header className="flex flex-col lg:flex-row justify-between items-center gap-8 mb-16 py-10">
        <div className="flex items-center gap-4">
          <motion.div
            whileHover={{ rotate: 180 }}
            transition={{ duration: 0.5 }}
            className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex-center shadow-xl shadow-blue-500/20"
          >
            <CloudMoon className="text-white" size={32} />
          </motion.div>
          <div>
            <h1 className="text-3xl font-black brand tracking-tight bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">SKYCAST</h1>
            <p className="text-xs text-blue-400 font-bold uppercase tracking-[0.2em]">Atmospheric Intelligence</p>
          </div>
        </div>

        <div className="relative w-full max-w-xl">
          <div className="glass flex items-center px-4 focus-within:border-blue-500/50 transition-colors">
            <Search className="text-gray-400 ml-2" size={20} />
            <input
              type="text"
              className="bg-transparent border-none outline-none py-5 px-4 text-white w-full font-medium"
              placeholder="Detect weather in your city..."
              value={query}
              onChange={onInputChange}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch(query)}
            />
          </div>


          <AnimatePresence>
            {suggestions.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute top-full left-0 right-0 mt-2 glass z-50 overflow-hidden"
              >
                {suggestions.map((city) => (
                  <div
                    key={city.id}
                    className="p-4 hover:bg-white/5 cursor-pointer border-b border-white/5 last:border-0 transition-colors"
                    onClick={() => {
                      setQuery(city.name);
                      handleSearch(city.name);
                    }}
                  >
                    <p className="font-medium">{city.name}</p>
                    <p className="text-xs text-gray-400">{city.region}, {city.country}</p>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      <div className="flex gap-4 mb-8">
        <button
          className={`px-6 py-2 rounded-xl font-semibold transition-all ${activeTab === 'current' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white bg-white/5'}`}
          onClick={() => setActiveTab('current')}
        >
          Daily View
        </button>
        <button
          className={`px-6 py-2 rounded-xl font-semibold transition-all ${activeTab === 'history' ? 'bg-purple-600 text-white' : 'text-gray-400 hover:text-white bg-white/5'}`}
          onClick={() => setActiveTab('history')}
        >
          History
        </button>
      </div>

      <main>
        <AnimatePresence>
          {weatherData?.isDemo && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="bg-orange-500/10 border border-orange-500/20 p-4 rounded-2xl mb-8 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-orange-500/20 flex-center">
                    <AlertCircle className="text-orange-500" size={16} />
                  </div>
                  <p className="text-orange-200 text-sm font-medium">
                    <span className="font-bold">Demo Mode Active:</span> Weatherstack API limit reached. Showing cached data for Bengaluru.
                  </p>
                </div>
                <button
                  onClick={() => handleSearch(query)}
                  className="text-xs font-bold uppercase tracking-widest text-orange-500 hover:text-orange-400"
                >
                  Retry API
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {loading ? (

          <div className="flex flex-col items-center justify-center py-32 opacity-50">
            <Loader2 className="animate-spin mb-4" size={48} />
            <p className="font-medium text-lg">Brewing your weather data...</p>
          </div>
        ) : error ? (
          <div className="glass p-12 text-center max-w-2xl mx-auto border-red-500/20">
            <AlertCircle className="mx-auto text-red-500 mb-4" size={48} />
            <h2 className="text-2xl font-bold mb-2">Oops! Something went wrong</h2>
            <p className="text-gray-400 mb-6">{error}</p>
            <button
              onClick={() => handleSearch('London')}
              className="btn-primary"
            >
              Try London?
            </button>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            {activeTab === 'current' ? (
              <motion.div
                key="current"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.2 }}
              >
                <CurrentWeather data={weatherData} />

                {weatherData.forecast?.forecastday?.length > 0 ? (
                  <Forecast data={weatherData} />
                ) : (
                  <div className="glass p-12 text-center mb-8 border-blue-500/10">
                    <CloudMoon className="mx-auto text-blue-500/50 mb-4" size={48} />
                    <h3 className="text-xl font-bold mb-2">Extended Forecast</h3>
                    <p className="text-gray-500 max-w-md mx-auto">
                      Multi-day forecasting is available on premium plans. Upgrade your Weatherstack account to unlock 7-day reports.
                    </p>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div className="glass p-6">
                    <h3 className="font-bold mb-4 flex items-center gap-2">
                      <ThermometerSun className="text-orange-400" size={20} />
                      Observation Details
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="card text-center">
                        <p className="text-xs text-gray-500 uppercase">Pressure</p>
                        <p className="font-bold">{weatherData.current.pressure} mb</p>
                      </div>
                      <div className="card text-center">
                        <p className="text-xs text-gray-500 uppercase">Visibility</p>
                        <p className="font-bold">{weatherData.current.visibility} km</p>
                      </div>
                    </div>
                  </div>
                  <div className="glass p-6">
                    <h3 className="font-bold mb-4 flex items-center gap-2">
                      <AlertCircle className="text-blue-400" size={20} />
                      Local Tips
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {weatherData.current.temp_c > 25 ? "It's a warm day! Stay hydrated and wear sunscreen." :
                        weatherData.current.temp_c < 10 ? "Chilly outside. Don't forget your jacket!" :
                          "Perfect weather for a walk! Enjoy the outdoors."}
                    </p>
                  </div>
                </div>

              </motion.div>
            ) : (
              <motion.div
                key="history"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
              >
                <HistoryView location={weatherData?.location} />
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </main>

      <footer className="mt-24 py-12 border-t border-white/5 text-center text-gray-600 text-sm">
        <p>© 2026 SkyCast Weather. Built with React & Premium Aesthetics.</p>
        <p className="mt-2">Powered by Weatherstack.com</p>
      </footer>

    </div>
  );
}

export default App;
