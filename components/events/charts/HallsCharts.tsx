"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { HallsZoneHeatmap } from "./HallsZoneHeatmap"
import { HallsLoadBar } from "./HallsLoadBar"

interface HallsChartsProps {
  zoneLoad: Array<{ zone: string; load: number }>
  hallsLoad: Array<{ hall: string; load: number }>
}

export function HallsCharts({ zoneLoad, hallsLoad }: HallsChartsProps) {
  return (
    <div className="space-y-6">
      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader>
          <CardTitle>Тепловая карта зон зала</CardTitle>
        </CardHeader>
        <CardContent>
          <HallsZoneHeatmap data={zoneLoad} />
        </CardContent>
      </Card>

      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader>
          <CardTitle>Загрузка по залам</CardTitle>
        </CardHeader>
        <CardContent>
          <HallsLoadBar data={hallsLoad} />
        </CardContent>
      </Card>
    </div>
  )
}

