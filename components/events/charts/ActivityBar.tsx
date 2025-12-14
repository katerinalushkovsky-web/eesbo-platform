"use client"

import { Column } from "@ant-design/plots"
import { columnChartConfig, chartColors } from "./chart-config"

interface ActivityBarProps {
  data: Array<{ date: string; count: number }>
}

export function ActivityBar({ data }: ActivityBarProps) {
  const config = {
    data,
    xField: "date",
    yField: "count",
    ...columnChartConfig,
    color: chartColors.purple,
    label: {
      position: "top" as const,
      style: {
        fill: "#595959",
        fontSize: 11,
      },
    },
    height: 230,
  }

  return <Column {...config} />
}

