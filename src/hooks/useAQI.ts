"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchAQI, fetchWeather, saveHistory } from "@/lib/api";
import { AQIReading } from "@/types";

export function useAQI(city: string | null, lat?: number, lon?: number) {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ["aqi", city, lat, lon],
    queryFn: () => fetchAQI(city as string, lat, lon),
    enabled: !!city,
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });

  const saveMutation = useMutation({
    mutationFn: (reading: AQIReading) => saveHistory(reading),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["history"] });
    },
  });

  return { ...query, saveToHistory: saveMutation.mutate };
}

export function useWeather(lat?: number, lon?: number) {
  return useQuery({
    queryKey: ["weather", lat, lon],
    queryFn: () => fetchWeather(lat as number, lon as number),
    enabled: lat !== undefined && lon !== undefined,
    staleTime: 10 * 60 * 1000,
    retry: 1,
  });
}
