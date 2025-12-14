import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { EventHallsData } from "@/lib/types/events"

export function EventHallsView({ halls }: { halls: EventHallsData | null }) {
  if (!halls) {
    return (
      <div className="rounded-3xl border bg-white/95 p-6 text-sm text-muted-foreground shadow-mac-soft">
        Данные по залам недоступны.
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader>
          <CardTitle>Тепловая карта залов</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="rounded-2xl border bg-slate-50 p-4">
            <div className="grid gap-2 md:grid-cols-2">
              {halls.heatmap.map((zone) => (
                <div key={zone.zone} className="space-y-2 rounded-xl border bg-white p-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-semibold text-foreground">{zone.zone}</span>
                    <span className="text-muted-foreground">{zone.loadPct}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100">
                    <div
                      className="h-2 rounded-full bg-primary transition-all"
                      style={{ width: `${Math.min(zone.loadPct, 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 flex h-24 items-center justify-center rounded-xl border border-dashed border-muted-foreground/30 bg-white text-xs text-muted-foreground">
              Схема зала • графическая тепловая карта будет здесь
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader>
          <CardTitle>Аналитика загрузки</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          <Info label="Средняя загрузка" value={`${halls.averageLoad}%`} />
          <Info label="Лучшая зона" value={halls.bestZone} />
          <Info label="Худшая зона" value={halls.worstZone} />
          <Info label="Динамика заполнения" value={halls.fillTrend} />
        </CardContent>
      </Card>
    </div>
  )
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-1 rounded-2xl border bg-white/90 p-3">
      <p className="text-[11px] uppercase text-muted-foreground">{label}</p>
      <p className="text-sm font-semibold text-foreground">{value}</p>
    </div>
  )
}

