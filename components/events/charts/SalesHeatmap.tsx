"use client"

import { Heatmap } from "@ant-design/plots"
import { heatmapConfig } from "./chart-config"

interface SalesHeatmapProps {
  data: Array<{ hour: string; day: string; value: number }>
}

export function SalesHeatmap({ data }: SalesHeatmapProps) {
  const config = {
    data,
    xField: "hour",
    yField: "day",
    colorField: "value",
    ...heatmapConfig,
    color: ["#f0f5ff", "#d6e4ff", "#adc6ff", "#85a5ff", "#597ef7", "#2f54eb", "#1d39c4"],
    shape: "square",
    meta: {
      hour: {
        type: "cat",
      },
      day: {
        type: "cat",
      },
    },
    tooltip: {
      ...heatmapConfig.tooltip,
      formatter: (datum: { hour: string; day: string; value: number }) => {
        return { name: `${datum.day} ${datum.hour}`, value: `${datum.value} продаж` }
      },
    },
    height: 350,
  }

  return <Heatmap {...config} />
}

