import { getSessionVisitors } from "@/lib/mock/sessions-data"
import { notFound } from "next/navigation"
import { SessionVisitors } from "@/components/sessions/session-visitors"
import { unwrapParams } from "@/lib/unwrap-params"

export default async function SessionVisitorsPage({
  params,
}: {
  params: Promise<{ sessionId: string }>
}) {
  const { sessionId } = await unwrapParams(params)
  const data = getSessionVisitors(sessionId)

  if (!data) return notFound()

  return <SessionVisitors data={data} />
}

