import React, { useState } from 'react';
import { FullWeatherData, ActivityScore, UnitSettings } from '../types';
import { scoreActivityForDay } from '../services/activityAdvisor';
import { ActivityIcon, Clock, CheckCircle2, AlertTriangle, XCircle, Info, SlidersHorizontal } from './Icons';

interface DailyActivityRecommenderProps {
  weather: FullWeatherData;
  units: UnitSettings;
}

export const DailyActivityRecommender: React.FC<DailyActivityRecommenderProps> = ({ weather }) => {
  const [filterCategory, setFilterCategory] = useState<'all' | 'sports' | 'leisure' | 'outdoor' | 'indoor'>('all');
  const [selectedActivity, setSelectedActivity] = useState<ActivityScore | null>(null);

  // Compute today's activity scores (dayIndex 0)
  const activitiesList = [
    'running',
    'cycling',
    'hiking',
    'tennis',
    'dining',
    'sightseeing',
    'beach',
    'gardening',
    'stargazing',
    'museum',
  ] as const;

  // Generate for all activities
  const allScores: ActivityScore[] = activitiesList.map((id) => {
    // We can fetch definition from advisor
    const actDef = {
      id,
      name:
        id === 'running'
          ? 'Running & Jogging'
          : id === 'cycling'
          ? 'Cycling & Biking'
          : id === 'hiking'
          ? 'Hiking & Trails'
          : id === 'tennis'
          ? 'Tennis & Racquets'
          : id === 'dining'
          ? 'Outdoor Patio Dining'
          : id === 'sightseeing'
          ? 'Sightseeing & Walking'
          : id === 'beach'
          ? 'Beach & Watersports'
          : id === 'gardening'
          ? 'Gardening & Yardwork'
          : id === 'stargazing'
          ? 'Astronomy & Stargazing'
          : 'Museums & Indoor Culture',
      category: (id === 'running' || id === 'cycling' || id === 'tennis'
        ? 'sports'
        : id === 'dining' || id === 'beach' || id === 'sightseeing'
        ? 'leisure'
        : id === 'museum'
        ? 'indoor'
        : 'outdoor') as any,
      icon:
        id === 'running'
          ? 'Activity'
          : id === 'cycling'
          ? 'Bike'
          : id === 'hiking'
          ? 'Compass'
          : id === 'tennis'
          ? 'Trophy'
          : id === 'dining'
          ? 'UtensilsCrossed'
          : id === 'sightseeing'
          ? 'Camera'
          : id === 'beach'
          ? 'Waves'
          : id === 'gardening'
          ? 'Flower2'
          : id === 'stargazing'
          ? 'Sparkles'
          : 'Building2',
      idealTempMinC: 10,
      idealTempMaxC: 25,
      maxRainProb: 25,
      maxWindSpeedKmh: 25,
      maxUvComfort: 8,
      prefersDaylight: true,
    };
    return scoreActivityForDay(actDef, 0, weather);
  });

  // Filter based on category
  const filtered = allScores.filter((act) => {
    if (filterCategory === 'all') return true;
    return act.category === filterCategory;
  });

  const getLevelBadge = (level: ActivityScore['level']) => {
    switch (level) {
      case 'optimal':
        return {
          text: 'Optimal',
          badge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
          dot: 'bg-emerald-400',
        };
      case 'good':
        return {
          text: 'Good',
          badge: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
          dot: 'bg-blue-400',
        };
      case 'fair':
        return {
          text: 'Fair',
          badge: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
          dot: 'bg-amber-400',
        };
      case 'poor':
        return {
          text: 'Not Recommended',
          badge: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
          dot: 'bg-rose-400',
        };
    }
  };

  return (
    <div id="daily-activity-recommendations-section" className="bg-[#141925] rounded-3xl p-6 border border-slate-800 shadow-md">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
              <SlidersHorizontal className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400">
              Today&apos;s Activity Recommendations
            </h3>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Suitability ratings calculated from real-time temperature, wind, UV, &amp; rain chances
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex items-center gap-1.5 flex-wrap">
          {(['all', 'sports', 'outdoor', 'leisure', 'indoor'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-xl capitalize transition-all cursor-pointer ${
                filterCategory === cat
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-[#1A1F2B] text-slate-400 border border-slate-800 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Activity Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((activity) => {
          const badge = getLevelBadge(activity.level);
          const isSelected = selectedActivity?.id === activity.id;

          return (
            <div
              key={activity.id}
              onClick={() => setSelectedActivity(isSelected ? null : activity)}
              className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? 'bg-blue-950/40 border-blue-500/60 ring-2 ring-blue-500/20 shadow-md'
                  : 'bg-[#1A1F2B] border-slate-800 hover:bg-slate-800/80 hover:border-slate-700'
              }`}
            >
              <div>
                {/* Top Row: Icon + Name + Badge */}
                <div className="flex items-start justify-between gap-2 mb-2.5">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-slate-800 border border-slate-700 text-blue-400">
                      <ActivityIcon name={activity.icon} className="w-5 h-5 text-blue-400" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-slate-100 leading-tight">
                        {activity.name}
                      </h4>
                      <span className="text-[11px] text-slate-500 capitalize">{activity.category}</span>
                    </div>
                  </div>

                  <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border flex items-center gap-1 ${badge.badge}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${badge.dot}`} />
                    {activity.score}%
                  </span>
                </div>

                {/* Summary */}
                <p className="text-xs text-slate-400 line-clamp-2 mt-1">
                  {activity.summary}
                </p>

                {/* Best Time Window */}
                {activity.bestTimeSlot && (
                  <div className="flex items-center gap-1.5 text-xs text-blue-300 bg-slate-800/80 border border-slate-700/80 px-2.5 py-1.5 rounded-xl mt-3 font-medium">
                    <Clock className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                    <span>Best Window: {activity.bestTimeSlot}</span>
                  </div>
                )}
              </div>

              {/* Weather Factors Pros / Cons Pills */}
              <div className="mt-3 pt-3 border-t border-slate-800 space-y-1.5 text-[11px]">
                {activity.pros.length > 0 && (
                  <div className="flex items-center gap-1.5 text-emerald-400">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-emerald-400" />
                    <span className="truncate">{activity.pros[0]}</span>
                  </div>
                )}
                {activity.cons.length > 0 ? (
                  <div className="flex items-center gap-1.5 text-amber-400">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0 text-amber-400" />
                    <span className="truncate">{activity.cons[0]}</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-1.5 text-slate-500">
                    <Info className="w-3.5 h-3.5 shrink-0 text-slate-500" />
                    <span className="truncate">{activity.tips}</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Activity Details Modal / Expand Box */}
      {selectedActivity && (
        <div className="mt-6 p-5 rounded-2xl bg-[#0B0E14] border border-slate-800 text-slate-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <ActivityIcon name={selectedActivity.icon} className="w-5 h-5 text-blue-400" />
              <h4 className="text-sm font-bold uppercase tracking-widest text-slate-200">
                Detailed Guide: {selectedActivity.name}
              </h4>
            </div>
            <button
              onClick={() => setSelectedActivity(null)}
              className="text-slate-500 hover:text-slate-200 p-1 cursor-pointer"
            >
              <XCircle className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4 text-xs">
            <div className="p-3.5 bg-[#141925] rounded-xl border border-slate-800">
              <span className="text-slate-400 block font-semibold mb-1">Recommended Time</span>
              <span className="text-sm font-bold text-white">{selectedActivity.bestTimeSlot}</span>
              <p className="text-slate-300 mt-1">{selectedActivity.summary}</p>
            </div>

            <div className="p-3.5 bg-[#141925] rounded-xl border border-slate-800">
              <span className="text-emerald-400 block font-semibold mb-1">Favorable Conditions</span>
              <ul className="space-y-1 text-slate-300">
                {selectedActivity.pros.map((p, i) => (
                  <li key={i} className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-3.5 bg-[#141925] rounded-xl border border-slate-800">
              <span className="text-amber-400 block font-semibold mb-1">Advisories &amp; Tips</span>
              <p className="text-slate-300 leading-relaxed">{selectedActivity.tips}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
