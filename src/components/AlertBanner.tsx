"use client";

import { useState } from "react";
import { AlertTriangle, Settings, X } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAlertThreshold } from "@/hooks/useAlertThreshold";
import { getAQILevel } from "@/lib/aqi-utils";

interface AlertBannerProps {
  city?: string;
  aqi?: number;
}

export function AlertBanner({ city, aqi }: AlertBannerProps) {
  const { threshold, setThreshold } = useAlertThreshold();
  const [showSettings, setShowSettings] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  const triggered = aqi !== undefined && aqi > threshold && !dismissed;

  return (
    <div className="space-y-2">
      {triggered && (
        <Alert variant="destructive" className="relative">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Air Quality Alert</AlertTitle>
          <AlertDescription>
            AQI in {city} is <strong>{aqi}</strong> ({getAQILevel(aqi!).category}), above your
            threshold of {threshold}. Consider limiting outdoor activity.
          </AlertDescription>
          <button
            onClick={() => setDismissed(true)}
            className="absolute right-3 top-3 text-destructive/70 hover:text-destructive"
            aria-label="Dismiss alert"
          >
            <X className="h-4 w-4" />
          </button>
        </Alert>
      )}

      <div className="flex items-center justify-end">
        <Button variant="ghost" size="sm" onClick={() => setShowSettings((s) => !s)} className="gap-1.5">
          <Settings className="h-3.5 w-3.5" />
          Alert threshold: {threshold}
        </Button>
      </div>

      {showSettings && (
        <div className="flex items-center gap-3 rounded-lg border p-3">
          <Label htmlFor="threshold" className="whitespace-nowrap text-sm">
            Notify me when AQI exceeds
          </Label>
          <Input
            id="threshold"
            type="number"
            min={0}
            max={500}
            value={threshold}
            onChange={(e) => {
              const v = parseInt(e.target.value, 10);
              if (!isNaN(v)) {
                setThreshold(v);
                setDismissed(false);
              }
            }}
            className="w-24"
          />
        </div>
      )}
    </div>
  );
}
