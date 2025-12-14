"use client"

import { AlertTriangle } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SessionVisitorsData } from "@/lib/types/sessions"
import { Column } from "@ant-design/plots"

export function SessionVisitors({ data }: { data: SessionVisitorsData }) {
  const kpiCards = [
    { title: "Прошло", value: data.passedThrough.toLocaleString("ru-RU"), hint: "человек" },
    { title: "Не пришло", value: data.notArrived.toLocaleString("ru-RU"), hint: "человек" },
    { title: "Процент явки", value: `${data.percentPassed}%`, hint: "от проданных" },
  ]

  // График прохода по времени
  const passedByTimeConfig = {
    data: data.passedByTime,
    xField: "time",
    yField: "count",
    color: "#6DC8EC",
    columnStyle: {
      radius: [8, 8, 0, 0],
    },
    label: {
      position: "top" as const,
      style: {
        fill: "#000000",
        opacity: 0.6,
      },
    },
    tooltip: {
      formatter: (datum: any) => {
        return { name: "Прошло", value: datum.count }
      },
    },
  }

  return (
    <div className="space-y-6">
      {/* KPI */}
      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader>
          <CardTitle>Сводка посетителей</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-3">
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
            <CardTitle>Проблемы</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3 md:grid-cols-2">
            {data.problems.map((problem, idx) => (
              <div key={idx} className="flex items-start gap-3 rounded-2xl border bg-white/90 p-3">
                <AlertTriangle className="mt-0.5 h-4 w-4 text-amber-600" />
                <div>
                  <p className="text-sm font-semibold text-foreground">{problem.type}</p>
                  <p className="text-xs text-muted-foreground">
                    Количество: {problem.count} • {problem.description}
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* График прохода по времени */}
      {data.passedByTime.length > 0 && (
        <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
          <CardHeader>
            <CardTitle>Проход по времени</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <Column {...passedByTimeConfig} />
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

