import { NextResponse } from "next/server"
import { getSessionSettings } from "@/lib/mock/sessions-data"
import { unwrapParams } from "@/lib/unwrap-params"

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ sessionId: string }> }
) {
  const { sessionId } = await unwrapParams(params)
  const data = getSessionSettings(sessionId)
  
  if (!data) {
    return NextResponse.json({ error: "Session not found" }, { status: 404 })
  }
  
  return NextResponse.json(data)
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ sessionId: string }> }
) {
  const { sessionId } = await unwrapParams(params)
  const body = await request.json()
  
  // В реальном приложении здесь была бы логика обновления
  // Для mock просто возвращаем обновлённые данные
  const current = getSessionSettings(sessionId)
  if (!current) {
    return NextResponse.json({ error: "Session not found" }, { status: 404 })
  }
  
  const updated = { ...current, ...body }
  return NextResponse.json(updated)
}

