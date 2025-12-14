import { EventSessionsTable } from "@/components/events/event-sessions-table"
import { SessionsCharts } from "@/components/events/charts/SessionsCharts"
import { getEventSessions, getEventSessionsLoad } from "@/lib/mock/events-data"
import { unwrapParams } from "@/lib/unwrap-params"

export default async function EventSessionsPage({ params }: { params: Promise<{ eventId: string }> }) {
  const { eventId } = await unwrapParams(params)
  const sessions = getEventSessions(eventId)
  const loadData = getEventSessionsLoad(eventId)
  const averageLoad = sessions.length > 0 
    ? Math.round(sessions.reduce((acc, s) => acc + s.loadPct, 0) / sessions.length)
    : 50

  return (
    <div className="space-y-6">
      <SessionsCharts loadData={loadData} averageLoad={averageLoad} />
      <EventSessionsTable eventId={eventId} sessions={sessions} />
    </div>
  )
}

