"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SessionFinanceData } from "@/lib/types/sessions"
import { Line } from "@ant-design/plots"

const currencyFormatter = new Intl.NumberFormat("ru-RU", {
  style: "currency",
  currency: "UZS",
  maximumFractionDigits: 0,
})

export function SessionFinance({ data }: { data: SessionFinanceData }) {
  const kpiCards = [
    { title: "Выручка", value: currencyFormatter.format(data.revenue), hint: "общая" },
    { title: "Комиссии", value: currencyFormatter.format(data.commissions), hint: "удержано" },
    { title: "Возвраты", value: currencyFormatter.format(data.refunds), hint: "возвращено" },
    { title: "Чистая выручка", value: currencyFormatter.format(data.netRevenue), hint: "итог" },
  ]

  // График cashflow
  const cashflowConfig = {
    data: data.cashflow,
    xField: "date",
    yField: "value",
    smooth: true,
    animation: {
      appear: {
        animation: "wave-in",
        duration: 1000,
      },
    },
    lineStyle: {
      lineWidth: 3,
    },
    point: {
      size: 5,
      shape: "circle",
      style: {
        fill: "white",
        stroke: "#5B8FF9",
        lineWidth: 2,
      },
    },
    color: "#5B8FF9",
    tooltip: {
      showMarkers: true,
      formatter: (datum: any) => {
        return { name: "Выручка", value: currencyFormatter.format(datum.value) }
      },
    },
    xAxis: {
      label: {
        formatter: (v: string) => {
          const date = new Date(v)
          return `${String(date.getDate()).padStart(2, "0")}.${String(date.getMonth() + 1).padStart(2, "0")}`
        },
      },
    },
    yAxis: {
      label: {
        formatter: (v: string) => {
          return currencyFormatter.format(Number(v))
        },
      },
    },
    areaStyle: () => {
      return {
        fill: "l(270) 0:#5B8FF9 0.5:#5B8FF980 1:#5B8FF920",
      }
    },
  }

  return (
    <div className="space-y-6">
      {/* KPI */}
      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader>
          <CardTitle>Финансовая сводка</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          {kpiCards.map((item) => (
            <div key={item.title} className="rounded-2xl border bg-white/90 p-3">
              <p className="text-xs uppercase text-muted-foreground">{item.title}</p>
              <p className="text-xl font-semibold text-foreground">{item.value}</p>
              <p className="text-xs text-muted-foreground">{item.hint}</p>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* График Cashflow */}
      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader>
          <CardTitle>Динамика выручки</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            <Line {...cashflowConfig} />
          </div>
        </CardContent>
      </Card>

      {/* Детализация */}
      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader>
          <CardTitle>Детализация</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between rounded-2xl border bg-white/90 p-3">
              <span className="text-sm text-muted-foreground">Выручка от продаж</span>
              <span className="text-sm font-semibold text-emerald-600">
                +{currencyFormatter.format(data.revenue)}
              </span>
            </div>
            <div className="flex justify-between rounded-2xl border bg-white/90 p-3">
              <span className="text-sm text-muted-foreground">Комиссии платформы</span>
              <span className="text-sm font-semibold text-rose-600">
                -{currencyFormatter.format(data.commissions)}
              </span>
            </div>
            <div className="flex justify-between rounded-2xl border bg-white/90 p-3">
              <span className="text-sm text-muted-foreground">Возвраты</span>
              <span className="text-sm font-semibold text-rose-600">
                -{currencyFormatter.format(data.refunds)}
              </span>
            </div>
            <div className="flex justify-between rounded-2xl border border-primary/40 bg-primary/5 p-3">
              <span className="text-sm font-semibold">Чистая выручка</span>
              <span className="text-sm font-bold text-foreground">
                {currencyFormatter.format(data.netRevenue)}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

