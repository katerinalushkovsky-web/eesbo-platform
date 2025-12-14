"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { SessionLogItem } from "@/lib/types/sessions"
import { Clock } from "lucide-react"

const dateFormatter = new Intl.DateTimeFormat("ru-RU", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
})

export function SessionLogs({ logs }: { logs: SessionLogItem[] }) {
  const [filter, setFilter] = useState<string>("all")

  const filteredLogs = filter === "all" ? logs : logs.filter((log) => log.action.includes(filter))

  return (
    <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>История действий</CardTitle>
          <Select value={filter} onValueChange={setFilter}>
            <SelectTrigger className="w-[200px] rounded-2xl">
              <SelectValue placeholder="Тип события" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Все события</SelectItem>
              <SelectItem value="Создан">Создание</SelectItem>
              <SelectItem value="цена">Ценообразование</SelectItem>
              <SelectItem value="продажи">Продажи</SelectItem>
              <SelectItem value="статус">Статус</SelectItem>
              <SelectItem value="документ">Документы</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        {filteredLogs.length === 0 ? (
          <div className="rounded-2xl border bg-white/90 p-8 text-center text-sm text-muted-foreground">
            Нет событий по выбранному фильтру
          </div>
        ) : (
          <div className="space-y-2">
            {filteredLogs.map((log) => (
              <div
                key={log.id}
                className="flex items-start gap-4 rounded-2xl border bg-white/90 p-3 transition hover:bg-muted/50"
              >
                <div className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                  <Clock className="h-4 w-4 text-primary" />
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold">{log.action}</p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Badge variant="outline" className="rounded-full px-2 py-0.5 text-xs">
                          {log.actor}
                        </Badge>
                        <span>•</span>
                        <span>{dateFormatter.format(new Date(log.at))}</span>
                      </div>
                    </div>
                  </div>
                  {log.description && (
                    <p className="text-xs text-muted-foreground">{log.description}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

