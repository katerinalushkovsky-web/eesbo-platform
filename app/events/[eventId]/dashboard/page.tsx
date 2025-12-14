import { notFound } from "next/navigation"
import { EventDashboard } from "@/components/events/event-dashboard"
import { DashboardCharts } from "@/components/events/charts/DashboardCharts"
import { getEventDashboard, getEventSalesTrend, getEventChannelsDistribution } from "@/lib/mock/events-data"
import { unwrapParams } from "@/lib/unwrap-params"

export default async function EventDashboardPage({ params }: { params: Promise<{ eventId: string }> }) {
  const { eventId } = await unwrapParams(params)
  const dashboard = getEventDashboard(eventId)
  if (!dashboard) return notFound()

  const salesTrend = getEventSalesTrend(eventId)
  const channelsDistribution = getEventChannelsDistribution(eventId)

  return (
    <div className="space-y-6">
      <DashboardCharts salesTrend={salesTrend} channelsDistribution={channelsDistribution} />
      <EventDashboard data={dashboard} />
    </div>
  )
}

