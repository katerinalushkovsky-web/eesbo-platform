"use client"

import { Area } from "@ant-design/plots"
import { areaChartConfig, chartColors, createGradient } from "./chart-config"

interface CashflowChartProps {
  data: Array<{ date: string; value: number }>
}

export function CashflowChart({ data }: CashflowChartProps) {
  const config = {
    data,
    xField: "date",
    yField: "value",
    ...areaChartConfig,
    color: chartColors.success,
    areaStyle: {
      fill: createGradient(chartColors.success),
    },
    yAxis: {
      ...areaChartConfig.yAxis,
      label: {
        ...areaChartConfig.yAxis.label,
        formatter: (v: string) => `${(Number(v) / 1000000).toFixed(1)}M`,
      },
    },
    tooltip: {
      ...areaChartConfig.tooltip,
      formatter: (datum: { date: string; value: number }) => {
        return { name: "Кэшфлоу", value: `${(datum.value / 1000000).toFixed(2)}M UZS` }
      },
    },
    height: 280,
  }

  return <Area {...config} />
}

