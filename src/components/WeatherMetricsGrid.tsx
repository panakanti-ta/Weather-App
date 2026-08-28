import React from 'react';
import { CurrentWeatherData, DailyWeatherData, UnitSettings } from '../types';
import { Wind, Gauge, Eye, Cloud, Droplets, Thermometer, Compass } from './Icons';

interface WeatherMetricsGridProps {
  current: CurrentWeatherData;
  daily: DailyWeatherData;
  units: UnitSettings;
}

export const WeatherMetricsGrid: React.FC<WeatherMetricsGridProps> = ({ current, daily, units }) => {
  const windUnitSymbol = units.windUnit === 'mph' ? 'mph' : units.windUnit === 'ms' ? 'm/s' : 'km/h';
  const tempUnitSymbol = units.tempUnit === 'fahrenheit' ? '°F' : '°C';

  // Calculate wind direction cardinal
  const getWindCardinal = (degrees: number) => {
    const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
    const index = Math.round((degrees % 360) / 22.5) % 16;
    return directions[index];
  };

  const cardinal = getWindCardinal(current.windDirection);

  return (
    <div id="weather-metrics-grid" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
      {/* Wind & Compass */}
      <div className="bg-[#141925] p-4 rounded-2xl border border-slate-800 shadow-md flex flex-col justify-between hover:border-slate-700 transition-colors">
        <div className="flex items-center justify-between text-slate-400">
          <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Wind</span>
          <Wind className="w-4 h-4 text-blue-400" />
        </div>
        <div className="my-2">
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-bold text-white">{Math.round(current.windSpeed)}</span>
            <span className="text-xs text-slate-400">{windUnitSymbol}</span>
          </div>
          <div className="flex items-center gap-1.5 mt-1 text-xs text-slate-300 font-medium">
            {/* Visual compass arrow */}
            <div
              className="w-3.5 h-3.5 flex items-center justify-center text-blue-400 transition-transform"
              style={{ transform: `rotate(${current.windDirection}deg)` }}
            >
              ↑
            </div>
            <span>From {cardinal} ({current.windDirection}°)</span>
          </div>
        </div>
        <div className="text-[11px] text-slate-500">
          Gusts: {Math.round(current.windGusts)} {windUnitSymbol}
        </div>
      </div>

      {/* Atmospheric Pressure */}
      <div className="bg-[#141925] p-4 rounded-2xl border border-slate-800 shadow-md flex flex-col justify-between hover:border-slate-700 transition-colors">
        <div className="flex items-center justify-between text-slate-400">
          <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Pressure</span>
          <Gauge className="w-4 h-4 text-indigo-400" />
        </div>
        <div className="my-2">
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-bold text-white">{Math.round(current.pressureMsl)}</span>
            <span className="text-xs text-slate-400">hPa</span>
          </div>
          <div className="text-xs text-slate-300 mt-1">
            {current.pressureMsl > 1013 ? 'High Pressure (Stable)' : 'Low Pressure (Active)'}
          </div>
        </div>
        <div className="text-[11px] text-slate-500">
          Sea Level Normal
        </div>
      </div>

      {/* Cloud Cover */}
      <div className="bg-[#141925] p-4 rounded-2xl border border-slate-800 shadow-md flex flex-col justify-between hover:border-slate-700 transition-colors">
        <div className="flex items-center justify-between text-slate-400">
          <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Cloud Cover</span>
          <Cloud className="w-4 h-4 text-slate-400" />
        </div>
        <div className="my-2">
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-bold text-white">{current.cloudCover}</span>
            <span className="text-xs text-slate-400">%</span>
          </div>
          <div className="text-xs text-slate-300 mt-1">
            {current.cloudCover <= 20 ? 'Clear Skies' : current.cloudCover <= 60 ? 'Scattered Clouds' : 'Overcast'}
          </div>
        </div>
        <div className="text-[11px] text-slate-500">
          Sky coverage
        </div>
      </div>

      {/* Visibility */}
      <div className="bg-[#141925] p-4 rounded-2xl border border-slate-800 shadow-md flex flex-col justify-between hover:border-slate-700 transition-colors">
        <div className="flex items-center justify-between text-slate-400">
          <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Visibility</span>
          <Eye className="w-4 h-4 text-emerald-400" />
        </div>
        <div className="my-2">
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-bold text-white">&gt; 10</span>
            <span className="text-xs text-slate-400">km</span>
          </div>
          <div className="text-xs text-emerald-400 mt-1 font-medium">
            Clear Horizon
          </div>
        </div>
        <div className="text-[11px] text-slate-500">
          Unrestricted sight
        </div>
      </div>

      {/* Precipitation */}
      <div className="bg-[#141925] p-4 rounded-2xl border border-slate-800 shadow-md flex flex-col justify-between hover:border-slate-700 transition-colors">
        <div className="flex items-center justify-between text-slate-400">
          <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Precipitation</span>
          <Droplets className="w-4 h-4 text-blue-400" />
        </div>
        <div className="my-2">
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-bold text-white">{current.precipitation.toFixed(1)}</span>
            <span className="text-xs text-slate-400">mm</span>
          </div>
          <div className="text-xs text-slate-300 mt-1">
            Today Sum: {(daily.precipitationSum[0] ?? 0).toFixed(1)} mm
          </div>
        </div>
        <div className="text-[11px] text-slate-500">
          {daily.precipitationProbabilityMax[0]}% max risk
        </div>
      </div>

      {/* Feels Like Difference */}
      <div className="bg-[#141925] p-4 rounded-2xl border border-slate-800 shadow-md flex flex-col justify-between hover:border-slate-700 transition-colors">
        <div className="flex items-center justify-between text-slate-400">
          <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Apparent Temp</span>
          <Thermometer className="w-4 h-4 text-orange-400" />
        </div>
        <div className="my-2">
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-bold text-white">{Math.round(current.apparentTemperature)}</span>
            <span className="text-xs text-slate-400">{tempUnitSymbol}</span>
          </div>
          <div className="text-xs text-slate-300 mt-1">
            Diff: {(current.apparentTemperature - current.temperature).toFixed(1)}°
          </div>
        </div>
        <div className="text-[11px] text-slate-500">
          Wind &amp; humidity adjusted
        </div>
      </div>
    </div>
  );
};
