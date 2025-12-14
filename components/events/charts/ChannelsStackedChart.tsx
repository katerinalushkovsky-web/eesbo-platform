"use client"

import { Column } from "@ant-design/plots"
import { columnChartConfig, chartColors } from "./chart-config"

interface ChannelsStackedChartProps {
  data: Array<{ date: string; value: number; channel: string }>
}

export function ChannelsStackedChart({ data }: ChannelsStackedChartProps) {
  const config = {
    data,
    xField: "date",
    yField: "value",
    seriesField: "channel",
    isStack: true,
    ...columnChartConfig,
    color: [chartColors.primary, chartColors.success, chartColors.warning, chartColors.cyan],
    label: {
      position: "middle" as const,
      style: {
        fill: "#fff",
        opacity: 0.8,
        fontSize: 11,
      },
      layout: [
        { type: "interval-hide-overlap" },
        { type: "adjust-color" },
      ],
    },
    height: 320,
    legend: {
      position: "top" as const,
      flipPage: false,
      itemName: {
        style: {
          fill: "#595959",
          fontSize: 12,
        },
      },
    },
  }

  return <Column {...config} />
}

