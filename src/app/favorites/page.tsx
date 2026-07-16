"use client";

import Link from "next/link";
import { Star, Trash2, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useFavorites } from "@/hooks/useFavorites";

export default function FavoritesPage() {
  const { favorites, loaded, removeFavorite } = useFavorites();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="flex items-center gap-2 text-2xl font-bold sm:text-3xl">
          <Star className="h-6 w-6 fill-yellow-400 text-yellow-500" />
          Favorite Cities
        </h1>
        <p className="text-sm text-muted-foreground">
          Cities you&apos;ve starred are saved locally in your browser.
        </p>
      </div>

      {loaded && favorites.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center gap-2 py-12 text-center text-muted-foreground">
            <Star className="h-8 w-8" />
            <p>No favorite cities yet.</p>
            <p className="text-sm">
              Search for a city on the{" "}
              <Link href="/" className="text-primary underline">
                dashboard
              </Link>{" "}
              and click the star icon to save it here.
            </p>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {favorites.map((f) => (
          <Card key={f.name}>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">{f.name}</CardTitle>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => removeFavorite(f.name)}
                aria-label="Remove favorite"
              >
                <Trash2 className="h-4 w-4 text-muted-foreground hover:text-destructive" />
              </Button>
            </CardHeader>
            <CardContent>
              <p className="mb-3 text-xs text-muted-foreground">
                {f.lat.toFixed(2)}, {f.lon.toFixed(2)} · Added {new Date(f.addedAt).toLocaleDateString()}
              </p>
              <Link href={`/?city=${encodeURIComponent(f.name)}&lat=${f.lat}&lon=${f.lon}`}>
                <Button variant="outline" size="sm" className="gap-1.5">
                  View AQI <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
