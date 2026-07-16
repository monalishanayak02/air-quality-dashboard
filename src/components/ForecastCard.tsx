"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ForecastDay } from "@/types";
import { formatShortDate } from "@/lib/utils";
import Image from "next/image";

interface ForecastCardProps {
  forecast: ForecastDay[];
}

export function ForecastCard({ forecast }: ForecastCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">5-Day Forecast</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {forecast.map((day) => (
            <div
              key={day.date}
              className="flex flex-col items-center gap-1 rounded-lg border p-3 text-center"
            >
              <div className="text-xs font-medium text-muted-foreground">
                {formatShortDate(day.date)}
              </div>
              <Image
                src={`https://openweathermap.org/img/wn/${day.icon}.png`}
                alt={day.description}
                width={40}
                height={40}
                unoptimized
              />
              <div className="text-sm">
                <span className="font-semibold">{Math.round(day.tempMax)}°</span>{" "}
                <span className="text-muted-foreground">{Math.round(day.tempMin)}°</span>
              </div>
              <div className="line-clamp-1 text-[10px] capitalize text-muted-foreground">
                {day.description}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
