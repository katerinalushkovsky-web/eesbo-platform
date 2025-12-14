import { getSessionSales } from "@/lib/mock/sessions-data"
import { notFound } from "next/navigation"
import { SessionSales } from "@/components/sessions/session-sales"
import { unwrapParams } from "@/lib/unwrap-params"

export default async function SessionSalesPage({
  params,
}: {
  params: Promise<{ sessionId: string }>
}) {
  const { sessionId } = await unwrapParams(params)
  const data = getSessionSales(sessionId)

  if (!data) return notFound()

  return <SessionSales data={data} />
}

