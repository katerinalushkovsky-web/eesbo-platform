"use client"

import { Line } from "@ant-design/plots"
import { lineChartConfig, chartColors, createGradient } from "./chart-config"

interface SalesTrendChartProps {
  data: Array<{ date: string; value: number }>
}

export function SalesTrendChart({ data }: SalesTrendChartProps) {
  const config = {
    data,
    xField: "date",
    yField: "value",
    ...lineChartConfig,
    color: chartColors.primary,
    areaStyle: {
      fill: createGradient(chartColors.primary),
    },
    yAxis: {
      ...lineChartConfig.yAxis,
      label: {
        ...lineChartConfig.yAxis.label,
        formatter: (v: string) => `${Number(v).toLocaleString("ru-RU")}`,
      },
    },
    tooltip: {
      ...lineChartConfig.tooltip,
      formatter: (datum: { date: string; value: number }) => {
        return { name: "Продажи", value: `${datum.value} билетов` }
      },
    },
    height: 280,
  }

  return <Line {...config} />
}

