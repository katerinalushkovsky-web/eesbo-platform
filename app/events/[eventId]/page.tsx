import { redirect } from "next/navigation"
import { getEventDashboard } from "@/lib/mock/events-data"
import { unwrapParams } from "@/lib/unwrap-params"

export default async function EventPage({ params }: { params: Promise<{ eventId: string }> }) {
  const { eventId } = await unwrapParams(params)
  const exists = getEventDashboard(eventId)
  if (!exists) {
    return null
  }

  redirect(`/events/${eventId}/dashboard`)
}
