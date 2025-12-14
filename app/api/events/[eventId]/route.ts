import { NextResponse } from "next/server"
import { getEvent, getEventDashboard, updateEventSettings } from "@/lib/mock/events-data"

export async function GET(_: Request, { params }: { params: { eventId: string } }) {
  const data = getEventDashboard(params.eventId)
  if (!data) return NextResponse.json({ error: "Event not found" }, { status: 404 })
  return NextResponse.json(data)
}

export async function PUT(request: Request, { params }: { params: { eventId: string } }) {
  const exists = getEvent(params.eventId)
  if (!exists) return NextResponse.json({ error: "Event not found" }, { status: 404 })

  const payload = (await request.json()) as Record<string, unknown>
  const updated = updateEventSettings(params.eventId, payload)
  if (!updated) return NextResponse.json({ error: "Unable to update settings" }, { status: 400 })

  return NextResponse.json(updated)
}

