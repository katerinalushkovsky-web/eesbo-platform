"use client"

import { Area } from "@ant-design/plots"
import { areaChartConfig, chartColors, createGradient } from "./chart-config"

interface SessionsLoadChartProps {
  data: Array<{ date: string; load: number }>
}

export function SessionsLoadChart({ data }: SessionsLoadChartProps) {
  const config = {
    data,
    xField: "date",
    yField: "load",
    ...areaChartConfig,
    color: chartColors.cyan,
    areaStyle: {
      fill: createGradient(chartColors.cyan),
    },
    yAxis: {
      ...areaChartConfig.yAxis,
      max: 100,
      label: {
        ...areaChartConfig.yAxis.label,
        formatter: (v: string) => `${v}%`,
      },
    },
    tooltip: {
      ...areaChartConfig.tooltip,
      formatter: (datum: { date: string; load: number }) => {
        return { name: "Загрузка", value: `${datum.load}%` }
      },
    },
    height: 230,
  }

  return <Area {...config} />
}

