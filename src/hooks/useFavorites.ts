"use client";

import { useCallback, useEffect, useState } from "react";
import { FavoriteCity } from "@/types";

const STORAGE_KEY = "aqm_favorite_cities";

export function useFavorites() {
  const [favorites, setFavorites] = useState<FavoriteCity[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setFavorites(JSON.parse(raw));
    } catch (e) {
      console.error("Failed to load favorites", e);
    }
    setLoaded(true);
  }, []);

  const addFavorite = useCallback((city: Omit<FavoriteCity, "addedAt">) => {
    setFavorites((prev) => {
      if (prev.some((f) => f.name === city.name)) return prev;
      const next = [...prev, { ...city, addedAt: new Date().toISOString() }];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const removeFavorite = useCallback((name: string) => {
    setFavorites((prev) => {
      const next = prev.filter((f) => f.name !== name);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const isFavorite = useCallback(
    (name: string) => favorites.some((f) => f.name === name),
    [favorites]
  );

  const toggleFavorite = useCallback(
    (city: Omit<FavoriteCity, "addedAt">) => {
      if (isFavorite(city.name)) {
        removeFavorite(city.name);
      } else {
        addFavorite(city);
      }
    },
    [isFavorite, addFavorite, removeFavorite]
  );

  return { favorites, loaded, addFavorite, removeFavorite, isFavorite, toggleFavorite };
}
