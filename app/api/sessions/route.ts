import { NextRequest, NextResponse } from "next/server"
import { listSessions, getSessionsNow, getSessionsUpcoming } from "@/lib/mock/sessions-data"

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  
  // Специальные эндпоинты
  if (searchParams.get("scope") === "now") {
    return NextResponse.json(getSessionsNow())
  }
  if (searchParams.get("scope") === "upcoming") {
    return NextResponse.json(getSessionsUpcoming())
  }

  // Обычные фильтры
  const filters: any = {}
  
  if (searchParams.get("date")) {
    filters.date = searchParams.get("date")
  }
  if (searchParams.get("eventId")) {
    filters.eventId = searchParams.get("eventId")
  }
  if (searchParams.get("hall")) {
    filters.hall = searchParams.get("hall")
  }
  if (searchParams.get("sessionStatus")) {
    filters.sessionStatus = searchParams.get("sessionStatus")
  }
  if (searchParams.get("salesStatus")) {
    filters.salesStatus = searchParams.get("salesStatus")
  }
  if (searchParams.get("problemsOnly") === "true") {
    filters.problemsOnly = true
  }

  const sessions = listSessions(filters)
  return NextResponse.json(sessions)
}

