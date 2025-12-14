import { ReactNode } from "react"
import { notFound } from "next/navigation"
import { EventHeader } from "@/components/events/event-header"
import { EventNav } from "@/components/events/event-nav"
import { getEventDashboard } from "@/lib/mock/events-data"
import { unwrapParams } from "@/lib/unwrap-params"

export default async function EventLayout({
  children,
  params,
}: {
  children: ReactNode
  params: Promise<{ eventId: string }>
}) {
  const { eventId } = await unwrapParams(params)
  const dashboard = getEventDashboard(eventId)
  if (!dashboard) return notFound()

  return (
    <div className="w-full space-y-6">
      <EventHeader event={dashboard.event} kpi={dashboard.kpi} />
      <EventNav eventId={eventId} />
      {children}
    </div>
  )
}

