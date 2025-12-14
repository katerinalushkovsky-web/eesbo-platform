"use client"

import { useMemo, useState } from "react"
import {
  AlertTriangle,
  Banknote,
  Download,
  FileText,
  PieChart,
  Receipt,
  ShieldCheck,
  Wallet,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"
import {
  eventFinanceModels,
  financeDocumentsMock,
  FinanceDocument,
  paymentsMock,
  Payment,
  rentalContractsMock,
  RentalContract,
  ticketCategoryStats,
  ticketStatsMock,
  TicketStats,
} from "@/components/venues/venue-finance-data"

interface VenueFinanceTabProps {
  ticketStats?: TicketStats[]
  payments?: Payment[]
  rentals?: RentalContract[]
  documents?: FinanceDocument[]
}

const numberFormatter = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 0 })
const formatCurrency = (value: number) => `${numberFormatter.format(value)} сум`

const paymentStatusMap: Record<Payment["status"], string> = {
  completed: "bg-emerald-50 text-emerald-700 border-emerald-100",
  processing: "bg-amber-50 text-amber-700 border-amber-100",
  failed: "bg-rose-50 text-rose-700 border-rose-100",
}

const rentalStatusMap: Record<RentalContract["status"], string> = {
  paid: "bg-emerald-50 text-emerald-700 border-emerald-100",
  pending: "bg-amber-50 text-amber-700 border-amber-100",
  overdue: "bg-rose-50 text-rose-700 border-rose-100",
}

const documentStatusMap: Record<FinanceDocument["status"], string> = {
  draft: "bg-slate-100 text-slate-600 border-slate-200",
  awaiting_signature: "bg-amber-50 text-amber-700 border-amber-100",
  signed: "bg-sky-50 text-sky-700 border-sky-100",
  paid: "bg-emerald-50 text-emerald-700 border-emerald-100",
  overdue: "bg-rose-50 text-rose-700 border-rose-100",
}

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
        <CardTitle className="text-sm font-medium text-muted-foreground">{label}</CardTitle>
      </CardHeader>
      <CardContent className="pb-4">
        <div className="text-2xl font-semibold">{value}</div>
        {trendLabel && <div className={cn("mt-1 text-xs", trendColor)}>{trendLabel}</div>}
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
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 className="text-xl font-semibold">{title}</h2>
        {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
      </div>
      {action && <div className="flex items-center gap-2">{action}</div>}
    </div>
  )
}

export function VenueFinanceTab({
  ticketStats = ticketStatsMock,
  payments = paymentsMock,
  rentals = rentalContractsMock,
  documents = financeDocumentsMock,
}: VenueFinanceTabProps) {
  const [period, setPeriod] = useState("Этот месяц")
  const [ticketEventFilter, setTicketEventFilter] = useState<string>("all")
  const [ticketModelFilter, setTicketModelFilter] = useState<string>("all")
  const [ticketRevenueFilter, setTicketRevenueFilter] = useState<string>("all")
  const [incomingSourceFilter, setIncomingSourceFilter] = useState<string>("all")
  const [incomingStatusFilter, setIncomingStatusFilter] = useState<string>("all")
  const [outgoingStatusFilter, setOutgoingStatusFilter] = useState<string>("all")
  const [docTypeFilter, setDocTypeFilter] = useState<string>("all")
  const [docStatusFilter, setDocStatusFilter] = useState<string>("all")
  const [selectedDocument, setSelectedDocument] = useState<FinanceDocument | null>(null)

  const financeMap = useMemo(() => {
    return eventFinanceModels.reduce<Record<string, typeof eventFinanceModels[number]>>((acc, item) => {
      acc[item.eventId] = item
      return acc
    }, {})
  }, [])

  const totals = useMemo(() => {
    const incoming = payments.filter((payment) => payment.type === "incoming")
    const outgoing = payments.filter((payment) => payment.type === "outgoing")
    const sum = (collection: Payment[], predicate?: (payment: Payment) => boolean) =>
      collection
        .filter((payment) => (predicate ? predicate(payment) : true))
        .reduce((acc, payment) => acc + payment.amount, 0)

    const totalRevenue = sum(incoming)
    const ticketRevenue = sum(incoming, (p) => p.source === "tickets")
    const rentalRevenue = sum(incoming, (p) => p.source === "rental")
    const agentRevenue = sum(incoming, (p) => p.source === "agent")
    const outgoingTotal = sum(outgoing)

    return {
      totalRevenue,
      ticketRevenue,
      rentalRevenue,
      agentRevenue,
      outgoingTotal,
      grossMargin: ticketRevenue + rentalRevenue + agentRevenue - outgoingTotal,
    }
  }, [payments])

  const channelShares = useMemo(() => {
    const total = totals.ticketRevenue + totals.rentalRevenue + totals.agentRevenue
    if (total === 0) return []
    return [
      { label: "Билеты", amount: totals.ticketRevenue },
      { label: "Аренда", amount: totals.rentalRevenue },
      { label: "Агенты", amount: totals.agentRevenue },
    ].map((item) => ({
      ...item,
      percent: Math.round((item.amount / total) * 100),
    }))
  }, [totals])

  const flagStats = useMemo(() => {
    const overdueDocs = documents.filter((doc) => doc.status === "overdue").length
    const pendingPayouts = payments.filter((p) => p.type === "outgoing" && p.status !== "completed").length
    const lowPerformingEvents = ticketStats.filter((stat) => stat.revenueTickets < 400_000_000).length
    const overdueRentals = rentals.filter((rental) => rental.status === "overdue").length
    return { overdueDocs, pendingPayouts, lowPerformingEvents, overdueRentals }
  }, [documents, payments, ticketStats, rentals])

  const ticketSummary = useMemo(() => {
    return ticketStats.reduce(
      (acc, stat) => {
        acc.totalTickets += stat.totalTickets
        acc.sold += stat.soldOnline + stat.soldOffline + stat.soldAgents
        acc.gifted += stat.gifted
        acc.refunded += stat.refunded
        acc.unsold += stat.unused
        acc.revenue += stat.revenueTickets
        return acc
      },
      { totalTickets: 0, sold: 0, gifted: 0, refunded: 0, unsold: 0, revenue: 0 }
    )
  }, [ticketStats])

  const filteredTicketStats = useMemo(() => {
    return ticketStats.filter((stat) => {
      const finance = financeMap[stat.eventId]
      const matchesEvent = ticketEventFilter === "all" || stat.eventId === ticketEventFilter
      const matchesModel = ticketModelFilter === "all" || finance?.monetizationModel === ticketModelFilter
      const matchesRevenue =
        ticketRevenueFilter === "all" ||
        (ticketRevenueFilter === "lt500" && stat.revenueTickets < 500_000_000) ||
        (ticketRevenueFilter === "lt800" && stat.revenueTickets < 800_000_000)
      return matchesEvent && matchesModel && matchesRevenue
    })
  }, [ticketStats, financeMap, ticketEventFilter, ticketModelFilter, ticketRevenueFilter])

  const incomingPayments = useMemo(() => {
    return payments.filter(
      (payment) =>
        payment.type === "incoming" &&
        (incomingSourceFilter === "all" || payment.source === incomingSourceFilter) &&
        (incomingStatusFilter === "all" || payment.status === incomingStatusFilter)
    )
  }, [payments, incomingSourceFilter, incomingStatusFilter])

  const outgoingPayments = useMemo(() => {
    return payments.filter(
      (payment) =>
        payment.type === "outgoing" && (outgoingStatusFilter === "all" || payment.status === outgoingStatusFilter)
    )
  }, [payments, outgoingStatusFilter])

  const filteredDocuments = useMemo(() => {
    return documents.filter(
      (doc) =>
        (docTypeFilter === "all" || doc.type === docTypeFilter) &&
        (docStatusFilter === "all" || doc.status === docStatusFilter)
    )
  }, [documents, docTypeFilter, docStatusFilter])

  const rentalSummary = useMemo(() => {
    const total = rentals.length
    const totalAmount = rentals.reduce((acc, rental) => acc + rental.amount, 0)
    const paid = rentals.filter((rental) => rental.status === "paid")
    const pending = rentals.filter((rental) => rental.status === "pending")
    const overdue = rentals.filter((rental) => rental.status === "overdue")
    return {
      total,
      totalAmount,
      paidAmount: paid.reduce((acc, rental) => acc + rental.amount, 0),
      pendingAmount: pending.reduce((acc, rental) => acc + rental.amount, 0),
      overdueAmount: overdue.reduce((acc, rental) => acc + rental.amount, 0),
    }
  }, [rentals])

  const analyticsByEvent = useMemo(() => {
    return ticketStats.map((stat) => {
      const finance = financeMap[stat.eventId]
      const payouts = payments
        .filter((payment) => payment.type === "outgoing" && payment.eventId === stat.eventId)
        .reduce((acc, payment) => acc + payment.amount, 0)
      const rental = rentals.find((rental) => rental.eventId === stat.eventId)?.amount ?? 0
      const revenue = stat.revenueTickets
      const margin = revenue + rental - payouts
      return {
        eventId: stat.eventId,
        title: finance?.title ?? stat.eventId,
        ticketRevenue: revenue,
        rentalIncome: rental,
        payouts,
        grossProfit: margin,
      }
    })
  }, [ticketStats, financeMap, payments, rentals])

  const renderDashboard = () => (
    <div className="space-y-6">
      <div className="rounded-3xl border bg-white p-5 shadow-mac-soft">
        <SectionHeader
          title="Финансовый дашборд"
          subtitle="Сводная картина по всем денежным потокам площадки"
          action={
            <Select value={period} onValueChange={setPeriod}>
              <SelectTrigger className="w-[200px] rounded-2xl border bg-white">
                <SelectValue placeholder="Период" />
              </SelectTrigger>
              <SelectContent>
                {["Этот месяц", "Квартал", "Год"].map((option) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          }
        />
      </div>

      <Card className="shadow-mac-soft">
        <CardHeader>
          <SectionHeader title="KPI финансов" subtitle="Автоматически обновляется каждое утро" />
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            <StatCard
              label="Общая выручка за период"
              value={formatCurrency(totals.totalRevenue)}
              trendDirection="up"
              trendLabel="+9% к прошлому месяцу"
            />
            <StatCard
              label="Выручка от билетов"
              value={formatCurrency(totals.ticketRevenue)}
              trendDirection="up"
              trendLabel="+6% к плану"
            />
            <StatCard
              label="Доход от аренды"
              value={formatCurrency(totals.rentalRevenue)}
              trendDirection="up"
              trendLabel="+12% QoQ"
            />
            <StatCard
              label="Агентские продажи"
              value={formatCurrency(totals.agentRevenue)}
              trendDirection="down"
              trendLabel="-3% к прошлому месяцу"
            />
            <StatCard
              label="Выплаты партнёрам"
              value={formatCurrency(totals.outgoingTotal)}
              trendDirection="down"
              trendLabel="+4% к прошлому месяцу"
            />
            <StatCard
              label="Маржа (черновая)"
              value={formatCurrency(totals.grossMargin)}
              trendDirection="up"
              trendLabel="+7% к плану"
            />
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="shadow-mac-soft">
          <CardHeader>
            <SectionHeader
              title="Финансовая картина"
              subtitle="Доли источников дохода за выбранный период"
              action={<PieChart className="h-5 w-5 text-primary" />}
            />
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex h-3 w-full overflow-hidden rounded-full bg-muted">
              {channelShares.map((channel) => (
                <div
                  key={channel.label}
                  className={`h-full ${
                    channel.label === "Билеты"
                      ? "bg-primary/80"
                      : channel.label === "Аренда"
                        ? "bg-emerald-400/80"
                        : "bg-amber-400/80"
                  }`}
                  style={{ width: `${channel.percent}%` }}
                />
              ))}
            </div>
            <div className="space-y-2">
              {channelShares.map((channel) => (
                <div
                  key={channel.label}
                  className="flex items-center justify-between rounded-2xl border bg-white p-3 text-foreground"
                >
                  <div>
                    <p className="text-sm font-semibold">{channel.label}</p>
                    <p className="text-sm text-muted-foreground">{channel.percent}% от выручки</p>
                  </div>
                  <p className="text-lg font-semibold">{formatCurrency(channel.amount)}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-mac-soft">
          <CardHeader>
            <SectionHeader
              title="Быстрые флаги"
              subtitle="Фокус внимания финансовой команды"
              action={<ShieldCheck className="h-5 w-5 text-primary" />}
            />
          </CardHeader>
          <CardContent className="space-y-3">
            <FlagItem label="Просроченных счетов" value={flagStats.overdueDocs} tone={flagStats.overdueDocs ? "critical" : "success"} />
            <FlagItem label="Ожидающих выплат" value={flagStats.pendingPayouts} tone={flagStats.pendingPayouts ? "warning" : "success"} />
            <FlagItem
              label="Мероприятий с низкой выручкой"
              value={flagStats.lowPerformingEvents}
              tone={flagStats.lowPerformingEvents ? "warning" : "success"}
            />
            <FlagItem label="Аренд с просрочкой" value={flagStats.overdueRentals} tone={flagStats.overdueRentals ? "critical" : "success"} />
          </CardContent>
        </Card>
      </div>
    </div>
  )

  const renderTicketSales = () => (
    <div className="space-y-6">
      <Card className="shadow-mac-soft">
        <CardHeader>
          <SectionHeader title="Сводка по билетам" subtitle="Живые данные по билетной массе" />
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3 xl:grid-cols-6">
            <SummaryChip label="Всего билетов" value={ticketSummary.totalTickets.toLocaleString("ru-RU")} />
            <SummaryChip label="Продано" value={ticketSummary.sold.toLocaleString("ru-RU")} />
            <SummaryChip label="Подарено" value={ticketSummary.gifted.toLocaleString("ru-RU")} />
            <SummaryChip label="Возвраты" value={ticketSummary.refunded.toLocaleString("ru-RU")} />
            <SummaryChip label="Нереализовано" value={ticketSummary.unsold.toLocaleString("ru-RU")} />
            <SummaryChip label="Выручка от билетов" value={formatCurrency(ticketSummary.revenue)} />
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-mac-soft">
        <CardHeader className="space-y-4">
          <SectionHeader
            title="Продажи по мероприятиям"
            subtitle="Отслеживайте динамику каналов и модели монетизации"
          />
          <div className="grid gap-3 md:grid-cols-3">
            <Select value={ticketEventFilter} onValueChange={setTicketEventFilter}>
              <SelectTrigger className="rounded-2xl border bg-white">
                <SelectValue placeholder="Мероприятие" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Все мероприятия</SelectItem>
                {eventFinanceModels.map((event) => (
                  <SelectItem key={event.eventId} value={event.eventId}>
                    {event.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={ticketModelFilter} onValueChange={setTicketModelFilter}>
              <SelectTrigger className="rounded-2xl border bg-white">
                <SelectValue placeholder="Финансовая модель" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Все модели</SelectItem>
                <SelectItem value="revenue_share">Revenue Share</SelectItem>
                <SelectItem value="fixed_rent">Фикс / аренда</SelectItem>
                <SelectItem value="agent_block">Агентский блок</SelectItem>
              </SelectContent>
            </Select>
            <Select value={ticketRevenueFilter} onValueChange={setTicketRevenueFilter}>
              <SelectTrigger className="rounded-2xl border bg-white">
                <SelectValue placeholder="Порог выручки" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Все</SelectItem>
                <SelectItem value="lt800">Проблемные &lt; 800 млн</SelectItem>
                <SelectItem value="lt500">Высокий риск &lt; 500 млн</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <Table className="table-fixed">
            <TableHeader>
              <TableRow>
                <TableHead>Мероприятие</TableHead>
                <TableHead>Модель</TableHead>
                <TableHead>Всего</TableHead>
                <TableHead>Продано (онлайн / оффлайн / агенты)</TableHead>
                <TableHead>Подарено</TableHead>
                <TableHead>Нереализовано</TableHead>
                <TableHead>Возвраты</TableHead>
                <TableHead>Выручка</TableHead>
                <TableHead>Средний чек</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTicketStats.map((stat) => {
                const finance = financeMap[stat.eventId]
                const soldTotal = stat.soldOnline + stat.soldOffline + stat.soldAgents
                const avgCheck = soldTotal ? stat.revenueTickets / soldTotal : 0
                return (
                  <TableRow key={stat.eventId} className="cursor-pointer" onClick={() => console.log("open finance view", stat.eventId)}>
                    <TableCell className="font-semibold text-foreground">{finance?.title ?? stat.eventId}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{mapModelToLabel(finance?.monetizationModel)}</TableCell>
                    <TableCell>{stat.totalTickets.toLocaleString("ru-RU")}</TableCell>
                    <TableCell>
                      <div className="text-sm text-muted-foreground">
                        <span className="text-foreground">{stat.soldOnline.toLocaleString("ru-RU")}</span> /{" "}
                        {stat.soldOffline.toLocaleString("ru-RU")} / {stat.soldAgents.toLocaleString("ru-RU")}
                      </div>
                    </TableCell>
                    <TableCell>{stat.gifted.toLocaleString("ru-RU")}</TableCell>
                    <TableCell>{stat.unused.toLocaleString("ru-RU")}</TableCell>
                    <TableCell>{stat.refunded.toLocaleString("ru-RU")}</TableCell>
                    <TableCell className="font-semibold">{formatCurrency(stat.revenueTickets)}</TableCell>
                    <TableCell>{formatCurrency(Math.round(avgCheck))}</TableCell>
                  </TableRow>
                )
              })}
              {filteredTicketStats.length === 0 && (
                <TableRow>
                  <TableCell colSpan={9} className="py-8 text-center text-sm text-muted-foreground">
                    Нет данных по выбранным фильтрам.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )

  const renderRental = () => (
    <div className="space-y-6">
      <Card className="shadow-mac-soft">
        <CardHeader>
          <SectionHeader title="Итоги аренды и фиксированных договоров" subtitle="Статусы оплаты по всем контрактам" />
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            <SummaryChip label="Договоров аренды" value={rentalSummary.total.toString()} />
            <SummaryChip label="Сумма аренды" value={formatCurrency(rentalSummary.totalAmount)} />
            <SummaryChip label="Оплачено" value={formatCurrency(rentalSummary.paidAmount)} tone="success" />
            <SummaryChip label="Ожидает оплаты" value={formatCurrency(rentalSummary.pendingAmount)} tone="warning" />
            <SummaryChip label="Просрочено" value={formatCurrency(rentalSummary.overdueAmount)} tone="critical" />
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-mac-soft">
        <CardHeader>
          <SectionHeader title="Детализация договоров" subtitle="Отслеживание статуса каждой аренды" />
        </CardHeader>
        <CardContent>
          <Table className="table-fixed">
            <TableHeader>
              <TableRow>
                <TableHead>№</TableHead>
                <TableHead>Арендатор</TableHead>
                <TableHead>Зал</TableHead>
                <TableHead>Период</TableHead>
                <TableHead>Сумма</TableHead>
                <TableHead>Статус оплаты</TableHead>
                <TableHead>Мероприятие</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rentals.map((rental) => {
                const statusTone = rentalStatusMap[rental.status]
                const eventTitle = rental.eventId ? financeMap[rental.eventId]?.title : "—"
                return (
                  <TableRow key={rental.id}>
                    <TableCell className="font-semibold">{rental.id}</TableCell>
                    <TableCell>{rental.renterName}</TableCell>
                    <TableCell>{rental.hallName}</TableCell>
                    <TableCell>
                      <span className="text-sm text-muted-foreground">
                        {new Date(rental.period.from).toLocaleDateString("ru-RU")} — {new Date(rental.period.to).toLocaleDateString("ru-RU")}
                      </span>
                    </TableCell>
                    <TableCell className="font-semibold">{formatCurrency(rental.amount)}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={`rounded-full border px-3 py-1 text-xs font-medium ${statusTone}`}>
                        {mapRentalStatus(rental.status)}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{eventTitle}</TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )

  const renderPayments = () => (
    <div className="grid gap-4 md:grid-cols-2">
      <Card className="shadow-mac-soft">
        <CardHeader className="space-y-4">
          <SectionHeader
            title="Входящие платежи"
            subtitle="Контроль поступлений по всем каналам"
            action={<Wallet className="h-5 w-5 text-primary" />}
          />
          <div className="grid gap-3 md:grid-cols-2">
            <Select value={incomingSourceFilter} onValueChange={setIncomingSourceFilter}>
              <SelectTrigger className="rounded-2xl border bg-white">
                <SelectValue placeholder="Источник" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Все источники</SelectItem>
                <SelectItem value="tickets">Билеты</SelectItem>
                <SelectItem value="rental">Аренда</SelectItem>
                <SelectItem value="agent">Агенты</SelectItem>
                <SelectItem value="other">Другое</SelectItem>
              </SelectContent>
            </Select>
            <Select value={incomingStatusFilter} onValueChange={setIncomingStatusFilter}>
              <SelectTrigger className="rounded-2xl border bg-white">
                <SelectValue placeholder="Статус" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Все статусы</SelectItem>
                <SelectItem value="completed">Завершён</SelectItem>
                <SelectItem value="processing">В обработке</SelectItem>
                <SelectItem value="failed">Ошибка</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <Table className="table-fixed">
            <TableHeader>
              <TableRow>
                <TableHead>Дата</TableHead>
                <TableHead>Источник</TableHead>
                <TableHead>Контрагент</TableHead>
                <TableHead>Мероприятие</TableHead>
                <TableHead>Сумма</TableHead>
                <TableHead>Статус</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {incomingPayments.map((payment) => (
                <TableRow key={payment.id}>
                  <TableCell>{new Date(payment.date).toLocaleDateString("ru-RU")}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{mapPaymentSource(payment.source)}</TableCell>
                  <TableCell>{payment.counterparty}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {payment.eventId ? financeMap[payment.eventId]?.title ?? payment.eventId : "—"}
                  </TableCell>
                  <TableCell className="font-semibold">{formatCurrency(payment.amount)}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={`rounded-full border px-3 py-1 text-xs font-medium ${paymentStatusMap[payment.status]}`}>
                      {mapPaymentStatus(payment.status)}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
              {incomingPayments.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="py-6 text-center text-sm text-muted-foreground">
                    Нет поступлений по заданным условиям.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
          <div className="flex items-center justify-between border-t pt-3 text-sm text-muted-foreground">
            <span>Итого за период</span>
            <span className="font-semibold text-foreground">
              {formatCurrency(incomingPayments.reduce((acc, payment) => acc + payment.amount, 0))}
            </span>
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-mac-soft">
        <CardHeader className="space-y-4">
          <SectionHeader
            title="Исходящие выплаты"
            subtitle="Контроль исполнения обязательств"
            action={<Banknote className="h-5 w-5 text-primary" />}
          />
          <div className="grid gap-3 md:grid-cols-2">
            <Select value={outgoingStatusFilter} onValueChange={setOutgoingStatusFilter}>
              <SelectTrigger className="rounded-2xl border bg-white">
                <SelectValue placeholder="Статус" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Все статусы</SelectItem>
                <SelectItem value="completed">Выполнено</SelectItem>
                <SelectItem value="processing">В процессе</SelectItem>
                <SelectItem value="failed">Ошибка</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <Table className="table-fixed">
            <TableHeader>
              <TableRow>
                <TableHead>Дата</TableHead>
                <TableHead>Получатель</TableHead>
                <TableHead>Основание</TableHead>
                <TableHead>Сумма</TableHead>
                <TableHead>Статус</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {outgoingPayments.map((payment) => (
                <TableRow key={payment.id}>
                  <TableCell>{new Date(payment.date).toLocaleDateString("ru-RU")}</TableCell>
                  <TableCell>{payment.counterparty}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {payment.contractId ?? financeMap[payment.eventId ?? ""]?.title ?? "—"}
                  </TableCell>
                  <TableCell className="font-semibold">{formatCurrency(payment.amount)}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={`rounded-full border px-3 py-1 text-xs font-medium ${paymentStatusMap[payment.status]}`}>
                      {mapPaymentStatus(payment.status)}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
              {outgoingPayments.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="py-6 text-center text-sm text-muted-foreground">
                    Нет выплат по выбранным фильтрам.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
          <div className="flex items-center justify-between border-t pt-3 text-sm text-muted-foreground">
            <span>Итого за период</span>
            <span className="font-semibold text-foreground">
              {formatCurrency(outgoingPayments.reduce((acc, payment) => acc + payment.amount, 0))}
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const renderDocuments = () => (
    <div className="space-y-6">
      <Card className="shadow-mac-soft">
        <CardHeader>
          <SectionHeader
            title="Финансовые документы"
            subtitle="Управление счетами, актами и выписками"
            action={<FileText className="h-5 w-5 text-primary" />}
          />
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3 md:grid-cols-2">
            <Select value={docTypeFilter} onValueChange={setDocTypeFilter}>
              <SelectTrigger className="rounded-2xl border bg-white">
                <SelectValue placeholder="Тип документа" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Все типы</SelectItem>
                <SelectItem value="invoice">Счёт</SelectItem>
                <SelectItem value="act">Акт</SelectItem>
                <SelectItem value="statement">Выписка</SelectItem>
              </SelectContent>
            </Select>
            <Select value={docStatusFilter} onValueChange={setDocStatusFilter}>
              <SelectTrigger className="rounded-2xl border bg-white">
                <SelectValue placeholder="Статус" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Все статусы</SelectItem>
                <SelectItem value="draft">Черновик</SelectItem>
                <SelectItem value="awaiting_signature">Ждёт подписи</SelectItem>
                <SelectItem value="signed">Подписан</SelectItem>
                <SelectItem value="paid">Оплачен</SelectItem>
                <SelectItem value="overdue">Просрочен</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Table className="table-fixed">
            <TableHeader>
              <TableRow>
                <TableHead>№</TableHead>
                <TableHead>Тип</TableHead>
                <TableHead>Дата</TableHead>
                <TableHead>Контрагент</TableHead>
                <TableHead>Основание</TableHead>
                <TableHead>Сумма</TableHead>
                <TableHead>Статус</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredDocuments.map((doc) => (
                <TableRow key={doc.id} className="cursor-pointer" onClick={() => setSelectedDocument(doc)}>
                  <TableCell className="font-semibold">{doc.id}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{mapDocumentType(doc.type)}</TableCell>
                  <TableCell>{new Date(doc.date).toLocaleDateString("ru-RU")}</TableCell>
                  <TableCell>{doc.counterparty}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {doc.contractId ?? financeMap[doc.eventId ?? ""]?.title ?? "—"}
                  </TableCell>
                  <TableCell className="font-semibold">{formatCurrency(doc.amount)}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={`rounded-full border px-3 py-1 text-xs font-medium ${documentStatusMap[doc.status]}`}>
                      {mapDocumentStatus(doc.status)}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
              {filteredDocuments.length === 0 && (
                <TableRow>
                  <TableCell colSpan={7} className="py-6 text-center text-sm text-muted-foreground">
                    Нет документов по заданным фильтрам.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <Dialog open={Boolean(selectedDocument)} onOpenChange={(open) => !open && setSelectedDocument(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Документ {selectedDocument?.id}</DialogTitle>
            <DialogDescription>Быстрый просмотр реквизитов документа.</DialogDescription>
          </DialogHeader>
          {selectedDocument && (
            <div className="space-y-3 text-sm text-muted-foreground">
              <InfoRow label="Тип" value={mapDocumentType(selectedDocument.type)} />
              <InfoRow label="Дата" value={new Date(selectedDocument.date).toLocaleDateString("ru-RU")} />
              <InfoRow label="Контрагент" value={selectedDocument.counterparty} />
              <InfoRow label="Сумма" value={formatCurrency(selectedDocument.amount)} />
              <InfoRow label="Статус" value={mapDocumentStatus(selectedDocument.status)} />
              <InfoRow
                label="Основание"
                value={selectedDocument.contractId ?? financeMap[selectedDocument.eventId ?? ""]?.title ?? "—"}
              />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )

  const renderAnalytics = () => (
    <div className="space-y-6">
      <Card className="shadow-mac-soft">
        <CardHeader>
          <SectionHeader title="Аналитика по мероприятиям" subtitle="Прибыльность по ключевым событиям" />
        </CardHeader>
        <CardContent>
          <Table className="table-fixed">
            <TableHeader>
              <TableRow>
                <TableHead>Мероприятие</TableHead>
                <TableHead>Выручка от билетов</TableHead>
                <TableHead>Доход от аренды</TableHead>
                <TableHead>Выплаты партнёрам</TableHead>
                <TableHead>Черновая прибыль</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {analyticsByEvent.map((item) => (
                <TableRow key={item.eventId}>
                  <TableCell className="font-semibold text-foreground">{item.title}</TableCell>
                  <TableCell>{formatCurrency(item.ticketRevenue)}</TableCell>
                  <TableCell>{formatCurrency(item.rentalIncome)}</TableCell>
                  <TableCell>{formatCurrency(item.payouts)}</TableCell>
                  <TableCell className={item.grossProfit >= 0 ? "text-emerald-600 font-semibold" : "text-red-600 font-semibold"}>
                    {formatCurrency(item.grossProfit)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="shadow-mac-soft">
          <CardHeader>
            <SectionHeader title="По каналам продаж" subtitle="Сводка по онлайн, оффлайн и агентским каналам" />
          </CardHeader>
          <CardContent className="space-y-3">
            {channelShares.map((channel) => (
              <div key={channel.label} className="flex items-center justify-between rounded-2xl border bg-white p-3">
                <div>
                  <p className="text-sm font-semibold text-foreground">{channel.label}</p>
                  <p className="text-sm text-muted-foreground">{channel.percent}% от общей выручки</p>
                </div>
                <p className="text-lg font-semibold text-foreground">{formatCurrency(channel.amount)}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="shadow-mac-soft">
          <CardHeader>
            <SectionHeader title="По типам билетов" subtitle="Стандарт, VIP и льготные категории" />
          </CardHeader>
          <CardContent className="space-y-3">
            {ticketCategoryStats.map((category) => (
              <div
                key={category.category}
                className="flex items-center justify-between rounded-2xl border bg-white p-3"
              >
                <div>
                  <p className="text-sm font-semibold text-foreground">{category.category}</p>
                  <p className="text-xs text-muted-foreground">
                    Продано {category.sold.toLocaleString("ru-RU")} • Подарено {category.gifted.toLocaleString("ru-RU")}
                  </p>
                </div>
                <p className="text-lg font-semibold text-foreground">{formatCurrency(category.revenue)}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )

  const reports = [
    {
      id: "sales",
      title: "Отчёт по продажам билетов",
      description: "Подробные данные по каналам продаж, среднему чеку и возвратам.",
    },
    {
      id: "rental",
      title: "Отчёт по аренде",
      description: "Договоры, статусы оплат и остатки по аренде залов.",
    },
    {
      id: "payouts",
      title: "Отчёт по выплатам",
      description: "Движение исходящих платежей по партнёрам и контрагентам.",
    },
    {
      id: "events",
      title: "Отчёт по мероприятиям",
      description: "Сводная прибыльность каждого мероприятия площадки.",
    },
  ]

  const renderReports = () => (
    <Card className="shadow-mac-soft">
      <CardHeader>
        <SectionHeader
          title="Экспорт отчётов"
          subtitle="Финансовые выгрузки в одном месте"
          action={<Receipt className="h-5 w-5 text-primary" />}
        />
      </CardHeader>
      <CardContent className="space-y-4">
        {reports.map((report) => (
          <div
            key={report.id}
            className="flex flex-col gap-3 rounded-2xl border bg-white p-4 md:flex-row md:items-center md:justify-between"
          >
            <div>
              <p className="text-sm font-semibold text-foreground">{report.title}</p>
              <p className="text-sm text-muted-foreground">{report.description}</p>
            </div>
            <Button variant="outline" className="gap-2 rounded-2xl" onClick={() => console.log("generate report", report.id)}>
              <Download className="h-4 w-4" />
              Сформировать
            </Button>
          </div>
        ))}
      </CardContent>
    </Card>
  )

  return (
    <Tabs defaultValue="dashboard" className="space-y-6">
      <TabsList className="flex flex-wrap gap-2 rounded-3xl border bg-white p-3">
        <TabsTrigger value="dashboard">Дашборд</TabsTrigger>
        <TabsTrigger value="tickets">Продажи билетов</TabsTrigger>
        <TabsTrigger value="rental">Аренда и фикс</TabsTrigger>
        <TabsTrigger value="documents">Документы</TabsTrigger>
        <TabsTrigger value="analytics">Аналитика</TabsTrigger>
        <TabsTrigger value="reports">Отчёты</TabsTrigger>
      </TabsList>

      <TabsContent value="dashboard">{renderDashboard()}</TabsContent>
      <TabsContent value="tickets">{renderTicketSales()}</TabsContent>
      <TabsContent value="rental">{renderRental()}</TabsContent>
      <TabsContent value="documents">{renderDocuments()}</TabsContent>
      <TabsContent value="analytics">{renderAnalytics()}</TabsContent>
      <TabsContent value="reports">{renderReports()}</TabsContent>
    </Tabs>
  )
}

type SummaryChipTone = "neutral" | "success" | "warning" | "critical"

function SummaryChip({ label, value, tone = "neutral" }: { label: string; value: string; tone?: SummaryChipTone }) {
  const toneMap: Record<SummaryChipTone, string> = {
    neutral: "border-slate-200 bg-white text-foreground",
    success: "border-emerald-200 bg-emerald-50 text-emerald-700",
    warning: "border-amber-200 bg-amber-50 text-amber-700",
    critical: "border-rose-200 bg-rose-50 text-rose-700",
  }
  return (
    <div className={cn("rounded-2xl border p-3 text-sm", toneMap[tone])}>
      <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="mt-1 text-lg font-semibold">{value}</p>
    </div>
  )
}

type FlagTone = "success" | "warning" | "critical"

function FlagItem({ label, value, tone }: { label: string; value: number; tone: FlagTone }) {
  const badgeClasses =
    tone === "success"
      ? "border-emerald-300 text-emerald-700 bg-emerald-50"
      : tone === "warning"
        ? "border-amber-300 text-amber-700 bg-amber-50"
        : "border-rose-300 text-rose-700 bg-rose-50"

  return (
    <div className="flex items-center justify-between rounded-2xl border bg-white px-4 py-3">
      <div className="flex items-center gap-2">
        {tone !== "success" ? <AlertTriangle className="h-4 w-4 text-amber-500" /> : <ShieldCheck className="h-4 w-4 text-emerald-500" />}
        <p className="text-sm font-semibold text-foreground">{label}</p>
      </div>
      <Badge variant="outline" className={cn("px-3 py-1 text-xs font-semibold", badgeClasses)}>
        {value}
      </Badge>
    </div>
  )
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between rounded-2xl bg-muted/30 px-3 py-2">
      <span className="text-xs uppercase text-muted-foreground">{label}</span>
      <span className="text-sm font-semibold text-foreground">{value}</span>
    </div>
  )
}

function mapModelToLabel(model?: string) {
  switch (model) {
    case "revenue_share":
      return "Revenue Share"
    case "fixed_rent":
      return "Фикс / аренда"
    case "agent_block":
      return "Агентский блок"
    default:
      return "—"
  }
}

function mapPaymentSource(source: Payment["source"]) {
  switch (source) {
    case "tickets":
      return "Билеты"
    case "rental":
      return "Аренда"
    case "agent":
      return "Агенты"
    default:
      return "Прочее"
  }
}

function mapPaymentStatus(status: Payment["status"]) {
  switch (status) {
    case "completed":
      return "Завершён"
    case "processing":
      return "В обработке"
    case "failed":
      return "Ошибка"
    default:
      return "—"
  }
}

function mapDocumentType(type: FinanceDocument["type"]) {
  switch (type) {
    case "invoice":
      return "Счёт"
    case "act":
      return "Акт"
    case "statement":
      return "Выписка"
    default:
      return "Документ"
  }
}

function mapDocumentStatus(status: FinanceDocument["status"]) {
  switch (status) {
    case "draft":
      return "Черновик"
    case "awaiting_signature":
      return "Ждёт подписи"
    case "signed":
      return "Подписан"
    case "paid":
      return "Оплачен"
    case "overdue":
      return "Просрочен"
    default:
      return "—"
  }
}

function mapRentalStatus(status: RentalContract["status"]) {
  switch (status) {
    case "paid":
      return "Оплачено"
    case "pending":
      return "Ожидает оплаты"
    case "overdue":
      return "Просрочено"
    default:
      return "—"
  }
}
