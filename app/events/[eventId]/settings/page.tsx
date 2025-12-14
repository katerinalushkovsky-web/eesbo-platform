import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { EventSettings } from "@/components/events/event-settings"
import { getEventSettings } from "@/lib/mock/events-data"
import { unwrapParams } from "@/lib/unwrap-params"

export default async function EventSettingsPage({ params }: { params: Promise<{ eventId: string }> }) {
  const { eventId } = await unwrapParams(params)
  const settings = getEventSettings(eventId)

  if (!settings) {
    return (
      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader>
          <CardTitle>Настройки мероприятия</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">Настройки недоступны.</CardContent>
      </Card>
    )
  }

  return <EventSettings data={settings} />
}

