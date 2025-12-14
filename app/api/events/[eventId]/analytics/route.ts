import { NextResponse } from "next/server"
import { getEventAnalytics } from "@/lib/mock/events-data"

export async function GET(_: Request, { params }: { params: { eventId: string } }) {
  const analytics = getEventAnalytics(params.eventId)
  if (!analytics) return NextResponse.json({ error: "Analytics not found" }, { status: 404 })
  return NextResponse.json(analytics)
}

