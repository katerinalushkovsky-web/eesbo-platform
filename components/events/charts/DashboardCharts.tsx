"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SalesTrendChart } from "./SalesTrendChart"
import { ChannelsDonut } from "./ChannelsDonut"

interface DashboardChartsProps {
  salesTrend: Array<{ date: string; value: number }>
  channelsDistribution: Array<{ type: string; value: number }>
}

export function DashboardCharts({ salesTrend, channelsDistribution }: DashboardChartsProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader>
          <CardTitle>Динамика продаж (30 дней)</CardTitle>
        </CardHeader>
        <CardContent>
          <SalesTrendChart data={salesTrend} />
        </CardContent>
      </Card>

      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader>
          <CardTitle>Распределение по каналам</CardTitle>
        </CardHeader>
        <CardContent>
          <ChannelsDonut data={channelsDistribution} />
        </CardContent>
      </Card>
    </div>
  )
}

