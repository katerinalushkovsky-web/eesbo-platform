import { AlertTriangle, TrendingDown, TrendingUp } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { EventDashboardData } from "@/lib/types/events"

const currencyFormatter = new Intl.NumberFormat("ru-RU", { style: "currency", currency: "UZS", maximumFractionDigits: 0 })
const dateFormatter = new Intl.DateTimeFormat("ru-RU", { day: "2-digit", month: "2-digit", year: "numeric" })

export function EventDashboard({ data }: { data: EventDashboardData }) {
  const kpiCards = [
    { title: "Количество сеансов", value: `${data.kpi.sessionsCount}`, hint: "в рамках события" },
    { title: "Планируемая выручка", value: currencyFormatter.format(data.kpi.plannedRevenue), hint: "по бюджетам" },
    { title: "Фактическая выручка", value: currencyFormatter.format(data.kpi.actualRevenue), hint: "по продажам" },
    { title: "Средняя загрузка залов", value: `${data.kpi.averageLoad}%`, hint: "по проданным местам" },
    { title: "Продано билетов", value: data.kpi.soldTickets.toLocaleString("ru-RU"), hint: "шт." },
    { title: "Динамика продаж", value: data.kpi.salesTrend, hint: "стабильно/растёт/падает" },
  ]

  return (
    <div className="space-y-6">
      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader>
          <CardTitle>KPI мероприятия</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {kpiCards.map((item) => (
            <div key={item.title} className="rounded-2xl border bg-white/90 p-3">
              <p className="text-xs uppercase text-muted-foreground">{item.title}</p>
              <p className="text-xl font-semibold text-foreground">{item.value}</p>
              <p className="text-xs text-muted-foreground">{item.hint}</p>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader>
          <CardTitle>Риски мероприятия</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {data.risks.map((risk) => (
            <div key={risk} className="flex items-start gap-3 rounded-2xl border bg-white/90 p-3">
              <AlertTriangle className="mt-0.5 h-4 w-4 text-amber-600" />
              <div>
                <p className="text-sm font-semibold text-foreground">{risk}</p>
                <p className="text-xs text-muted-foreground">Требуется внимание</p>
              </div>
            </div>
          ))}
          {data.risks.length === 0 && (
            <div className="rounded-2xl border bg-white/90 p-4 text-sm text-muted-foreground">Риски не обнаружены.</div>
          )}
        </CardContent>
      </Card>

      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader>
          <CardTitle>Ближайшие сеансы</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {data.upcomingSessions.length === 0 && (
            <div className="rounded-2xl border bg-white/90 p-4 text-sm text-muted-foreground">
              Нет предстоящих сеансов.
            </div>
          )}
          {data.upcomingSessions.map((session) => (
            <div key={session.id} className="flex flex-col gap-2 rounded-2xl border bg-white/90 p-3 md:flex-row md:items-center md:justify-between">
              <div className="space-y-1">
                <p className="text-sm font-semibold text-foreground">
                  {dateFormatter.format(new Date(session.date))} • {session.time}
                </p>
                <p className="text-xs text-muted-foreground">{session.hall}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <Badge variant="outline" className="rounded-full border px-3 py-1 text-xs font-semibold">
                  Загрузка {session.loadPct}%
                </Badge>
                <PaceBadge pace={session.pace} />
                <span className="text-xs text-muted-foreground">
                  Продано {session.sold.toLocaleString("ru-RU")} / {session.capacity.toLocaleString("ru-RU")}
                </span>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}

function PaceBadge({ pace }: { pace: string }) {
  const tone =
    pace === "растёт"
      ? { className: "bg-emerald-100 text-emerald-800 border-emerald-200", icon: TrendingUp }
      : pace === "падает"
        ? { className: "bg-rose-100 text-rose-800 border-rose-200", icon: TrendingDown }
        : { className: "bg-slate-100 text-slate-800 border-slate-200", icon: AlertTriangle }

  const Icon = tone.icon
  return (
    <Badge variant="outline" className={`flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-semibold ${tone.className}`}>
      <Icon className="h-3 w-3" />
      {pace}
    </Badge>
  )
}

