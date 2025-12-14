import { notFound } from "next/navigation"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { initialEvents, initialHalls } from "@/components/venues/venue-data"
import { unwrapParams } from "@/lib/unwrap-params"

export default async function HallPage({ params }: { params: Promise<{ hallId: string }> }) {
  const { hallId } = await unwrapParams(params)
  const hall = initialHalls.find((item) => item.id === hallId)
  if (!hall) return notFound()

  const relatedEvents = initialEvents.filter((event) => event.venueId === hall.id)

  const statusLabel = hall.status === "active" ? "Активный" : "Неактивен"
  const statusClass =
    hall.status === "active" ? "bg-emerald-100 text-emerald-900 border-emerald-200" : "bg-slate-100 text-slate-800 border-slate-200"

  return (
    <div className="w-full space-y-6">
      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div>
            <CardTitle>{hall.name}</CardTitle>
            <p className="text-sm text-muted-foreground">{hall.type}</p>
          </div>
          <Badge variant="outline" className={`rounded-full px-3 py-1 text-xs font-semibold ${statusClass}`}>
            {statusLabel}
          </Badge>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          <Info label="Вместимость" value={`до ${hall.capacity.toLocaleString("ru-RU")} человек`} />
          <Info label="Статус" value={statusLabel} />
          <Info label="Комментарий" value={hall.note || (hall.status === "inactive" ? "Зал временно недоступен" : "Готов к бронированию")} />
        </CardContent>
      </Card>

      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader>
          <CardTitle>Мероприятия, привязанные к залу</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-muted-foreground">
          {relatedEvents.length === 0 && <p>Нет мероприятий, привязанных к этому залу.</p>}
          {relatedEvents.map((event) => (
            <div key={event.id} className="rounded-2xl border bg-white/90 p-3">
              <p className="font-semibold text-foreground">{event.name}</p>
              <p className="text-xs text-muted-foreground">
                {new Date(event.startDate).toLocaleDateString("ru-RU")} — {new Date(event.endDate).toLocaleDateString("ru-RU")}
              </p>
              <p className="text-xs text-muted-foreground">Статус: {event.status}</p>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-1 rounded-2xl border bg-white/90 p-3">
      <p className="text-[11px] uppercase text-muted-foreground">{label}</p>
      <p className="text-sm font-medium text-foreground">{value}</p>
    </div>
  )
}

