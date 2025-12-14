import { getSessionFinance } from "@/lib/mock/sessions-data"
import { notFound } from "next/navigation"
import { SessionFinance } from "@/components/sessions/session-finance"
import { unwrapParams } from "@/lib/unwrap-params"

export default async function SessionFinancePage({
  params,
}: {
  params: Promise<{ sessionId: string }>
}) {
  const { sessionId } = await unwrapParams(params)
  const data = getSessionFinance(sessionId)

  if (!data) return notFound()

  return <SessionFinance data={data} />
}

