export interface AQIReading {
  city: string;
  country?: string;
  lat: number;
  lon: number;
  aqi: number;
  category: AQICategory;
  pm25?: number;
  pm10?: number;
  o3?: number;
  no2?: number;
  co?: number;
  so2?: number;
  dominantPollutant?: string;
  timestamp: string;
  stationName?: string;
}

export type AQICategory =
  | "Good"
  | "Moderate"
  | "Unhealthy for Sensitive Groups"
  | "Unhealthy"
  | "Very Unhealthy"
  | "Hazardous";

export interface GeocodeResult {
  name: string;
  country: string;
  state?: string;
  lat: number;
  lon: number;
}

export interface WeatherData {
  temp: number;
  feelsLike: number;
  humidity: number;
  pressure: number;
  windSpeed: number;
  windDeg: number;
  description: string;
  icon: string;
  visibility: number;
  sunrise: number;
  sunset: number;
}

export interface ForecastDay {
  date: string;
  tempMin: number;
  tempMax: number;
  description: string;
  icon: string;
  humidity: number;
  windSpeed: number;
}

export interface HistoryRecord {
  id: number;
  city: string;
  country?: string | null;
  lat: number;
  lon: number;
  aqi: number;
  pm25?: number | null;
  pm10?: number | null;
  o3?: number | null;
  no2?: number | null;
  co?: number | null;
  so2?: number | null;
  category: string;
  createdAt: string;
}

export interface FavoriteCity {
  name: string;
  country?: string;
  lat: number;
  lon: number;
  addedAt: string;
}
