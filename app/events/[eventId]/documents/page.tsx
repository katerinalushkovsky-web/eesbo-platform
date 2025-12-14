import { EventDocuments } from "@/components/events/event-documents"
import { DocumentsChart } from "@/components/events/charts/DocumentsChart"
import { getEventDocuments, getEventDocumentsTypes } from "@/lib/mock/events-data"
import { unwrapParams } from "@/lib/unwrap-params"

export default async function EventDocumentsPage({ params }: { params: Promise<{ eventId: string }> }) {
  const { eventId } = await unwrapParams(params)
  const docs = getEventDocuments(eventId)
  const docTypes = getEventDocumentsTypes(eventId)

  return (
    <div className="space-y-6">
      <DocumentsChart data={docTypes} />
      <EventDocuments documents={docs} />
    </div>
  )
}

