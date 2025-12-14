import { NextResponse } from "next/server"
import { listEvents } from "@/lib/mock/events-data"

export async function GET() {
  return NextResponse.json(listEvents())
}

