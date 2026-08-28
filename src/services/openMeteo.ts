import { GeoCity, FullWeatherData, UnitSettings } from '../types';

export interface WeatherConditionInfo {
  label: string;
  iconName: string;
  description: string;
  isRain: boolean;
  isSnow: boolean;
  isClear: boolean;
}

export function getWeatherCondition(code: number, isDay: boolean = true): WeatherConditionInfo {
  switch (code) {
    case 0:
      return {
        label: 'Clear Sky',
        iconName: isDay ? 'Sun' : 'Moon',
        description: isDay ? 'Bright and sunny skies' : 'Clear night sky with visible stars',
        isRain: false,
        isSnow: false,
        isClear: true,
      };
    case 1:
      return {
        label: 'Mainly Clear',
        iconName: isDay ? 'SunMedium' : 'MoonStar',
        description: 'Mostly sunny with scattered light clouds',
        isRain: false,
        isSnow: false,
        isClear: true,
      };
    case 2:
      return {
        label: 'Partly Cloudy',
        iconName: isDay ? 'CloudSun' : 'CloudMoon',
        description: 'A mix of sun and passing clouds',
        isRain: false,
        isSnow: false,
        isClear: false,
      };
    case 3:
      return {
        label: 'Overcast',
        iconName: 'Cloud',
        description: 'Complete cloud blanket covering the sky',
        isRain: false,
        isSnow: false,
        isClear: false,
      };
    case 45:
      return {
        label: 'Foggy',
        iconName: 'CloudFog',
        description: 'Dense fog reducing ground visibility',
        isRain: false,
        isSnow: false,
        isClear: false,
      };
    case 48:
      return {
        label: 'Depositing Rime Fog',
        iconName: 'CloudFog',
        description: 'Freezing fog forming frost on surfaces',
        isRain: false,
        isSnow: false,
        isClear: false,
      };
    case 51:
      return {
        label: 'Light Drizzle',
        iconName: 'CloudDrizzle',
        description: 'Gentle fine mist and light drizzle',
        isRain: true,
        isSnow: false,
        isClear: false,
      };
    case 53:
      return {
        label: 'Moderate Drizzle',
        iconName: 'CloudDrizzle',
        description: 'Steady light drizzle',
        isRain: true,
        isSnow: false,
        isClear: false,
      };
    case 55:
      return {
        label: 'Dense Drizzle',
        iconName: 'CloudDrizzle',
        description: 'Heavy damp drizzle with reduced visibility',
        isRain: true,
        isSnow: false,
        isClear: false,
      };
    case 56:
    case 57:
      return {
        label: 'Freezing Drizzle',
        iconName: 'CloudHail',
        description: 'Freezing mist causing slippery surfaces',
        isRain: true,
        isSnow: true,
        isClear: false,
      };
    case 61:
      return {
        label: 'Slight Rain',
        iconName: 'CloudRain',
        description: 'Light scattered raindrops',
        isRain: true,
        isSnow: false,
        isClear: false,
      };
    case 63:
      return {
        label: 'Moderate Rain',
        iconName: 'CloudRain',
        description: 'Steady rainfall throughout the area',
        isRain: true,
        isSnow: false,
        isClear: false,
      };
    case 65:
      return {
        label: 'Heavy Rain',
        iconName: 'CloudRainWind',
        description: 'Downpours with heavy accumulation',
        isRain: true,
        isSnow: false,
        isClear: false,
      };
    case 66:
    case 67:
      return {
        label: 'Freezing Rain',
        iconName: 'CloudHail',
        description: 'Rain freezing instantly on contact',
        isRain: true,
        isSnow: true,
        isClear: false,
      };
    case 71:
      return {
        label: 'Slight Snowfall',
        iconName: 'CloudSnow',
        description: 'Light flurries and gentle snowflakes',
        isRain: false,
        isSnow: true,
        isClear: false,
      };
    case 73:
      return {
        label: 'Moderate Snow',
        iconName: 'CloudSnow',
        description: 'Steady snow accumulating on roads',
        isRain: false,
        isSnow: true,
        isClear: false,
      };
    case 75:
      return {
        label: 'Heavy Snowfall',
        iconName: 'Snowflake',
        description: 'Intense blizzard conditions and heavy snow',
        isRain: false,
        isSnow: true,
        isClear: false,
      };
    case 77:
      return {
        label: 'Snow Grains',
        iconName: 'Snowflake',
        description: 'Tiny ice pellets and crisp snow grains',
        isRain: false,
        isSnow: true,
        isClear: false,
      };
    case 80:
      return {
        label: 'Light Showers',
        iconName: 'CloudRain',
        description: 'Passing brief rain showers with sunny breaks',
        isRain: true,
        isSnow: false,
        isClear: false,
      };
    case 81:
      return {
        label: 'Moderate Showers',
        iconName: 'CloudRainWind',
        description: 'Frequent passing rain bursts',
        isRain: true,
        isSnow: false,
        isClear: false,
      };
    case 82:
      return {
        label: 'Violent Showers',
        iconName: 'CloudRainWind',
        description: 'Torrential downpours and intense squalls',
        isRain: true,
        isSnow: false,
        isClear: false,
      };
    case 85:
    case 86:
      return {
        label: 'Snow Showers',
        iconName: 'CloudSnow',
        description: 'Intermittent bursts of snow showers',
        isRain: false,
        isSnow: true,
        isClear: false,
      };
    case 95:
      return {
        label: 'Thunderstorm',
        iconName: 'CloudLightning',
        description: 'Thunder and lightning strikes with rain',
        isRain: true,
        isSnow: false,
        isClear: false,
      };
    case 96:
    case 99:
      return {
        label: 'Severe Thunderstorm & Hail',
        iconName: 'CloudLightning',
        description: 'Severe storm with hail stones and high gusts',
        isRain: true,
        isSnow: false,
        isClear: false,
      };
    default:
      return {
        label: 'Fair',
        iconName: 'Sun',
        description: 'Generally calm conditions',
        isRain: false,
        isSnow: false,
        isClear: true,
      };
  }
}

// Popular default cities to display when opening or clearing search
export const POPULAR_CITIES: GeoCity[] = [
  {
    id: 5128581,
    name: 'New York',
    country: 'United States',
    country_code: 'US',
    admin1: 'New York',
    latitude: 40.7128,
    longitude: -74.006,
    timezone: 'America/New_York',
  },
  {
    id: 2643743,
    name: 'London',
    country: 'United Kingdom',
    country_code: 'GB',
    admin1: 'England',
    latitude: 51.5085,
    longitude: -0.1257,
    timezone: 'Europe/London',
  },
  {
    id: 1850147,
    name: 'Tokyo',
    country: 'Japan',
    country_code: 'JP',
    admin1: 'Tokyo',
    latitude: 35.6895,
    longitude: 139.6917,
    timezone: 'Asia/Tokyo',
  },
  {
    id: 2988507,
    name: 'Paris',
    country: 'France',
    country_code: 'FR',
    admin1: 'Île-de-France',
    latitude: 48.8534,
    longitude: 2.3488,
    timezone: 'Europe/Paris',
  },
  {
    id: 2147714,
    name: 'Sydney',
    country: 'Australia',
    country_code: 'AU',
    admin1: 'New South Wales',
    latitude: -33.8678,
    longitude: 151.2073,
    timezone: 'Australia/Sydney',
  },
  {
    id: 1275339,
    name: 'Mumbai',
    country: 'India',
    country_code: 'IN',
    admin1: 'Maharashtra',
    latitude: 19.0728,
    longitude: 72.8826,
    timezone: 'Asia/Kolkata',
  },
  {
    id: 5368361,
    name: 'Los Angeles',
    country: 'United States',
    country_code: 'US',
    admin1: 'California',
    latitude: 34.0522,
    longitude: -118.2437,
    timezone: 'America/Los_Angeles',
  },
];

/**
 * Search cities using Open-Meteo Geocoding API
 */
export async function searchCities(query: string, count: number = 8): Promise<GeoCity[]> {
  const trimmed = query.trim();
  if (!trimmed || trimmed.length < 2) return [];

  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
    trimmed
  )}&count=${count}&language=en&format=json`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Geocoding failed: ${response.statusText}`);
    }
    const data = await response.json();
    if (!data.results || !Array.isArray(data.results)) {
      return [];
    }

    return data.results.map((item: any) => ({
      id: item.id,
      name: item.name,
      latitude: item.latitude,
      longitude: item.longitude,
      elevation: item.elevation,
      feature_code: item.feature_code,
      country_code: item.country_code,
      country: item.country,
      admin1: item.admin1,
      admin2: item.admin2,
      timezone: item.timezone,
      population: item.population,
    }));
  } catch (error) {
    console.error('Error searching cities:', error);
    return [];
  }
}

/**
 * Fetch detailed weather forecast using Open-Meteo API
 */
export async function fetchWeatherData(
  city: GeoCity,
  units: UnitSettings = { tempUnit: 'celsius', windUnit: 'kmh', precipUnit: 'mm' }
): Promise<FullWeatherData> {
  const tempParam = units.tempUnit === 'fahrenheit' ? '&temperature_unit=fahrenheit' : '';
  const windParam = units.windUnit === 'mph' ? '&wind_speed_unit=mph' : units.windUnit === 'ms' ? '&wind_speed_unit=ms' : '&wind_speed_unit=kmh';
  const precipParam = units.precipUnit === 'inch' ? '&precipitation_unit=inch' : '';

  const currentParams = [
    'temperature_2m',
    'relative_humidity_2m',
    'apparent_temperature',
    'is_day',
    'precipitation',
    'rain',
    'showers',
    'snowfall',
    'weather_code',
    'cloud_cover',
    'pressure_msl',
    'surface_pressure',
    'wind_speed_10m',
    'wind_direction_10m',
    'wind_gusts_10m',
    'uv_index',
  ].join(',');

  const hourlyParams = [
    'temperature_2m',
    'relative_humidity_2m',
    'dew_point_2m',
    'apparent_temperature',
    'precipitation_probability',
    'precipitation',
    'weather_code',
    'pressure_msl',
    'cloud_cover',
    'visibility',
    'wind_speed_10m',
    'wind_direction_10m',
    'uv_index',
    'is_day',
  ].join(',');

  const dailyParams = [
    'weather_code',
    'temperature_2m_max',
    'temperature_2m_min',
    'apparent_temperature_max',
    'apparent_temperature_min',
    'sunrise',
    'sunset',
    'uv_index_max',
    'precipitation_sum',
    'precipitation_hours',
    'precipitation_probability_max',
    'wind_speed_10m_max',
    'wind_gusts_10m_max',
    'wind_direction_10m_dominant',
  ].join(',');

  const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&current=${currentParams}&hourly=${hourlyParams}&daily=${dailyParams}&timezone=auto${tempParam}${windParam}${precipParam}`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Weather API error: ${response.status} ${response.statusText}`);
  }

  const raw = await response.json();

  return {
    city,
    current: {
      time: raw.current.time,
      temperature: raw.current.temperature_2m,
      apparentTemperature: raw.current.apparent_temperature,
      relativeHumidity: raw.current.relative_humidity_2m,
      isDay: raw.current.is_day === 1,
      precipitation: raw.current.precipitation,
      rain: raw.current.rain,
      showers: raw.current.showers,
      snowfall: raw.current.snowfall,
      weatherCode: raw.current.weather_code,
      cloudCover: raw.current.cloud_cover,
      pressureMsl: raw.current.pressure_msl,
      surfacePressure: raw.current.surface_pressure,
      windSpeed: raw.current.wind_speed_10m,
      windDirection: raw.current.wind_direction_10m,
      windGusts: raw.current.wind_gusts_10m,
      uvIndex: raw.current.uv_index ?? 0,
    },
    hourly: {
      time: raw.hourly.time || [],
      temperature: raw.hourly.temperature_2m || [],
      relativeHumidity: raw.hourly.relative_humidity_2m || [],
      dewPoint: raw.hourly.dew_point_2m || [],
      apparentTemperature: raw.hourly.apparent_temperature || [],
      precipitationProbability: raw.hourly.precipitation_probability || [],
      precipitation: raw.hourly.precipitation || [],
      weatherCode: raw.hourly.weather_code || [],
      pressureMsl: raw.hourly.pressure_msl || [],
      cloudCover: raw.hourly.cloud_cover || [],
      visibility: raw.hourly.visibility || [],
      windSpeed: raw.hourly.wind_speed_10m || [],
      windDirection: raw.hourly.wind_direction_10m || [],
      uvIndex: raw.hourly.uv_index || [],
      isDay: raw.hourly.is_day || [],
    },
    daily: {
      time: raw.daily.time || [],
      weatherCode: raw.daily.weather_code || [],
      temperatureMax: raw.daily.temperature_2m_max || [],
      temperatureMin: raw.daily.temperature_2m_min || [],
      apparentTemperatureMax: raw.daily.apparent_temperature_max || [],
      apparentTemperatureMin: raw.daily.apparent_temperature_min || [],
      sunrise: raw.daily.sunrise || [],
      sunset: raw.daily.sunset || [],
      uvIndexMax: raw.daily.uv_index_max || [],
      precipitationSum: raw.daily.precipitation_sum || [],
      precipitationHours: raw.daily.precipitation_hours || [],
      precipitationProbabilityMax: raw.daily.precipitation_probability_max || [],
      windSpeedMax: raw.daily.wind_speed_10m_max || [],
      windGustsMax: raw.daily.wind_gusts_10m_max || [],
      windDirectionDominant: raw.daily.wind_direction_10m_dominant || [],
    },
    timezone: raw.timezone || city.timezone || 'UTC',
    timezoneAbbreviation: raw.timezone_abbreviation || '',
    elevation: raw.elevation ?? city.elevation ?? 0,
    lastUpdated: new Date().toISOString(),
  };
}

/**
 * Reverse geocode or fetch place name for coordinate
 */
export async function getCityByCoordinates(lat: number, lon: number): Promise<GeoCity> {
  // Using open-meteo geocoding or fallback with coordinate name
  try {
    // Open-Meteo doesn't have a direct reverse geocoding endpoint, but we can query big cities nearby or use OpenStreetMap Nominatim with respectful user agent
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=10&addressdetails=1`,
      {
        headers: {
          'Accept-Language': 'en',
          'User-Agent': 'WeatherActivityPlannerApp/1.0',
        },
      }
    );
    if (res.ok) {
      const data = await res.json();
      const addr = data.address || {};
      const cityName = addr.city || addr.town || addr.village || addr.municipality || addr.county || 'Current Location';
      return {
        id: Math.floor(Math.random() * 100000),
        name: cityName,
        latitude: lat,
        longitude: lon,
        country: addr.country || '',
        country_code: (addr.country_code || '').toUpperCase(),
        admin1: addr.state || addr.region || '',
      };
    }
  } catch (e) {
    console.warn('Reverse geocode fallback:', e);
  }

  return {
    id: 999999,
    name: 'Your Location',
    latitude: lat,
    longitude: lon,
  };
}
