import React, { useState } from 'react';
import { FullWeatherData, ActivityType, UnitSettings } from '../types';
import { generateWeeklyActivityPlans, scoreActivityForDay } from '../services/activityAdvisor';
import { ActivityIcon, Calendar, Clock, CheckCircle2, AlertTriangle, Info, Trophy, MapPin } from './Icons';

interface CityActivityPlannerProps {
  weather: FullWeatherData;
  units: UnitSettings;
}

const ACTIVITIES_LIST = [
  { id: 'running' as ActivityType, name: 'Running', icon: 'Activity', desc: 'Jogging, 5k/10k, endurance training' },
  { id: 'cycling' as ActivityType, name: 'Cycling', icon: 'Bike', desc: 'Road cycling, commuting, gravel riding' },
  { id: 'hiking' as ActivityType, name: 'Hiking', icon: 'Compass', desc: 'Trail walking, nature parks, peaks' },
  { id: 'tennis' as ActivityType, name: 'Tennis & Racquets', icon: 'Trophy', desc: 'Pickleball, tennis, outdoor courts' },
  { id: 'dining' as ActivityType, name: 'Patio Dining', icon: 'UtensilsCrossed', desc: 'Al fresco meals, rooftop cafes, picnics' },
  { id: 'sightseeing' as ActivityType, name: 'Sightseeing', icon: 'Camera', desc: 'City tours, architecture walks, photography' },
  { id: 'beach' as ActivityType, name: 'Beach & Swimming', icon: 'Waves', desc: 'Lakes, coastal shores, watersports' },
  { id: 'gardening' as ActivityType, name: 'Gardening', icon: 'Flower2', desc: 'Lawn care, planting, outdoor yardwork' },
  { id: 'stargazing' as ActivityType, name: 'Stargazing', icon: 'Sparkles', desc: 'Night astronomy, meteor watching' },
  { id: 'museum' as ActivityType, name: 'Indoor Culture', icon: 'Building2', desc: 'Museums, galleries, indoor dining' },
];

export const CityActivityPlanner: React.FC<CityActivityPlannerProps> = ({ weather, units }) => {
  const [selectedActivityId, setSelectedActivityId] = useState<ActivityType>('running');
  const tempUnitSymbol = units.tempUnit === 'fahrenheit' ? '°F' : '°C';
  const cityName = weather.city.name;

  const weeklyPlans = generateWeeklyActivityPlans(weather);
  const selectedActivityMeta = ACTIVITIES_LIST.find((a) => a.id === selectedActivityId) || ACTIVITIES_LIST[0];

  // Evaluate the chosen activity across all 7 days
  const weekComparison = weeklyPlans.map((plan, dayIndex) => {
    const actScore = plan.activities.find((a) => a.id === selectedActivityId)!;
    return {
      dayIndex,
      dayName: plan.dayName,
      date: plan.date,
      score: actScore.score,
      level: actScore.level,
      bestTimeSlot: actScore.bestTimeSlot,
      summary: actScore.summary,
      pros: actScore.pros,
      cons: actScore.cons,
      tips: actScore.tips,
      maxTemp: Math.round(plan.maxTemp),
      minTemp: Math.round(plan.minTemp),
      weatherSummary: plan.weatherSummary,
    };
  });

  // Sort by score descending to determine best days
  const sortedDays = [...weekComparison].sort((a, b) => b.score - a.score);
  const bestDay = sortedDays[0];

  return (
    <div id="city-weekly-activity-planner" className="bg-[#141925] rounded-3xl p-6 border border-slate-800 shadow-md">
      {/* Title & City Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <Calendar className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400">
              7-Day Activity Planner for {cityName}
            </h3>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Compare upcoming days in {cityName} to schedule optimal outdoor &amp; indoor plans
          </p>
        </div>

        {/* Highlight Best Day Badge */}
        <div className="flex items-center gap-2.5 bg-emerald-500/10 border border-emerald-500/20 px-3.5 py-2 rounded-2xl">
          <Trophy className="w-4 h-4 text-emerald-400 shrink-0" />
          <div className="text-xs">
            <span className="text-emerald-300 font-semibold">Top Pick: {bestDay.dayName}</span>
            <span className="text-emerald-400 block text-[11px]">
              {bestDay.score}% Suitability ({bestDay.maxTemp}{tempUnitSymbol})
            </span>
          </div>
        </div>
      </div>

      {/* Activity Selector Carousel / Pills */}
      <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar scroll-smooth">
        {ACTIVITIES_LIST.map((act) => {
          const isSelected = selectedActivityId === act.id;
          return (
            <button
              key={act.id}
              onClick={() => setSelectedActivityId(act.id)}
              className={`flex items-center gap-2 px-3.5 py-2.5 rounded-2xl text-xs font-semibold shrink-0 transition-all border cursor-pointer ${
                isSelected
                  ? 'bg-blue-600 text-white border-blue-500 shadow-sm'
                  : 'bg-[#1A1F2B] text-slate-400 border-slate-800 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              <ActivityIcon name={act.icon} className={`w-4 h-4 ${isSelected ? 'text-white' : 'text-slate-400'}`} />
              <span>{act.name}</span>
            </button>
          );
        })}
      </div>

      {/* Active Activity Headline Banner */}
      <div className="mt-4 p-4 rounded-2xl bg-[#1A1F2B] border border-slate-800 text-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-slate-800 border border-slate-700 text-blue-400">
            <ActivityIcon name={selectedActivityMeta.icon} className="w-5 h-5 text-blue-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="font-semibold text-sm text-slate-100">
                Best Days for {selectedActivityMeta.name} in {cityName}
              </h4>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">{selectedActivityMeta.desc}</p>
          </div>
        </div>

        <div className="text-xs text-left sm:text-right text-slate-400">
          <span>Best window on {bestDay.dayName}: </span>
          <span className="text-emerald-400 font-semibold">{bestDay.bestTimeSlot}</span>
        </div>
      </div>

      {/* 7-Day Comparison Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3 mt-4">
        {weekComparison.map((day) => {
          const isBest = day.dayName === bestDay.dayName;
          const scoreColor =
            day.score >= 80
              ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
              : day.score >= 60
              ? 'text-blue-400 bg-blue-500/10 border-blue-500/20'
              : day.score >= 40
              ? 'text-amber-400 bg-amber-500/10 border-amber-500/20'
              : 'text-rose-400 bg-rose-500/10 border-rose-500/20';

          return (
            <div
              key={day.date}
              className={`p-3.5 rounded-2xl border flex flex-col justify-between transition-all ${
                isBest
                  ? 'bg-emerald-950/20 border-emerald-500/50 ring-2 ring-emerald-500/20 shadow-sm'
                  : 'bg-[#1A1F2B] border-slate-800 hover:bg-slate-800/80 hover:border-slate-700'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-xs text-slate-200">{day.dayName}</span>
                  {isBest && (
                    <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/20 border border-emerald-500/30 px-1.5 py-0.5 rounded">
                      BEST
                    </span>
                  )}
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">
                  {day.maxTemp}° / {day.minTemp}°
                </div>

                {/* Score badge */}
                <div className="mt-3">
                  <div className={`py-1 px-2 rounded-xl text-center font-bold text-xs border ${scoreColor}`}>
                    {day.score}%
                  </div>
                </div>

                {/* Best time slot */}
                <div className="mt-2.5 text-[11px] text-slate-400 font-medium flex items-center gap-1">
                  <Clock className="w-3 h-3 text-slate-500 shrink-0" />
                  <span className="truncate">{day.bestTimeSlot?.split(' ')[0] || 'Anytime'}</span>
                </div>
              </div>

              {/* Weather brief */}
              <div className="mt-3 pt-2.5 border-t border-slate-800 text-[10px] text-slate-400 line-clamp-2">
                {day.pros[0] || day.weatherSummary}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
