export type EventStatus =
  | "Черновик"
  | "Планируется"
  | "Регистрация"
  | "В продаже"
  | "Идёт"
  | "Завершено"
  | "Отменено"

export type EventListItem = {
  id: string
  name: string
  type: string
  venue: string
  period: { from: string; to: string }
  status: EventStatus
}

export type SaleTempo = "стабильно" | "растёт" | "падает"

export type EventSummary = {
  id: string
  name: string
  type: string
  venueId: string
  venueName: string
  startDate: string
  endDate: string
  status: EventStatus
  manager?: string
  priority?: "Высокий" | "Средний" | "Низкий"
  geography?: string
  description?: string
}

export type EventKpi = {
  sessionsCount: number
  plannedRevenue: number
  actualRevenue: number
  averageLoad: number
  soldTickets: number
  salesTrend: SaleTempo
}

export type EventUpcomingSession = {
  id: string
  date: string
  time: string
  hall: string
  status: EventStatus
  loadPct: number
  pace: SaleTempo
  sold: number
  capacity: number
}

export type EventDashboardData = {
  event: EventSummary
  kpi: EventKpi
  risks: string[]
  upcomingSessions: EventUpcomingSession[]
}

export type EventSessionRow = {
  id: string
  eventId: string
  date: string
  time: string
  hall: string
  capacity: number
  sold: number
  available: number
  loadPct: number
  pace: SaleTempo
  status: EventStatus
  basePrice?: number
}

export type EventSessionDetail = {
  session: EventSessionRow
  salesSeries: Array<{ label: string; value: number }>
  loadSeries: Array<{ label: string; value: number }>
  channels: {
    online: number
    offline: number
    agents: number
    self: number
  }
  refunds: {
    qty: number
    amount: number
    trend: "up" | "down" | "flat"
  }
  forecast: {
    loadForecast: number
    revenueForecast: number
  }
}

export type EventAnalyticsData = {
  salesDynamic: SaleTempo
  channels: Array<{ name: string; value: number }>
  returns: { qty: number; amount: number }
  avgSpeed: string
  peakLoad: string
}

export type EventFinanceData = {
  cooperation: {
    model: "share" | "fixed" | "mixed"
    rate?: number
    fixed?: number
    mix?: {
      fixed: number
      share: number
    }
    commissions: number
    agentsFees: number
    rent: number
    tax: number
  }
  plannedRevenue: number
  actualRevenue: number
  forecastRevenue: number
  expenses: Array<{ id: string; name: string; amount: number }>
  netProfit: number
}

export type EventHallsData = {
  heatmap: Array<{ zone: string; loadPct: number }>
  averageLoad: number
  bestZone: string
  worstZone: string
  fillTrend: SaleTempo
}

export type EventDocument = {
  id: string
  name: string
  type: string
  date: string
  status: "подписан" | "в работе" | "на согласовании" | string
  url?: string
}

export type EventLogItem = {
  id: string
  actor: string
  action: string
  at: string
  description?: string
}

export type EventSettingsData = {
  name: string
  type: string
  venue: string
  startDate: string
  endDate: string
  organizer: string
  responsibles: string[]
  salesChannels: string[]
  published: boolean
  categories: Array<{
    id: string
    name: string
    price: number
    quota: number
  }>
}

