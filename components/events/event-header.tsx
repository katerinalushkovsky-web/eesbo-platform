import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { mapStatusToBadge } from "@/lib/mock/events-data"
import { EventKpi, EventSummary } from "@/lib/types/events"

const dateFormatter = new Intl.DateTimeFormat("ru-RU", { day: "2-digit", month: "2-digit", year: "numeric" })

interface EventHeaderProps {
  event: EventSummary
  kpi?: EventKpi
}

export function EventHeader({ event, kpi }: EventHeaderProps) {
  const status = mapStatusToBadge(event.status)

  return (
    <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
      <CardHeader className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <CardTitle className="text-2xl font-semibold">{event.name}</CardTitle>
          <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
            <Badge variant="outline" className={`rounded-full border px-3 py-1 text-xs font-semibold ${status.tone}`}>
              {status.label}
            </Badge>
            <Badge variant="secondary" className="rounded-full px-3 py-1 text-xs font-semibold">
              {event.type}
            </Badge>
            <span className="rounded-full border bg-white px-3 py-1 text-xs font-semibold text-foreground">
              {dateFormatter.format(new Date(event.startDate))} — {dateFormatter.format(new Date(event.endDate))}
            </span>
          </div>
          <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
            <span className="rounded-2xl border bg-white/80 px-3 py-1">Площадка: <strong className="text-foreground">{event.venueName}</strong></span>
            {event.manager && <span className="rounded-2xl border bg-white/80 px-3 py-1">Менеджер: <strong className="text-foreground">{event.manager}</strong></span>}
            {event.priority && <span className="rounded-2xl border bg-white/80 px-3 py-1">Приоритет: <strong className="text-foreground">{event.priority}</strong></span>}
          </div>
        </div>
        {kpi && (
          <CardContent className="w-full max-w-lg rounded-2xl border bg-white/90 p-4 shadow-inner">
            <div className="grid grid-cols-2 gap-3 text-sm">
              <Metric label="Сеансов" value={`${kpi.sessionsCount}`} />
              <Metric label="Средняя загрузка" value={`${kpi.averageLoad}%`} />
              <Metric label="Плановая выручка" value={formatCurrency(kpi.plannedRevenue)} />
              <Metric label="Фактическая выручка" value={formatCurrency(kpi.actualRevenue)} />
              <Metric label="Продано билетов" value={kpi.soldTickets.toLocaleString("ru-RU")} />
              <Metric label="Динамика продаж" value={kpi.salesTrend} />
            </div>
          </CardContent>
        )}
      </CardHeader>
    </Card>
  )
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-1 rounded-xl border bg-white/80 px-3 py-2">
      <p className="text-[11px] uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="text-sm font-semibold text-foreground">{value}</p>
    </div>
  )
}

const currencyFormatter = new Intl.NumberFormat("ru-RU", { style: "currency", currency: "UZS", maximumFractionDigits: 0 })
const formatCurrency = (value: number) => currencyFormatter.format(value)

