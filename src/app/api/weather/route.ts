import { NextRequest, NextResponse } from "next/server";
import { WeatherData, ForecastDay } from "@/types";

export const dynamic = "force-dynamic";

function mockWeather(lat: number, lon: number): { current: WeatherData; forecast: ForecastDay[] } {
  let h = 0;
  const seedStr = `${lat.toFixed(2)}_${lon.toFixed(2)}`;
  for (let i = 0; i < seedStr.length; i++) h = Math.imul(31, h) + seedStr.charCodeAt(i);
  const rand = () => {
    h ^= h << 13;
    h ^= h >>> 17;
    h ^= h << 5;
    return (h >>> 0) / 4294967296;
  };

  const baseTemp = 15 + rand() * 20;
  const current: WeatherData = {
    temp: Math.round(baseTemp * 10) / 10,
    feelsLike: Math.round((baseTemp - 1 + rand() * 2) * 10) / 10,
    humidity: Math.round(30 + rand() * 60),
    pressure: Math.round(995 + rand() * 30),
    windSpeed: Math.round((1 + rand() * 8) * 10) / 10,
    windDeg: Math.round(rand() * 360),
    description: "partly cloudy (simulated demo data)",
    icon: "02d",
    visibility: 10000,
    sunrise: Math.floor(Date.now() / 1000) - 3600 * 6,
    sunset: Math.floor(Date.now() / 1000) + 3600 * 6,
  };

  const forecast: ForecastDay[] = Array.from({ length: 5 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i + 1);
    const t = baseTemp - 3 + rand() * 6;
    return {
      date: d.toISOString(),
      tempMin: Math.round((t - 4) * 10) / 10,
      tempMax: Math.round((t + 4) * 10) / 10,
      description: "simulated demo forecast",
      icon: ["01d", "02d", "03d", "10d", "04d"][i % 5],
      humidity: Math.round(30 + rand() * 60),
      windSpeed: Math.round((1 + rand() * 8) * 10) / 10,
    };
  });

  return { current, forecast };
}

export async function GET(req: NextRequest) {
  const lat = req.nextUrl.searchParams.get("lat");
  const lon = req.nextUrl.searchParams.get("lon");

  if (!lat || !lon) {
    return NextResponse.json({ error: "Missing 'lat'/'lon' query parameters" }, { status: 400 });
  }

  const apiKey = process.env.OPENWEATHER_API_KEY;
  const latNum = parseFloat(lat);
  const lonNum = parseFloat(lon);

  if (apiKey && apiKey !== "demo_key_replace_me") {
    try {
      const [currentRes, forecastRes] = await Promise.all([
        fetch(
          `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`,
          { next: { revalidate: 0 } }
        ),
        fetch(
          `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`,
          { next: { revalidate: 0 } }
        ),
      ]);

      if (currentRes.ok && forecastRes.ok) {
        const currentData = await currentRes.json();
        const forecastData = await forecastRes.json();

        const current: WeatherData = {
          temp: currentData.main.temp,
          feelsLike: currentData.main.feels_like,
          humidity: currentData.main.humidity,
          pressure: currentData.main.pressure,
          windSpeed: currentData.wind.speed,
          windDeg: currentData.wind.deg,
          description: currentData.weather?.[0]?.description || "",
          icon: currentData.weather?.[0]?.icon || "01d",
          visibility: currentData.visibility,
          sunrise: currentData.sys.sunrise,
          sunset: currentData.sys.sunset,
        };

        // Group 3-hour forecast entries into daily min/max
        const dailyMap = new Map<string, any[]>();
        for (const entry of forecastData.list) {
          const day = entry.dt_txt.split(" ")[0];
          if (!dailyMap.has(day)) dailyMap.set(day, []);
          dailyMap.get(day)!.push(entry);
        }

        const forecast: ForecastDay[] = Array.from(dailyMap.entries())
          .slice(1, 6)
          .map(([day, entries]) => {
            const temps = entries.map((e) => e.main.temp);
            const mid = entries[Math.floor(entries.length / 2)];
            return {
              date: day,
              tempMin: Math.min(...temps),
              tempMax: Math.max(...temps),
              description: mid.weather?.[0]?.description || "",
              icon: mid.weather?.[0]?.icon || "01d",
              humidity: mid.main.humidity,
              windSpeed: mid.wind.speed,
            };
          });

        return NextResponse.json({ current, forecast });
      }
    } catch (err) {
      console.error("OpenWeather API error, using simulated demo data:", err);
    }
  }

  return NextResponse.json(mockWeather(latNum, lonNum));
}
