"use client"

import { useMemo, useState } from "react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export interface ActionLogEntry {
  id: string
  timestamp: string
  actor: string
  action: "создание договора" | "изменение договора" | "редактирование профиля" | "смена статуса" | "прочее"
  metadata?: Record<string, unknown>
}

const formatDateTime = (value: string) =>
  new Intl.DateTimeFormat("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value))

const mockLogs: ActionLogEntry[] = [
  {
    id: "log-4",
    timestamp: "2024-06-07T11:10:00Z",
    actor: "Мария Кузнецова",
    action: "создание договора",
    metadata: { contractId: "AG-5560", type: "Агентский", status: "draft" },
  },
  {
    id: "log-3",
    timestamp: "2024-06-06T15:30:00Z",
    actor: "Иван Петров",
    action: "смена статуса",
    metadata: { entity: "session", id: "S-03", from: "Регистрация", to: "В продаже" },
  },
  {
    id: "log-2",
    timestamp: "2024-06-05T09:45:00Z",
    actor: "Анвар Рахимов",
    action: "редактирование профиля",
    metadata: { field: "address", old: "ул. Навои, 12", new: "ул. Амир Темур, 5" },
  },
  {
    id: "log-1",
    timestamp: "2024-06-01T12:00:00Z",
    actor: "Система",
    action: "изменение договора",
    metadata: { contractId: "AR-9090", status: "signed", signedAt: "2024-06-01T11:55:00Z" },
  },
]

const actionOptions = [
  { label: "Все действия", value: "all" },
  { label: "Создание договора", value: "создание договора" },
  { label: "Изменение договора", value: "изменение договора" },
  { label: "Редактирование профиля", value: "редактирование профиля" },
  { label: "Смена статуса", value: "смена статуса" },
  { label: "Прочее", value: "прочее" },
]

export function VenueLogsTab() {
  const [filter, setFilter] = useState<ActionLogEntry["action"] | "all">("all")
  const [selected, setSelected] = useState<ActionLogEntry | null>(null)

  const entries = useMemo(() => {
    const sorted = [...mockLogs].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
    if (filter === "all") return sorted
    return sorted.filter((item) => item.action === filter)
  }, [filter])

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <h2 className="text-xl font-semibold">Логи действий</h2>
        <Select value={filter} onValueChange={(value) => setFilter(value as ActionLogEntry["action"] | "all")}>
          <SelectTrigger className="w-[240px] rounded-2xl">
            <SelectValue placeholder="Фильтр по действию" />
          </SelectTrigger>
          <SelectContent>
            {actionOptions.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader>
          <CardTitle>Журнал операций</CardTitle>
        </CardHeader>
        <CardContent>
          <Table className="table-fixed">
            <TableHeader>
              <TableRow>
                <TableHead>Дата и время</TableHead>
                <TableHead>Пользователь</TableHead>
                <TableHead>Действие</TableHead>
                <TableHead className="text-right">Детали</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {entries.map((entry) => (
                <TableRow key={entry.id}>
                  <TableCell>{formatDateTime(entry.timestamp)}</TableCell>
                  <TableCell>{entry.actor}</TableCell>
                  <TableCell>{entry.action}</TableCell>
                  <TableCell className="text-right">
                    <Button size="sm" variant="outline" onClick={() => setSelected(entry)}>
                      Открыть
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
              {entries.length === 0 && (
                <TableRow>
                  <TableCell colSpan={4} className="py-10 text-center text-sm text-muted-foreground">
                    Записей не найдено по выбранному фильтру.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={Boolean(selected)} onOpenChange={(v) => !v && setSelected(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Детали действия</DialogTitle>
          </DialogHeader>
          {selected && (
            <div className="space-y-3 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="rounded-full px-3 py-1 text-xs font-semibold">
                  {selected.action}
                </Badge>
                <span>{formatDateTime(selected.timestamp)}</span>
              </div>
              <p>
                <span className="font-medium text-foreground">Пользователь:</span> {selected.actor}
              </p>
              <div className="rounded-2xl bg-slate-950/80 p-3 font-mono text-xs text-slate-50">
                <pre className="whitespace-pre-wrap break-all">{JSON.stringify(selected.metadata ?? {}, null, 2)}</pre>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

