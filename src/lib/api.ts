import { AQIReading, GeocodeResult, HistoryRecord, WeatherData, ForecastDay } from "@/types";

async function handle<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed with status ${res.status}`);
  }
  return res.json();
}

export async function geocodeCity(city: string): Promise<GeocodeResult[]> {
  const res = await fetch(`/api/geocode?city=${encodeURIComponent(city)}`);
  return handle<GeocodeResult[]>(res);
}

export async function fetchAQI(city: string, lat?: number, lon?: number): Promise<AQIReading> {
  const params = new URLSearchParams({ city });
  if (lat !== undefined && lon !== undefined) {
    params.set("lat", String(lat));
    params.set("lon", String(lon));
  }
  const res = await fetch(`/api/aqi?${params.toString()}`);
  return handle<AQIReading>(res);
}

export async function fetchWeather(
  lat: number,
  lon: number
): Promise<{ current: WeatherData; forecast: ForecastDay[] }> {
  const res = await fetch(`/api/weather?lat=${lat}&lon=${lon}`);
  return handle<{ current: WeatherData; forecast: ForecastDay[] }>(res);
}

export async function fetchHistory(city?: string): Promise<HistoryRecord[]> {
  const url = city ? `/api/history?city=${encodeURIComponent(city)}` : "/api/history";
  const res = await fetch(url);
  return handle<HistoryRecord[]>(res);
}

export async function saveHistory(reading: AQIReading): Promise<HistoryRecord> {
  const res = await fetch("/api/history", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(reading),
  });
  return handle<HistoryRecord>(res);
}
