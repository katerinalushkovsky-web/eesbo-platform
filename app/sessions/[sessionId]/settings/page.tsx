import { getSessionSettings } from "@/lib/mock/sessions-data"
import { notFound } from "next/navigation"
import { SessionSettings } from "@/components/sessions/session-settings"
import { unwrapParams } from "@/lib/unwrap-params"

export default async function SessionSettingsPage({
  params,
}: {
  params: Promise<{ sessionId: string }>
}) {
  const { sessionId } = await unwrapParams(params)
  const settings = getSessionSettings(sessionId)

  if (!settings) return notFound()

  return <SessionSettings settings={settings} />
}

