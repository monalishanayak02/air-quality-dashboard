"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getAQILevel } from "@/lib/aqi-utils";
import { AQIReading } from "@/types";
import { FavoriteButton } from "@/components/FavoriteButton";
import { formatDate } from "@/lib/utils";
import { Wind } from "lucide-react";

interface AQICardProps {
  reading: AQIReading;
}

const POLLUTANTS: { key: keyof AQIReading; label: string; unit: string }[] = [
  { key: "pm25", label: "PM2.5", unit: "µg/m³" },
  { key: "pm10", label: "PM10", unit: "µg/m³" },
  { key: "o3", label: "O₃", unit: "µg/m³" },
  { key: "no2", label: "NO₂", unit: "µg/m³" },
  { key: "co", label: "CO", unit: "mg/m³" },
  { key: "so2", label: "SO₂", unit: "µg/m³" },
];

export function AQICard({ reading }: AQICardProps) {
  const level = getAQILevel(reading.aqi);

  return (
    <Card className="overflow-hidden">
      <div className="h-2 w-full" style={{ backgroundColor: level.color }} />
      <CardHeader className="flex flex-row items-start justify-between gap-2">
        <div>
          <CardTitle className="flex items-center gap-2 text-xl">
            <Wind className="h-5 w-5" />
            {reading.city}
          </CardTitle>
          <CardDescription>
            {reading.stationName ? `${reading.stationName} · ` : ""}
            Updated {formatDate(reading.timestamp)}
          </CardDescription>
        </div>
        <FavoriteButton city={{ name: reading.city, lat: reading.lat, lon: reading.lon }} />
      </CardHeader>
      <CardContent>
        <div className="mb-6 flex flex-col items-center justify-center gap-2 rounded-lg bg-muted/50 py-6">
          <span className="text-6xl font-bold" style={{ color: level.color }}>
            {reading.aqi}
          </span>
          <Badge className={level.badgeClass}>{level.category}</Badge>
          <p className="max-w-sm text-center text-sm text-muted-foreground">{level.description}</p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {POLLUTANTS.map((p) => {
            const value = reading[p.key];
            if (value === undefined || value === null) return null;
            return (
              <div key={p.key} className="rounded-lg border p-3 text-center">
                <div className="text-xs font-medium text-muted-foreground">{p.label}</div>
                <div className="mt-1 text-lg font-semibold">
                  {typeof value === "number" ? value.toFixed(1) : String(value)}
                </div>
                <div className="text-[10px] text-muted-foreground">{p.unit}</div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
