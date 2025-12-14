import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { EventSessionDetail } from "@/lib/types/events"

const currencyFormatter = new Intl.NumberFormat("ru-RU", { style: "currency", currency: "UZS", maximumFractionDigits: 0 })

export function EventSessionDetailView({ detail }: { detail: EventSessionDetail }) {
  const { session } = detail

  return (
    <div className="space-y-6">
      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div>
            <CardTitle className="text-xl font-semibold">
              Сеанс {session.id} • {session.hall}
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              {session.date} • {session.time}
            </p>
          </div>
          <Badge variant="outline" className="rounded-full border px-3 py-1 text-xs font-semibold">
            {session.status}
          </Badge>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          <InfoRow label="Продано" value={session.sold.toLocaleString("ru-RU")} />
          <InfoRow label="Вместимость" value={session.capacity.toLocaleString("ru-RU")} />
          <InfoRow label="Загрузка" value={`${session.loadPct}%`} />
          <InfoRow label="Темп продаж" value={session.pace} />
          <InfoRow label="Остаток билетов" value={session.available.toLocaleString("ru-RU")} />
          <InfoRow
            label="Базовая цена"
            value={session.basePrice ? currencyFormatter.format(session.basePrice) : "—"}
          />
        </CardContent>
      </Card>

      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader>
          <CardTitle>Динамика продаж</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border bg-white/90 p-4">
            <p className="text-xs uppercase text-muted-foreground">Билеты</p>
            <LineChart data={detail.salesSeries} color="#10b981" />
          </div>
          <div className="rounded-2xl border bg-white/90 p-4">
            <p className="text-xs uppercase text-muted-foreground">Загрузка</p>
            <LineChart data={detail.loadSeries} color="#6366f1" />
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader>
          <CardTitle>Каналы продаж и возвраты</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          <div className="space-y-3 rounded-2xl border bg-white/90 p-4">
            <h4 className="text-sm font-semibold text-foreground">Каналы</h4>
            {Object.entries(detail.channels).map(([channel, share]) => (
              <div key={channel} className="flex items-center justify-between text-sm">
                <span className="capitalize text-muted-foreground">{channel}</span>
                <span className="font-semibold text-foreground">{share}%</span>
              </div>
            ))}
          </div>
          <div className="space-y-3 rounded-2xl border bg-white/90 p-4">
            <h4 className="text-sm font-semibold text-foreground">Возвраты</h4>
            <p className="text-sm text-foreground">
              {detail.refunds.qty} шт • {currencyFormatter.format(detail.refunds.amount)}
            </p>
            <p className="text-xs text-muted-foreground">Динамика: {trendLabel(detail.refunds.trend)}</p>
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader>
          <CardTitle>Прогноз</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-2">
          <InfoRow label="Прогноз загрузки" value={`${detail.forecast.loadForecast}%`} />
          <InfoRow label="Прогноз выручки" value={currencyFormatter.format(detail.forecast.revenueForecast)} />
        </CardContent>
      </Card>
    </div>
  )
}

function LineChart({ data, color }: { data: Array<{ label: string; value: number }>; color: string }) {
  if (!data || data.length === 0) {
    return <div className="rounded-xl border bg-slate-50 p-6 text-center text-xs text-muted-foreground">Нет данных</div>
  }

  const max = Math.max(...data.map((d) => d.value))
  const points = data.map((d, idx) => {
    const x = (idx / Math.max(data.length - 1, 1)) * 100
    const y = 100 - (d.value / Math.max(max, 1)) * 100
    return `${x},${y}`
  })

  return (
    <svg viewBox="0 0 100 100" className="h-36 w-full rounded-xl border bg-slate-50 p-2">
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="2"
        points={points.join(" ")}
      />
    </svg>
  )
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between rounded-2xl border bg-white/90 px-3 py-2">
      <span className="text-xs uppercase text-muted-foreground">{label}</span>
      <span className="text-sm font-semibold text-foreground">{value}</span>
    </div>
  )
}

function trendLabel(trend: "up" | "down" | "flat") {
  if (trend === "up") return "рост возвратов"
  if (trend === "down") return "снижение возвратов"
  return "стабильно"
}

