"use client"

import Link from "next/link"
import { useMemo, useState } from "react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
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
import {
  SessionStatus,
  VenueEvent,
  VenueHall,
  VenueSession,
} from "@/components/venues/venue-data"

const statusOptions: Array<"Все" | SessionStatus> = ["Все", "Черновик", "Регистрация", "В продаже", "Завершён", "Отменён"]

const statusVariantMap: Record<SessionStatus, string> = {
  Черновик: "bg-zinc-100 text-zinc-900 border-zinc-200",
  Регистрация: "bg-sky-100 text-sky-900 border-sky-200",
  "В продаже": "bg-emerald-100 text-emerald-900 border-emerald-200",
  Завершён: "bg-violet-100 text-violet-900 border-violet-200",
  Отменён: "bg-rose-100 text-rose-900 border-rose-200",
}

interface VenueSessionsTabProps {
  events: VenueEvent[]
  sessions: VenueSession[]
  halls: VenueHall[]
}

export function VenueSessionsTab({ events, sessions, halls }: VenueSessionsTabProps) {
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState<"Все" | SessionStatus>("Все")
  const [hallFilter, setHallFilter] = useState<"all" | string>("all")

  const eventMap = useMemo(
    () =>
      events.reduce<Record<string, VenueEvent>>((acc, event) => {
        acc[event.id] = event
        return acc
      }, {}),
    [events],
  )

  const hallMap = useMemo(
    () =>
      halls.reduce<Record<string, VenueHall>>((acc, hall) => {
        acc[hall.id] = hall
        return acc
      }, {}),
    [halls],
  )

  const filteredSessions = useMemo(() => {
    return sessions.filter((session) => {
      const event = eventMap[session.eventId]
      const hall = hallMap[session.hallId]
      const matchesSearch =
        (event?.name ?? "").toLowerCase().includes(search.toLowerCase()) ||
        (hall?.name ?? "").toLowerCase().includes(search.toLowerCase())
      const matchesStatus = statusFilter === "Все" || session.status === statusFilter
      const matchesHall = hallFilter === "all" || session.hallId === hallFilter
      return matchesSearch && matchesStatus && matchesHall
    })
  }, [sessions, search, statusFilter, hallFilter, eventMap, hallMap])

  return (
    <div className="w-full space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-1 flex-col gap-3 md:flex-row">
          <div className="flex flex-1 items-center gap-2 rounded-2xl border bg-white/95 px-3 py-2">
            <Input
              className="border-0 bg-transparent shadow-none focus-visible:ring-0"
              placeholder="Поиск по мероприятию или залу"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
          <Select value={statusFilter} onValueChange={(value) => setStatusFilter(value as "Все" | SessionStatus)}>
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
          <Select value={hallFilter} onValueChange={(value) => setHallFilter(value as "all" | string)}>
            <SelectTrigger className="rounded-2xl border bg-white/95">
              <SelectValue placeholder="Зал" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Все залы</SelectItem>
              {halls.map((hall) => (
                <SelectItem key={hall.id} value={hall.id}>
                  {hall.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="rounded-3xl border bg-white/95 p-2 shadow-mac-soft">
        <Table className="table-fixed">
          <TableHeader>
            <TableRow>
              <TableHead>Мероприятие</TableHead>
              <TableHead>Дата и время</TableHead>
              <TableHead>Зал</TableHead>
              <TableHead>Статус</TableHead>
              <TableHead>Вместимость</TableHead>
              <TableHead>Продано</TableHead>
              <TableHead className="text-right">Действия</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredSessions.map((session) => {
              const event = eventMap[session.eventId]
              const hall = hallMap[session.hallId]
              return (
                <TableRow key={session.id}>
                  <TableCell className="font-medium">{event?.name ?? "—"}</TableCell>
                  <TableCell>
                    {new Date(session.date).toLocaleDateString("ru-RU")} {session.time}
                  </TableCell>
                  <TableCell>{hall?.name ?? "—"}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={`rounded-full px-3 py-1 text-xs font-medium ${statusVariantMap[session.status]}`}>
                      {session.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{session.capacity}</TableCell>
                  <TableCell>{session.sold}</TableCell>
                  <TableCell className="text-right space-x-2">
                    <Button size="sm" variant="ghost" asChild>
                      <Link href={`/events/${session.eventId}`}>Открыть мероприятие</Link>
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => console.log("Открыть сеанс", session.id)}>
                      Открыть сеанс
                    </Button>
                  </TableCell>
                </TableRow>
              )
            })}
            {filteredSessions.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} className="py-10 text-center text-sm text-muted-foreground">
                  Сеансы не найдены.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}


