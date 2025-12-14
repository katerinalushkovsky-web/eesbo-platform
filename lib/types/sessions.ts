export type SessionStatus =
  | "Запланирован"
  | "Идёт"
  | "Завершён"
  | "Отменён"

export type SalesStatus = "Открыты" | "Пауза" | "Закрыты"

export type ReadinessStatus = "Готов" | "В подготовке" | "Проблемы"

export type SaleTempo = "стабильно" | "растёт" | "падает"

export type SessionListItem = {
  id: string
  eventId: string
  eventName: string
  date: string
  time: string
  hall: string
  venue: string
  capacity: number
  sold: number
  soldPct: number
  passedThrough: number
  passedPct: number
  sessionStatus: SessionStatus
  salesStatus: SalesStatus
  readinessStatus: ReadinessStatus
  salesTrend: SaleTempo
  basePrice?: number
}

export type SessionSummary = {
  id: string
  eventId: string
  eventName: string
  date: string
  time: string
  venueId: string
  venueName: string
  hallId: string
  hallName: string
  sessionStatus: SessionStatus
  salesStatus: SalesStatus
  readinessStatus: ReadinessStatus
  capacity: number
  sold: number
  soldPct: number
  passedThrough: number
  passedPct: number
  revenue: number
  returns: number
  basePrice: number
}

export type SessionKpi = {
  sold: number
  capacity: number
  soldPct: number
  passedThrough: number
  passedPct: number
  returns: number
  revenue: number
  salesTrend: SaleTempo
}

export type SessionDashboardData = {
  session: SessionSummary
  kpi: SessionKpi
  problems: string[]
  salesSeries: Array<{ time: string; sold: number; target: number }>
  passedSeries: Array<{ time: string; passed: number }>
}

export type SessionTariff = {
  id: string
  name: string
  price: number
  sold: number
  quota: number
  available: number
  inheritedFromEvent: boolean
}

export type SessionSalesData = {
  tariffs: SessionTariff[]
  priceChanges: Array<{
    id: string
    tariffName: string
    oldPrice: number
    newPrice: number
    changedAt: string
    changedBy: string
  }>
  quotas: Array<{
    channel: string
    allocated: number
    used: number
    remaining: number
  }>
}

export type SessionVisitorsData = {
  passedThrough: number
  notArrived: number
  percentPassed: number
  problems: Array<{
    type: string
    count: number
    description: string
  }>
  passedByTime: Array<{ time: string; count: number }>
}

export type SessionFinanceData = {
  revenue: number
  commissions: number
  refunds: number
  netRevenue: number
  cashflow: Array<{ date: string; value: number }>
}

export type SessionDocument = {
  id: string
  name: string
  type: string
  uploadedAt: string
  uploadedBy: string
  version: string
  url?: string
}

export type SessionLogItem = {
  id: string
  actor: string
  action: string
  at: string
  description?: string
}

export type SessionSettingsData = {
  salesRules: {
    openSalesAt?: string
    closeSalesAt?: string
    allowOverbooking: boolean
    maxOverbookingPct: number
  }
  sessionParams: {
    doorsOpenAt: string
    showStartsAt: string
    estimatedDuration: number
  }
  technical: {
    hallConfigId: string
    seatingPlanUrl?: string
    equipmentChecked: boolean
  }
}

export type SessionContext = {
  event: {
    id: string
    name: string
  }
  siblings: Array<{
    id: string
    date: string
    time: string
    status: SessionStatus
    soldPct: number
  }>
}

