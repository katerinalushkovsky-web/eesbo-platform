"use client"

import { AlertTriangle } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SessionDashboardData } from "@/lib/types/sessions"
import { Line } from "@ant-design/plots"

const currencyFormatter = new Intl.NumberFormat("ru-RU", { 
  style: "currency", 
  currency: "UZS", 
  maximumFractionDigits: 0 
})

export function SessionDashboard({ data }: { data: SessionDashboardData }) {
  const kpiCards = [
    { title: "Заполнение зала", value: `${data.kpi.soldPct}%`, hint: `${data.kpi.sold} из ${data.kpi.capacity}` },
    { title: "Фактический проход", value: `${data.kpi.passedPct}%`, hint: `${data.kpi.passedThrough} человек` },
    { title: "Выручка", value: currencyFormatter.format(data.kpi.revenue), hint: "по проданным билетам" },
    { title: "Возвраты", value: `${data.kpi.returns}`, hint: "билетов" },
  ]

  // Конфигурация графика продаж
  const salesConfig = {
    data: [
      ...data.salesSeries.map(d => ({ time: d.time, value: d.sold, type: "Продано" })),
      ...data.salesSeries.map(d => ({ time: d.time, value: d.target, type: "Целевая загрузка" })),
    ],
    xField: "time",
    yField: "value",
    seriesField: "type",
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
    color: ["#5B8FF9", "#5AD8A6"],
    legend: {
      position: "top" as const,
    },
    tooltip: {
      showMarkers: true,
    },
    theme: {
      styleSheet: {
        brandColor: "#5B8FF9",
        paletteQualitative10: ["#5B8FF9", "#5AD8A6", "#5D7092", "#F6BD16", "#E8684A", "#6DC8EC", "#9270CA", "#FF9D4D", "#269A99", "#FF99C3"],
      },
    },
    areaStyle: () => {
      return {
        fill: "l(270) 0:#5B8FF9 0.5:#5B8FF980 1:#5B8FF920",
      }
    },
  }

  // Конфигурация графика прохода
  const passedConfig = data.passedSeries.length > 0 ? {
    data: data.passedSeries.map(d => ({ time: d.time, value: d.passed })),
    xField: "time",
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
        stroke: "#6DC8EC",
        lineWidth: 2,
      },
    },
    color: "#6DC8EC",
    tooltip: {
      showMarkers: true,
      formatter: (datum: any) => {
        return { name: "Прошло", value: datum.value }
      },
    },
    areaStyle: () => {
      return {
        fill: "l(270) 0:#6DC8EC 0.5:#6DC8EC80 1:#6DC8EC20",
      }
    },
  } : null

  return (
    <div className="space-y-6">
      {/* KPI */}
      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader>
          <CardTitle>Оперативная картина</CardTitle>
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

      {/* Проблемы */}
      {data.problems.length > 0 && (
        <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
          <CardHeader>
            <CardTitle>Проблемные маркеры</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3 md:grid-cols-2">
            {data.problems.map((problem, idx) => (
              <div key={idx} className="flex items-start gap-3 rounded-2xl border bg-white/90 p-3">
                <AlertTriangle className="mt-0.5 h-4 w-4 text-amber-600" />
                <div>
                  <p className="text-sm font-semibold text-foreground">{problem}</p>
                  <p className="text-xs text-muted-foreground">Требуется внимание</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* График продаж */}
      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader>
          <CardTitle>Динамика продаж</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            <Line {...salesConfig} />
          </div>
        </CardContent>
      </Card>

      {/* График прохода (если есть данные) */}
      {passedConfig && (
        <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
          <CardHeader>
            <CardTitle>Проход посетителей</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <Line {...passedConfig} />
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

