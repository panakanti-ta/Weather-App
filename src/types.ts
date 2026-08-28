export interface GeoCity {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  elevation?: number;
  feature_code?: string;
  country_code?: string;
  country?: string;
  admin1?: string;
  admin2?: string;
  timezone?: string;
  population?: number;
}

export interface UnitSettings {
  tempUnit: 'celsius' | 'fahrenheit';
  windUnit: 'kmh' | 'mph' | 'ms';
  precipUnit: 'mm' | 'inch';
}

export interface CurrentWeatherData {
  time: string;
  temperature: number;
  apparentTemperature: number;
  relativeHumidity: number;
  isDay: boolean;
  precipitation: number;
  rain: number;
  showers: number;
  snowfall: number;
  weatherCode: number;
  cloudCover: number;
  pressureMsl: number;
  surfacePressure: number;
  windSpeed: number;
  windDirection: number;
  windGusts: number;
  uvIndex: number;
}

export interface HourlyWeatherData {
  time: string[];
  temperature: number[];
  relativeHumidity: number[];
  dewPoint: number[];
  apparentTemperature: number[];
  precipitationProbability: number[];
  precipitation: number[];
  weatherCode: number[];
  pressureMsl: number[];
  cloudCover: number[];
  visibility: number[];
  windSpeed: number[];
  windDirection: number[];
  uvIndex: number[];
  isDay: number[];
}

export interface DailyWeatherData {
  time: string[];
  weatherCode: number[];
  temperatureMax: number[];
  temperatureMin: number[];
  apparentTemperatureMax: number[];
  apparentTemperatureMin: number[];
  sunrise: string[];
  sunset: string[];
  uvIndexMax: number[];
  precipitationSum: number[];
  precipitationHours: number[];
  precipitationProbabilityMax: number[];
  windSpeedMax: number[];
  windGustsMax: number[];
  windDirectionDominant: number[];
}

export interface FullWeatherData {
  city: GeoCity;
  current: CurrentWeatherData;
  hourly: HourlyWeatherData;
  daily: DailyWeatherData;
  timezone: string;
  timezoneAbbreviation: string;
  elevation: number;
  lastUpdated: string;
}

export type ActivityType =
  | 'running'
  | 'cycling'
  | 'hiking'
  | 'tennis'
  | 'beach'
  | 'dining'
  | 'sightseeing'
  | 'stargazing'
  | 'gardening'
  | 'museum';

export type SuitabilityLevel = 'optimal' | 'good' | 'fair' | 'poor';

export interface ActivityScore {
  id: ActivityType;
  name: string;
  category: 'sports' | 'leisure' | 'outdoor' | 'indoor';
  icon: string;
  score: number; // 0 to 100
  level: SuitabilityLevel;
  bestTimeSlot?: string;
  summary: string;
  pros: string[];
  cons: string[];
  tips: string;
}

export interface DayActivityPlan {
  date: string;
  dayName: string;
  activities: ActivityScore[];
  topRecommended: ActivityScore[];
  weatherSummary: string;
  maxTemp: number;
  minTemp: number;
  weatherCode: number;
}
