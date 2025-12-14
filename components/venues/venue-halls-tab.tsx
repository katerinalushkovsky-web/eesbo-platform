"use client"

import Link from "next/link"
import { Building2 } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { VenueHall } from "@/components/venues/venue-data"

interface VenueHallsTabProps {
  halls: VenueHall[]
}

const statusLabelMap: Record<VenueHall["status"], string> = {
  active: "Активный",
  inactive: "Неактивен",
}

const statusBadgeMap: Record<VenueHall["status"], string> = {
  active: "bg-emerald-100 text-emerald-900 border-emerald-200",
  inactive: "bg-slate-100 text-slate-800 border-slate-200",
}

export function VenueHallsTab({ halls }: VenueHallsTabProps) {
  return (
    <div className="space-y-6">
      <Card className="shadow-mac-soft">
        <CardHeader>
          <CardTitle>Залы</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {halls.map((hall) => (
            <Card key={hall.id} className="rounded-2xl border bg-white/95">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <div className="space-y-1">
                  <p className="text-xs uppercase text-muted-foreground">Зал</p>
                  <Link href={`/halls/${hall.id}`} className="text-lg font-semibold text-primary hover:underline">
                    {hall.name}
                  </Link>
                  <p className="text-sm text-muted-foreground">{hall.type}</p>
                </div>
                <Badge variant="outline" className={`rounded-full px-3 py-1 text-xs font-medium ${statusBadgeMap[hall.status]}`}>
                  {statusLabelMap[hall.status]}
                </Badge>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Building2 className="h-4 w-4 text-primary" />
                  Вместимость:&nbsp;
                  <span className="font-medium text-foreground">до {hall.capacity.toLocaleString("ru-RU")} человек</span>
                </div>
                <div className="rounded-2xl border bg-muted/30 p-3 text-xs text-muted-foreground">
                  {hall.status === "inactive"
                    ? hall.note || "Зал временно недоступен. Уточните причину у администрации."
                    : "Зал активен и доступен для бронирования."}
                </div>
              </CardContent>
            </Card>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}



