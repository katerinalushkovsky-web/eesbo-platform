"use client"

import { useRouter } from "next/navigation"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ContractListItem } from "@/components/contracts/types"
import { VenueEvent, VenueHall, VenueSession } from "@/components/venues/venue-data"
import { cn } from "@/lib/utils"

const statusVariant: Record<VenueEvent["status"], string> = {
  Черновик: "bg-slate-100 text-slate-700 border-slate-200",
  Запланировано: "bg-sky-100 text-sky-800 border-sky-200",
  "В продаже": "bg-emerald-100 text-emerald-800 border-emerald-200",
  Завершено: "bg-violet-100 text-violet-800 border-violet-200",
  Отменено: "bg-rose-100 text-rose-800 border-rose-200",
}

const dateFormatter = new Intl.DateTimeFormat("ru-RU", { day: "2-digit", month: "2-digit", year: "numeric" })
const dateTimeFormatter = new Intl.DateTimeFormat("ru-RU", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
})

const formatDate = (value?: string) => (value ? dateFormatter.format(new Date(value)) : "—")
const formatDateTime = (value?: string) => {
  if (!value) return "—"
  const parts = dateTimeFormatter.formatToParts(new Date(value))
  const map = Object.fromEntries(parts.map(({ type, value: v }) => [type, v]))
  const day = map.day as string | undefined
  const month = map.month as string | undefined
  const year = map.year as string | undefined
  const hour = map.hour as string | undefined
  const minute = map.minute as string | undefined
  return day && month && year && hour && minute ? `${day}.${month}.${year} ${hour}:${minute}` : dateTimeFormatter.format(new Date(value))
}

interface EventDetailProps {
  event: VenueEvent
  hall?: VenueHall
  contracts: ContractListItem[]
  sessions: VenueSession[]
}

export function EventDetail({ event, hall, contracts, sessions }: EventDetailProps) {
  const router = useRouter()

  const goContract = (id: string) => router.push(`/contracts/${id}`)
  const goSession = (id: string) => router.push(`/sessions/${id}`)

  return (
    <div className="space-y-6">
      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <CardTitle className="text-2xl font-semibold">{event.name}</CardTitle>
            <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
              <Badge variant="outline" className={cn("rounded-full border px-3 py-1 text-xs font-semibold", statusVariant[event.status])}>
                {event.status}
              </Badge>
              <Badge variant="secondary" className="rounded-full px-3 py-1 text-xs font-semibold">
                {event.type}
              </Badge>
              <span className="rounded-full border bg-white px-3 py-1 text-xs font-semibold text-foreground">
                {formatDate(event.startDate)} — {formatDate(event.endDate)}
              </span>
            </div>
          </div>
          <Button variant="outline" className="rounded-2xl">
            Редактировать
          </Button>
        </CardHeader>
      </Card>

      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader>
          <CardTitle>Основная информация</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          <InfoRow label="Площадка" value={event.venueName} />
          <InfoRow label="Зал" value={hall?.name ?? "—"} />
          <InfoRow label="Вместимость" value={hall ? `до ${hall.capacity.toLocaleString("ru-RU")} человек` : "—"} />
          <InfoRow label="Тип" value={event.type} />
          <InfoRow label="Статус" value={event.status} />
          <InfoRow label="Период" value={`${formatDate(event.startDate)} — ${formatDate(event.endDate)}`} />
        </CardContent>
      </Card>

      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader>
          <CardTitle>Связанные договоры</CardTitle>
        </CardHeader>
        <CardContent>
          <Table className="table-fixed">
            <TableHeader>
              <TableRow>
                <TableHead>№</TableHead>
                <TableHead>Тип</TableHead>
                <TableHead>Контрагент</TableHead>
                <TableHead>Условия</TableHead>
                <TableHead>Период</TableHead>
                <TableHead>Сумма</TableHead>
                <TableHead>Статус</TableHead>
                <TableHead>Подписан</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {contracts.map((contract) => (
                <TableRow
                  key={contract.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => goContract(contract.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault()
                      goContract(contract.id)
                    }
                  }}
                  className="cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                >
                  <TableCell className="font-medium">{contract.id}</TableCell>
                  <TableCell>{contract.type}</TableCell>
                  <TableCell>{contract.counterparty}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {contract.cooperation.kind === "share"
                      ? `Площадка ${contract.cooperation.venueShare}% / Партнёр ${contract.cooperation.partnerShare}%`
                      : contract.cooperation.kind === "rental"
                        ? contract.cooperation.label ?? "Аренда"
                        : contract.cooperation.description}
                  </TableCell>
                  <TableCell>{contract.period}</TableCell>
                  <TableCell>{contract.amount}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="rounded-full border px-3 py-1 text-xs font-semibold">
                      {contract.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="whitespace-nowrap text-sm text-muted-foreground">{formatDateTime(contract.signedAt ?? contract.statusChangedAt)}</TableCell>
                </TableRow>
              ))}
              {contracts.length === 0 && (
                <TableRow>
                  <TableCell colSpan={8} className="py-8 text-center text-sm text-muted-foreground">
                    Связанные договоры не найдены.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader>
          <CardTitle>Связанные сеансы</CardTitle>
        </CardHeader>
        <CardContent>
          <Table className="table-fixed">
            <TableHeader>
              <TableRow>
                <TableHead>Дата</TableHead>
                <TableHead>Время</TableHead>
                <TableHead>Зал</TableHead>
                <TableHead>Продано / Вместимость</TableHead>
                <TableHead>Статус</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sessions.map((session) => (
                <TableRow
                  key={session.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => goSession(session.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault()
                      goSession(session.id)
                    }
                  }}
                  className="cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                >
                  <TableCell className="font-medium">{formatDate(session.date)}</TableCell>
                  <TableCell>{session.time}</TableCell>
                  <TableCell>{hall?.name ?? "—"}</TableCell>
                  <TableCell>
                    {session.sold.toLocaleString("ru-RU")} / {session.capacity.toLocaleString("ru-RU")}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="rounded-full border px-3 py-1 text-xs font-semibold">
                      {session.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
              {sessions.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="py-8 text-center text-sm text-muted-foreground">
                    Сеансы не найдены.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader>
          <CardTitle>Локация / Зал</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-2">
          <InfoRow label="Зал" value={hall?.name ?? "—"} />
          <InfoRow label="Вместимость" value={hall ? `до ${hall.capacity.toLocaleString("ru-RU")} человек` : "—"} />
          <InfoRow label="Статус зала" value={hall ? (hall.status === "active" ? "Активно" : "На ремонте") : "—"} />
        </CardContent>
      </Card>
    </div>
  )
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between rounded-2xl border bg-white/90 px-3 py-2">
      <span className="text-xs uppercase text-muted-foreground">{label}</span>
      <span className="text-sm font-semibold text-foreground">{value}</span>
    </div>
  )
}

