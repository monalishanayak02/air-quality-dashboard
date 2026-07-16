import { NextRequest, NextResponse } from "next/server";
import { GeocodeResult } from "@/types";

export const dynamic = "force-dynamic";

// Small built-in fallback so the app is usable even without a real
// OpenWeather API key (demo mode).
const FALLBACK_CITIES: Record<string, GeocodeResult> = {
  london: { name: "London", country: "GB", lat: 51.5074, lon: -0.1278 },
  "new york": { name: "New York", country: "US", lat: 40.7128, lon: -74.006 },
  delhi: { name: "Delhi", country: "IN", lat: 28.6139, lon: 77.209 },
  beijing: { name: "Beijing", country: "CN", lat: 39.9042, lon: 116.4074 },
  tokyo: { name: "Tokyo", country: "JP", lat: 35.6762, lon: 139.6503 },
  paris: { name: "Paris", country: "FR", lat: 48.8566, lon: 2.3522 },
  "sao paulo": { name: "Sao Paulo", country: "BR", lat: -23.5505, lon: -46.6333 },
  cairo: { name: "Cairo", country: "EG", lat: 30.0444, lon: 31.2357 },
  sydney: { name: "Sydney", country: "AU", lat: -33.8688, lon: 151.2093 },
  bengaluru: { name: "Bengaluru", country: "IN", lat: 12.9716, lon: 77.5946 },
  bangalore: { name: "Bengaluru", country: "IN", lat: 12.9716, lon: 77.5946 },
  mumbai: { name: "Mumbai", country: "IN", lat: 19.076, lon: 72.8777 },
  "los angeles": { name: "Los Angeles", country: "US", lat: 34.0522, lon: -118.2437 },
  singapore: { name: "Singapore", country: "SG", lat: 1.3521, lon: 103.8198 },
};

export async function GET(req: NextRequest) {
  const city = req.nextUrl.searchParams.get("city");
  if (!city) {
    return NextResponse.json({ error: "Missing 'city' query parameter" }, { status: 400 });
  }

  const apiKey = process.env.OPENWEATHER_API_KEY;

  // Real API path
  if (apiKey && apiKey !== "demo_key_replace_me") {
    try {
      const url = `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(
        city
      )}&limit=5&appid=${apiKey}`;
      const res = await fetch(url, { next: { revalidate: 0 } });
      if (res.ok) {
        const data = await res.json();
        const results: GeocodeResult[] = data.map((d: any) => ({
          name: d.name,
          country: d.country,
          state: d.state,
          lat: d.lat,
          lon: d.lon,
        }));
        if (results.length > 0) {
          return NextResponse.json(results);
        }
      }
    } catch (err) {
      console.error("Geocoding API error, falling back to demo data:", err);
    }
  }

  // Demo/fallback path
  const key = city.trim().toLowerCase();
  const match = FALLBACK_CITIES[key];
  if (match) {
    return NextResponse.json([match]);
  }

  // Fuzzy partial match fallback
  const partial = Object.entries(FALLBACK_CITIES).find(([k]) => k.includes(key) || key.includes(k));
  if (partial) {
    return NextResponse.json([partial[1]]);
  }

  return NextResponse.json(
    {
      error:
        "City not found. In demo mode only a limited set of major cities is supported. Add a real OPENWEATHER_API_KEY to search any city.",
    },
    { status: 404 }
  );
}
