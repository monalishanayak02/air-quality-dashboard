import { NextRequest, NextResponse } from "next/server";
import { AQIReading } from "@/types";
import { getAQICategory } from "@/lib/aqi-utils";

export const dynamic = "force-dynamic";

function seededRandom(seed: string) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(31, h) + seed.charCodeAt(i);
  }
  return () => {
    h ^= h << 13;
    h ^= h >>> 17;
    h ^= h << 5;
    return (h >>> 0) / 4294967296;
  };
}

function mockReading(city: string, lat: number, lon: number): AQIReading {
  const rand = seededRandom(city.toLowerCase() + new Date().toDateString());
  const aqi = Math.round(20 + rand() * 160);
  return {
    city,
    lat,
    lon,
    aqi,
    category: getAQICategory(aqi),
    pm25: Math.round(aqi * 0.6 * 10) / 10,
    pm10: Math.round(aqi * 0.8 * 10) / 10,
    o3: Math.round((10 + rand() * 40) * 10) / 10,
    no2: Math.round((5 + rand() * 30) * 10) / 10,
    co: Math.round((2 + rand() * 8) * 10) / 10,
    so2: Math.round((1 + rand() * 15) * 10) / 10,
    dominantPollutant: "pm25",
    timestamp: new Date().toISOString(),
    stationName: `${city} (simulated demo station)`,
  };
}

export async function GET(req: NextRequest) {
  const city = req.nextUrl.searchParams.get("city");
  const latParam = req.nextUrl.searchParams.get("lat");
  const lonParam = req.nextUrl.searchParams.get("lon");

  if (!city) {
    return NextResponse.json({ error: "Missing 'city' query parameter" }, { status: 400 });
  }

  const lat = latParam ? parseFloat(latParam) : 0;
  const lon = lonParam ? parseFloat(lonParam) : 0;

  const token = process.env.WAQI_API_TOKEN || "demo";

  try {
    const url = `https://api.waqi.info/feed/${encodeURIComponent(city)}/?token=${token}`;
    const res = await fetch(url, { next: { revalidate: 0 } });
    const data = await res.json();

    if (data.status === "ok" && data.data) {
      const d = data.data;
      const iaqi = d.iaqi || {};
      const aqi = typeof d.aqi === "number" ? d.aqi : parseInt(d.aqi, 10);

      if (!isNaN(aqi)) {
        const reading: AQIReading = {
          city: d.city?.name || city,
          lat: d.city?.geo?.[0] ?? lat,
          lon: d.city?.geo?.[1] ?? lon,
          aqi,
          category: getAQICategory(aqi),
          pm25: iaqi.pm25?.v,
          pm10: iaqi.pm10?.v,
          o3: iaqi.o3?.v,
          no2: iaqi.no2?.v,
          co: iaqi.co?.v,
          so2: iaqi.so2?.v,
          dominantPollutant: d.dominentpol,
          timestamp: d.time?.iso || new Date().toISOString(),
          stationName: d.city?.name,
        };
        return NextResponse.json(reading);
      }
    }

    // WAQI returned "error"/no station for this token/city -> fall back to
    // deterministic simulated demo data so the UI is always functional.
    return NextResponse.json(mockReading(city, lat, lon));
  } catch (err) {
    console.error("WAQI API error, using simulated demo data:", err);
    return NextResponse.json(mockReading(city, lat, lon));
  }
}
