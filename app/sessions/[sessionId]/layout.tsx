import { ReactNode } from "react"
import { notFound } from "next/navigation"
import { SessionHeader } from "@/components/sessions/session-header"
import { SessionNav } from "@/components/sessions/session-nav"
import { getSessionDashboard } from "@/lib/mock/sessions-data"
import { unwrapParams } from "@/lib/unwrap-params"

export default async function SessionLayout({
  children,
  params,
}: {
  children: ReactNode
  params: Promise<{ sessionId: string }>
}) {
  const { sessionId } = await unwrapParams(params)
  const dashboard = getSessionDashboard(sessionId)
  if (!dashboard) return notFound()

  return (
    <div className="w-full space-y-6">
      <SessionHeader session={dashboard.session} kpi={dashboard.kpi} />
      <SessionNav sessionId={sessionId} />
      {children}
    </div>
  )
}

