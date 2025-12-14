import {
  EventAnalyticsData,
  EventDashboardData,
  EventFinanceData,
  EventDocument,
  EventHallsData,
  EventListItem,
  EventLogItem,
  EventSessionDetail,
  EventSessionRow,
  EventSettingsData,
  EventSummary,
} from "@/lib/types/events"
import {
  SessionListItem,
  SessionDashboardData,
  SessionSalesData,
  SessionVisitorsData,
  SessionFinanceData,
  SessionDocument,
  SessionLogItem,
  SessionSettingsData,
  SessionContext,
} from "@/lib/types/sessions"

async function getJson<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(path, { cache: "no-store" })
    if (!res.ok) return null
    return (await res.json()) as T
  } catch {
    return null
  }
}

async function putJson<T>(path: string, body: unknown): Promise<T | null> {
  try {
    const res = await fetch(path, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })
    if (!res.ok) return null
    return (await res.json()) as T
  } catch {
    return null
  }
}

export const api = {
  getEvents: () => getJson<EventListItem[]>("/api/events"),
  getEventDashboard: (eventId: string) => getJson<EventDashboardData>(`/api/events/${eventId}`),
  getEventSessions: (eventId: string) => getJson<EventSessionRow[]>(`/api/events/${eventId}/sessions`),
  getEventSessionDetail: (eventId: string, sessionId: string) =>
    getJson<EventSessionDetail>(`/api/events/${eventId}/sessions/${sessionId}`),
  getEventAnalytics: (eventId: string) => getJson<EventAnalyticsData>(`/api/events/${eventId}/analytics`),
  getEventFinance: (eventId: string) => getJson<EventFinanceData>(`/api/events/${eventId}/finance`),
  getEventHalls: (eventId: string) => getJson<EventHallsData>(`/api/events/${eventId}/halls`),
  getEventDocuments: (eventId: string) => getJson<EventDocument[]>(`/api/events/${eventId}/documents`),
  getEventLogs: (eventId: string) => getJson<EventLogItem[]>(`/api/events/${eventId}/logs`),
  getEventSettings: (eventId: string) => getJson<EventSettingsData>(`/api/events/${eventId}/settings`),
  updateEventSettings: (eventId: string, body: Partial<EventSettingsData>) =>
    putJson<EventSettingsData>(`/api/events/${eventId}`, body),

  // Sessions API
  getSessions: (filters?: URLSearchParams) => {
    const path = filters ? `/api/sessions?${filters.toString()}` : "/api/sessions"
    return getJson<SessionListItem[]>(path)
  },
  getSessionDashboard: (sessionId: string) => getJson<SessionDashboardData>(`/api/sessions/${sessionId}`),
  getSessionSales: (sessionId: string) => getJson<SessionSalesData>(`/api/sessions/${sessionId}/sales`),
  getSessionVisitors: (sessionId: string) => getJson<SessionVisitorsData>(`/api/sessions/${sessionId}/visitors`),
  getSessionFinance: (sessionId: string) => getJson<SessionFinanceData>(`/api/sessions/${sessionId}/finance`),
  getSessionDocuments: (sessionId: string) => getJson<SessionDocument[]>(`/api/sessions/${sessionId}/documents`),
  getSessionLogs: (sessionId: string) => getJson<SessionLogItem[]>(`/api/sessions/${sessionId}/logs`),
  getSessionSettings: (sessionId: string) => getJson<SessionSettingsData>(`/api/sessions/${sessionId}/settings`),
  getSessionContext: (sessionId: string) => getJson<SessionContext>(`/api/sessions/${sessionId}/context`),
  updateSessionSettings: (sessionId: string, body: Partial<SessionSettingsData>) =>
    putJson<SessionSettingsData>(`/api/sessions/${sessionId}/settings`, body),
}

