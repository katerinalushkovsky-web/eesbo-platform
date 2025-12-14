import { notFound } from "next/navigation"
import { EventSessionDetailView } from "@/components/events/event-session-detail"
import { getEventSessionDetail } from "@/lib/mock/events-data"
import { unwrapParams } from "@/lib/unwrap-params"

export default async function EventSessionDetailPage({
  params,
}: {
  params: Promise<{ eventId: string; sessionId: string }>
}) {
  const { eventId, sessionId } = await unwrapParams(params)
  const detail = getEventSessionDetail(eventId, sessionId)
  if (!detail) return notFound()

  return <EventSessionDetailView detail={detail} />
}

