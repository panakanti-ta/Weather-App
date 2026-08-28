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
import { HourlyWeatherData, CurrentWeatherData, UnitSettings } from '../types';
import { Droplets, Info, CheckCircle2, AlertTriangle } from './Icons';

interface HumiditySectionProps {
  hourly: HourlyWeatherData;
  current: CurrentWeatherData;
  units: UnitSettings;
}

export const HumiditySection: React.FC<HumiditySectionProps> = ({ hourly, current, units }) => {
  const tempUnitSymbol = units.tempUnit === 'fahrenheit' ? '°F' : '°C';

  // 24 hours of humidity data for today
  const humidityData = hourly.time.slice(0, 24).map((time, idx) => {
    return {
      hour: time.slice(11, 16),
      humidity: Math.round(hourly.relativeHumidity[idx] ?? 50),
      dewPoint: Math.round(hourly.dewPoint[idx] ?? 12),
      temp: Math.round(hourly.temperature[idx] ?? 20),
      displayTime: new Date(time).toLocaleTimeString('en-US', { hour: 'numeric', hour12: true }),
    };
  });

  const curHumidity = Math.round(current.relativeHumidity);
  const curDewPoint = Math.round(hourly.dewPoint[0] ?? 12);

  const getHumidityAssessment = (humidity: number, dewPointC: number) => {
    if (humidity < 30) {
      return {
        comfort: 'Dry Air',
        description: 'Low relative humidity may cause dry skin and respiratory irritation. Keep hydrated and use moisturizer.',
        badgeColor: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
        dotColor: 'bg-amber-500',
        icon: AlertTriangle,
      };
    }
    if (humidity <= 60) {
      return {
        comfort: 'Optimal Comfort',
        description: 'Ideal atmospheric moisture levels. Feels comfortable and breathable for all outdoor physical activities.',
        badgeColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
        dotColor: 'bg-emerald-500',
        icon: CheckCircle2,
      };
    }
    if (humidity <= 80) {
      return {
        comfort: 'Humid & Sticky',
        description: 'Elevated moisture in the air. Sweat evaporates slower, making it feel warmer than the actual temperature.',
        badgeColor: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
        dotColor: 'bg-blue-500',
        icon: Info,
      };
    }
    return {
      comfort: 'Very Muggy / Saturated',
      description: 'Air is near moisture saturation. Heavy mugginess reduces natural cooling efficiency during aerobic exercise.',
      badgeColor: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
      dotColor: 'bg-indigo-500',
      icon: AlertTriangle,
    };
  };

  const assessment = getHumidityAssessment(curHumidity, curDewPoint);
  const AssessIcon = assessment.icon;

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-[#1A1F2B] text-slate-200 p-3 rounded-xl text-xs shadow-2xl border border-slate-700">
          <p className="font-semibold text-slate-300">{label}</p>
          <div className="flex flex-col gap-1 mt-1 font-mono">
            <div className="flex justify-between gap-4">
              <span className="text-teal-400">Relative Humidity:</span>
              <span className="font-bold text-white">{data.humidity}%</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-blue-300">Dew Point:</span>
              <span className="font-bold text-white">{data.dewPoint}{tempUnitSymbol}</span>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div id="humidity-trend-section" className="bg-[#141925] rounded-3xl p-6 border border-slate-800 shadow-md">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div>
          <div className="flex items-center gap-2">
            <Droplets className="w-5 h-5 text-teal-400" />
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400">Humidity Trend &amp; Moisture</h3>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            24-hour relative humidity (%) &amp; atmospheric dew point
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className={`px-3 py-1.5 rounded-full border text-xs font-semibold flex items-center gap-1.5 ${assessment.badgeColor}`}>
            <span className={`w-2 h-2 rounded-full ${assessment.dotColor}`} />
            <span>Now: {curHumidity}% ({assessment.comfort})</span>
          </div>
          <div className="text-xs text-slate-400 bg-slate-800/60 px-3 py-1.5 rounded-full border border-slate-800 font-medium">
            Dew Point: {curDewPoint}{tempUnitSymbol}
          </div>
        </div>
      </div>

      {/* Chart Canvas */}
      <div className="h-56 w-full mt-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={humidityData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
            <defs>
              <linearGradient id="humidityGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.6} />
                <stop offset="95%" stopColor="#14b8a6" stopOpacity={0.0} />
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
              domain={[0, 100]}
              tick={{ fontSize: 11, fill: '#64748b' }}
              tickLine={false}
              axisLine={{ stroke: '#1e293b' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <ReferenceLine y={30} stroke="#f59e0b" strokeDasharray="3 3" strokeOpacity={0.3} />
            <ReferenceLine y={60} stroke="#0ea5e9" strokeDasharray="3 3" strokeOpacity={0.3} />
            <Area
              type="monotone"
              dataKey="humidity"
              stroke="#14b8a6"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#humidityGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Comfort Spectrum Indicator */}
      <div className="mt-4 pt-4 border-t border-slate-800">
        <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500 mb-1.5">
          <span>0% Very Dry</span>
          <span>30% Comfortable</span>
          <span>60% Humid</span>
          <span>100% Saturated</span>
        </div>
        <div className="grid grid-cols-4 gap-1 h-2 rounded-full overflow-hidden bg-slate-800">
          <div className="bg-amber-400" title="<30% Dry" />
          <div className="bg-emerald-500" title="30-60% Comfortable" />
          <div className="bg-sky-500" title="60-80% Humid" />
          <div className="bg-indigo-600" title=">80% Saturated" />
        </div>
      </div>

      {/* Moisture & Air Comfort Insight */}
      <div className="mt-4 p-3.5 rounded-2xl bg-[#1A1F2B] border border-slate-800 flex items-start gap-3">
        <AssessIcon className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
        <div className="text-xs">
          <span className="font-semibold text-slate-200 block">
            Moisture Impact: {assessment.comfort}
          </span>
          <p className="text-slate-400 mt-0.5 leading-relaxed">{assessment.description}</p>
        </div>
      </div>
    </div>
  );
};
