import { NextResponse } from "next/server"
import { getEventHalls } from "@/lib/mock/events-data"

export async function GET(_: Request, { params }: { params: { eventId: string } }) {
  const halls = getEventHalls(params.eventId)
  if (!halls) return NextResponse.json({ error: "Halls not found" }, { status: 404 })
  return NextResponse.json(halls)
}

