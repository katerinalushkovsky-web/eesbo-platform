"use client"

import { useMemo, useState } from "react"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { VenueEvent, VenueHall, VenueSession } from "@/components/venues/venue-data"

type Period = "week" | "month" | "all"

const dateFormatter = new Intl.DateTimeFormat("ru-RU", { day: "2-digit", month: "2-digit", year: "numeric" })
const dateTimeFormatter = new Intl.DateTimeFormat("ru-RU", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
})

const formatDate = (value: string) => dateFormatter.format(new Date(value))
const addDays = (date: Date, days: number) => {
  const copy = new Date(date)
  copy.setDate(copy.getDate() + days)
  return copy
}

interface VenueCalendarTabProps {
  events: VenueEvent[]
  sessions: VenueSession[]
  halls: VenueHall[]
}

export function VenueCalendarTab({ events, sessions, halls }: VenueCalendarTabProps) {
  const [period, setPeriod] = useState<Period>("month")

  const today = useMemo(() => {
    const latestSession = sessions.reduce<Date | null>((latest, session) => {
      const current = new Date(session.date)
      return !latest || current > latest ? current : latest
    }, null)
    return latestSession ?? new Date()
  }, [sessions])

  const periodEnd = useMemo(() => {
    if (period === "week") return addDays(today, 7)
    if (period === "month") return addDays(today, 31)
    return addDays(today, 365)
  }, [period, today])

  const schedule = useMemo(() => {
    return sessions
      .filter((session) => {
        const date = new Date(session.date)
        return date >= today && date <= periodEnd
      })
      .sort((a, b) => {
        const da = new Date(`${a.date}T${a.time}`)
        const db = new Date(`${b.date}T${b.time}`)
        return da.getTime() - db.getTime()
      })
      .map((session) => {
        const event = events.find((e) => e.id === session.eventId)
        const hall = halls.find((h) => h.id === session.hallId || h.id === session.venueId)
        return {
          session,
          event,
          hall,
        }
      })
  }, [events, halls, periodEnd, sessions, today])

  const stats = useMemo(() => {
    const sessionCount = schedule.length
    const eventIds = new Set(schedule.map((item) => item.event?.id).filter(Boolean))
    return { sessionCount, eventCount: eventIds.size }
  }, [schedule])

  return (
    <div className="space-y-4">
      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <CardTitle>Мероприятия и сеансы</CardTitle>
            <p className="text-sm text-muted-foreground">Расписание по выбранному периоду</p>
          </div>
          <Select value={period} onValueChange={(value) => setPeriod(value as Period)}>
            <SelectTrigger className="w-[200px] rounded-2xl">
              <SelectValue placeholder="Период" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">Ближайшая неделя</SelectItem>
              <SelectItem value="month">Ближайший месяц</SelectItem>
              <SelectItem value="all">Все сеансы</SelectItem>
            </SelectContent>
          </Select>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-3">
          <InfoChip label="Мероприятий в периоде" value={stats.eventCount.toString()} />
          <InfoChip label="Сеансов в периоде" value={stats.sessionCount.toString()} />
          <InfoChip
            label="Диапазон"
            value={`${dateFormatter.format(today)} — ${dateFormatter.format(periodEnd)}`}
          />
        </CardContent>
      </Card>

      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader>
          <CardTitle>Расписание сеансов</CardTitle>
        </CardHeader>
        <CardContent>
          <Table className="table-fixed">
            <TableHeader>
              <TableRow>
                <TableHead>Дата</TableHead>
                <TableHead>Время</TableHead>
                <TableHead>Мероприятие</TableHead>
                <TableHead>Зал</TableHead>
                <TableHead>Продано / Вместимость</TableHead>
                <TableHead>Статус</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {schedule.map(({ session, event, hall }) => (
                <TableRow
                  key={session.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => window.location.assign(`/sessions/${session.id}`)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault()
                      window.location.assign(`/sessions/${session.id}`)
                    }
                  }}
                  className="cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                >
                  <TableCell className="font-medium">{formatDate(session.date)}</TableCell>
                  <TableCell>{session.time}</TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="font-semibold text-foreground">{event?.name ?? "Мероприятие"}</span>
                      <span className="text-xs text-muted-foreground">
                        {event ? `${formatDate(event.startDate)} — ${formatDate(event.endDate)}` : "—"}
                      </span>
                    </div>
                  </TableCell>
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
              {schedule.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="py-8 text-center text-sm text-muted-foreground">
                    Сеансы в выбранном периоде отсутствуют.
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

function InfoChip({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border bg-white px-4 py-3">
      <p className="text-xs uppercase text-muted-foreground">{label}</p>
      <p className="text-lg font-semibold text-foreground">{value}</p>
    </div>
  )
}

