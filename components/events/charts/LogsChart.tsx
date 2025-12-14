"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ActivityBar } from "./ActivityBar"

interface LogsChartProps {
  data: Array<{ date: string; count: number }>
}

export function LogsChart({ data }: LogsChartProps) {
  return (
    <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
      <CardHeader>
        <CardTitle>Активность действий (14 дней)</CardTitle>
      </CardHeader>
      <CardContent>
        <ActivityBar data={data} />
      </CardContent>
    </Card>
  )
}

