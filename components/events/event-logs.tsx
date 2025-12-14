import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { EventLogItem } from "@/lib/types/events"

const dateTimeFormatter = new Intl.DateTimeFormat("ru-RU", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
})

export function EventLogs({ logs }: { logs: EventLogItem[] }) {
  return (
    <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
      <CardHeader>
        <CardTitle>Логи действий</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {logs.length === 0 && <p className="text-sm text-muted-foreground">Нет значимых действий.</p>}
        {logs.map((log) => (
          <div key={log.id} className="flex items-start gap-3 rounded-2xl border bg-white/90 p-3">
            <div className="mt-1 h-2 w-2 rounded-full bg-primary" />
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border bg-white px-3 py-1 text-[11px] font-semibold text-foreground">{log.actor}</span>
                <span className="text-xs text-muted-foreground">{dateTimeFormatter.format(new Date(log.at))}</span>
              </div>
              <p className="text-sm font-semibold text-foreground">{log.action}</p>
              {log.description && <p className="text-xs text-muted-foreground">{log.description}</p>}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

