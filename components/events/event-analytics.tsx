import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { EventAnalyticsData } from "@/lib/types/events"

export function EventAnalytics({ analytics }: { analytics: EventAnalyticsData | null }) {
  if (!analytics) {
    return (
      <div className="rounded-3xl border bg-white/95 p-6 text-sm text-muted-foreground shadow-mac-soft">
        Аналитика недоступна.
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader>
          <CardTitle>Динамика продаж</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-2">
          <div className="space-y-2 rounded-2xl border bg-white/90 p-4">
            <p className="text-xs uppercase text-muted-foreground">Статус динамики</p>
            <p className="text-lg font-semibold text-foreground capitalize">{analytics.salesDynamic}</p>
            <Placeholder />
          </div>
          <div className="space-y-2 rounded-2xl border bg-white/90 p-4">
            <p className="text-xs uppercase text-muted-foreground">Средняя скорость продаж</p>
            <p className="text-lg font-semibold text-foreground">{analytics.avgSpeed}</p>
            <Placeholder />
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader>
          <CardTitle>Продажи по каналам</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {analytics.channels.map((item) => (
            <div key={item.name} className="rounded-2xl border bg-white/90 p-3">
              <p className="text-xs uppercase text-muted-foreground">{item.name}</p>
              <p className="text-lg font-semibold text-foreground">{item.value}%</p>
            </div>
          ))}
          <Placeholder />
        </CardContent>
      </Card>

      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader>
          <CardTitle>Возвраты и пики</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-2">
          <div className="rounded-2xl border bg-white/90 px-4 py-3">
            <p className="text-xs uppercase text-muted-foreground">Возвраты</p>
            <p className="text-lg font-semibold text-foreground">
              {analytics.returns.qty} шт • {analytics.returns.amount.toLocaleString("ru-RU")} UZS
            </p>
            <Placeholder />
          </div>
          <div className="rounded-2xl border bg-white/90 px-4 py-3">
            <p className="text-xs uppercase text-muted-foreground">Пик нагрузки</p>
            <p className="text-lg font-semibold text-foreground">{analytics.peakLoad}</p>
            <Placeholder />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function Placeholder() {
  return (
    <div className="mt-2 flex h-16 w-full items-center justify-center rounded-xl border border-dashed border-muted-foreground/30 bg-slate-50 text-xs text-muted-foreground">
      График будет здесь
    </div>
  )
}

