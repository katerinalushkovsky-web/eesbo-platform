import { ShieldCheck } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

type VenueStatus = "Активна" | "На проверке" | "Приостановлена" | "Заблокирована"

const statusVariantMap: Record<VenueStatus, string> = {
  Активна: "bg-emerald-100 text-emerald-900 border-emerald-200",
  "На проверке": "bg-amber-100 text-amber-900 border-amber-200",
  Приостановлена: "bg-orange-100 text-orange-900 border-orange-200",
  Заблокирована: "bg-red-100 text-red-900 border-red-200",
}

export interface VenueHeaderProps {
  venue: {
    id: string
    name: string
    type: string
    city: string
    inn: string
    status: VenueStatus
  }
}

export function VenueHeader({ venue }: VenueHeaderProps) {
  return (
    <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
      <CardContent className="p-6">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div className="flex-1 min-w-[260px] space-y-3">
            <p className="text-xs uppercase tracking-wide text-muted-foreground">ID: {venue.id}</p>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-3xl font-semibold text-foreground">{venue.name}</h1>
              <Badge variant="outline" className={statusVariantMap[venue.status]}>
                {venue.status}
              </Badge>
            </div>
            <div className="text-sm text-muted-foreground">
              <p>Тип: {venue.type}</p>
              <p>Город: {venue.city}</p>
              <p>ИНН: {venue.inn}</p>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <ShieldCheck className="h-4 w-4 text-primary" />
              Данные из госреестра
            </div>
          </div>
          <div className="flex min-w-[220px] flex-col items-stretch gap-2">
            <Button className="rounded-2xl">Редактировать профиль</Button>
            <Button variant="ghost" className="rounded-2xl text-destructive hover:bg-destructive/10">
              Заблокировать площадку
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

