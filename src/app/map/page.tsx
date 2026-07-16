"use client";

import dynamic from "next/dynamic";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { fetchHistory } from "@/lib/api";

const AQIMap = dynamic(() => import("@/components/AQIMap").then((m) => m.AQIMap), {
  ssr: false,
  loading: () => <Skeleton className="h-[420px] w-full rounded-xl sm:h-[520px]" />,
});

export default function MapPage() {
  const { data: history, isLoading } = useQuery({
    queryKey: ["history"],
    queryFn: () => fetchHistory(),
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold sm:text-3xl">AQI Map View</h1>
        <p className="text-sm text-muted-foreground">
          Markers are colored by air quality:{" "}
          <span className="font-medium text-green-600">green (good)</span>,{" "}
          <span className="font-medium text-yellow-600">yellow (moderate)</span>,{" "}
          <span className="font-medium text-red-600">red (unhealthy+)</span>. Click a marker for
          details.
        </p>
      </div>

      {isLoading && <Skeleton className="h-[420px] w-full rounded-xl sm:h-[520px]" />}

      {!isLoading && (!history || history.length === 0) && (
        <Card>
          <CardContent className="flex h-64 flex-col items-center justify-center gap-2 text-center text-muted-foreground">
            <p>No cities searched yet.</p>
            <p className="text-sm">
              Go to the dashboard and search for a city to see it appear here on the map.
            </p>
          </CardContent>
        </Card>
      )}

      {!isLoading && history && history.length > 0 && <AQIMap points={history} />}
    </div>
  );
}
