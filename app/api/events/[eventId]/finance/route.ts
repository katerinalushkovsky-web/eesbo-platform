import { NextResponse } from "next/server"
import { getEventFinance } from "@/lib/mock/events-data"

export async function GET(_: Request, { params }: { params: { eventId: string } }) {
  const finance = getEventFinance(params.eventId)
  if (!finance) return NextResponse.json({ error: "Finance not found" }, { status: 404 })
  return NextResponse.json(finance)
}

