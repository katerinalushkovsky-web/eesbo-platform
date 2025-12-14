"use client"

import { Bar } from "@ant-design/plots"
import { barChartConfig, chartColors } from "./chart-config"

interface HallsLoadBarProps {
  data: Array<{ hall: string; load: number }>
}

export function HallsLoadBar({ data }: HallsLoadBarProps) {
  const config = {
    data,
    xField: "load",
    yField: "hall",
    seriesField: "hall",
    ...barChartConfig,
    legend: false,
    label: {
      position: "right" as const,
      style: {
        fill: "#595959",
        fontSize: 12,
        fontWeight: 500,
      },
      formatter: (datum: { load: number }) => `${datum.load}%`,
    },
    xAxis: {
      ...barChartConfig.xAxis,
      max: 100,
      label: {
        ...barChartConfig.xAxis.label,
        formatter: (v: string) => `${v}%`,
      },
    },
    height: 240,
    color: ({ load }: { load: number }) => {
      if (load >= 70) return chartColors.success
      if (load >= 40) return chartColors.warning
      return chartColors.danger
    },
  }

  return <Bar {...config} />
}

