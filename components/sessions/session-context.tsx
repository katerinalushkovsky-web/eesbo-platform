import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { SessionContext } from "@/lib/types/sessions"
import Link from "next/link"
import { mapSessionStatusToBadge } from "@/lib/mock/sessions-data"

const dateFormatter = new Intl.DateTimeFormat("ru-RU", { 
  day: "2-digit", 
  month: "2-digit"
})

interface SessionContextProps {
  context: SessionContext
}

export function SessionContextCard({ context }: SessionContextProps) {
  return (
    <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
      <CardHeader>
        <CardTitle className="text-base">Контекст сеанса</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="rounded-2xl border bg-white/90 p-3">
          <p className="text-xs uppercase text-muted-foreground mb-2">Мероприятие</p>
          <Link 
            href={`/events/${context.event.id}`}
            className="text-sm font-semibold text-primary hover:underline"
          >
            {context.event.name} →
          </Link>
        </div>

        {context.siblings.length > 0 && (
          <div className="rounded-2xl border bg-white/90 p-3">
            <p className="text-xs uppercase text-muted-foreground mb-3">Соседние сеансы</p>
            <div className="space-y-2">
              {context.siblings.map((sibling) => {
                const status = mapSessionStatusToBadge(sibling.status)
                return (
                  <Link
                    key={sibling.id}
                    href={`/sessions/${sibling.id}/dashboard`}
                    className="flex items-center justify-between rounded-xl border bg-white/80 p-2.5 transition hover:bg-muted/50"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium">
                        {dateFormatter.format(new Date(sibling.date))} • {sibling.time}
                      </span>
                      <Badge variant="outline" className={`rounded-full border px-2 py-0.5 text-xs ${status.tone}`}>
                        {status.label}
                      </Badge>
                    </div>
                    <span className="text-xs font-medium text-muted-foreground">{sibling.soldPct}%</span>
                  </Link>
                )
              })}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

