"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { WeatherData } from "@/types";
import { Droplets, Gauge, Sunrise, Sunset, Thermometer, Wind } from "lucide-react";
import Image from "next/image";

interface WeatherCardProps {
  weather: WeatherData;
}

export function WeatherCard({ weather }: WeatherCardProps) {
  const stats = [
    { icon: Thermometer, label: "Feels like", value: `${weather.feelsLike.toFixed(1)}°C` },
    { icon: Droplets, label: "Humidity", value: `${weather.humidity}%` },
    { icon: Wind, label: "Wind", value: `${weather.windSpeed} m/s` },
    { icon: Gauge, label: "Pressure", value: `${weather.pressure} hPa` },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Current Weather</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <div className="text-4xl font-bold">{weather.temp.toFixed(1)}°C</div>
            <div className="capitalize text-muted-foreground">{weather.description}</div>
          </div>
          <Image
            src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
            alt={weather.description}
            width={64}
            height={64}
            unoptimized
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          {stats.map((s) => (
            <div key={s.label} className="flex items-center gap-2 rounded-lg border p-2">
              <s.icon className="h-4 w-4 text-muted-foreground" />
              <div>
                <div className="text-[10px] text-muted-foreground">{s.label}</div>
                <div className="text-sm font-medium">{s.value}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Sunrise className="h-3.5 w-3.5" />
            {new Date(weather.sunrise * 1000).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
          </div>
          <div className="flex items-center gap-1">
            <Sunset className="h-3.5 w-3.5" />
            {new Date(weather.sunset * 1000).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
