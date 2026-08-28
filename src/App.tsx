/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { GeoCity, FullWeatherData, UnitSettings } from './types';
import { fetchWeatherData, getCityByCoordinates, POPULAR_CITIES } from './services/openMeteo';
import { Header } from './components/Header';
import { CurrentWeather } from './components/CurrentWeather';
import { HourlyForecast } from './components/HourlyForecast';
import { UVIndexSection } from './components/UVIndexSection';
import { HumiditySection } from './components/HumiditySection';
import { DailyActivityRecommender } from './components/DailyActivityRecommender';
import { SevenDayForecast } from './components/SevenDayForecast';
import { CityActivityPlanner } from './components/CityActivityPlanner';
import { WeatherMetricsGrid } from './components/WeatherMetricsGrid';
import { RefreshCw, AlertTriangle, MapPin } from './components/Icons';

export default function App() {
  // Unit settings
  const [units, setUnits] = useState<UnitSettings>(() => {
    try {
      const saved = localStorage.getItem('weather_units');
      return saved ? JSON.parse(saved) : { tempUnit: 'celsius', windUnit: 'kmh', precipUnit: 'mm' };
    } catch {
      return { tempUnit: 'celsius', windUnit: 'kmh', precipUnit: 'mm' };
    }
  });

  // Current selected city
  const [city, setCity] = useState<GeoCity>(() => {
    try {
      const saved = localStorage.getItem('weather_current_city');
      return saved ? JSON.parse(saved) : POPULAR_CITIES[0]; // New York as default
    } catch {
      return POPULAR_CITIES[0];
    }
  });

  const [weatherData, setWeatherData] = useState<FullWeatherData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isLocating, setIsLocating] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Load weather data for the current city
  const loadWeather = useCallback(async (targetCity: GeoCity, currentUnits: UnitSettings) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchWeatherData(targetCity, currentUnits);
      setWeatherData(data);
      try {
        localStorage.setItem('weather_current_city', JSON.stringify(targetCity));
      } catch (e) {
        console.warn('Storage error:', e);
      }
    } catch (err: any) {
      console.error('Failed to load weather:', err);
      setError(err?.message || 'Failed to fetch weather data from Open-Meteo.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Initial load or city/unit change
  useEffect(() => {
    loadWeather(city, units);
  }, [city, units, loadWeather]);

  const handleSelectCity = (newCity: GeoCity) => {
    setCity(newCity);
  };

  const handleChangeUnits = (newUnits: UnitSettings) => {
    setUnits(newUnits);
    try {
      localStorage.setItem('weather_units', JSON.stringify(newUnits));
    } catch (e) {
      console.warn('Storage error:', e);
    }
  };

  const handleRefresh = () => {
    loadWeather(city, units);
  };

  const handleUseGeolocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser.');
      return;
    }

    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const lat = pos.coords.latitude;
          const lon = pos.coords.longitude;
          const userCity = await getCityByCoordinates(lat, lon);
          setCity(userCity);
        } catch (err) {
          console.error('Geolocation lookup failed:', err);
        } finally {
          setIsLocating(false);
        }
      },
      (err) => {
        console.warn('Geolocation error:', err);
        setIsLocating(false);
        setError('Location permission denied. You can search for your city directly in the search bar above.');
      },
      { timeout: 10000 }
    );
  };

  return (
    <div className="min-h-screen bg-[#0B0E14] text-slate-200 flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      {/* Header with instant search autocomplete */}
      <Header
        currentCity={city}
        onSelectCity={handleSelectCity}
        units={units}
        onChangeUnits={handleChangeUnits}
        onRefresh={handleRefresh}
        onUseGeolocation={handleUseGeolocation}
        isLoading={isLoading}
        isLocating={isLocating}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Error notification banner */}
        {error && (
          <div className="p-4 rounded-2xl bg-rose-950/40 border border-rose-800/80 text-rose-300 text-sm flex items-center justify-between gap-3 shadow-lg">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0" />
              <span>{error}</span>
            </div>
            <button
              onClick={handleRefresh}
              className="px-3 py-1.5 bg-rose-600 text-white rounded-xl text-xs font-semibold hover:bg-rose-500 transition-colors cursor-pointer"
            >
              Retry
            </button>
          </div>
        )}

        {/* Loading Spinner Skeleton state on first fetch */}
        {isLoading && !weatherData && (
          <div className="py-28 flex flex-col items-center justify-center gap-4 text-slate-400">
            <RefreshCw className="w-10 h-10 text-blue-500 animate-spin" />
            <p className="text-sm font-medium">Fetching real-time meteorological data for {city.name}...</p>
          </div>
        )}

        {/* Main Content Layout when weatherData is loaded */}
        {weatherData && (
          <>
            {/* Top Row: Hero Current Conditions */}
            <CurrentWeather weather={weatherData} units={units} />

            {/* Hourly Weather Timeline */}
            <HourlyForecast hourly={weatherData.hourly} units={units} />

            {/* Weather Metrics Details Grid */}
            <WeatherMetricsGrid
              current={weatherData.current}
              daily={weatherData.daily}
              units={units}
            />

            {/* UV Index Chart & Humidity Trend Side-by-Side */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <UVIndexSection
                hourly={weatherData.hourly}
                daily={weatherData.daily}
              />
              <HumiditySection
                hourly={weatherData.hourly}
                current={weatherData.current}
                units={units}
              />
            </div>

            {/* Today's Activity Planning Recommendations */}
            <DailyActivityRecommender weather={weatherData} units={units} />

            {/* 7-Day Forecast Outlook */}
            <SevenDayForecast
              daily={weatherData.daily}
              hourly={weatherData.hourly}
              units={units}
            />

            {/* 7-Day City Activity Planner Scheduler */}
            <CityActivityPlanner weather={weatherData} units={units} />
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-12 border-t border-slate-800/80 bg-[#141925]/50 py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="flex items-center gap-1.5">
            <span>Powered by</span>
            <a
              href="https://open-meteo.com/"
              target="_blank"
              rel="noreferrer"
              className="text-blue-400 font-semibold hover:underline"
            >
              Open-Meteo Free Weather API
            </a>
            <span>• Instant Geocoding &amp; High-Resolution Forecast</span>
          </p>
          <p className="text-slate-500">
            Updated {weatherData ? new Date(weatherData.lastUpdated).toLocaleTimeString() : 'just now'}
          </p>
        </div>
      </footer>
    </div>
  );
}
