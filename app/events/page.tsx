import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { EventListTable } from "@/components/events/event-list-table"
import { listEvents } from "@/lib/mock/events-data"

export default async function EventsPage() {
  const events = listEvents()

  return (
    <Card className="shadow-mac-soft">
      <CardHeader>
        <CardTitle>Мероприятия</CardTitle>
        <CardDescription>Обзор активных и планируемых событий</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <EventListTable events={events} />
      </CardContent>
    </Card>
  )
}


