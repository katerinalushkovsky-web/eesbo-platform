"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { SessionSalesData } from "@/lib/types/sessions"
import { Column } from "@ant-design/plots"

const currencyFormatter = new Intl.NumberFormat("ru-RU", {
  style: "currency",
  currency: "UZS",
  maximumFractionDigits: 0,
})

const dateFormatter = new Intl.DateTimeFormat("ru-RU", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
})

export function SessionSales({ data }: { data: SessionSalesData }) {
  // График тарифов
  const tariffsChartData = data.tariffs.map((t) => ({
    name: t.name,
    value: t.sold,
    type: "Продано",
  }))

  const tariffsConfig = {
    data: tariffsChartData,
    xField: "name",
    yField: "value",
    seriesField: "name",
    color: ["#5B8FF9", "#5AD8A6", "#9270CA"],
    columnStyle: {
      radius: [8, 8, 0, 0],
    },
    legend: false,
    label: {
      position: "top" as const,
      style: {
        fill: "#000000",
        opacity: 0.6,
      },
    },
  }

  // График квот
  const quotasChartData = data.quotas.flatMap((q) => [
    { channel: q.channel, value: q.used, type: "Использовано" },
    { channel: q.channel, value: q.remaining, type: "Осталось" },
  ])

  const quotasConfig = {
    data: quotasChartData,
    xField: "channel",
    yField: "value",
    seriesField: "type",
    isStack: true,
    color: ["#5B8FF9", "#E8E8E8"],
    columnStyle: {
      radius: [8, 8, 0, 0],
    },
    legend: {
      position: "top" as const,
    },
  }

  return (
    <div className="space-y-6">
      {/* Тарифы */}
      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader>
          <CardTitle>Тарифы</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {data.tariffs.map((tariff) => (
              <div key={tariff.id} className="rounded-2xl border bg-white/90 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <h4 className="font-semibold">{tariff.name}</h4>
                  {tariff.inheritedFromEvent && (
                    <Badge variant="outline" className="rounded-full px-2 py-0.5 text-xs">
                      От мероприятия
                    </Badge>
                  )}
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Цена</span>
                    <span className="font-semibold">{currencyFormatter.format(tariff.price)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Продано</span>
                    <span className="font-semibold">
                      {tariff.sold} / {tariff.quota}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Доступно</span>
                    <span className="font-semibold">{tariff.available}</span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full bg-emerald-500 transition-all"
                      style={{ width: `${Math.min(100, (tariff.sold / tariff.quota) * 100)}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="h-[300px] rounded-2xl border bg-white/90 p-4">
            <Column {...tariffsConfig} />
          </div>
        </CardContent>
      </Card>

      {/* История изменений цен */}
      {data.priceChanges.length > 0 && (
        <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
          <CardHeader>
            <CardTitle>История изменений цен</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {data.priceChanges.map((change) => (
                <div key={change.id} className="flex items-center justify-between rounded-2xl border bg-white/90 p-3">
                  <div className="space-y-1">
                    <p className="text-sm font-semibold">{change.tariffName}</p>
                    <p className="text-xs text-muted-foreground">
                      {change.changedBy} • {dateFormatter.format(new Date(change.changedAt))}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="line-through text-muted-foreground">
                      {currencyFormatter.format(change.oldPrice)}
                    </span>
                    <span>→</span>
                    <span className="font-semibold text-emerald-600">
                      {currencyFormatter.format(change.newPrice)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Квоты по каналам */}
      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader>
          <CardTitle>Квоты по каналам продаж</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
            {data.quotas.map((quota) => (
              <div key={quota.channel} className="rounded-2xl border bg-white/90 p-3">
                <p className="mb-2 text-xs uppercase text-muted-foreground">{quota.channel}</p>
                <p className="mb-1 text-lg font-semibold">
                  {quota.used} / {quota.allocated}
                </p>
                <div className="h-1.5 overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full bg-blue-500 transition-all"
                    style={{ width: `${Math.min(100, (quota.used / quota.allocated) * 100)}%` }}
                  />
                </div>
                <p className="mt-1 text-xs text-muted-foreground">Осталось: {quota.remaining}</p>
              </div>
            ))}
          </div>

          <div className="h-[300px] rounded-2xl border bg-white/90 p-4">
            <Column {...quotasConfig} />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

