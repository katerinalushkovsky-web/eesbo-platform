import { getSessionDocuments } from "@/lib/mock/sessions-data"
import { SessionDocuments } from "@/components/sessions/session-documents"
import { unwrapParams } from "@/lib/unwrap-params"

export default async function SessionDocumentsPage({
  params,
}: {
  params: Promise<{ sessionId: string }>
}) {
  const { sessionId } = await unwrapParams(params)
  const documents = getSessionDocuments(sessionId)

  return <SessionDocuments documents={documents} />
}

