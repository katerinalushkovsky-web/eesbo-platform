"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FinanceWaterfall } from "./FinanceWaterfall"
import { CashflowChart } from "./CashflowChart"

interface FinanceChartsProps {
  waterfall: Array<{ type: string; value: number }>
  cashflow: Array<{ date: string; value: number }>
}

export function FinanceCharts({ waterfall, cashflow }: FinanceChartsProps) {
  return (
    <div className="space-y-6">
      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader>
          <CardTitle>Финансовая модель (Waterfall)</CardTitle>
        </CardHeader>
        <CardContent>
          <FinanceWaterfall data={waterfall} />
        </CardContent>
      </Card>

      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader>
          <CardTitle>Кэшфлоу (12 недель)</CardTitle>
        </CardHeader>
        <CardContent>
          <CashflowChart data={cashflow} />
        </CardContent>
      </Card>
    </div>
  )
}

