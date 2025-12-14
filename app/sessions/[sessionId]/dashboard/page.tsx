import { getSessionDashboard, getSessionContext } from "@/lib/mock/sessions-data"
import { notFound } from "next/navigation"
import { SessionDashboard } from "@/components/sessions/session-dashboard"
import { SessionContextCard } from "@/components/sessions/session-context"
import { unwrapParams } from "@/lib/unwrap-params"

export default async function SessionDashboardPage({
  params,
}: {
  params: Promise<{ sessionId: string }>
}) {
  const { sessionId } = await unwrapParams(params)
  const dashboard = getSessionDashboard(sessionId)
  const context = getSessionContext(sessionId)

  if (!dashboard || !context) return notFound()

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <div>
        <SessionDashboard data={dashboard} />
      </div>
      <div>
        <SessionContextCard context={context} />
      </div>
    </div>
  )
}

