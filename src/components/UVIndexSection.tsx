import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import { HourlyWeatherData, DailyWeatherData } from '../types';
import { Sun, ShieldAlert, AlertTriangle, CheckCircle2, Info } from './Icons';

interface UVIndexSectionProps {
  hourly: HourlyWeatherData;
  daily: DailyWeatherData;
}

export const UVIndexSection: React.FC<UVIndexSectionProps> = ({ hourly, daily }) => {
  // Grab today's 24 hourly UV entries (0 to 23)
  const todayUvHours = hourly.time.slice(0, 24).map((time, idx) => {
    const hourLabel = time.slice(11, 16);
    const uvVal = Number((hourly.uvIndex[idx] ?? 0).toFixed(1));
    return {
      hour: hourLabel,
      uv: uvVal,
      displayTime: new Date(time).toLocaleTimeString('en-US', { hour: 'numeric', hour12: true }),
    };
  });

  const maxUvToday = daily.uvIndexMax[0] ?? Math.max(...todayUvHours.map((d) => d.uv), 0);

  // Find peak UV hour
  const peakEntry = todayUvHours.reduce((max, cur) => (cur.uv > max.uv ? cur : max), todayUvHours[0] || { displayTime: '12 PM', uv: 0 });

  const getUvTier = (uv: number) => {
    if (uv <= 2.9) {
      return {
        level: 'Low',
        color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
        badge: 'bg-emerald-500',
        protection: 'Minimal sun hazard. No special protection required for short exposures. Sunglasses on bright days.',
        icon: CheckCircle2,
      };
    }
    if (uv <= 5.9) {
      return {
        level: 'Moderate',
        color: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
        badge: 'bg-amber-500',
        protection: 'Moderate risk. Wear sunglasses, SPF 30+ sunscreen, and seek shade during midday hours.',
        icon: Info,
      };
    }
    if (uv <= 7.9) {
      return {
        level: 'High',
        color: 'text-orange-400 bg-orange-500/10 border-orange-500/20',
        badge: 'bg-orange-500',
        protection: 'High risk of harm. Reduce sun exposure between 10 AM – 4 PM. Wear broad-brim hat, UV sunglasses & SPF 50.',
        icon: AlertTriangle,
      };
    }
    if (uv <= 10.9) {
      return {
        level: 'Very High',
        color: 'text-rose-400 bg-rose-500/10 border-rose-500/20',
        badge: 'bg-rose-500',
        protection: 'Very high risk! Skin and eyes can burn quickly. Minimize direct sun exposure. Seek shade and reapply sunscreen frequently.',
        icon: AlertTriangle,
      };
    }
    return {
      level: 'Extreme',
      color: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
      badge: 'bg-purple-600',
      protection: 'Extreme hazard! Unprotected skin can burn in under 10 minutes. Avoid midday sun completely and wear full protective clothing.',
      icon: ShieldAlert,
    };
  };

  const currentTier = getUvTier(maxUvToday);
  const TierIcon = currentTier.icon;

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const val = payload[0].value;
      const tier = getUvTier(val);
      return (
        <div className="bg-[#1A1F2B] text-slate-200 p-3 rounded-xl text-xs shadow-2xl border border-slate-700">
          <p className="font-semibold text-slate-300">{label}</p>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-orange-400 font-extrabold text-sm">{val} UV</span>
            <span className="px-2 py-0.5 rounded text-[10px] bg-slate-800 border border-slate-700 text-slate-300 font-medium">
              {tier.level}
            </span>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div id="uv-index-section" className="bg-[#141925] rounded-3xl p-6 border border-slate-800 shadow-md">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div>
          <div className="flex items-center gap-2">
            <Sun className="w-5 h-5 text-orange-400" />
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400">UV Index Chart</h3>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            24-hour ultraviolet solar radiation curve &amp; safety advisory
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className={`px-3 py-1.5 rounded-full border text-xs font-semibold flex items-center gap-1.5 ${currentTier.color}`}>
            <span className={`w-2 h-2 rounded-full ${currentTier.badge}`} />
            <span>Peak: {maxUvToday.toFixed(1)} ({currentTier.level})</span>
          </div>
          <div className="text-xs text-slate-400 bg-slate-800/60 px-3 py-1.5 rounded-full border border-slate-800 font-medium">
            Peak at {peakEntry.displayTime}
          </div>
        </div>
      </div>

      {/* Chart Canvas */}
      <div className="h-56 w-full mt-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={todayUvHours} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
            <defs>
              <linearGradient id="uvGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f97316" stopOpacity={0.6} />
                <stop offset="95%" stopColor="#f97316" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="displayTime"
              tick={{ fontSize: 11, fill: '#64748b' }}
              tickLine={false}
              axisLine={{ stroke: '#1e293b' }}
              interval={2}
            />
            <YAxis
              domain={[0, Math.max(12, Math.ceil(maxUvToday + 1))]}
              tick={{ fontSize: 11, fill: '#64748b' }}
              tickLine={false}
              axisLine={{ stroke: '#1e293b' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <ReferenceLine y={3} stroke="#f59e0b" strokeDasharray="3 3" strokeOpacity={0.4} />
            <ReferenceLine y={6} stroke="#ea580c" strokeDasharray="3 3" strokeOpacity={0.4} />
            <ReferenceLine y={8} stroke="#e11d48" strokeDasharray="3 3" strokeOpacity={0.4} />
            <Area
              type="monotone"
              dataKey="uv"
              stroke="#f97316"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#uvGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* UV Severity Scale Bar */}
      <div className="mt-4 pt-4 border-t border-slate-800">
        <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500 mb-1.5">
          <span>0 Low</span>
          <span>3 Moderate</span>
          <span>6 High</span>
          <span>8 Very High</span>
          <span>11+ Extreme</span>
        </div>
        <div className="grid grid-cols-5 gap-1 h-2 rounded-full overflow-hidden bg-slate-800">
          <div className="bg-emerald-500" title="0-2 Low" />
          <div className="bg-amber-400" title="3-5 Moderate" />
          <div className="bg-orange-500" title="6-7 High" />
          <div className="bg-rose-500" title="8-10 Very High" />
          <div className="bg-purple-600" title="11+ Extreme" />
        </div>
      </div>

      {/* Sun Protection Guidance Card */}
      <div className="mt-4 p-3.5 rounded-2xl bg-[#1A1F2B] border border-slate-800 flex items-start gap-3">
        <TierIcon className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" />
        <div className="text-xs">
          <span className="font-semibold text-slate-200 block">
            Sun Safety Recommendation ({currentTier.level} UV Exposure)
          </span>
          <p className="text-slate-400 mt-0.5 leading-relaxed">{currentTier.protection}</p>
        </div>
      </div>
    </div>
  );
};
