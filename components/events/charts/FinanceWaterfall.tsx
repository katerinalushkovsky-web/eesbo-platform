"use client"

import { Waterfall } from "@ant-design/plots"
import { waterfallConfig, chartColors } from "./chart-config"

interface FinanceWaterfallProps {
  data: Array<{ type: string; value: number }>
}

export function FinanceWaterfall({ data }: FinanceWaterfallProps) {
  const config = {
    data,
    xField: "type",
    yField: "value",
    ...waterfallConfig,
    meta: {
      type: {
        alias: "Категория",
      },
      value: {
        alias: "Сумма",
        formatter: (v: number) => `${(v / 1000000).toFixed(1)}M`,
      },
    },
    label: {
      position: "top" as const,
      style: {
        fill: "#595959",
        fontSize: 12,
        fontWeight: 500,
      },
      formatter: (datum: { value: number }) => {
        const abs = Math.abs(datum.value)
        return `${(abs / 1000000).toFixed(1)}M`
      },
    },
    risingFill: chartColors.success,
    fallingFill: chartColors.danger,
    total: {
      ...waterfallConfig.total,
      label: "Итого",
      style: {
        fill: chartColors.primary,
      },
    },
    height: 320,
  }

  return <Waterfall {...config} />
}

