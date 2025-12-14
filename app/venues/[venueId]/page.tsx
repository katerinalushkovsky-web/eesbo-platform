import { VenueHeader } from "@/components/venues/venue-header"
import { VenueTabs } from "@/components/venues/venue-tabs"
import { contractListMock } from "@/components/contracts/mock-contracts"
import { initialEvents, initialHalls, initialSessions } from "@/components/venues/venue-data"
import { unwrapParams } from "@/lib/unwrap-params"

type Sale = { date: string; amount: number }

async function fetchJson<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(path, { cache: "no-store" })
    if (!res.ok) return null
    return (await res.json()) as T
  } catch {
    return null
  }
}

export default async function VenueDetailsPage({ params }: { params: Promise<{ venueId: string }> }) {
  const { venueId } = await unwrapParams(params)

  const venue = {
    id: venueId,
    name: "Ташкентский театр",
    type: "Театр",
    city: "Ташкент",
    inn: "302345678",
    status: "Активна" as const,
  }

  const [events, sessions, contracts, sales] = await Promise.all([
    fetchJson(`/data/venues/${venueId}/events.json`),
    fetchJson(`/data/venues/${venueId}/sessions.json`),
    fetchJson(`/data/venues/${venueId}/contracts.json`),
    fetchJson<Sale[]>(`/data/venues/${venueId}/sales.json`),
  ])

  const eventsData = events ?? initialEvents
  const sessionsData = sessions ?? initialSessions
  const contractsData = contracts ?? contractListMock
  const salesData = sales ?? []

  const halls = initialHalls

  return (
    <div className="w-full space-y-6">
      <VenueHeader venue={venue} />
      <VenueTabs events={eventsData} sessions={sessionsData} halls={halls} contracts={contractsData} sales={salesData} />
    </div>
  )
}

