import { FullWeatherData, ActivityScore, ActivityType, DayActivityPlan, SuitabilityLevel } from '../types';

interface ActivityDefinition {
  id: ActivityType;
  name: string;
  category: 'sports' | 'leisure' | 'outdoor' | 'indoor';
  icon: string;
  idealTempMinC: number;
  idealTempMaxC: number;
  maxRainProb: number;
  maxWindSpeedKmh: number;
  maxUvComfort: number;
  prefersDaylight: boolean;
  nightOnly?: boolean;
}

const ACTIVITIES: ActivityDefinition[] = [
  {
    id: 'running',
    name: 'Running & Jogging',
    category: 'sports',
    icon: 'Activity',
    idealTempMinC: 10,
    idealTempMaxC: 21,
    maxRainProb: 30,
    maxWindSpeedKmh: 28,
    maxUvComfort: 7,
    prefersDaylight: true,
  },
  {
    id: 'cycling',
    name: 'Cycling & Biking',
    category: 'sports',
    icon: 'Bike',
    idealTempMinC: 14,
    idealTempMaxC: 25,
    maxRainProb: 20,
    maxWindSpeedKmh: 24,
    maxUvComfort: 8,
    prefersDaylight: true,
  },
  {
    id: 'hiking',
    name: 'Hiking & Trails',
    category: 'outdoor',
    icon: 'Compass',
    idealTempMinC: 12,
    idealTempMaxC: 24,
    maxRainProb: 25,
    maxWindSpeedKmh: 32,
    maxUvComfort: 8,
    prefersDaylight: true,
  },
  {
    id: 'tennis',
    name: 'Tennis & Pickleball',
    category: 'sports',
    icon: 'Trophy',
    idealTempMinC: 16,
    idealTempMaxC: 27,
    maxRainProb: 15,
    maxWindSpeedKmh: 18,
    maxUvComfort: 8,
    prefersDaylight: true,
  },
  {
    id: 'dining',
    name: 'Outdoor Patio Dining',
    category: 'leisure',
    icon: 'UtensilsCrossed',
    idealTempMinC: 19,
    idealTempMaxC: 28,
    maxRainProb: 15,
    maxWindSpeedKmh: 20,
    maxUvComfort: 6,
    prefersDaylight: false,
  },
  {
    id: 'sightseeing',
    name: 'Sightseeing & City Walk',
    category: 'leisure',
    icon: 'Camera',
    idealTempMinC: 15,
    idealTempMaxC: 26,
    maxRainProb: 30,
    maxWindSpeedKmh: 30,
    maxUvComfort: 7,
    prefersDaylight: true,
  },
  {
    id: 'beach',
    name: 'Beach & Swimming',
    category: 'leisure',
    icon: 'Waves',
    idealTempMinC: 24,
    idealTempMaxC: 34,
    maxRainProb: 20,
    maxWindSpeedKmh: 25,
    maxUvComfort: 10,
    prefersDaylight: true,
  },
  {
    id: 'gardening',
    name: 'Gardening & Yardwork',
    category: 'outdoor',
    icon: 'Flower2',
    idealTempMinC: 14,
    idealTempMaxC: 25,
    maxRainProb: 25,
    maxWindSpeedKmh: 26,
    maxUvComfort: 6,
    prefersDaylight: true,
  },
  {
    id: 'stargazing',
    name: 'Astronomy & Stargazing',
    category: 'outdoor',
    icon: 'Sparkles',
    idealTempMinC: 8,
    idealTempMaxC: 26,
    maxRainProb: 10,
    maxWindSpeedKmh: 22,
    maxUvComfort: 0,
    prefersDaylight: false,
    nightOnly: true,
  },
  {
    id: 'museum',
    name: 'Museums & Cultural Centers',
    category: 'indoor',
    icon: 'Building2',
    idealTempMinC: -20,
    idealTempMaxC: 50,
    maxRainProb: 100,
    maxWindSpeedKmh: 100,
    maxUvComfort: 15,
    prefersDaylight: false,
  },
];

function calculateLevel(score: number): SuitabilityLevel {
  if (score >= 80) return 'optimal';
  if (score >= 60) return 'good';
  if (score >= 40) return 'fair';
  return 'poor';
}

/**
 * Score a specific activity for a 24-hour day slice
 */
export function scoreActivityForDay(
  activity: ActivityDefinition,
  dayIndex: number,
  weather: FullWeatherData
): ActivityScore {
  const daily = weather.daily;
  const maxTemp = daily.temperatureMax[dayIndex] ?? 20;
  const minTemp = daily.temperatureMin[dayIndex] ?? 12;
  const avgTemp = (maxTemp + minTemp) / 2;
  const rainProb = daily.precipitationProbabilityMax[dayIndex] ?? 0;
  const rainSum = daily.precipitationSum[dayIndex] ?? 0;
  const windMax = daily.windSpeedMax[dayIndex] ?? 15;
  const uvMax = daily.uvIndexMax[dayIndex] ?? 4;
  const weatherCode = daily.weatherCode[dayIndex] ?? 0;

  // Extract hourly slices for this specific day
  const dayStartHour = dayIndex * 24;
  const dayEndHour = Math.min(dayStartHour + 24, weather.hourly.time.length);
  const hourlyHours = weather.hourly.time.slice(dayStartHour, dayEndHour);
  const hourlyTemps = weather.hourly.temperature.slice(dayStartHour, dayEndHour);
  const hourlyRainProb = weather.hourly.precipitationProbability.slice(dayStartHour, dayEndHour);
  const hourlyWind = weather.hourly.windSpeed.slice(dayStartHour, dayEndHour);
  const hourlyUv = weather.hourly.uvIndex.slice(dayStartHour, dayEndHour);
  const hourlyClouds = weather.hourly.cloudCover.slice(dayStartHour, dayEndHour);
  const hourlyIsDay = weather.hourly.isDay.slice(dayStartHour, dayEndHour);

  // Indoor activity logic (inverts rainy/bad weather into high appeal)
  if (activity.id === 'museum') {
    let indoorScore = 75;
    const pros: string[] = ['Climate controlled', 'Weather-proof experience'];
    const cons: string[] = [];

    if (rainProb > 40 || rainSum > 2 || maxTemp > 32 || maxTemp < 5) {
      indoorScore = 95;
      pros.push('Ideal escape from rainy or extreme outdoor weather');
    } else if (rainProb < 10 && maxTemp >= 18 && maxTemp <= 25) {
      indoorScore = 65;
      cons.push('Lovely sunny day outside, but still enjoyable');
    }

    return {
      id: activity.id,
      name: activity.name,
      category: activity.category,
      icon: activity.icon,
      score: indoorScore,
      level: calculateLevel(indoorScore),
      bestTimeSlot: '10:00 - 17:00',
      summary: indoorScore >= 85 ? 'Highly recommended today given outdoor conditions' : 'Great cultural activity anytime',
      pros,
      cons,
      tips: 'Book tickets online during peak tourist hours to skip entry queues.',
    };
  }

  // Stargazing specific logic
  if (activity.id === 'stargazing') {
    let starScore = 85;
    const pros: string[] = [];
    const cons: string[] = [];

    // Night hours cloud cover (e.g. 21:00 to 04:00)
    let nightCloudSum = 0;
    let nightHoursCount = 0;
    for (let i = 0; i < hourlyHours.length; i++) {
      if (hourlyIsDay[i] === 0) {
        nightCloudSum += hourlyClouds[i] ?? 30;
        nightHoursCount++;
      }
    }
    const avgNightClouds = nightHoursCount > 0 ? nightCloudSum / nightHoursCount : 30;

    if (avgNightClouds < 15) {
      starScore += 10;
      pros.push('Crystal clear night skies');
    } else if (avgNightClouds > 60) {
      starScore -= 45;
      cons.push(`High cloud cover (${Math.round(avgNightClouds)}%) obstructing stars`);
    } else {
      starScore -= 20;
      cons.push('Scattered clouds might periodically block constellations');
    }

    if (rainProb > 30) {
      starScore -= 30;
      cons.push('Precipitation risk overnight');
    }

    if (minTemp < 4) {
      cons.push('Cold overnight temperatures — bundle up heavily');
    } else {
      pros.push('Comfortable ambient night temperature');
    }

    const finalStarScore = Math.max(10, Math.min(100, starScore));
    return {
      id: activity.id,
      name: activity.name,
      category: activity.category,
      icon: activity.icon,
      score: finalStarScore,
      level: calculateLevel(finalStarScore),
      bestTimeSlot: '21:30 - 02:00',
      summary: finalStarScore >= 75 ? 'Excellent night for dark-sky viewing and astronomy' : 'Limited visibility due to cloudiness',
      pros,
      cons,
      tips: 'Move away from city lights into darker zones for the best celestial view.',
    };
  }

  // Outdoor / Sports general scoring
  let score = 90;
  const pros: string[] = [];
  const cons: string[] = [];

  // 1. Temperature evaluation
  if (avgTemp >= activity.idealTempMinC && avgTemp <= activity.idealTempMaxC) {
    score += 8;
    pros.push(`Prime temperature range around ${Math.round(avgTemp)}°`);
  } else if (avgTemp < activity.idealTempMinC) {
    const diff = activity.idealTempMinC - avgTemp;
    const penalty = Math.min(35, diff * 3.5);
    score -= penalty;
    cons.push(`Cooler than ideal (low of ${Math.round(minTemp)}°)`);
  } else {
    const diff = avgTemp - activity.idealTempMaxC;
    const penalty = Math.min(35, diff * 3.5);
    score -= penalty;
    cons.push(`Warm conditions (high of ${Math.round(maxTemp)}°)`);
  }

  // 2. Rain & Precipitation evaluation
  if (rainProb > activity.maxRainProb || rainSum > 0.5) {
    const rainPenalty = Math.min(45, (rainProb - activity.maxRainProb) * 0.8 + rainSum * 5);
    score -= rainPenalty;
    cons.push(`${Math.round(rainProb)}% chance of rain (${rainSum.toFixed(1)}mm)`);
  } else {
    pros.push('Dry conditions forecasted');
  }

  // 3. Wind speed evaluation
  if (windMax > activity.maxWindSpeedKmh) {
    const windPenalty = Math.min(30, (windMax - activity.maxWindSpeedKmh) * 1.5);
    score -= windPenalty;
    cons.push(`Gusty winds up to ${Math.round(windMax)} km/h`);
  } else if (windMax < 12) {
    pros.push('Gentle breeze and calm air');
  }

  // 4. Severe weather code penalties (thunderstorm, snow squall, dense fog)
  if (weatherCode >= 95) {
    score -= 50;
    cons.push('Thunderstorm alert — outdoor hazards');
  } else if (weatherCode >= 71 && weatherCode <= 86) {
    if (activity.id !== 'hiking') score -= 35;
    cons.push('Snow or icy precipitation expected');
  }

  // 5. UV Index consideration
  if (uvMax >= 8 && activity.id !== 'beach') {
    cons.push(`Very High UV Index (${uvMax.toFixed(1)}) at solar noon`);
  } else if (activity.id === 'beach' && uvMax >= 6 && maxTemp >= 24) {
    pros.push('Warm and sunny beach weather');
  }

  // Find best hourly time slot
  let bestSlot = 'Morning (08:00 - 11:00)';
  let bestHourScore = -999;
  let bestHourIndex = 9;

  for (let h = 6; h <= 20; h++) {
    if (h >= hourlyHours.length) break;
    const t = hourlyTemps[h] ?? avgTemp;
    const r = hourlyRainProb[h] ?? rainProb;
    const w = hourlyWind[h] ?? windMax;
    const uv = hourlyUv[h] ?? 2;

    let hourScore = 100;
    // Temp penalty
    if (t < activity.idealTempMinC) hourScore -= (activity.idealTempMinC - t) * 3;
    if (t > activity.idealTempMaxC) hourScore -= (t - activity.idealTempMaxC) * 3;
    // Rain penalty
    hourScore -= r * 0.7;
    // Wind penalty
    if (w > activity.maxWindSpeedKmh) hourScore -= (w - activity.maxWindSpeedKmh) * 2;
    // High UV during run
    if (activity.id === 'running' && uv > 6) hourScore -= 15;

    if (hourScore > bestHourScore) {
      bestHourScore = hourScore;
      bestHourIndex = h;
    }
  }

  if (bestHourIndex <= 10) {
    bestSlot = `${bestHourIndex.toString().padStart(2, '0')}:00 - ${(bestHourIndex + 3).toString().padStart(2, '0')}:00 (Morning)`;
  } else if (bestHourIndex <= 14) {
    bestSlot = `${bestHourIndex.toString().padStart(2, '0')}:00 - ${(bestHourIndex + 3).toString().padStart(2, '0')}:00 (Midday)`;
  } else if (bestHourIndex <= 17) {
    bestSlot = `${bestHourIndex.toString().padStart(2, '0')}:00 - ${(bestHourIndex + 3).toString().padStart(2, '0')}:00 (Afternoon)`;
  } else {
    bestSlot = `${bestHourIndex.toString().padStart(2, '0')}:00 - ${(bestHourIndex + 3).toString().padStart(2, '0')}:00 (Evening)`;
  }

  const finalScore = Math.max(10, Math.min(99, Math.round(score)));
  const level = calculateLevel(finalScore);

  let summary = '';
  let tips = '';

  switch (activity.id) {
    case 'running':
      summary = level === 'optimal' ? 'Outstanding conditions for endurance running' : level === 'good' ? 'Great running weather with mild breeze' : 'Challenging running conditions';
      tips = uvMax >= 7 ? 'Run in early morning to avoid peak thermal stress & UV.' : 'Stay well hydrated and maintain consistent pacing.';
      break;
    case 'cycling':
      summary = level === 'optimal' ? 'Smooth dry tarmac & comfortable riding breeze' : level === 'good' ? 'Good road cycling conditions' : 'Caution advised: wet pavement or crosswinds';
      tips = windMax > 20 ? 'Plan your route to have headwind on outward leg and tailwind on return.' : 'Check tire pressure and enjoy the ride.';
      break;
    case 'hiking':
      summary = level === 'optimal' ? 'Crisp visibility and pleasant trail conditions' : level === 'good' ? 'Solid hiking day with appropriate layers' : 'Check trail dampness and daylight hours';
      tips = 'Pack plenty of water, trail snacks, and lightweight rain shell.';
      break;
    case 'tennis':
      summary = level === 'optimal' ? 'Calm wind and dry courts for perfect rally control' : level === 'good' ? 'Good outdoor court playability' : 'Wind or moisture may disrupt ball flight';
      tips = 'Keep eye on court dampness and wear UV protective cap.';
      break;
    case 'dining':
      summary = level === 'optimal' ? 'Delightful al fresco patio dining weather' : level === 'good' ? 'Comfortable outdoor seating' : 'Indoor seating or heaters advised';
      tips = maxTemp > 28 ? 'Request patio table with umbrella shade.' : 'Bring a light evening jacket for sunset breeze.';
      break;
    case 'sightseeing':
      summary = level === 'optimal' ? 'Ideal walking conditions to explore city attractions' : level === 'good' ? 'Great day for photography and exploring' : 'Carry umbrella or plan museum stops';
      tips = 'Wear comfortable walking sneakers and keep camera battery charged.';
      break;
    case 'beach':
      summary = level === 'optimal' ? 'Warm sunshine & great watersport temperature' : level === 'good' ? 'Pleasant coastal day' : 'Cool or overcast for swimming';
      tips = 'Apply Broad Spectrum SPF 50+ sunscreen every 90 minutes.';
      break;
    case 'gardening':
      summary = level === 'optimal' ? 'Great soil moisture and comfortable working temps' : level === 'good' ? 'Suitable for pruning and planting' : 'Too wet, cold, or intensely hot for heavy yardwork';
      tips = 'Morning hours offer best soil working consistency before midday sun.';
      break;
    default:
      summary = 'Suitable activity conditions';
      tips = 'Plan according to the hourly weather timeline.';
  }

  return {
    id: activity.id,
    name: activity.name,
    category: activity.category,
    icon: activity.icon,
    score: finalScore,
    level,
    bestTimeSlot: bestSlot,
    summary,
    pros: pros.slice(0, 3),
    cons: cons.slice(0, 2),
    tips,
  };
}

/**
 * Generate complete 7-day activity forecast plans
 */
export function generateWeeklyActivityPlans(weather: FullWeatherData): DayActivityPlan[] {
  const daily = weather.daily;
  const numDays = Math.min(7, daily.time.length);
  const plans: DayActivityPlan[] = [];

  for (let i = 0; i < numDays; i++) {
    const rawDate = daily.time[i];
    const dateObj = new Date(rawDate + 'T12:00:00');
    const isToday = i === 0;
    const dayName = isToday
      ? 'Today'
      : i === 1
      ? 'Tomorrow'
      : dateObj.toLocaleDateString('en-US', { weekday: 'short' });

    const activities = ACTIVITIES.map((act) => scoreActivityForDay(act, i, weather));
    // Sort by score descending to get top recommended
    const sorted = [...activities].sort((a, b) => b.score - a.score);
    const topRecommended = sorted.slice(0, 4);

    let weatherSummary = 'Clear & Pleasant';
    const code = daily.weatherCode[i];
    const maxT = Math.round(daily.temperatureMax[i]);
    const minT = Math.round(daily.temperatureMin[i]);
    const rainP = daily.precipitationProbabilityMax[i];

    if (code >= 95) weatherSummary = `Storms likely (${rainP}% rain, ${maxT}°/${minT}°)`;
    else if (code >= 61 && code <= 65) weatherSummary = `Rainy day (${rainP}% chance, ${maxT}°/${minT}°)`;
    else if (code >= 71) weatherSummary = `Snowy flurries (${maxT}°/${minT}°)`;
    else if (code === 0 || code === 1) weatherSummary = `Sunny & Bright (${maxT}°/${minT}°)`;
    else weatherSummary = `Partly cloudy (${maxT}°/${minT}°)`;

    plans.push({
      date: rawDate,
      dayName,
      activities,
      topRecommended,
      weatherSummary,
      maxTemp: daily.temperatureMax[i],
      minTemp: daily.temperatureMin[i],
      weatherCode: code,
    });
  }

  return plans;
}
