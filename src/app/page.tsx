"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { SearchBar } from "@/components/SearchBar";
import { AQICard } from "@/components/AQICard";
import { WeatherCard } from "@/components/WeatherCard";
import { ForecastCard } from "@/components/ForecastCard";
import { AQIChart } from "@/components/AQIChart";
import { AlertBanner } from "@/components/AlertBanner";
import { Skeleton } from "@/components/ui/skeleton";
import { useAQI, useWeather } from "@/hooks/useAQI";
import { fetchHistory } from "@/lib/api";
import { GeocodeResult } from "@/types";
import { AlertCircle } from "lucide-react";

const DEFAULT_CITY: GeocodeResult = {
  name: "London",
  country: "GB",
  lat: 51.5074,
  lon: -0.1278,
};

export default function DashboardPage() {
  return (
    <Suspense fallback={<div className="text-sm text-muted-foreground">Loading…</div>}>
      <DashboardContent />
    </Suspense>
  );
}

function DashboardContent() {
  const searchParams = useSearchParams();
  const [selected, setSelected] = useState<GeocodeResult>(() => {
    const city = searchParams.get("city");
    const lat = searchParams.get("lat");
    const lon = searchParams.get("lon");
    if (city && lat && lon) {
      return { name: city, country: "", lat: parseFloat(lat), lon: parseFloat(lon) };
    }
    return DEFAULT_CITY;
  });

  const { data: reading, isLoading: aqiLoading, isError: aqiError, saveToHistory } = useAQI(
    selected.name,
    selected.lat,
    selected.lon
  );
  const { data: weatherData, isLoading: weatherLoading } = useWeather(selected.lat, selected.lon);

  const { data: history } = useQuery({
    queryKey: ["history"],
    queryFn: () => fetchHistory(),
  });

  // Save each fresh reading to history (once per successful fetch)
  useEffect(() => {
    if (reading) {
      saveToHistory(reading);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reading?.city, reading?.aqi, reading?.timestamp]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3">
        <h1 className="text-2xl font-bold sm:text-3xl">Air Quality Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Search any city to see real-time air quality, weather, and pollution trends.
        </p>
        <SearchBar onSelectCity={(r) => setSelected(r)} />
      </div>

      <AlertBanner city={reading?.city} aqi={reading?.aqi} />

      {aqiError && (
        <div className="flex items-center gap-2 rounded-lg border border-destructive/50 bg-destructive/5 p-4 text-sm text-destructive">
          <AlertCircle className="h-4 w-4" />
          Couldn&apos;t load data for this city. Try another search.
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          {aqiLoading || !reading ? (
            <Skeleton className="h-[420px] w-full rounded-xl" />
          ) : (
            <AQICard reading={reading} />
          )}
        </div>

        <div className="space-y-6">
          {weatherLoading || !weatherData ? (
            <Skeleton className="h-64 w-full rounded-xl" />
          ) : (
            <WeatherCard weather={weatherData.current} />
          )}
        </div>
      </div>

      {weatherData?.forecast && weatherData.forecast.length > 0 && (
        <ForecastCard forecast={weatherData.forecast} />
      )}

      <AQIChart history={history ?? []} />
    </div>
  );
}
