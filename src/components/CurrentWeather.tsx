import React from 'react';
import { FullWeatherData, UnitSettings } from '../types';
import { getWeatherCondition } from '../services/openMeteo';
import { WeatherIcon, Sunrise, Sunset, Wind, Droplets, Eye, Gauge, Thermometer, ShieldAlert } from './Icons';

interface CurrentWeatherProps {
  weather: FullWeatherData;
  units: UnitSettings;
}

export const CurrentWeather: React.FC<CurrentWeatherProps> = ({ weather, units }) => {
  const current = weather.current;
  const daily = weather.daily;
  const city = weather.city;

  const todayHigh = Math.round(daily.temperatureMax[0] ?? current.temperature);
  const todayLow = Math.round(daily.temperatureMin[0] ?? current.temperature);
  const condition = getWeatherCondition(current.weatherCode, current.isDay);

  const formatTime = (isoString?: string) => {
    if (!isoString) return '--:--';
    try {
      const date = new Date(isoString);
      return date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      });
    } catch {
      return isoString.slice(11, 16);
    }
  };

  const sunriseTime = formatTime(daily.sunrise[0]);
  const sunsetTime = formatTime(daily.sunset[0]);

  // Calculate daylight progress if current time is within sunrise and sunset
  let daylightPercent = 50;
  try {
    if (daily.sunrise[0] && daily.sunset[0]) {
      const rise = new Date(daily.sunrise[0]).getTime();
      const set = new Date(daily.sunset[0]).getTime();
      const now = new Date().getTime();
      if (now <= rise) daylightPercent = 0;
      else if (now >= set) daylightPercent = 100;
      else daylightPercent = Math.min(100, Math.max(0, Math.round(((now - rise) / (set - rise)) * 100)));
    }
  } catch (e) {
    daylightPercent = 50;
  }

  const tempUnitSymbol = units.tempUnit === 'fahrenheit' ? '°F' : '°C';
  const windUnitSymbol = units.windUnit === 'mph' ? 'mph' : units.windUnit === 'ms' ? 'm/s' : 'km/h';

  // Weather theme card background styling based on condition
  const getThemeGradient = () => {
    if (!current.isDay) {
      return 'from-slate-900 via-indigo-950 to-slate-900 text-white border-indigo-900/40';
    }
    if (condition.isRain || condition.isSnow) {
      return 'from-sky-900 via-slate-800 to-sky-950 text-white border-sky-800/40';
    }
    if (current.weatherCode <= 1) {
      return 'from-amber-500 via-orange-500 to-sky-600 text-white border-amber-400/40';
    }
    return 'from-sky-700 via-slate-800 to-slate-900 text-white border-sky-700/40';
  };

  return (
    <div className="w-full">
      {/* Hero Weather Card */}
      <div
        id="current-weather-hero-card"
        className="relative overflow-hidden rounded-[32px] p-6 sm:p-8 bg-[#141925] border border-slate-800 shadow-xl transition-all duration-300"
      >
        {/* Subtle decorative background glow */}
        <div className="absolute -right-16 -top-16 w-72 h-72 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-16 -bottom-16 w-72 h-72 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          {/* Left Column: City details & current temperature */}
          <div className="flex-1">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-slate-400">
              <span className="px-2.5 py-0.5 rounded-full bg-slate-800 border border-slate-700 text-slate-300">
                {current.isDay ? 'Daytime' : 'Nighttime'}
              </span>
              <span>•</span>
              <span className="font-mono">{weather.timezone}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-semibold text-slate-100 mt-2 tracking-tight">
              {city.name}
            </h2>
            <p className="text-sm sm:text-base text-slate-400 mt-0.5">
              {[city.admin1, city.country].filter(Boolean).join(', ')}
            </p>

            {/* Temperature & High / Low */}
            <div className="flex flex-wrap items-baseline gap-5 mt-6">
              <span className="text-7xl sm:text-8xl font-light tracking-tighter text-white">
                {Math.round(current.temperature)}°
              </span>

              <div className="flex flex-wrap items-center gap-3">
                <span className="bg-orange-500/10 border border-orange-500/20 text-orange-400 px-3.5 py-1.5 rounded-full text-sm font-medium flex items-center gap-1.5">
                  <Thermometer className="w-3.5 h-3.5 text-orange-400" />
                  High: {todayHigh}{tempUnitSymbol}
                </span>
                <span className="bg-blue-500/10 border border-blue-500/20 text-blue-400 px-3.5 py-1.5 rounded-full text-sm font-medium flex items-center gap-1.5">
                  <Thermometer className="w-3.5 h-3.5 text-blue-400" />
                  Low: {todayLow}{tempUnitSymbol}
                </span>
              </div>
            </div>

            <p className="text-sm text-slate-400 mt-3 flex items-center gap-2">
              <span>Feels like {Math.round(current.apparentTemperature)}{tempUnitSymbol}</span>
              <span>•</span>
              <span className="capitalize text-slate-300">{condition.description}</span>
            </p>
          </div>

          {/* Right Column: Animated icon + Daylight progress */}
          <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end justify-between gap-4 bg-[#1A1F2B]/90 p-5 rounded-2xl border border-slate-800">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center border border-slate-700 shadow-md">
                <WeatherIcon name={condition.iconName} isDay={current.isDay} className="w-7 h-7 text-amber-400" />
              </div>
              <div>
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-widest block">
                  Current Condition
                </span>
                <span className="text-lg font-semibold text-slate-100 block">
                  {condition.label}
                </span>
                <span className="text-xs text-slate-400">
                  Visibility: &gt;10 km
                </span>
              </div>
            </div>

            {/* Sunrise / Sunset bar */}
            <div className="w-full sm:w-64 pt-3 border-t border-slate-800 text-xs text-slate-300">
              <div className="flex justify-between items-center mb-1.5 font-medium">
                <span className="flex items-center gap-1 text-slate-300">
                  <Sunrise className="w-3.5 h-3.5 text-amber-400" />
                  {sunriseTime}
                </span>
                <span className="text-[10px] uppercase tracking-wider text-slate-500">Sun Cycle</span>
                <span className="flex items-center gap-1 text-slate-300">
                  <Sunset className="w-3.5 h-3.5 text-orange-400" />
                  {sunsetTime}
                </span>
              </div>
              <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-gradient-to-r from-amber-400 via-orange-400 to-blue-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${daylightPercent}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Quick bottom stats strip inside card */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-5 border-t border-slate-800 text-slate-200">
          <div className="flex items-center gap-2.5 p-2 rounded-xl bg-slate-800/40 border border-slate-800">
            <Wind className="w-4 h-4 text-blue-400 shrink-0" />
            <div>
              <div className="text-[11px] text-slate-400">Wind Speed</div>
              <div className="text-sm font-semibold text-slate-100">{Math.round(current.windSpeed)} {windUnitSymbol}</div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 p-2 rounded-xl bg-slate-800/40 border border-slate-800">
            <Droplets className="w-4 h-4 text-teal-400 shrink-0" />
            <div>
              <div className="text-[11px] text-slate-400">Humidity</div>
              <div className="text-sm font-semibold text-slate-100">{Math.round(current.relativeHumidity)}%</div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 p-2 rounded-xl bg-slate-800/40 border border-slate-800">
            <ShieldAlert className="w-4 h-4 text-orange-400 shrink-0" />
            <div>
              <div className="text-[11px] text-slate-400">UV Index</div>
              <div className="text-sm font-semibold text-slate-100">{current.uvIndex.toFixed(1)} / 11+</div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 p-2 rounded-xl bg-slate-800/40 border border-slate-800">
            <Gauge className="w-4 h-4 text-indigo-400 shrink-0" />
            <div>
              <div className="text-[11px] text-slate-400">Air Pressure</div>
              <div className="text-sm font-semibold text-slate-100">{Math.round(current.pressureMsl)} hPa</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
