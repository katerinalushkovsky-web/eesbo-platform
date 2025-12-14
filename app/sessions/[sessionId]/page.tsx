import { redirect } from "next/navigation"
import { unwrapParams } from "@/lib/unwrap-params"

export default async function SessionPage({
  params,
}: {
  params: Promise<{ sessionId: string }>
}) {
  const { sessionId } = await unwrapParams(params)
  redirect(`/sessions/${sessionId}/dashboard`)
}
