"use client"

import { useRouter } from "next/navigation"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  mapSessionStatusToBadge,
  mapSalesStatusToBadge,
  mapReadinessStatusToBadge,
} from "@/lib/mock/sessions-data"
import { SessionListItem } from "@/lib/types/sessions"

const dateFormatter = new Intl.DateTimeFormat("ru-RU", { 
  day: "2-digit", 
  month: "2-digit"
})

export function SessionListTable({ sessions }: { sessions: SessionListItem[] }) {
  const router = useRouter()

  const open = (id: string) => router.push(`/sessions/${id}/dashboard`)

  if (sessions.length === 0) {
    return (
      <div className="rounded-3xl border bg-white/95 p-8 text-center text-sm text-muted-foreground shadow-mac-soft">
        Сеансы не найдены.
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-3xl border bg-white/95 shadow-mac-soft">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Время</TableHead>
            <TableHead>Мероприятие</TableHead>
            <TableHead>Зал</TableHead>
            <TableHead>Продано / Вместимость</TableHead>
            <TableHead>Прошло / Продано</TableHead>
            <TableHead>Продажи</TableHead>
            <TableHead>Готовность</TableHead>
            <TableHead className="text-right">Действия</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sessions.map((session) => {
            const sessionStatus = mapSessionStatusToBadge(session.sessionStatus)
            const salesStatus = mapSalesStatusToBadge(session.salesStatus)
            const readinessStatus = mapReadinessStatusToBadge(session.readinessStatus)
            
            return (
              <TableRow
                key={session.id}
                className="cursor-pointer transition hover:bg-muted/50"
                role="button"
                tabIndex={0}
                onClick={() => open(session.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault()
                    open(session.id)
                  }
                }}
              >
                <TableCell className="font-semibold text-foreground">
                  <div className="space-y-0.5">
                    <div>{dateFormatter.format(new Date(session.date))}</div>
                    <div className="text-xs text-muted-foreground">{session.time}</div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="space-y-0.5">
                    <div className="font-medium">{session.eventName}</div>
                    <div className="text-xs text-muted-foreground">{session.venue}</div>
                  </div>
                </TableCell>
                <TableCell>{session.hall}</TableCell>
                <TableCell>
                  <div className="space-y-1">
                    <div className="text-sm font-medium">
                      {session.sold.toLocaleString("ru-RU")} / {session.capacity.toLocaleString("ru-RU")}
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-24 overflow-hidden rounded-full bg-slate-200">
                        <div
                          className="h-full bg-emerald-500 transition-all"
                          style={{ width: `${Math.min(100, session.soldPct)}%` }}
                        />
                      </div>
                      <span className="text-xs font-medium text-muted-foreground">{session.soldPct}%</span>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="space-y-1">
                    <div className="text-sm font-medium">
                      {session.passedThrough.toLocaleString("ru-RU")} / {session.sold.toLocaleString("ru-RU")}
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-24 overflow-hidden rounded-full bg-slate-200">
                        <div
                          className="h-full bg-blue-500 transition-all"
                          style={{ width: `${Math.min(100, session.passedPct)}%` }}
                        />
                      </div>
                      <span className="text-xs font-medium text-muted-foreground">{session.passedPct}%</span>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className={`rounded-full border px-3 py-1 text-xs font-semibold ${salesStatus.tone}`}>
                    {salesStatus.label}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className={`rounded-full border px-3 py-1 text-xs font-semibold ${readinessStatus.tone}`}>
                    {readinessStatus.label}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button
                    size="sm"
                    variant="outline"
                    className="rounded-2xl"
                    onClick={(e) => {
                      e.stopPropagation()
                      open(session.id)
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

