import { EventAnalytics } from "@/components/events/event-analytics"
import { AnalyticsCharts } from "@/components/events/charts/AnalyticsCharts"
import { getEventAnalytics, getEventChannelsSales, getEventHeatmapData } from "@/lib/mock/events-data"
import { unwrapParams } from "@/lib/unwrap-params"

export default async function EventAnalyticsPage({ params }: { params: Promise<{ eventId: string }> }) {
  const { eventId } = await unwrapParams(params)
  const analytics = getEventAnalytics(eventId)
  const channelsSales = getEventChannelsSales(eventId)
  const heatmapData = getEventHeatmapData(eventId)

  return (
    <div className="space-y-6">
      <AnalyticsCharts channelsSales={channelsSales} heatmapData={heatmapData} />
      <EventAnalytics analytics={analytics} />
    </div>
  )
}

