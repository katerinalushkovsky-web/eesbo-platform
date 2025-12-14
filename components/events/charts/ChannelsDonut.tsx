"use client"

import { Pie } from "@ant-design/plots"
import { pieChartConfig, chartColors } from "./chart-config"

interface ChannelsDonutProps {
  data: Array<{ type: string; value: number }>
}

export function ChannelsDonut({ data }: ChannelsDonutProps) {
  const config = {
    data,
    angleField: "value",
    colorField: "type",
    ...pieChartConfig,
    color: [chartColors.primary, chartColors.success, chartColors.warning, chartColors.purple],
    label: {
      ...pieChartConfig.label,
      content: "{name}\n{percentage}",
    },
    height: 280,
  }

  return <Pie {...config} />
}

