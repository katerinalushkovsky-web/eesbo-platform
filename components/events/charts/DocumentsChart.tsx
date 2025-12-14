"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Pie } from "@ant-design/plots"
import { pieChartConfig, chartColors } from "./chart-config"

interface DocumentsChartProps {
  data: Array<{ type: string; value: number }>
}

export function DocumentsChart({ data }: DocumentsChartProps) {
  const config = {
    data,
    angleField: "value",
    colorField: "type",
    ...pieChartConfig,
    innerRadius: 0.5,
    color: [chartColors.primary, chartColors.success, chartColors.warning],
    label: {
      type: "outer",
      style: {
        fontSize: 12,
        fill: "#595959",
      },
      content: "{name} ({value})",
    },
    height: 230,
  }

  return (
    <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
      <CardHeader>
        <CardTitle>Типы документов</CardTitle>
      </CardHeader>
      <CardContent>
        <Pie {...config} />
      </CardContent>
    </Card>
  )
}

