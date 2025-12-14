import { EventHallsView } from "@/components/events/event-halls"
import { HallsCharts } from "@/components/events/charts/HallsCharts"
import { getEventHalls, getEventHallsZoneLoad, getEventHallsLoad } from "@/lib/mock/events-data"
import { unwrapParams } from "@/lib/unwrap-params"

export default async function EventHallsPage({ params }: { params: Promise<{ eventId: string }> }) {
  const { eventId } = await unwrapParams(params)
  const halls = getEventHalls(eventId)
  const zoneLoad = getEventHallsZoneLoad(eventId)
  const hallsLoad = getEventHallsLoad(eventId)

  return (
    <div className="space-y-6">
      <HallsCharts zoneLoad={zoneLoad} hallsLoad={hallsLoad} />
      <EventHallsView halls={halls} />
    </div>
  )
}

