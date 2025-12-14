import { NextResponse } from "next/server"
import { getEvent, getEventSessions } from "@/lib/mock/events-data"

export async function GET(_: Request, { params }: { params: { eventId: string } }) {
  const event = getEvent(params.eventId)
  if (!event) return NextResponse.json({ error: "Event not found" }, { status: 404 })
  return NextResponse.json(getEventSessions(params.eventId))
}

