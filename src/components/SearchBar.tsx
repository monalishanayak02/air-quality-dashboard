"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search, Loader2, MapPin } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { geocodeCity } from "@/lib/api";
import { GeocodeResult } from "@/types";

interface SearchBarProps {
  onSelectCity: (result: GeocodeResult) => void;
}

export function SearchBar({ onSelectCity }: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [debounced, setDebounced] = useState("");
  const [showResults, setShowResults] = useState(false);

  const { data: results, isFetching } = useQuery({
    queryKey: ["geocode", debounced],
    queryFn: () => geocodeCity(debounced),
    enabled: debounced.length > 1,
    retry: false,
  });

  function handleChange(value: string) {
    setQuery(value);
    setShowResults(true);
  }

  function handleSearch() {
    setDebounced(query.trim());
  }

  function handleSelect(result: GeocodeResult) {
    setShowResults(false);
    setQuery(`${result.name}, ${result.country}`);
    onSelectCity(result);
  }

  return (
    <div className="relative w-full max-w-xl">
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => handleChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSearch();
            }}
            onFocus={() => setShowResults(true)}
            placeholder="Search city, e.g. London, Delhi, Beijing..."
            className="pl-9"
          />
        </div>
        <Button onClick={handleSearch} disabled={!query.trim()}>
          {isFetching ? <Loader2 className="h-4 w-4 animate-spin" /> : "Search"}
        </Button>
      </div>

      {showResults && debounced.length > 1 && results && results.length > 0 && (
        <div className="absolute z-20 mt-1 w-full rounded-md border bg-popover shadow-lg">
          {results.map((r, i) => (
            <button
              key={`${r.name}-${r.lat}-${i}`}
              onClick={() => handleSelect(r)}
              className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm hover:bg-accent"
            >
              <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
              <span>
                {r.name}
                {r.state ? `, ${r.state}` : ""}, {r.country}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
