import React from 'react';
import {
  Sun,
  SunMedium,
  Moon,
  MoonStar,
  CloudSun,
  CloudMoon,
  Cloud,
  CloudFog,
  CloudDrizzle,
  CloudRain,
  CloudRainWind,
  CloudSnow,
  Snowflake,
  CloudHail,
  CloudLightning,
  Activity,
  Bike,
  Compass,
  Trophy,
  UtensilsCrossed,
  Camera,
  Waves,
  Sparkles,
  Building2,
  Flower2,
  Wind,
  Droplets,
  Eye,
  Gauge,
  Sunrise,
  Sunset,
  Thermometer,
  ShieldAlert,
  Calendar,
  Clock,
  Search,
  MapPin,
  RefreshCw,
  SlidersHorizontal,
  ChevronRight,
  ChevronDown,
  Info,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  LucideProps,
} from 'lucide-react';

interface WeatherIconProps extends LucideProps {
  name: string;
  isDay?: boolean;
}

export const WeatherIcon: React.FC<WeatherIconProps> = ({ name, isDay = true, className = 'w-6 h-6', ...props }) => {
  switch (name) {
    case 'Sun':
      return <Sun className={`text-amber-500 ${className}`} {...props} />;
    case 'SunMedium':
      return <SunMedium className={`text-amber-500 ${className}`} {...props} />;
    case 'Moon':
      return <Moon className={`text-indigo-400 ${className}`} {...props} />;
    case 'MoonStar':
      return <MoonStar className={`text-indigo-400 ${className}`} {...props} />;
    case 'CloudSun':
      return <CloudSun className={`text-amber-500 ${className}`} {...props} />;
    case 'CloudMoon':
      return <CloudMoon className={`text-indigo-400 ${className}`} {...props} />;
    case 'Cloud':
      return <Cloud className={`text-slate-400 ${className}`} {...props} />;
    case 'CloudFog':
      return <CloudFog className={`text-slate-400 ${className}`} {...props} />;
    case 'CloudDrizzle':
      return <CloudDrizzle className={`text-sky-400 ${className}`} {...props} />;
    case 'CloudRain':
      return <CloudRain className={`text-blue-500 ${className}`} {...props} />;
    case 'CloudRainWind':
      return <CloudRainWind className={`text-blue-600 ${className}`} {...props} />;
    case 'CloudSnow':
      return <CloudSnow className={`text-cyan-300 ${className}`} {...props} />;
    case 'Snowflake':
      return <Snowflake className={`text-cyan-400 ${className}`} {...props} />;
    case 'CloudHail':
      return <CloudHail className={`text-teal-500 ${className}`} {...props} />;
    case 'CloudLightning':
      return <CloudLightning className={`text-violet-500 ${className}`} {...props} />;
    default:
      return isDay ? (
        <Sun className={`text-amber-500 ${className}`} {...props} />
      ) : (
        <Moon className={`text-indigo-400 ${className}`} {...props} />
      );
  }
};

export const ActivityIcon: React.FC<{ name: string; className?: string }> = ({ name, className = 'w-5 h-5' }) => {
  switch (name) {
    case 'Activity':
      return <Activity className={className} />;
    case 'Bike':
      return <Bike className={className} />;
    case 'Compass':
      return <Compass className={className} />;
    case 'Trophy':
      return <Trophy className={className} />;
    case 'UtensilsCrossed':
      return <UtensilsCrossed className={className} />;
    case 'Camera':
      return <Camera className={className} />;
    case 'Waves':
      return <Waves className={className} />;
    case 'Sparkles':
      return <Sparkles className={className} />;
    case 'Building2':
      return <Building2 className={className} />;
    case 'Flower2':
      return <Flower2 className={className} />;
    default:
      return <Activity className={className} />;
  }
};

export {
  Sun,
  SunMedium,
  Moon,
  MoonStar,
  CloudSun,
  CloudMoon,
  Cloud,
  CloudFog,
  CloudDrizzle,
  CloudRain,
  CloudRainWind,
  CloudSnow,
  Snowflake,
  CloudHail,
  CloudLightning,
  Activity,
  Bike,
  Compass,
  Trophy,
  UtensilsCrossed,
  Camera,
  Waves,
  Sparkles,
  Building2,
  Flower2,
  Wind,
  Droplets,
  Eye,
  Gauge,
  Sunrise,
  Sunset,
  Thermometer,
  ShieldAlert,
  Calendar,
  Clock,
  Search,
  MapPin,
  RefreshCw,
  SlidersHorizontal,
  ChevronRight,
  ChevronDown,
  Info,
  CheckCircle2,
  AlertTriangle,
  XCircle,
};
