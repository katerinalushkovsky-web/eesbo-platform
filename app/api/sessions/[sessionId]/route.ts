import { NextResponse } from "next/server"
import { getSessionDashboard } from "@/lib/mock/sessions-data"
import { unwrapParams } from "@/lib/unwrap-params"

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ sessionId: string }> }
) {
  const { sessionId } = await unwrapParams(params)
  const data = getSessionDashboard(sessionId)
  
  if (!data) {
    return NextResponse.json({ error: "Session not found" }, { status: 404 })
  }
  
  return NextResponse.json(data)
}

