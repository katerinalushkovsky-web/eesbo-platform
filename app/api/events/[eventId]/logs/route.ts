import { NextResponse } from "next/server"
import { getEventLogs } from "@/lib/mock/events-data"

export async function GET(_: Request, { params }: { params: { eventId: string } }) {
  return NextResponse.json(getEventLogs(params.eventId))
}

