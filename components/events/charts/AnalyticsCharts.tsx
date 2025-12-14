"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChannelsStackedChart } from "./ChannelsStackedChart"
import { SalesHeatmap } from "./SalesHeatmap"

interface AnalyticsChartsProps {
  channelsSales: Array<{ date: string; value: number; channel: string }>
  heatmapData: Array<{ hour: string; day: string; value: number }>
}

export function AnalyticsCharts({ channelsSales, heatmapData }: AnalyticsChartsProps) {
  return (
    <div className="space-y-6">
      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader>
          <CardTitle>Продажи по каналам (14 дней)</CardTitle>
        </CardHeader>
        <CardContent>
          <ChannelsStackedChart data={channelsSales} />
        </CardContent>
      </Card>

      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader>
          <CardTitle>Тепловая карта активности (час × день недели)</CardTitle>
        </CardHeader>
        <CardContent>
          <SalesHeatmap data={heatmapData} />
        </CardContent>
      </Card>
    </div>
  )
}

