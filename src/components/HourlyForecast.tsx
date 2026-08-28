import React, { useRef } from 'react';
import { HourlyWeatherData, UnitSettings } from '../types';
import { getWeatherCondition } from '../services/openMeteo';
import { WeatherIcon, Clock, ChevronRight, Droplets } from './Icons';

interface HourlyForecastProps {
  hourly: HourlyWeatherData;
  units: UnitSettings;
}

export const HourlyForecast: React.FC<HourlyForecastProps> = ({ hourly, units }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const tempUnitSymbol = units.tempUnit === 'fahrenheit' ? '°F' : '°C';

  // Take the upcoming 24 hours starting from now (or the start of hourly list)
  const nowIso = new Date().toISOString().slice(0, 13);
  let startIndex = hourly.time.findIndex((t) => t.startsWith(nowIso));
  if (startIndex === -1) startIndex = 0;

  const next24Hours = Array.from({ length: 24 }).map((_, i) => {
    const idx = (startIndex + i) % hourly.time.length;
    return {
      time: hourly.time[idx],
      temp: Math.round(hourly.temperature[idx]),
      code: hourly.weatherCode[idx],
      isDay: hourly.isDay[idx] === 1,
      pop: hourly.precipitationProbability[idx] ?? 0,
      precip: hourly.precipitation[idx] ?? 0,
      wind: Math.round(hourly.windSpeed[idx]),
      uv: hourly.uvIndex[idx] ?? 0,
      humidity: Math.round(hourly.relativeHumidity[idx]),
      isCurrent: i === 0,
    };
  });

  const formatHour = (isoString: string, isCurrent: boolean) => {
    if (isCurrent) return 'Now';
    try {
      const date = new Date(isoString);
      return date.toLocaleTimeString('en-US', {
        hour: 'numeric',
        hour12: true,
      });
    } catch {
      return isoString.slice(11, 16);
    }
  };

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -260, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 260, behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-[#141925] rounded-3xl p-6 border border-slate-800 shadow-md">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-blue-400" />
          <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400">
            24-Hour Forecast Timeline
          </h3>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={scrollLeft}
            className="p-1.5 rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            title="Scroll left"
            aria-label="Scroll left"
          >
            <ChevronRight className="w-4 h-4 rotate-180" />
          </button>
          <button
            onClick={scrollRight}
            className="p-1.5 rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            title="Scroll right"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Horizontal scrolling timeline */}
      <div
        ref={scrollRef}
        className="flex gap-3 overflow-x-auto pb-2 pt-1 no-scrollbar scroll-smooth snap-x select-none"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {next24Hours.map((item, idx) => {
          const condition = getWeatherCondition(item.code, item.isDay);
          return (
            <div
              key={item.time + idx}
              className={`flex flex-col items-center justify-between p-3.5 rounded-2xl min-w-[92px] border shrink-0 snap-start transition-all ${
                item.isCurrent
                  ? 'bg-blue-600/20 border-blue-500/60 ring-2 ring-blue-500/20 shadow-sm'
                  : 'bg-[#1A1F2B] border-slate-800 hover:bg-slate-800/80 hover:border-slate-700'
              }`}
            >
              {/* Hour time */}
              <span
                className={`text-xs font-semibold ${
                  item.isCurrent ? 'text-blue-400 font-bold' : 'text-slate-400'
                }`}
              >
                {formatHour(item.time, item.isCurrent)}
              </span>

              {/* Weather icon */}
              <div className="my-2 p-1.5">
                <WeatherIcon name={condition.iconName} isDay={item.isDay} className="w-7 h-7 text-amber-400" />
              </div>

              {/* Temperature */}
              <span className="text-base font-bold text-white tracking-tight">
                {item.temp}{tempUnitSymbol}
              </span>

              {/* Rain probability badge if > 0% */}
              <div className="h-5 mt-1 flex items-center justify-center">
                {item.pop > 0 ? (
                  <span className="text-[11px] font-semibold text-blue-400 bg-blue-500/10 border border-blue-500/20 px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
                    <Droplets className="w-2.5 h-2.5" />
                    {item.pop}%
                  </span>
                ) : (
                  <span className="text-[10px] text-slate-600 font-mono">0%</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
