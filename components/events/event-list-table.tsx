"use client"

import { useRouter } from "next/navigation"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { mapStatusToBadge } from "@/lib/mock/events-data"
import { EventListItem } from "@/lib/types/events"

const dateFormatter = new Intl.DateTimeFormat("ru-RU", { day: "2-digit", month: "2-digit", year: "numeric" })

export function EventListTable({ events }: { events: EventListItem[] }) {
  const router = useRouter()

  const open = (id: string) => router.push(`/events/${id}`)

  if (events.length === 0) {
    return (
      <div className="rounded-3xl border bg-white/95 p-8 text-center text-sm text-muted-foreground shadow-mac-soft">
        Мероприятия не найдены.
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-3xl border bg-white/95 shadow-mac-soft">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Название</TableHead>
            <TableHead>Тип мероприятия</TableHead>
            <TableHead>Площадка</TableHead>
            <TableHead>Период проведения</TableHead>
            <TableHead>Статус</TableHead>
            <TableHead className="text-right">Действия</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {events.map((event) => {
            const status = mapStatusToBadge(event.status)
            return (
              <TableRow
                key={event.id}
                className="cursor-pointer transition hover:bg-muted/50"
                role="button"
                tabIndex={0}
                onClick={() => open(event.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault()
                    open(event.id)
                  }
                }}
              >
                <TableCell className="font-semibold text-foreground">{event.name}</TableCell>
                <TableCell>{event.type}</TableCell>
                <TableCell>{event.venue}</TableCell>
                <TableCell>
                  {dateFormatter.format(new Date(event.period.from))} — {dateFormatter.format(new Date(event.period.to))}
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className={`rounded-full border px-3 py-1 text-xs font-semibold ${status.tone}`}>
                    {status.label}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button
                    size="sm"
                    variant="outline"
                    className="rounded-2xl"
                    onClick={(e) => {
                      e.stopPropagation()
                      open(event.id)
                    }}
                  >
                    Открыть
                  </Button>
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </div>
  )
}

