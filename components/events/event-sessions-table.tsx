"use client"

import { useRouter } from "next/navigation"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { EventSessionRow } from "@/lib/types/events"

const dateFormatter = new Intl.DateTimeFormat("ru-RU", { day: "2-digit", month: "2-digit", year: "numeric" })

interface EventSessionsTableProps {
  eventId: string
  sessions: EventSessionRow[]
}

export function EventSessionsTable({ eventId, sessions }: EventSessionsTableProps) {
  const router = useRouter()

  const go = (sessionId: string) => router.push(`/events/${eventId}/sessions/${sessionId}`)

  if (sessions.length === 0) {
    return (
      <div className="rounded-3xl border bg-white/95 p-6 text-sm text-muted-foreground shadow-mac-soft">
        Мероприятие без сеансов.
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-3xl border bg-white/95 shadow-mac-soft">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Дата</TableHead>
            <TableHead>Время</TableHead>
            <TableHead>Зал</TableHead>
            <TableHead>Статус</TableHead>
            <TableHead>Продано билетов</TableHead>
            <TableHead>Доступно мест</TableHead>
            <TableHead>Действия</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sessions.map((session) => (
            <TableRow
              key={session.id}
              className="cursor-pointer hover:bg-muted/40"
              role="button"
              tabIndex={0}
              onClick={() => go(session.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault()
                  go(session.id)
                }
              }}
            >
              <TableCell className="font-medium">
                {dateFormatter.format(new Date(session.date))}
              </TableCell>
              <TableCell>
                {session.time}
              </TableCell>
              <TableCell>{session.hall}</TableCell>
              <TableCell>
                <Badge variant="outline" className="rounded-full border px-3 py-1 text-xs font-semibold">
                  {session.status}
                </Badge>
              </TableCell>
              <TableCell>
                <span className={loadTone(session.loadPct)}>{session.sold.toLocaleString("ru-RU")}</span>
              </TableCell>
              <TableCell>{session.available.toLocaleString("ru-RU")}</TableCell>
              <TableCell>
                <Button
                  size="sm"
                  variant="outline"
                  className="rounded-2xl"
                  onClick={(e) => {
                    e.stopPropagation()
                    go(session.id)
                  }}
                >
                  Открыть
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

function loadTone(load: number) {
  if (load > 75) return "text-emerald-600 font-semibold"
  if (load >= 40) return "text-amber-600 font-semibold"
  return "text-rose-600 font-semibold"
}

