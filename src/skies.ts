import {
  Sun,
  CloudSun,
  CloudFog,
  CloudRain,
  CloudLightning,
  CloudSnow,
  Cloud,
  CloudDrizzle,
  CloudRainWind,
  CloudSunRain,
  CloudHail,
  Snowflake,
  Haze,
  type IconNode,
} from 'lucide'

function sky(label: string, icon: IconNode, overcast: number, rain = 0, snow = 0, mist = 0, storm = 0) {
  return { label, icon, effects: { overcast, rain, snow, mist, storm } }
}

// The first six IDs and their one-based positions are persisted in climate and island backups.
export const skies = {
  autumn: sky('晴朗', Sun, 0),
  cloud: sky('多云', CloudSun, 0.58),
  mist: sky('薄雾', Haze, 0.3, 0, 0, 0.45),
  rain: sky('小雨', CloudRain, 0.72, 0.42),
  storm: sky('雷雨', CloudLightning, 1, 1, 0, 0.15, 1),
  snow: sky('小雪', CloudSnow, 0.35, 0, 0.48),
  overcast: sky('阴天', Cloud, 0.94),
  fog: sky('大雾', CloudFog, 0.65, 0, 0, 1),
  drizzle: sky('毛毛雨', CloudDrizzle, 0.62, 0.21, 0, 0.24),
  moderateRain: sky('中雨', CloudRain, 0.83, 0.7),
  heavyRain: sky('大雨', CloudRainWind, 0.97, 1, 0, 0.32),
  showers: sky('阵雨', CloudSunRain, 0.48, 0.7),
  sleet: sky('雨夹雪', CloudHail, 0.8, 0.52, 0.46),
  moderateSnow: sky('中雪', CloudSnow, 0.56, 0, 0.78),
  heavySnow: sky('大雪', Snowflake, 0.74, 0, 1, 0.4),
}
export type Theme = keyof typeof skies
export const skyIds = Object.keys(skies) as Theme[]
export const skyMenu: Theme[] = [
  'autumn',
  'cloud',
  'overcast',
  'mist',
  'fog',
  'drizzle',
  'rain',
  'moderateRain',
  'heavyRain',
  'showers',
  'storm',
  'sleet',
  'snow',
  'moderateSnow',
  'heavySnow',
]

// Open-Meteo WMO weather codes. A shower can be liquid or solid.
export function fromCode(code: number): Theme {
  if (code >= 95) return 'storm'
  if (code === 86 || code === 75) return 'heavySnow'
  if (code === 73) return 'moderateSnow'
  if (code === 85 || code === 71 || code === 77) return 'snow'
  if (code === 82 || code === 65) return 'heavyRain'
  if (code === 80 || code === 81) return 'showers'
  if (code === 63) return 'moderateRain'
  if (code === 61 || code === 66 || code === 67) return 'rain'
  if (code >= 51 && code <= 57) return 'drizzle'
  if (code === 45 || code === 48) return 'fog'
  if (code === 3) return 'overcast'
  return code === 2 ? 'cloud' : 'autumn'
}
