import { getSessionLogs } from "@/lib/mock/sessions-data"
import { SessionLogs } from "@/components/sessions/session-logs"
import { unwrapParams } from "@/lib/unwrap-params"

export default async function SessionLogsPage({
  params,
}: {
  params: Promise<{ sessionId: string }>
}) {
  const { sessionId } = await unwrapParams(params)
  const logs = getSessionLogs(sessionId)

  return <SessionLogs logs={logs} />
}

