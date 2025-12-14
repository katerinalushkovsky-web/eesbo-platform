import { NextResponse } from "next/server"
import { getEventSessionDetail } from "@/lib/mock/events-data"

export async function GET(_: Request, { params }: { params: { eventId: string; sessionId: string } }) {
  const detail = getEventSessionDetail(params.eventId, params.sessionId)
  if (!detail) return NextResponse.json({ error: "Session not found" }, { status: 404 })
  return NextResponse.json(detail)
}

