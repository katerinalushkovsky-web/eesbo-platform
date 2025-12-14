import { NextResponse } from "next/server"
import { getEventDocuments } from "@/lib/mock/events-data"

export async function GET(_: Request, { params }: { params: { eventId: string } }) {
  return NextResponse.json(getEventDocuments(params.eventId))
}

