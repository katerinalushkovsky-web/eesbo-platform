"use client"

import { useMemo, useState } from "react"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { ContractListItem } from "@/components/contracts/types"
import { VenueEvent, VenueHall, VenueSession } from "@/components/venues/venue-data"

type Sale = { date: string; amount: number }

interface VenueOverviewDashboardProps {
  events: VenueEvent[]
  sessions: VenueSession[]
  halls: VenueHall[]
  contracts: ContractListItem[]
  sales?: Sale[]
}

type PeriodType = "month" | "week" | "range"

const periodOptions: Array<{ label: string; value: PeriodType }> = [
  { label: "Этот месяц", value: "month" },
  { label: "Эта неделя", value: "week" },
  { label: "Диапазон", value: "range" },
]

const currencyFormatter = new Intl.NumberFormat("ru-RU", {
  style: "currency",
  currency: "UZS",
  maximumFractionDigits: 0,
})

type StatCardProps = {
  label: string
  value: string
  trendLabel?: string
  trendDirection?: "up" | "down" | "neutral"
}

function StatCard({ label, value, trendLabel, trendDirection = "neutral" }: StatCardProps) {
  const trendColor =
    trendDirection === "up"
      ? "text-emerald-500"
      : trendDirection === "down"
        ? "text-red-500"
        : "text-muted-foreground"

  return (
    <Card>
      <CardHeader className="pb-2">
        <p className="text-sm font-medium text-muted-foreground">{label}</p>
      </CardHeader>
      <CardContent className="pb-4">
        <div className="text-2xl font-semibold">{value}</div>
        {trendLabel && <div className={`mt-1 text-xs ${trendColor}`}>{trendLabel}</div>}
      </CardContent>
    </Card>
  )
}

interface SectionHeaderProps {
  title: string
  subtitle?: string
  action?: React.ReactNode
}

function SectionHeader({ title, subtitle, action }: SectionHeaderProps) {
  return (
    <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <div>
        <h2 className="text-xl font-semibold">{title}</h2>
        {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
      </div>
      {action && <div className="flex items-center gap-2">{action}</div>}
    </div>
  )
}

export function VenueOverviewDashboard({ events, sessions, halls, contracts, sales = [] }: VenueOverviewDashboardProps) {
  const referenceDate =
    sessions.reduce<Date | null>((latest, session) => {
      const current = new Date(session.date)
      return !latest || current > latest ? current : latest
    }, null) ?? new Date()

  const monthStart = new Date(referenceDate.getFullYear(), referenceDate.getMonth(), 1)
  const monthEnd = new Date(referenceDate.getFullYear(), referenceDate.getMonth() + 1, 0)

  const [periodType, setPeriodType] = useState<PeriodType>("month")
  const [range, setRange] = useState<{ from: string; to: string }>({
    from: monthStart.toISOString().slice(0, 10),
    to: monthEnd.toISOString().slice(0, 10),
  })

  const { highlights, secondary, comparisonLabel } = useMemo(() => {
    const parse = (value: string) => new Date(value + "T00:00:00")
    const startOfWeek = (date: Date) => {
      const d = new Date(date)
      const day = d.getDay() || 7
      d.setDate(d.getDate() - (day - 1))
      d.setHours(0, 0, 0, 0)
      return d
    }
    const addDays = (date: Date, days: number) => {
      const d = new Date(date)
      d.setDate(d.getDate() + days)
      return d
    }

    let from: Date
    let to: Date

    if (periodType === "month") {
      from = new Date(referenceDate.getFullYear(), referenceDate.getMonth(), 1)
      to = new Date(referenceDate.getFullYear(), referenceDate.getMonth() + 1, 0)
    } else if (periodType === "week") {
      from = startOfWeek(referenceDate)
      to = addDays(from, 6)
    } else {
      from = parse(range.from)
      to = parse(range.to)
      if (from > to) [from, to] = [to, from]
    }
    from.setHours(0, 0, 0, 0)
    to.setHours(23, 59, 59, 999)

    const days = Math.max(1, Math.ceil((to.getTime() - from.getTime()) / (1000 * 60 * 60 * 24)) + 1)
    const prevTo = addDays(from, -1)
    const prevFrom = addDays(prevTo, -days + 1)

    const inRange = (dateStr: string, start: Date, end: Date) => {
      const d = new Date(dateStr)
      return d >= start && d <= end
    }

    const sessionsCurrent = sessions.filter((s) => inRange(s.date, from, to))
    const sessionsPrev = sessions.filter((s) => inRange(s.date, prevFrom, prevTo))
    const salesCurrent = sales.filter((s) => inRange(s.date, from, to))
    const salesPrev = sales.filter((s) => inRange(s.date, prevFrom, prevTo))

    const ticketsSold = sessionsCurrent.reduce((acc, item) => acc + (item.sold ?? 0), 0)
    const totalCapacity = sessionsCurrent.reduce((acc, item) => acc + (item.capacity ?? 0), 0)
    const avgLoad = totalCapacity ? Math.round((ticketsSold / totalCapacity) * 100) : null

    const revenueFromSalesCurrent = salesCurrent.reduce((acc, item) => acc + item.amount, 0)
    const revenueFromSalesPrev = salesPrev.reduce((acc, item) => acc + item.amount, 0)
    const revenueFromSessionsCurrent = sessionsCurrent.reduce(
      (acc, item) => acc + (item.sold ?? 0) * (item.basePrice ?? 0),
      0,
    )
    const revenueFromSessionsPrev = sessionsPrev.reduce(
      (acc, item) => acc + (item.sold ?? 0) * (item.basePrice ?? 0),
      0,
    )

    const hasSalesData = sales.length > 0
    const revenue = hasSalesData ? revenueFromSalesCurrent : revenueFromSessionsCurrent
    const revenuePrev = hasSalesData ? revenueFromSalesPrev : revenueFromSessionsPrev
    const hasRevenue = hasSalesData ? salesCurrent.length > 0 : sessionsCurrent.length > 0
    const revenueDelta = revenuePrev ? revenue - revenuePrev : null

    const ticketsPrev = sessionsPrev.reduce((acc, item) => acc + (item.sold ?? 0), 0)
    const capacityPrev = sessionsPrev.reduce((acc, item) => acc + (item.capacity ?? 0), 0)
    const avgLoadPrev = capacityPrev ? Math.round((ticketsPrev / capacityPrev) * 100) : null
    const loadDelta = avgLoadPrev !== null && avgLoad !== null ? avgLoad - avgLoadPrev : null

    const eventIdsWithSessions = new Set(sessionsCurrent.map((s) => s.eventId))
    const eventIdsWithSessionsPrev = new Set(sessionsPrev.map((s) => s.eventId))
    const activeEvents = eventIdsWithSessions.size
    const activePrev = eventIdsWithSessionsPrev.size
    const activeShare = events.length ? Math.round((activeEvents / events.length) * 100) : null
    const activeSharePrev = events.length ? Math.round((activePrev / events.length) * 100) : null
    const activeTrendDown = activeSharePrev && activeShare !== null && activeShare < activeSharePrev

    const statusCounts = contracts.reduce(
      (acc, contract) => {
        acc[contract.status] = (acc[contract.status] ?? 0) + 1
        return acc
      },
      {} as Record<string, number>,
    )
    const totalContracts = contracts.length
    const activeContracts = statusCounts["signed"] ?? 0
    const pendingContracts = statusCounts["pending"] ?? 0
    const agentContracts = contracts.filter((contract) => contract.type === "Договор с агентом").length
    const contractSummary =
      totalContracts === 0
        ? "Нет данных"
        : `Подписаны: ${activeContracts} · Ожидают: ${pendingContracts} · Черновики: ${
            statusCounts["draft"] ?? 0
          } · Архив: ${statusCounts["archived"] ?? 0}`

    const highlightMetrics = [
      {
        label: "Суммарная выручка",
        value: hasRevenue ? currencyFormatter.format(revenue) : "Нет данных",
        deltaLabel:
          hasRevenue && revenueDelta !== null
            ? `${revenueDelta >= 0 ? "+" : ""}${currencyFormatter
                .format(revenueDelta)
                .replace("UZS", "")
                .trim()} к предыдущему периоду`
            : undefined,
        trend: hasRevenue && revenueDelta !== null ? (revenueDelta >= 0 ? ("up" as const) : ("down" as const)) : "neutral",
      },
      {
        label: "Средняя загрузка залов",
        value: avgLoad !== null ? `${avgLoad}%` : "Нет данных",
        deltaLabel: loadDelta !== null ? `${loadDelta >= 0 ? "+" : ""}${loadDelta}% к предыдущему периоду` : undefined,
        trend: loadDelta !== null ? (loadDelta >= 0 ? ("up" as const) : ("down" as const)) : "neutral",
      },
      {
        label: "Активность мероприятий",
        value: activeShare !== null ? `${activeEvents} / ${events.length}` : "Нет данных",
        deltaLabel: activeTrendDown ? "нужен рост" : activeShare !== null ? "стабильно" : undefined,
        trend: activeTrendDown ? ("down" as const) : ("neutral" as const),
      },
      {
        label: "Статус договоров",
        value: contractSummary,
        deltaLabel: pendingContracts > 0 && totalContracts > 0 ? `${pendingContracts} ждут подписи` : undefined,
        trend: pendingContracts > 0 ? ("down" as const) : ("neutral" as const),
      },
    ]

    const hasSessionsCurrent = sessionsCurrent.length > 0
    const secondaryMetrics = [
      { label: "Мероприятий за период", value: events.length },
      { label: "Сеансов за период", value: hasSessionsCurrent ? sessionsCurrent.length : "Нет данных" },
      { label: "Продано билетов", value: hasSessionsCurrent ? ticketsSold.toLocaleString("ru-RU") : "Нет данных" },
      { label: "Залов", value: halls.length },
      { label: "Агентских договоров", value: totalContracts > 0 ? agentContracts : "Нет данных" },
      { label: "Сеансов на следующей неделе", value: "Нет данных" },
    ]

    const comparisonLabel =
      periodType === "range"
        ? `Сравнивается с ${prevFrom.toLocaleDateString("ru-RU")} — ${prevTo.toLocaleDateString("ru-RU")}`
        : periodType === "month"
          ? "Сравнение с прошлым месяцем"
          : "Сравнение с прошлой неделей"

    return { highlights: highlightMetrics, secondary: secondaryMetrics, comparisonLabel }
  }, [periodType, range.from, range.to, sessions, contracts, events.length, halls.length, referenceDate, sales])

  return (
    <Card>
      <CardHeader>
        <SectionHeader
          title="Ключевые показатели площадки"
          subtitle="Операционная сводка по выбранному периоду"
          action={
            <div className="flex items-center gap-2">
              <Select value={periodType} onValueChange={(value) => setPeriodType(value as PeriodType)}>
                <SelectTrigger className="w-[180px] rounded-2xl border bg-white">
                  <SelectValue placeholder="Период" />
                </SelectTrigger>
                <SelectContent>
                  {periodOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {periodType === "range" && (
                <div className="flex items-center gap-2">
                  <Input
                    type="date"
                    value={range.from}
                    onChange={(e) => setRange((prev) => ({ ...prev, from: e.target.value }))}
                    className="h-10 rounded-2xl"
                  />
                  <span className="text-muted-foreground text-sm">—</span>
                  <Input
                    type="date"
                    value={range.to}
                    onChange={(e) => setRange((prev) => ({ ...prev, to: e.target.value }))}
                    className="h-10 rounded-2xl"
                  />
                </div>
              )}
            </div>
          }
        />
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {highlights.map((metric) => (
            <StatCard
              key={metric.label}
              label={metric.label}
              value={metric.value}
              trendDirection={metric.trend}
              trendLabel={metric.deltaLabel}
            />
          ))}
        </div>
        <div className="rounded-2xl border bg-muted/20 p-3 text-xs text-muted-foreground">
          <p className="font-semibold text-foreground">С чем сравнивается</p>
          <p>{comparisonLabel}</p>
          <p>Для произвольного диапазона сравнение идет с предыдущим интервалом такой же длины.</p>
        </div>
      </CardContent>
    </Card>
  )
}


