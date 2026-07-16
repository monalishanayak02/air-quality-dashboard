import { AQICategory } from "@/types";

export interface AQILevel {
  category: AQICategory;
  min: number;
  max: number;
  color: string; // hex for markers/charts
  badgeClass: string; // tailwind classes for badges
  textColor: string;
  description: string;
}

export const AQI_LEVELS: AQILevel[] = [
  {
    category: "Good",
    min: 0,
    max: 50,
    color: "#22c55e",
    badgeClass: "bg-green-500 text-white",
    textColor: "text-green-600",
    description: "Air quality is satisfactory, and air pollution poses little or no risk.",
  },
  {
    category: "Moderate",
    min: 51,
    max: 100,
    color: "#eab308",
    badgeClass: "bg-yellow-500 text-white",
    textColor: "text-yellow-600",
    description: "Air quality is acceptable. However, there may be a risk for some people.",
  },
  {
    category: "Unhealthy for Sensitive Groups",
    min: 101,
    max: 150,
    color: "#f97316",
    badgeClass: "bg-orange-500 text-white",
    textColor: "text-orange-600",
    description: "Members of sensitive groups may experience health effects.",
  },
  {
    category: "Unhealthy",
    min: 151,
    max: 200,
    color: "#ef4444",
    badgeClass: "bg-red-500 text-white",
    textColor: "text-red-600",
    description: "Some members of the general public may experience health effects.",
  },
  {
    category: "Very Unhealthy",
    min: 201,
    max: 300,
    color: "#a855f7",
    badgeClass: "bg-purple-600 text-white",
    textColor: "text-purple-600",
    description: "Health alert: The risk of health effects is increased for everyone.",
  },
  {
    category: "Hazardous",
    min: 301,
    max: 500,
    color: "#7f1d1d",
    badgeClass: "bg-rose-900 text-white",
    textColor: "text-rose-900",
    description: "Health warning of emergency conditions: everyone is more likely to be affected.",
  },
];

export function getAQILevel(aqi: number): AQILevel {
  const level = AQI_LEVELS.find((l) => aqi >= l.min && aqi <= l.max);
  return level ?? AQI_LEVELS[AQI_LEVELS.length - 1];
}

export function getAQICategory(aqi: number): AQICategory {
  return getAQILevel(aqi).category;
}

export function getAQIColor(aqi: number): string {
  return getAQILevel(aqi).color;
}

export function getMarkerColor(aqi: number): "green" | "yellow" | "red" {
  if (aqi <= 50) return "green";
  if (aqi <= 100) return "yellow";
  return "red";
}
