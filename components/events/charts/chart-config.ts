// Единый конфиг для современного стиля графиков Ant Design 2025

export const chartColors = {
  primary: "#1677ff",
  success: "#52c41a",
  warning: "#faad14",
  danger: "#ff4d4f",
  purple: "#722ed1",
  cyan: "#13c2c2",
  orange: "#fa8c16",
}

// Градиенты для area/line графиков
export const createGradient = (color: string) => `l(270) 0:${color}40 1:${color}00`

// Базовый конфиг для Line графиков
export const lineChartConfig = {
  smooth: true,
  animation: {
    appear: {
      animation: "wave-in",
      duration: 1000,
    },
  },
  lineStyle: {
    lineWidth: 3,
  },
  point: {
    size: 0,
  },
  xAxis: {
    line: null,
    tickLine: null,
    grid: {
      line: {
        style: {
          stroke: "#f0f0f0",
          lineWidth: 1,
          lineDash: [4, 5],
        },
      },
    },
    label: {
      autoRotate: true,
      autoHide: true,
      style: {
        fill: "#8c8c8c",
        fontSize: 11,
      },
    },
  },
  yAxis: {
    line: null,
    tickLine: null,
    grid: {
      line: {
        style: {
          stroke: "#f0f0f0",
          lineWidth: 1,
          lineDash: [4, 5],
        },
      },
    },
    label: {
      style: {
        fill: "#8c8c8c",
        fontSize: 11,
      },
    },
  },
  tooltip: {
    showCrosshairs: true,
    crosshairs: {
      type: "x",
      line: {
        style: {
          stroke: "#d9d9d9",
          lineWidth: 1,
          lineDash: [4, 4],
        },
      },
    },
    domStyles: {
      "g2-tooltip": {
        borderRadius: "8px",
        boxShadow: "0 6px 16px 0 rgba(0, 0, 0, 0.08)",
        border: "none",
      },
    },
  },
}

// Базовый конфиг для Area графиков
export const areaChartConfig = {
  ...lineChartConfig,
  areaStyle: {
    fillOpacity: 0.6,
  },
}

// Базовый конфиг для Column графиков
export const columnChartConfig = {
  animation: {
    appear: {
      animation: "scale-in-y",
      duration: 800,
    },
  },
  columnStyle: {
    radius: [8, 8, 0, 0],
  },
  xAxis: {
    line: null,
    tickLine: null,
    label: {
      autoRotate: true,
      autoHide: true,
      style: {
        fill: "#8c8c8c",
        fontSize: 11,
      },
    },
  },
  yAxis: {
    line: null,
    tickLine: null,
    grid: {
      line: {
        style: {
          stroke: "#f0f0f0",
          lineWidth: 1,
          lineDash: [4, 5],
        },
      },
    },
    label: {
      style: {
        fill: "#8c8c8c",
        fontSize: 11,
      },
    },
  },
  tooltip: {
    domStyles: {
      "g2-tooltip": {
        borderRadius: "8px",
        boxShadow: "0 6px 16px 0 rgba(0, 0, 0, 0.08)",
        border: "none",
      },
    },
  },
}

// Базовый конфиг для Bar графиков
export const barChartConfig = {
  animation: {
    appear: {
      animation: "scale-in-x",
      duration: 800,
    },
  },
  barStyle: {
    radius: [0, 8, 8, 0],
  },
  xAxis: {
    line: null,
    tickLine: null,
    grid: {
      line: {
        style: {
          stroke: "#f0f0f0",
          lineWidth: 1,
          lineDash: [4, 5],
        },
      },
    },
    label: {
      style: {
        fill: "#8c8c8c",
        fontSize: 11,
      },
    },
  },
  yAxis: {
    line: null,
    tickLine: null,
    label: {
      style: {
        fill: "#8c8c8c",
        fontSize: 11,
      },
    },
  },
  tooltip: {
    domStyles: {
      "g2-tooltip": {
        borderRadius: "8px",
        boxShadow: "0 6px 16px 0 rgba(0, 0, 0, 0.08)",
        border: "none",
      },
    },
  },
}

// Базовый конфиг для Pie/Donut графиков
export const pieChartConfig = {
  animation: {
    appear: {
      animation: "fade-in",
      duration: 1000,
    },
  },
  radius: 0.8,
  innerRadius: 0.64,
  statistic: {
    title: false,
    content: false,
  },
  label: {
    type: "spider",
    style: {
      fontSize: 12,
      fill: "#595959",
    },
  },
  legend: {
    position: "bottom" as const,
    flipPage: false,
    itemName: {
      style: {
        fill: "#595959",
        fontSize: 12,
      },
    },
  },
  tooltip: {
    domStyles: {
      "g2-tooltip": {
        borderRadius: "8px",
        boxShadow: "0 6px 16px 0 rgba(0, 0, 0, 0.08)",
        border: "none",
      },
    },
  },
  interactions: [{ type: "element-active" }],
}

// Конфиг для Heatmap
export const heatmapConfig = {
  animation: {
    appear: {
      animation: "fade-in",
      duration: 1000,
    },
  },
  xAxis: {
    line: null,
    tickLine: null,
    label: {
      autoRotate: false,
      autoHide: true,
      style: {
        fill: "#8c8c8c",
        fontSize: 11,
      },
    },
  },
  yAxis: {
    line: null,
    tickLine: null,
    label: {
      style: {
        fill: "#8c8c8c",
        fontSize: 11,
      },
    },
  },
  tooltip: {
    showTitle: true,
    domStyles: {
      "g2-tooltip": {
        borderRadius: "8px",
        boxShadow: "0 6px 16px 0 rgba(0, 0, 0, 0.08)",
        border: "none",
      },
    },
  },
}

// Конфиг для Waterfall
export const waterfallConfig = {
  animation: {
    appear: {
      animation: "scale-in-y",
      duration: 1000,
    },
  },
  columnStyle: {
    radius: [8, 8, 0, 0],
  },
  xAxis: {
    line: null,
    tickLine: null,
    label: {
      style: {
        fill: "#595959",
        fontSize: 12,
        fontWeight: 500,
      },
    },
  },
  yAxis: {
    line: null,
    tickLine: null,
    grid: {
      line: {
        style: {
          stroke: "#f0f0f0",
          lineWidth: 1,
          lineDash: [4, 5],
        },
      },
    },
    label: {
      style: {
        fill: "#8c8c8c",
        fontSize: 11,
      },
    },
  },
  tooltip: {
    domStyles: {
      "g2-tooltip": {
        borderRadius: "8px",
        boxShadow: "0 6px 16px 0 rgba(0, 0, 0, 0.08)",
        border: "none",
      },
    },
  },
  total: {
    style: {
      fill: chartColors.success,
    },
    label: {
      style: {
        fill: "#fff",
        fontSize: 12,
        fontWeight: 500,
      },
    },
  },
}

