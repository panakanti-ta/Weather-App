import React, { useState } from 'react';
import { DailyWeatherData, HourlyWeatherData, UnitSettings } from '../types';
import { getWeatherCondition } from '../services/openMeteo';
import { WeatherIcon, Calendar, Droplets, Sun, Wind, ChevronDown, ChevronRight, Activity } from './Icons';

interface SevenDayForecastProps {
  daily: DailyWeatherData;
  hourly: HourlyWeatherData;
  units: UnitSettings;
}

export const SevenDayForecast: React.FC<SevenDayForecastProps> = ({ daily, hourly, units }) => {
  const [selectedDayIndex, setSelectedDayIndex] = useState<number | null>(null);
  const tempUnitSymbol = units.tempUnit === 'fahrenheit' ? '°F' : '°C';
  const windUnitSymbol = units.windUnit === 'mph' ? 'mph' : units.windUnit === 'ms' ? 'm/s' : 'km/h';

  // Overall min and max temperatures across the week for relative temperature range bars
  const weekMin = Math.min(...daily.temperatureMin.slice(0, 7));
  const weekMax = Math.max(...daily.temperatureMax.slice(0, 7));
  const tempSpan = Math.max(1, weekMax - weekMin);

  const daysList = Array.from({ length: Math.min(7, daily.time.length) }).map((_, i) => {
    const rawDate = daily.time[i];
    const dateObj = new Date(rawDate + 'T12:00:00');
    const dayName =
      i === 0
        ? 'Today'
        : i === 1
        ? 'Tomorrow'
        : dateObj.toLocaleDateString('en-US', { weekday: 'short' });
    const formattedDate = dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

    const maxT = Math.round(daily.temperatureMax[i]);
    const minT = Math.round(daily.temperatureMin[i]);
    const condition = getWeatherCondition(daily.weatherCode[i], true);
    const rainProb = daily.precipitationProbabilityMax[i] ?? 0;
    const rainSum = daily.precipitationSum[i] ?? 0;
    const uvMax = daily.uvIndexMax[i] ?? 3;
    const windMax = Math.round(daily.windSpeedMax[i] ?? 10);

    // Calculate percentage offset for temperature range bar
    const leftPercent = Math.max(0, Math.min(100, ((minT - weekMin) / tempSpan) * 100));
    const rightPercent = Math.max(0, Math.min(100, ((maxT - weekMin) / tempSpan) * 100));
    const barWidth = Math.max(8, rightPercent - leftPercent);

    return {
      index: i,
      dayName,
      formattedDate,
      maxT,
      minT,
      condition,
      rainProb,
      rainSum,
      uvMax,
      windMax,
      leftPercent,
      barWidth,
      rawDate,
    };
  });

  return (
    <div id="seven-day-forecast-section" className="bg-[#141925] rounded-3xl p-6 border border-slate-800 shadow-md">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-blue-400" />
          <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400">7-Day Forecast Outlook</h3>
        </div>
        <span className="text-xs text-slate-500 font-medium">Click any day for deep breakdown</span>
      </div>

      {/* 7 Days List */}
      <div className="space-y-2.5">
        {daysList.map((day) => {
          const isSelected = selectedDayIndex === day.index;

          return (
            <div
              key={day.rawDate}
              className={`rounded-2xl border transition-all overflow-hidden cursor-pointer ${
                isSelected
                  ? 'bg-blue-950/30 border-blue-500/60 ring-2 ring-blue-500/20'
                  : 'bg-[#1A1F2B] border-slate-800 hover:bg-slate-800/80 hover:border-slate-700'
              }`}
            >
              {/* Day Row Header / Summary */}
              <button
                onClick={() => setSelectedDayIndex(isSelected ? null : day.index)}
                className="w-full px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left cursor-pointer"
              >
                {/* Left: Day Name & Date */}
                <div className="w-full sm:w-36 flex items-center justify-between sm:justify-start gap-3">
                  <div>
                    <span className="font-semibold text-sm text-slate-100 block">{day.dayName}</span>
                    <span className="text-xs text-slate-400">{day.formattedDate}</span>
                  </div>
                  <div className="sm:hidden flex items-center gap-2">
                    <WeatherIcon name={day.condition.iconName} className="w-6 h-6 text-amber-400" />
                    <span className="text-xs font-bold text-white">
                      {day.maxT}° / {day.minT}°
                    </span>
                  </div>
                </div>

                {/* Middle Left: Icon + Condition Label */}
                <div className="hidden sm:flex items-center gap-3 w-48">
                  <WeatherIcon name={day.condition.iconName} className="w-6 h-6 shrink-0 text-amber-400" />
                  <span className="text-xs font-medium text-slate-300 truncate">
                    {day.condition.label}
                  </span>
                </div>

                {/* Middle: Rain & UV badge */}
                <div className="flex items-center gap-3 text-xs">
                  <div className="w-16 flex items-center gap-1 text-slate-400">
                    <Droplets className={`w-3.5 h-3.5 ${day.rainProb > 25 ? 'text-blue-400' : 'text-slate-500'}`} />
                    <span className={day.rainProb > 30 ? 'font-semibold text-blue-400' : 'text-slate-400'}>
                      {day.rainProb}%
                    </span>
                  </div>

                  <div className="hidden md:flex items-center gap-1 text-slate-400 w-16">
                    <Sun className="w-3.5 h-3.5 text-amber-400" />
                    <span>UV {day.uvMax.toFixed(0)}</span>
                  </div>
                </div>

                {/* Middle Right: Visual Temperature Bar */}
                <div className="hidden sm:flex items-center gap-3 flex-1 max-w-xs">
                  <span className="text-xs font-semibold text-slate-400 w-8 text-right font-mono">
                    {day.minT}°
                  </span>
                  <div className="flex-1 bg-slate-800 h-2 rounded-full relative overflow-hidden">
                    <div
                      className="absolute top-0 bottom-0 bg-gradient-to-r from-blue-400 via-amber-400 to-orange-500 rounded-full"
                      style={{
                        left: `${day.leftPercent}%`,
                        width: `${day.barWidth}%`,
                      }}
                    />
                  </div>
                  <span className="text-xs font-bold text-white w-8 font-mono">
                    {day.maxT}°
                  </span>
                </div>

                {/* Right: Expand Arrow */}
                <div className="hidden sm:flex items-center text-slate-500">
                  {isSelected ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                </div>
              </button>

              {/* Expanded Day Details View */}
              {isSelected && (
                <div className="px-4 pb-4 pt-2 border-t border-slate-800 bg-[#141925]">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs pt-2">
                    <div className="p-2.5 bg-[#1A1F2B] rounded-xl border border-slate-800">
                      <span className="text-slate-500 block">Condition</span>
                      <span className="font-semibold text-slate-200 mt-0.5 block">{day.condition.description}</span>
                    </div>

                    <div className="p-2.5 bg-[#1A1F2B] rounded-xl border border-slate-800">
                      <span className="text-slate-500 block">Precipitation</span>
                      <span className="font-semibold text-slate-200 mt-0.5 block">
                        {day.rainSum.toFixed(1)} mm ({day.rainProb}% risk)
                      </span>
                    </div>

                    <div className="p-2.5 bg-[#1A1F2B] rounded-xl border border-slate-800">
                      <span className="text-slate-500 block">Peak Wind &amp; Gusts</span>
                      <span className="font-semibold text-slate-200 mt-0.5 block">
                        {day.windMax} {windUnitSymbol}
                      </span>
                    </div>

                    <div className="p-2.5 bg-[#1A1F2B] rounded-xl border border-slate-800">
                      <span className="text-slate-500 block">Max UV Index</span>
                      <span className="font-semibold text-slate-200 mt-0.5 block">
                        {day.uvMax.toFixed(1)} (
                        {day.uvMax <= 2 ? 'Low' : day.uvMax <= 5 ? 'Moderate' : day.uvMax <= 7 ? 'High' : 'Very High'}
                        )
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
