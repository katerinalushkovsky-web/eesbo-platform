import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  mapSessionStatusToBadge,
  mapSalesStatusToBadge,
  mapReadinessStatusToBadge,
} from "@/lib/mock/sessions-data"
import { SessionKpi, SessionSummary } from "@/lib/types/sessions"
import Link from "next/link"

const dateFormatter = new Intl.DateTimeFormat("ru-RU", { 
  day: "2-digit", 
  month: "long", 
  year: "numeric",
  weekday: "short"
})
const currencyFormatter = new Intl.NumberFormat("ru-RU", { 
  style: "currency", 
  currency: "UZS", 
  maximumFractionDigits: 0 
})

interface SessionHeaderProps {
  session: SessionSummary
  kpi?: SessionKpi
}

export function SessionHeader({ session, kpi }: SessionHeaderProps) {
  const sessionStatus = mapSessionStatusToBadge(session.sessionStatus)
  const salesStatus = mapSalesStatusToBadge(session.salesStatus)
  const readinessStatus = mapReadinessStatusToBadge(session.readinessStatus)
  
  const sessionDate = new Date(`${session.date}T${session.time}`)

  return (
    <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
      <CardHeader className="flex flex-col gap-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
          <div className="space-y-3">
            <div className="space-y-1">
              <CardTitle className="text-2xl font-semibold">
                {session.eventName}
              </CardTitle>
              <Link 
                href={`/events/${session.eventId}`}
                className="text-sm text-primary hover:underline"
              >
                Перейти к мероприятию →
              </Link>
            </div>
            
            <div className="flex flex-wrap gap-2 text-sm">
              <span className="rounded-full border bg-white px-4 py-1.5 text-sm font-semibold text-foreground">
                📅 {dateFormatter.format(sessionDate)} • {session.time}
              </span>
              <span className="rounded-full border bg-white px-4 py-1.5 text-sm font-semibold text-foreground">
                📍 {session.venueName} • {session.hallName}
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              <Badge variant="outline" className={`rounded-full border px-3 py-1 text-xs font-semibold ${sessionStatus.tone}`}>
                Сеанс: {sessionStatus.label}
              </Badge>
              <Badge variant="outline" className={`rounded-full border px-3 py-1 text-xs font-semibold ${salesStatus.tone}`}>
                Продажи: {salesStatus.label}
              </Badge>
              <Badge variant="outline" className={`rounded-full border px-3 py-1 text-xs font-semibold ${readinessStatus.tone}`}>
                Готовность: {readinessStatus.label}
              </Badge>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {session.salesStatus === "Закрыты" && session.sessionStatus === "Запланирован" && (
              <Button size="sm" className="rounded-2xl" variant="default">
                Открыть продажи
              </Button>
            )}
            {session.salesStatus === "Открыты" && (
              <>
                <Button size="sm" className="rounded-2xl" variant="outline">
                  Пауза
                </Button>
                <Button size="sm" className="rounded-2xl" variant="outline">
                  Закрыть продажи
                </Button>
              </>
            )}
            {session.salesStatus === "Пауза" && (
              <Button size="sm" className="rounded-2xl" variant="default">
                Возобновить продажи
              </Button>
            )}
            {session.sessionStatus === "Запланирован" && (
              <Button size="sm" className="rounded-2xl" variant="outline">
                Отменить / Перенести
              </Button>
            )}
          </div>
        </div>

        {kpi && (
          <CardContent className="w-full rounded-2xl border bg-white/90 p-4 shadow-inner">
            <div className="grid grid-cols-2 gap-3 text-sm md:grid-cols-4 lg:grid-cols-7">
              <Metric label="Продано" value={`${kpi.sold.toLocaleString("ru-RU")}`} />
              <Metric label="Вместимость" value={`${kpi.capacity.toLocaleString("ru-RU")}`} />
              <Metric label="Заполнение" value={`${kpi.soldPct}%`} />
              <Metric label="Прошло" value={`${kpi.passedThrough.toLocaleString("ru-RU")}`} />
              <Metric label="Явка" value={`${kpi.passedPct}%`} />
              <Metric label="Возвраты" value={`${kpi.returns}`} />
              <Metric label="Выручка" value={currencyFormatter.format(kpi.revenue)} />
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

