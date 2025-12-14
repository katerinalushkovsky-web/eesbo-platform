import { NextResponse } from "next/server"
import { getEventSettings } from "@/lib/mock/events-data"

export async function GET(_: Request, { params }: { params: { eventId: string } }) {
  const settings = getEventSettings(params.eventId)
  if (!settings) return NextResponse.json({ error: "Settings not found" }, { status: 404 })
  return NextResponse.json(settings)
}

