import { EventLogs } from "@/components/events/event-logs"
import { LogsChart } from "@/components/events/charts/LogsChart"
import { getEventLogs, getEventLogsActivity } from "@/lib/mock/events-data"
import { unwrapParams } from "@/lib/unwrap-params"

export default async function EventLogsPage({ params }: { params: Promise<{ eventId: string }> }) {
  const { eventId } = await unwrapParams(params)
  const logs = getEventLogs(eventId)
  const activity = getEventLogsActivity(eventId)

  return (
    <div className="space-y-6">
      <LogsChart data={activity} />
      <EventLogs logs={logs} />
    </div>
  )
}

