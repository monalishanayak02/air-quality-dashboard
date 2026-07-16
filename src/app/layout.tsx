import type { Metadata, Viewport } from "next";
import "./globals.css";
import { QueryProvider } from "@/components/QueryProvider";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Air Quality Monitoring System",
  description:
    "Real-time air quality (AQI), weather, and pollution history dashboard powered by WAQI and OpenWeather.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#3b82f6",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background font-sans antialiased">
        <QueryProvider>
          <Navbar />
          <main className="container py-6">{children}</main>
          <footer className="border-t py-6 text-center text-xs text-muted-foreground">
            Data from{" "}
            <a href="https://waqi.info" target="_blank" rel="noreferrer" className="underline">
              WAQI
            </a>{" "}
            &amp;{" "}
            <a href="https://openweathermap.org" target="_blank" rel="noreferrer" className="underline">
              OpenWeather
            </a>
            . Map tiles &copy; OpenStreetMap contributors.
          </footer>
        </QueryProvider>
      </body>
    </html>
  );
}
