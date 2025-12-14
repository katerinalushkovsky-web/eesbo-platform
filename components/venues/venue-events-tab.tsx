"use client"

import Link from "next/link"
import { type ComponentType, useMemo, useState } from "react"
import { CalendarRange, Film, PartyPopper, Theater, Ticket } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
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
import { EventCreateDialog } from "@/components/venues/event-create-dialog"
import { EventStatus, VenueEvent, VenueSession } from "@/components/venues/venue-data"

const statusOptions: Array<"Все" | EventStatus> = [
  "Все",
  "Черновик",
  "Запланировано",
  "В продаже",
  "Завершено",
  "Отменено",
]

const statusVariantMap: Record<EventStatus, string> = {
  Черновик: "bg-zinc-100 text-zinc-900 border-zinc-200",
  Запланировано: "bg-sky-100 text-sky-900 border-sky-200",
  "В продаже": "bg-emerald-100 text-emerald-900 border-emerald-200",
  Завершено: "bg-violet-100 text-violet-900 border-violet-200",
  Отменено: "bg-rose-100 text-rose-900 border-rose-200",
}

const eventIcons: Record<string, ComponentType<{ className?: string }>> = {
  Фестиваль: PartyPopper,
  Концерт: Ticket,
  Спектакль: Theater,
  Выставка: Film,
  Форум: CalendarRange,
  Шоу: Ticket,
}

interface VenueEventsTabProps {
  events: VenueEvent[]
  sessions: VenueSession[]
  onCreateEvent: (event: VenueEvent) => void
}

export function VenueEventsTab({ events, sessions, onCreateEvent }: VenueEventsTabProps) {
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState<"Все" | EventStatus>("Все")

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const matchesSearch = event.name.toLowerCase().includes(search.toLowerCase())
      const matchesStatus = statusFilter === "Все" || event.status === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [events, search, statusFilter])

  const getSessionsForEvent = (eventId: string) =>
    sessions.filter((session) => session.eventId === eventId)

  const summary = useMemo(() => {
    const totalEvents = events.length
    const selling = events.filter((event) => event.status === "В продаже").length
    const planned = events.filter((event) => event.status === "Запланировано").length
    const finished = events.filter((event) => event.status === "Завершено").length

    const now = new Date()
    const upcoming =
      [...events]
        .filter((event) => new Date(event.startDate) >= now)
        .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime())[0] ?? null

    const weekAhead = new Date(now)
    weekAhead.setDate(now.getDate() + 7)
    const sessionsNextWeek = sessions.filter((session) => {
      const sessionDate = new Date(session.date)
      return sessionDate >= now && sessionDate <= weekAhead
    }).length

    return {
      totalEvents,
      selling,
      planned,
      finished,
      upcoming,
      sessionsNextWeek,
    }
  }, [events, sessions])

  return (
    <div className="w-full space-y-6">
      <Card className="shadow-mac-soft">
        <CardHeader>
          <CardTitle>Сводка по мероприятиям площадки</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <div className="rounded-2xl border bg-white/70 p-4">
              <p className="text-sm text-muted-foreground">Всего мероприятий</p>
              <p className="text-2xl font-semibold">{summary.totalEvents}</p>
            </div>
            <div className="rounded-2xl border bg-white/70 p-4">
              <p className="text-sm text-muted-foreground">В продаже</p>
              <p className="text-2xl font-semibold">{summary.selling}</p>
            </div>
            <div className="rounded-2xl border bg-white/70 p-4">
              <p className="text-sm text-muted-foreground">Запланировано</p>
              <p className="text-2xl font-semibold">{summary.planned}</p>
            </div>
            <div className="rounded-2xl border bg-white/70 p-4">
              <p className="text-sm text-muted-foreground">Завершено</p>
              <p className="text-2xl font-semibold">{summary.finished}</p>
            </div>
            <div className="rounded-2xl border bg-white/70 p-4">
              <p className="text-sm text-muted-foreground">Ближайшее мероприятие</p>
              <p className="text-lg font-semibold">{summary.upcoming ? summary.upcoming.name : "Нет в расписании"}</p>
              <p className="text-xs text-muted-foreground">
                {summary.upcoming ? new Date(summary.upcoming.startDate).toLocaleDateString("ru-RU") : "Добавьте событие, чтобы увидеть дату"}
              </p>
            </div>
            <div className="rounded-2xl border bg-white/70 p-4">
              <p className="text-sm text-muted-foreground">Сеансов на этой неделе</p>
              <p className="text-2xl font-semibold">{summary.sessionsNextWeek}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-1 flex-col gap-3 md:flex-row">
          <div className="flex flex-1 items-center gap-2 rounded-2xl border bg-white/95 px-3 py-2">
            <Input
              className="border-0 bg-transparent shadow-none focus-visible:ring-0"
              placeholder="Поиск по названию мероприятия"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
          <Select value={statusFilter} onValueChange={(value) => setStatusFilter(value as "Все" | EventStatus)}>
            <SelectTrigger className="rounded-2xl border bg-white/95">
              <SelectValue placeholder="Статус" />
            </SelectTrigger>
            <SelectContent>
              {statusOptions.map((option) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <EventCreateDialog onCreate={onCreateEvent}>
          <Button className="rounded-2xl shadow-mac-soft">Создать мероприятие</Button>
        </EventCreateDialog>
      </div>

      <div className="rounded-3xl border bg-white/95 p-2 shadow-mac-soft">
        <Table className="table-fixed">
          <TableHeader>
            <TableRow>
              <TableHead>Название</TableHead>
              <TableHead>Тип</TableHead>
              <TableHead>Период</TableHead>
              <TableHead>Сеансов</TableHead>
              <TableHead>Статус</TableHead>
              <TableHead className="text-right">Действия</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredEvents.map((event) => {
              const Icon = eventIcons[event.type] ?? CalendarRange
              const sessionCount = getSessionsForEvent(event.id).length
              return (
                <TableRow key={event.id}>
                  <TableCell className="font-medium">{event.name}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Icon className="h-4 w-4 text-primary" />
                      {event.type}
                    </div>
                  </TableCell>
                  <TableCell>
                    {new Date(event.startDate).toLocaleDateString("ru-RU")} —{" "}
                    {new Date(event.endDate).toLocaleDateString("ru-RU")}
                  </TableCell>
                  <TableCell>{sessionCount}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={`rounded-full px-3 py-1 text-xs font-medium ${statusVariantMap[event.status]}`}>
                      {event.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button size="sm" variant="outline" asChild>
                      <Link href={`/events/${event.id}`}>Открыть</Link>
                    </Button>
                  </TableCell>
                </TableRow>
              )
            })}
            {filteredEvents.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="py-10 text-center text-sm text-muted-foreground">
                  Мероприятия не найдены.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
