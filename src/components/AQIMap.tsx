"use client";

import { useEffect, useState } from "react";
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from "react-leaflet";
// Removed: import L from "leaflet"; (It was unused and causes SSR issues)

import { getAQILevel } from "@/lib/aqi-utils";
import { HistoryRecord } from "@/types";

interface AQIMapProps {
  points: HistoryRecord[];
  focusPoint?: { lat: number; lon: number } | null;
}

function MapFocuser({ focusPoint }: { focusPoint?: { lat: number; lon: number } | null }) {
  const map = useMap();
  useEffect(() => {
    if (focusPoint) {
      map.setView([focusPoint.lat, focusPoint.lon], 8, { animate: true });
    }
  }, [focusPoint, map]);
  return null;
}

export function AQIMap({ points, focusPoint }: AQIMapProps) {
  // 1. Add state to track if we are on the client
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // De-dupe by city, keeping the most recent reading
  const latestByCity = new Map<string, HistoryRecord>();
  for (const p of points) {
    latestByCity.set(p.city, p);
  }
  const markers = Array.from(latestByCity.values());

  const center: [number, number] = focusPoint
    ? [focusPoint.lat, focusPoint.lon]
    : markers.length > 0
    ? [markers[0].lat, markers[0].lon]
    : [20, 0];

  // 2. Return a placeholder/skeleton while rendering on the server
  if (!isMounted) {
    return <div className="h-[420px] w-full rounded-lg border bg-gray-100 sm:h-[520px]" />;
  }

  return (
    <div className="h-[420px] w-full overflow-hidden rounded-lg border sm:h-[520px]">
      <MapContainer
        center={center}
        zoom={markers.length > 0 ? 4 : 2}
        scrollWheelZoom
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapFocuser focusPoint={focusPoint} />
        {markers.map((m) => {
          const level = getAQILevel(m.aqi);
          return (
            <CircleMarker
              key={`${m.city}-${m.id}`}
              center={[m.lat, m.lon]}
              radius={12}
              pathOptions={{
                color: level.color,
                fillColor: level.color,
                fillOpacity: 0.7,
                weight: 2,
              }}
            >
              <Popup>
                <div className="text-sm">
                  <div className="font-semibold">{m.city}</div>
                  <div>
                    AQI: <span style={{ color: level.color, fontWeight: 700 }}>{m.aqi}</span> (
                    {level.category})
                  </div>
                </div>
              </Popup>
            </CircleMarker>
          );
        })}
      </MapContainer>
    </div>
  );
}