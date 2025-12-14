import { NextResponse } from "next/server"
import { getSessionDocuments } from "@/lib/mock/sessions-data"
import { unwrapParams } from "@/lib/unwrap-params"

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ sessionId: string }> }
) {
  const { sessionId } = await unwrapParams(params)
  const data = getSessionDocuments(sessionId)
  
  return NextResponse.json(data)
}

