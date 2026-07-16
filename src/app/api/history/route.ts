import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { AQIReading } from "@/types";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const city = req.nextUrl.searchParams.get("city");

  try {
    const records = await prisma.searchHistory.findMany({
      where: city ? { city: { equals: city } } : undefined,
      orderBy: { createdAt: "desc" },
      take: 30,
    });
    // Return oldest -> newest for charting convenience
    return NextResponse.json(records.reverse());
  } catch (err) {
    console.error("DB read error:", err);
    return NextResponse.json({ error: "Failed to read history" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body: AQIReading = await req.json();

    if (!body.city || typeof body.aqi !== "number") {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    const record = await prisma.searchHistory.create({
      data: {
        city: body.city,
        country: body.country,
        lat: body.lat,
        lon: body.lon,
        aqi: body.aqi,
        pm25: body.pm25,
        pm10: body.pm10,
        o3: body.o3,
        no2: body.no2,
        co: body.co,
        so2: body.so2,
        category: body.category,
      },
    });

    // Keep only the most recent 30 rows total to bound DB growth
    const count = await prisma.searchHistory.count();
    if (count > 30) {
      const excess = await prisma.searchHistory.findMany({
        orderBy: { createdAt: "asc" },
        take: count - 30,
        select: { id: true },
      });
      await prisma.searchHistory.deleteMany({
        where: { id: { in: excess.map((e: { id: number }) => e.id) } },
      });
    }

    return NextResponse.json(record);
  } catch (err) {
    console.error("DB write error:", err);
    return NextResponse.json({ error: "Failed to save history" }, { status: 500 });
  }
}
