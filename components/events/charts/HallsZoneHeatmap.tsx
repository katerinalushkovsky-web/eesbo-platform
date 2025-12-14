"use client"

import { Column } from "@ant-design/plots"
import { columnChartConfig, chartColors } from "./chart-config"

interface HallsZoneHeatmapProps {
  data: Array<{ zone: string; load: number }>
}

export function HallsZoneHeatmap({ data }: HallsZoneHeatmapProps) {
  const config = {
    data,
    xField: "zone",
    yField: "load",
    seriesField: "zone",
    ...columnChartConfig,
    legend: false,
    label: {
      position: "top" as const,
      style: {
        fill: "#595959",
        fontSize: 12,
        fontWeight: 500,
      },
      formatter: (datum: { load: number }) => `${datum.load}%`,
    },
    yAxis: {
      ...columnChartConfig.yAxis,
      max: 100,
      label: {
        ...columnChartConfig.yAxis.label,
        formatter: (v: string) => `${v}%`,
      },
    },
    height: 280,
    color: ({ load }: { load: number }) => {
      if (load >= 70) return chartColors.success
      if (load >= 50) return chartColors.warning
      return chartColors.danger
    },
  }

  return <Column {...config} />
}

