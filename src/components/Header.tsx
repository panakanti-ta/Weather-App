import React, { useState, useEffect, useRef } from 'react';
import { GeoCity, UnitSettings } from '../types';
import { searchCities, POPULAR_CITIES } from '../services/openMeteo';
import { Search, MapPin, RefreshCw, Clock, XCircle } from './Icons';

interface HeaderProps {
  currentCity: GeoCity | null;
  onSelectCity: (city: GeoCity) => void;
  units: UnitSettings;
  onChangeUnits: (units: UnitSettings) => void;
  onRefresh: () => void;
  onUseGeolocation: () => void;
  isLoading: boolean;
  isLocating: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  currentCity,
  onSelectCity,
  units,
  onChangeUnits,
  onRefresh,
  onUseGeolocation,
  isLoading,
  isLocating,
}) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<GeoCity[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number>(-1);
  const [recentSearches, setRecentSearches] = useState<GeoCity[]>(() => {
    try {
      const saved = localStorage.getItem('weather_recent_cities');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const searchContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Debounced search on query change
  useEffect(() => {
    if (!query.trim() || query.trim().length < 2) {
      setResults([]);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    const handler = setTimeout(async () => {
      try {
        const hits = await searchCities(query);
        setResults(hits);
      } catch (err) {
        console.error('Instant search error:', err);
        setResults([]);
      } finally {
        setIsSearching(false);
      }
    }, 220);

    return () => clearTimeout(handler);
  }, [query]);

  // Click outside listener to close dropdown
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectCity = (city: GeoCity) => {
    onSelectCity(city);
    setIsOpen(false);
    setQuery('');
    setSelectedIndex(-1);

    // Save to recents
    const updated = [city, ...recentSearches.filter((c) => c.id !== city.id)].slice(0, 5);
    setRecentSearches(updated);
    try {
      localStorage.setItem('weather_recent_cities', JSON.stringify(updated));
    } catch (e) {
      console.warn('Could not save recents:', e);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen) return;

    const listToNavigate = results.length > 0 ? results : query.length === 0 ? recentSearches : [];
    if (listToNavigate.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev < listToNavigate.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : listToNavigate.length - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (selectedIndex >= 0 && selectedIndex < listToNavigate.length) {
        handleSelectCity(listToNavigate[selectedIndex]);
      } else if (results.length > 0) {
        handleSelectCity(results[0]);
      }
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  const clearRecent = (e: React.MouseEvent) => {
    e.stopPropagation();
    setRecentSearches([]);
    localStorage.removeItem('weather_recent_cities');
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0B0E14]/90 backdrop-blur-md border-b border-slate-800/80 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        {/* Brand / Logo */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2.5 rounded-xl shadow-md text-white flex items-center justify-center">
              <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24">
                <path d="M12 2.25a.75.75 0 0 1 .75.75v2.25a.75.75 0 0 1-1.5 0V3a.75.75 0 0 1 .75-.75ZM7.5 12a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM18.894 5.106a.75.75 0 0 1 1.06 0l1.591 1.591a.75.75 0 1 1-1.06 1.06l-1.591-1.591a.75.75 0 0 1 0-1.06ZM5.106 5.106a.75.75 0 0 1 0 1.06L3.515 7.758a.75.75 0 1 1-1.06-1.06l1.591-1.591a.75.75 0 0 1 1.06 0ZM12 18.75a.75.75 0 0 1 .75.75V21a.75.75 0 0 1-1.5 0v-1.5a.75.75 0 0 1 .75-.75ZM18.894 18.894a.75.75 0 0 1 0-1.06l1.591-1.591a.75.75 0 1 1 1.06 1.06l-1.591 1.591a.75.75 0 0 1-1.06 0ZM5.106 18.894a.75.75 0 0 1-1.06 0l-1.591-1.591a.75.75 0 1 1 1.06-1.06l1.591 1.591a.75.75 0 0 1 0 1.06ZM21 12a.75.75 0 0 1 .75.75V12.75a.75.75 0 0 1-1.5 0V12a.75.75 0 0 1 .75-.75ZM3 12a.75.75 0 0 1 .75.75V12.75a.75.75 0 0 1-1.5 0V12a.75.75 0 0 1 .75-.75Z" />
              </svg>
            </div>
            <div>
              <h1 className="text-lg font-bold text-white leading-tight tracking-tight flex items-center gap-1.5">
                MeteoScan <span className="text-blue-400 font-medium">Planner</span>
              </h1>
              <p className="text-xs text-slate-400 font-normal">
                Live Forecast &amp; Activity Intelligence
              </p>
            </div>
          </div>

          {/* Mobile refresh & locate buttons */}
          <div className="flex items-center gap-1.5 md:hidden">
            <button
              onClick={onUseGeolocation}
              disabled={isLocating}
              className="p-2 text-slate-400 hover:text-blue-400 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
              title="Use current location"
              aria-label="Use current location"
            >
              <MapPin className={`w-5 h-5 ${isLocating ? 'animate-pulse text-blue-400' : ''}`} />
            </button>
            <button
              onClick={onRefresh}
              disabled={isLoading}
              className="p-2 text-slate-400 hover:text-blue-400 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
              title="Refresh weather data"
              aria-label="Refresh weather data"
            >
              <RefreshCw className={`w-5 h-5 ${isLoading ? 'animate-spin text-blue-400' : ''}`} />
            </button>
          </div>
        </div>

        {/* Search input with Instant Matching Autocomplete */}
        <div ref={searchContainerRef} className="relative flex-1 max-w-xl w-full">
          <div className="relative flex items-center">
            <div className="absolute left-4 pointer-events-none text-slate-400">
              <Search className="w-4 h-4" />
            </div>
            <input
              ref={inputRef}
              id="city-instant-search-input"
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setIsOpen(true);
              }}
              onFocus={() => setIsOpen(true)}
              onKeyDown={handleKeyDown}
              placeholder="Search any city (e.g. San Francisco, Tokyo, Rome)..."
              className="w-full bg-[#1A1F2B] border border-slate-700 rounded-full py-2.5 pl-11 pr-24 text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
              autoComplete="off"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setResults([]);
                  inputRef.current?.focus();
                }}
                className="absolute right-14 text-slate-400 hover:text-slate-200 p-1 cursor-pointer"
                aria-label="Clear search text"
              >
                <XCircle className="w-4 h-4" />
              </button>
            )}
            <div className="absolute right-3.5 flex items-center">
              {isSearching ? (
                <span className="text-[11px] font-medium text-blue-400 animate-pulse px-2 py-0.5 bg-blue-950/60 border border-blue-800/60 rounded">
                  Searching...
                </span>
              ) : (
                <span className="text-[11px] text-slate-400 font-mono hidden sm:inline px-2 py-0.5 bg-slate-800/80 border border-slate-700/60 rounded-full">
                  ESC
                </span>
              )}
            </div>
          </div>

          {/* Dropdown menu for instant matching results */}
          {isOpen && (
            <div className="absolute left-0 right-0 top-full mt-2 bg-[#1A1F2B] border border-slate-700 rounded-2xl shadow-2xl overflow-hidden z-50 animate-in fade-in-50 duration-150 max-h-96 overflow-y-auto">
              {/* If user typed and has search results */}
              {results.length > 0 && (
                <div>
                  <div className="px-4 py-2.5 bg-blue-600/10 text-blue-400 text-xs font-bold uppercase tracking-widest border-b border-slate-700">
                    Search Suggestions ({results.length})
                  </div>
                  {results.map((city, idx) => {
                    const isSelected = idx === selectedIndex;
                    return (
                      <button
                        key={`${city.id}-${city.latitude}-${city.longitude}`}
                        onClick={() => handleSelectCity(city)}
                        onMouseEnter={() => setSelectedIndex(idx)}
                        className={`w-full text-left px-4 py-3 flex items-center justify-between text-sm transition-colors cursor-pointer border-b border-slate-800/50 last:border-0 ${
                          isSelected ? 'bg-blue-600/20 text-white' : 'hover:bg-slate-800 text-slate-200'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <MapPin className={`w-4 h-4 shrink-0 ${isSelected ? 'text-blue-400' : 'text-slate-500'}`} />
                          <div className="truncate">
                            <span className="font-medium text-white">{city.name}</span>
                            {city.admin1 && <span className="text-slate-400 text-xs">, {city.admin1}</span>}
                            {city.country && (
                              <span className="text-slate-400 text-xs font-normal"> · {city.country}</span>
                            )}
                          </div>
                        </div>
                        <div className="text-[11px] text-slate-400 shrink-0 font-mono ml-2">
                          {city.country_code}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* If no query, show Recent and Popular Cities */}
              {!query.trim() && (
                <div>
                  {recentSearches.length > 0 && (
                    <div className="border-b border-slate-700">
                      <div className="px-4 py-2.5 bg-blue-600/10 flex items-center justify-between border-b border-slate-700">
                        <span className="text-xs font-bold uppercase tracking-widest text-blue-400 flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5" /> Recent Searches
                        </span>
                        <button
                          onClick={clearRecent}
                          className="text-[11px] text-slate-400 hover:text-rose-400 font-medium cursor-pointer"
                        >
                          Clear
                        </button>
                      </div>
                      {recentSearches.map((city) => (
                        <button
                          key={`recent-${city.id}`}
                          onClick={() => handleSelectCity(city)}
                          className="w-full text-left px-4 py-2.5 flex items-center justify-between text-sm hover:bg-slate-800 text-slate-200 cursor-pointer"
                        >
                          <div className="flex items-center gap-2.5 truncate">
                            <Clock className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                            <span className="font-medium text-white">{city.name}</span>
                            {city.country && <span className="text-slate-400 text-xs">, {city.country}</span>}
                          </div>
                          <span className="text-[11px] text-slate-400 font-mono">{city.country_code}</span>
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="py-2">
                    <div className="px-4 py-2 text-xs font-bold uppercase tracking-widest text-slate-400">
                      Popular Worldwide Destinations
                    </div>
                    <div className="grid grid-cols-2 gap-1.5 p-2">
                      {POPULAR_CITIES.map((city) => (
                        <button
                          key={`popular-${city.id}`}
                          onClick={() => handleSelectCity(city)}
                          className="text-left px-3 py-2 rounded-xl text-xs font-medium bg-[#141925] hover:bg-blue-600/20 text-slate-300 hover:text-white transition-colors flex items-center justify-between border border-slate-800 hover:border-blue-500/40 cursor-pointer"
                        >
                          <span className="truncate">{city.name}</span>
                          <span className="text-[10px] text-slate-500 font-mono ml-1">{city.country_code}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* No results found */}
              {query.trim().length >= 2 && !isSearching && results.length === 0 && (
                <div className="py-8 text-center text-slate-400 text-sm">
                  <p>No matching cities found for &ldquo;{query}&rdquo;</p>
                  <p className="text-xs text-slate-500 mt-1">Try searching by official city name or country.</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Action Controls & Unit Switchers */}
        <div className="flex items-center gap-2.5 justify-end">
          {/* Geolocation Button */}
          <button
            id="use-geolocation-btn"
            onClick={onUseGeolocation}
            disabled={isLocating}
            className="hidden md:flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-300 hover:text-white bg-[#141925] hover:bg-slate-800 rounded-full border border-slate-700 transition-colors cursor-pointer"
            title="Use current geolocation"
          >
            <MapPin className={`w-3.5 h-3.5 ${isLocating ? 'animate-bounce text-blue-400' : 'text-slate-400'}`} />
            <span>{isLocating ? 'Locating...' : 'My Location'}</span>
          </button>

          {/* Refresh button */}
          <button
            id="refresh-weather-btn"
            onClick={onRefresh}
            disabled={isLoading}
            className="hidden md:flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-300 hover:text-white bg-[#141925] hover:bg-slate-800 rounded-full border border-slate-700 transition-colors cursor-pointer"
            title="Refresh current data"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin text-blue-400' : 'text-slate-400'}`} />
            <span>Refresh</span>
          </button>

          {/* Temperature Unit Toggle (°C / °F) */}
          <div className="flex items-center bg-[#141925] p-1 rounded-full border border-slate-700">
            <button
              onClick={() => onChangeUnits({ ...units, tempUnit: 'celsius' })}
              className={`px-3 py-1 text-xs font-semibold rounded-full transition-all cursor-pointer ${
                units.tempUnit === 'celsius'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              °C
            </button>
            <button
              onClick={() => onChangeUnits({ ...units, tempUnit: 'fahrenheit' })}
              className={`px-3 py-1 text-xs font-semibold rounded-full transition-all cursor-pointer ${
                units.tempUnit === 'fahrenheit'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              °F
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
