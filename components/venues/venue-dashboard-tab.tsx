"use client"

import { useMemo, useState } from "react"
import { AlertTriangle, ArrowDownRight, ArrowUpRight, Minus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { VenueOverviewDashboard } from "@/components/venues/venue-overview-dashboard"
import { ContractListItem } from "@/components/contracts/types"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { EventStatus, VenueEvent, VenueHall, VenueSession } from "@/components/venues/venue-data"

type Trend = "up" | "down" | "neutral"

const statusVariantMap: Record<EventStatus, string> = {
  Черновик: "bg-zinc-100 text-zinc-900 border-zinc-200",
  Запланировано: "bg-sky-100 text-sky-900 border-sky-200",
  "В продаже": "bg-emerald-100 text-emerald-900 border-emerald-200",
  Завершено: "bg-violet-100 text-violet-900 border-violet-200",
  Отменено: "bg-rose-100 text-rose-900 border-rose-200",
}

const deltaTone: Record<
  Trend,
  { wrapper: string; icon: typeof ArrowUpRight | typeof ArrowDownRight | typeof Minus }
> = {
  up: { wrapper: "text-emerald-600", icon: ArrowUpRight },
  down: { wrapper: "text-red-600", icon: ArrowDownRight },
  neutral: { wrapper: "text-slate-500", icon: Minus },
}

const currencyFormatter = new Intl.NumberFormat("ru-RU", {
  style: "currency",
  currency: "UZS",
  maximumFractionDigits: 0,
})

type Sale = { date: string; amount: number }

interface VenueDashboardTabProps {
  events: VenueEvent[]
  sessions: VenueSession[]
  halls: VenueHall[]
  contracts: ContractListItem[]
  sales?: Sale[]
}

export function VenueDashboardTab({ events, sessions, halls, contracts, sales = [] }: VenueDashboardTabProps) {
  const [statusFilter, setStatusFilter] = useState<"Все" | EventStatus>("Все")
  const [loadSort, setLoadSort] = useState<"desc" | "asc">("desc")
  const [expandedEvents, setExpandedEvents] = useState<Set<string>>(new Set())

  const totals = useMemo(() => {
    const ticketsSold = sessions.reduce((acc, session) => acc + (session.sold ?? 0), 0)
    const totalCapacity = sessions.reduce((acc, session) => acc + (session.capacity ?? 0), 0)
    const revenue = sessions.reduce((acc, session) => acc + (session.sold ?? 0) * (session.basePrice ?? 0), 0)
    const avgLoad = totalCapacity ? Math.round((ticketsSold / totalCapacity) * 100) : 0
    const sellingEvents = events.filter((event) => event.status === "В продаже").length
    const plannedEvents = events.filter((event) => event.status === "Запланировано").length
    const activeContracts = contracts.filter((contract) => contract.status !== "archived").length
    const agentContracts = contracts.filter((contract) => contract.type === "Договор с агентом").length
    const latestSessionDate = sessions.reduce<Date | null>((latest, session) => {
      const current = new Date(session.date)
      if (!latest || current > latest) return current
      return latest
    }, null)

    return {
      ticketsSold,
      totalCapacity,
      revenue,
      avgLoad,
      sellingEvents,
      plannedEvents,
      activeContracts,
      agentContracts,
      hallsCount: halls.length,
      latestSessionDate,
    }
  }, [events, sessions, halls, contracts])

  const kpis = useMemo(() => {
    return [
      {
        label: "Выручка за период",
        value: currencyFormatter.format(totals.revenue),
        delta: "+12% к прошлому месяцу",
        trend: "up" as Trend,
      },
      {
        label: "Продано билетов",
        value: totals.ticketsSold.toLocaleString("ru-RU"),
        delta: "+8% к плану",
        trend: "up" as Trend,
      },
      {
        label: "Средняя загрузка залов",
        value: `${totals.avgLoad}%`,
        delta: totals.avgLoad >= 80 ? "Цель достигнута" : "Ниже цели",
        trend: totals.avgLoad >= 80 ? ("up" as Trend) : ("down" as Trend),
      },
      {
        label: "Мероприятий в продаже",
        value: totals.sellingEvents.toString(),
        delta: totals.plannedEvents > 0 ? "+ подготовка" : "нет новых",
        trend: totals.sellingEvents > 0 ? ("neutral" as Trend) : ("down" as Trend),
      },
      {
        label: "Активных договоров",
        value: totals.activeContracts.toString(),
        delta: totals.activeContracts > 0 ? "в работе" : "нет активных",
        trend: totals.activeContracts > 0 ? ("neutral" as Trend) : ("down" as Trend),
      },
      {
        label: "Агентских договоров",
        value: totals.agentContracts.toString(),
        delta: totals.agentContracts > 0 ? "канал активен" : "подключите агентства",
        trend: totals.agentContracts > 0 ? ("neutral" as Trend) : ("down" as Trend),
      },
      {
        label: "Залов в управлении",
        value: totals.hallsCount.toString(),
        delta: "готовы к брони",
        trend: "neutral" as Trend,
      },
    ]
  }, [totals])

  const eventInsights = useMemo(() => {
    const eventDetails = events.map((event) => {
      const eventSessions = sessions.filter((session) => session.eventId === event.id)
      const capacity = eventSessions.reduce((acc, session) => acc + session.capacity, 0)
      const sold = eventSessions.reduce((acc, session) => acc + session.sold, 0)
      const load = capacity ? Math.round((sold / capacity) * 100) : 0
      const revenue = eventSessions.reduce((acc, session) => acc + session.sold * (session.basePrice ?? 0), 0)

      return {
        id: event.id,
        name: event.name,
        status: event.status,
        sessionCount: eventSessions.length,
        capacity,
        sold,
        load,
        revenue,
      }
    })

    const totalEvents = eventDetails.length
    const averageEventLoad =
      totalEvents > 0
        ? Math.round(
            eventDetails.reduce((acc, event) => acc + event.load, 0) / totalEvents
          )
        : 0

    const topEvents = [...eventDetails]
      .sort((a, b) => b.load - a.load || b.revenue - a.revenue)
      .slice(0, 6)

    const latestSold = eventDetails.reduce<Date | null>((latest, detail) => {
      const eventSessions = sessions.filter((session) => session.eventId === detail.id)
      const latestSessionDate = eventSessions.reduce<Date | null>((sessionLatest, session) => {
        const current = new Date(session.date)
        if (!sessionLatest || current > sessionLatest) return current
        return sessionLatest
      }, null)
      if (!latest || (latestSessionDate && latestSessionDate > latest)) {
        return latestSessionDate
      }
      return latest
    }, null)

    const daysSinceLastActivity = latestSold
      ? Math.round((Date.now() - latestSold.getTime()) / (1000 * 60 * 60 * 24))
      : Infinity

    return { totalEvents, averageEventLoad, topEvents, daysSinceLastActivity }
  }, [events, sessions])

  const salesBreakdown = useMemo(() => {
    const totalRevenue = totals.revenue || 1
    const totalTickets = totals.ticketsSold || 1

    const selfShare = 0.62
    const agentShare = 0.38

    const selfOnlineShare = 0.7
    const selfOfflineShare = 0.3
    const agentOnlineShare = 0.4
    const agentOfflineShare = 0.6

    const selfRevenue = Math.round(totalRevenue * selfShare)
    const agentRevenue = Math.round(totalRevenue * agentShare)
    const selfTickets = Math.round(totalTickets * selfShare)
    const agentTickets = Math.round(totalTickets * agentShare)

    const build = (label: string, revenue: number, tickets: number, onlineShare: number, offlineShare: number) => ({
      label,
      online: {
        tickets: Math.max(1, Math.round(tickets * onlineShare)),
        revenue: Math.max(1, Math.round(revenue * onlineShare)),
      },
      offline: {
        tickets: Math.max(1, Math.round(tickets * offlineShare)),
        revenue: Math.max(1, Math.round(revenue * offlineShare)),
      },
      totalTickets: tickets,
      totalRevenue: revenue,
      share: Math.round((revenue / totalRevenue) * 100),
    })

    return {
      cards: [
        build("Самостоятельные продажи площадки", selfRevenue, selfTickets, selfOnlineShare, selfOfflineShare),
        build("Продажи через агентов и юрлица", agentRevenue, agentTickets, agentOnlineShare, agentOfflineShare),
      ],
      totalRevenue,
    }
  }, [totals.revenue, totals.ticketsSold])

  const risks = useMemo(() => {
    const list: Array<{
      id: string
      title: string
      description: string
      recommendation: string
      severity: "high" | "medium"
    }> = []

    if (totals.avgLoad < 50) {
      list.push({
        id: "risk-load",
        title: "Низкая загрузка залов",
        description: `Средняя загрузка за период ${totals.avgLoad}% при цели 60%`,
        recommendation: "Согласовать промо-акцию или спецтарифы",
        severity: "high",
      })
    }

    if (eventInsights.daysSinceLastActivity > 30) {
      list.push({
        id: "risk-sales",
        title: "Давно не было продаж",
        description: `Последняя продажа билета ${eventInsights.daysSinceLastActivity} дней назад`,
        recommendation: "Инициировать проверку активности площадки",
        severity: "medium",
      })
    }

    if (totals.agentContracts === 0) {
      list.push({
        id: "risk-agents",
        title: "Нет агентских договоров",
        description: "Нет подключенных партнёров-агентов для продаж",
        recommendation: "Подключить 1-2 агентства для расширения каналов",
        severity: "medium",
      })
    }

    return list
  }, [totals, eventInsights.daysSinceLastActivity])

  const sessionRows = useMemo(() => {
    const rows = sessions
      .map((session) => {
        const event = events.find((e) => e.id === session.eventId)
        const load = session.capacity ? Math.round((session.sold / session.capacity) * 100) : 0
        return event
          ? {
              id: session.id,
              eventId: event.id,
              eventName: event.name,
              eventStatus: event.status,
              date: session.date,
              time: session.time,
              capacity: session.capacity,
              sold: session.sold,
              load,
            }
          : null
      })
      .filter(Boolean) as Array<{
        id: string
        eventId: string
        eventName: string
        eventStatus: EventStatus
        date: string
        time: string
        capacity: number
        sold: number
        load: number
      }>

    const filtered = statusFilter === "Все" ? rows : rows.filter((row) => row.eventStatus === statusFilter)
    const sorted = [...filtered].sort((a, b) => (loadSort === "desc" ? b.load - a.load : a.load - b.load))
    return sorted
  }, [events, sessions, statusFilter, loadSort])

  const topRows = useMemo(() => sessionRows.slice(0, 10), [sessionRows])

  const displayRows = useMemo(() => {
    const rows = [...topRows]
    sessionRows.forEach((row) => {
      if (expandedEvents.has(row.eventId) && !rows.find((r) => r.id === row.id)) {
        rows.push(row)
      }
    })
    return rows
  }, [topRows, sessionRows, expandedEvents])

  const loadTone = (value: number) => {
    if (value > 70) return "text-emerald-600"
    if (value >= 30) return "text-amber-600"
    return "text-rose-600"
  }

  const formatSession = (date: string, time: string) =>
    new Intl.DateTimeFormat("ru-RU", { day: "2-digit", month: "short" }).format(new Date(date)) +
    `, ${time}`

  return (
    <div className="space-y-6">
      <VenueOverviewDashboard events={events} sessions={sessions} halls={halls} contracts={contracts} sales={sales} />
      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <CardTitle>Мероприятия и загрузка</CardTitle>
            <p className="text-sm text-muted-foreground">ТОП мероприятий по уровню загрузки.</p>
          </div>
          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
            <span className="rounded-2xl border bg-white/80 px-3 py-1">
              Всего мероприятий: <span className="font-semibold text-foreground">{eventInsights.totalEvents}</span>
            </span>
            <span className="rounded-2xl border bg-white/80 px-3 py-1">
              Средняя загрузка: <span className="font-semibold text-foreground">{eventInsights.averageEventLoad}%</span>
            </span>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <Table className="table-fixed">
            <TableHeader>
              <TableRow>
                <TableHead>Мероприятие</TableHead>
                <TableHead>Статус</TableHead>
                <TableHead>Сеансов</TableHead>
                <TableHead>Билетов всего</TableHead>
                <TableHead>Продано</TableHead>
                <TableHead>Загрузка</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {eventInsights.topEvents.map((event) => (
                <TableRow key={event.id}>
                  <TableCell className="font-medium">{event.name}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={`rounded-full border px-3 py-1 text-xs font-medium ${statusVariantMap[event.status]}`}>
                      {event.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{event.sessionCount}</TableCell>
                  <TableCell>{event.capacity.toLocaleString("ru-RU")}</TableCell>
                  <TableCell>{event.sold.toLocaleString("ru-RU")}</TableCell>
                  <TableCell>
                    <span className="font-semibold text-foreground">{event.load}%</span>
                  </TableCell>
                </TableRow>
              ))}
              {eventInsights.topEvents.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="py-10 text-center text-sm text-muted-foreground">
                    Данные по мероприятиям отсутствуют.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader className="flex flex-col gap-1 md:flex-row md:items-center md:justify-between">
          <CardTitle>Каналы продаж</CardTitle>
          <p className="text-sm text-muted-foreground">Период: выбранный период</p>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            {salesBreakdown.cards.map((card) => {
              const isLeader =
                card.totalRevenue ===
                Math.max(...salesBreakdown.cards.map((c) => c.totalRevenue))
              return (
                <SalesChannelCard key={card.label} card={card} isLeader={isLeader} />
              )
            })}
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader>
          <CardTitle>Риски и внимание фонда</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {risks.length === 0 ? (
            <div className="flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-emerald-700">
              <div>
                <p className="font-semibold">Критических рисков не обнаружено</p>
                <p className="text-sm text-emerald-800">Площадка работает в штатном режиме.</p>
              </div>
            </div>
          ) : (
            risks.map((risk) => <RiskCard key={risk.id} risk={risk} />)
          )}
        </CardContent>
      </Card>

      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <CardTitle>Сеансы и загрузка</CardTitle>
            <p className="text-sm text-muted-foreground">ТОП-10 сеансов по загрузке с фильтром по статусу мероприятия.</p>
          </div>
          <div className="flex items-center gap-3">
            <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v as "Все" | EventStatus)}>
              <SelectTrigger className="w-[200px] rounded-2xl">
                <SelectValue placeholder="Статус мероприятия" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Все">Все статусы</SelectItem>
                <SelectItem value="Черновик">Черновик</SelectItem>
                <SelectItem value="Запланировано">Запланировано</SelectItem>
                <SelectItem value="В продаже">В продаже</SelectItem>
                <SelectItem value="Завершено">Завершено</SelectItem>
                <SelectItem value="Отменено">Отменено</SelectItem>
              </SelectContent>
            </Select>
            <Button
              variant="outline"
              size="sm"
              className="rounded-2xl"
              onClick={() => setLoadSort((prev) => (prev === "desc" ? "asc" : "desc"))}
            >
              Сортировка по загрузке {loadSort === "desc" ? "↓" : "↑"}
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <Table className="table-fixed">
            <TableHeader>
              <TableRow>
                <TableHead>Мероприятие</TableHead>
                <TableHead>Сеанс</TableHead>
                <TableHead>Мест всего</TableHead>
                <TableHead>Продано</TableHead>
                <TableHead>Загрузка</TableHead>
                <TableHead>Статус</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {displayRows.map((row) => (
                <TableRow key={row.id}>
                  <TableCell className="font-medium">
                    <button
                      className="text-left text-primary hover:underline"
                      onClick={() => {
                        setExpandedEvents((prev) => {
                          const next = new Set(prev)
                          next.has(row.eventId) ? next.delete(row.eventId) : next.add(row.eventId)
                          return next
                        })
                      }}
                    >
                      {row.eventName}
                    </button>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">{formatSession(row.date, row.time)}</TableCell>
                  <TableCell>{row.capacity}</TableCell>
                  <TableCell>{row.sold}</TableCell>
                  <TableCell className={`font-semibold ${loadTone(row.load)}`}>{row.load}%</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={`rounded-full border px-3 py-1 text-xs font-medium ${statusVariantMap[row.eventStatus]}`}>
                      {row.eventStatus}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
              {displayRows.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="py-10 text-center text-sm text-muted-foreground">
                    Сеансы не найдены.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

type SalesCard = {
  label: string
  online: { tickets: number; revenue: number }
  offline: { tickets: number; revenue: number }
  totalTickets: number
  totalRevenue: number
  share: number
}

function SalesChannelCard({ card, isLeader }: { card: SalesCard; isLeader: boolean }) {
  const badgeClass = isLeader ? "bg-primary/10 text-primary border-primary/30" : "bg-muted/40 text-muted-foreground"
  return (
    <div className="rounded-2xl border bg-white/90 p-4 shadow-mac-soft">
      <p className="text-sm font-semibold text-foreground">{card.label}</p>
      <div className="mt-3 grid gap-3 rounded-2xl bg-muted/20 p-3 text-sm text-muted-foreground">
        <ChannelRow label="Онлайн" tickets={card.online.tickets} revenue={card.online.revenue} />
        <ChannelRow label="Оффлайн кассы" tickets={card.offline.tickets} revenue={card.offline.revenue} />
      </div>
      <div className="mt-3 flex items-center justify-between text-sm text-muted-foreground">
        <span>
          Всего: {card.totalTickets.toLocaleString("ru-RU")} бил. · {currencyFormatter.format(card.totalRevenue)}
        </span>
        <Badge variant="outline" className={`rounded-full px-3 py-1 text-xs font-semibold ${badgeClass}`}>
          {card.share}% от общей выручки
        </Badge>
      </div>
    </div>
  )
}

function ChannelRow({ label, tickets, revenue }: { label: string; tickets: number; revenue: number }) {
  return (
    <div className="flex items-center justify-between">
      <span className="font-medium text-foreground">{label}</span>
      <div className="text-right">
        <p className="font-semibold text-foreground">{tickets.toLocaleString("ru-RU")} бил.</p>
        <p className="text-xs text-muted-foreground">Выручка {currencyFormatter.format(revenue)}</p>
      </div>
    </div>
  )
}

type Risk = {
  id: string
  title: string
  description: string
  recommendation: string
  severity: "high" | "medium"
}

function RiskCard({ risk }: { risk: Risk }) {
  const color =
    risk.severity === "high" ? "border-rose-200 bg-rose-50/70 text-rose-700" : "border-amber-200 bg-amber-50/80 text-amber-700"
  const badge =
    risk.severity === "high"
      ? "bg-rose-100 text-rose-800 border-rose-200"
      : "bg-amber-100 text-amber-800 border-amber-200"

  return (
    <div
      role="button"
      tabIndex={0}
      className={`space-y-2 rounded-2xl border p-4 shadow-sm transition hover:bg-white ${color}`}
    >
      <div className="flex items-center gap-2">
        <AlertTriangle className="h-4 w-4" />
        <Badge variant="outline" className={`rounded-full px-3 py-1 text-xs font-semibold ${badge}`}>
          {risk.severity === "high" ? "Высокий риск" : "Средний риск"}
        </Badge>
      </div>
      <div>
        <p className="font-semibold text-foreground">{risk.title}</p>
        <p className="text-sm text-muted-foreground">{risk.description}</p>
      </div>
      <p className="text-xs text-muted-foreground">
        Рекомендация фонда: <span className="text-foreground">{risk.recommendation}</span>
      </p>
    </div>
  )
}


