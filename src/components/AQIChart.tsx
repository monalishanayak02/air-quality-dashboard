"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { HistoryRecord } from "@/types";
import { getAQIColor } from "@/lib/aqi-utils";
import { formatDate } from "@/lib/utils";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend, Filler);

interface AQIChartProps {
  history: HistoryRecord[];
}

export function AQIChart({ history }: AQIChartProps) {
  if (history.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">AQI History</CardTitle>
          <CardDescription>Search a few cities to build up a history chart.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex h-48 items-center justify-center text-sm text-muted-foreground">
            No search history yet
          </div>
        </CardContent>
      </Card>
    );
  }

  const data = {
    labels: history.map((h) => formatDate(h.createdAt)),
    datasets: [
      {
        label: "AQI",
        data: history.map((h) => h.aqi),
        borderColor: "#3b82f6",
        backgroundColor: "rgba(59, 130, 246, 0.15)",
        pointBackgroundColor: history.map((h) => getAQIColor(h.aqi)),
        pointBorderColor: history.map((h) => getAQIColor(h.aqi)),
        pointRadius: 5,
        pointHoverRadius: 7,
        tension: 0.3,
        fill: true,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          title: (items: any[]) => {
            const idx = items[0].dataIndex;
            return `${history[idx].city} — ${formatDate(history[idx].createdAt)}`;
          },
          label: (item: any) => `AQI: ${item.raw}`,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: { display: true, text: "AQI" },
      },
      x: {
        ticks: { maxRotation: 45, minRotation: 45 },
      },
    },
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">AQI History</CardTitle>
        <CardDescription>Last {history.length} searches (stored locally in the database)</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-64 w-full sm:h-80">
          <Line data={data} options={options as any} />
        </div>
      </CardContent>
    </Card>
  );
}
