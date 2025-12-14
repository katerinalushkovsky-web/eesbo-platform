"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SessionsLoadChart } from "./SessionsLoadChart"

interface SessionsChartsProps {
  loadData: Array<{ date: string; load: number }>
  averageLoad: number
}

export function SessionsCharts({ loadData, averageLoad }: SessionsChartsProps) {
  // Определяем цвет на основе загрузки
  const getColor = () => {
    if (averageLoad >= 70) return "#52c41a"
    if (averageLoad >= 40) return "#faad14"
    return "#ff4d4f"
  }

  return (
    <div className="grid gap-6 md:grid-cols-3">
      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft md:col-span-2">
        <CardHeader>
          <CardTitle>Загрузка по датам</CardTitle>
        </CardHeader>
        <CardContent>
          <SessionsLoadChart data={loadData} />
        </CardContent>
      </Card>

      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader>
          <CardTitle>Средняя заполняемость</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center space-y-4 py-6">
          <div className="relative h-44 w-44">
            <svg className="h-full w-full" viewBox="0 0 100 100">
              <defs>
                <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style={{ stopColor: getColor(), stopOpacity: 1 }} />
                  <stop offset="100%" style={{ stopColor: getColor(), stopOpacity: 0.6 }} />
                </linearGradient>
              </defs>
              <circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke="#f0f0f0"
                strokeWidth="8"
              />
              <circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke="url(#gaugeGradient)"
                strokeWidth="8"
                strokeDasharray={`${averageLoad * 2.639} 263.9`}
                strokeLinecap="round"
                transform="rotate(-90 50 50)"
                style={{
                  transition: "stroke-dasharray 1s ease-in-out",
                }}
              />
              <text
                x="50"
                y="46"
                textAnchor="middle"
                dominantBaseline="middle"
                style={{
                  fontSize: "28px",
                  fontWeight: "600",
                  fill: "#262626",
                }}
              >
                {averageLoad}%
              </text>
              <text
                x="50"
                y="58"
                textAnchor="middle"
                dominantBaseline="middle"
                style={{
                  fontSize: "11px",
                  fill: "#8c8c8c",
                }}
              >
                загрузка
              </text>
            </svg>
          </div>
          <p className="text-xs text-muted-foreground">Общая загрузка сеансов</p>
        </CardContent>
      </Card>
    </div>
  )
}

