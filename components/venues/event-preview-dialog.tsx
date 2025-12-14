"use client"

import { useMemo } from "react"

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
import { SessionCreateDialog } from "@/components/venues/session-create-dialog"
import {
  EventStatus,
  SessionStatus,
  VenueEvent,
  VenueHall,
  VenueSession,
} from "@/components/venues/venue-data"

interface EventPreviewDialogProps {
  event: VenueEvent | null
  sessions: VenueSession[]
  halls: VenueHall[]
  onCreateSession: (session: VenueSession) => void
  onOpenChange: (event: VenueEvent | null) => void
}

const eventStatusVariantMap: Record<EventStatus, string> = {
  Черновик: "bg-zinc-100 text-zinc-900 border-zinc-200",
  Запланировано: "bg-sky-100 text-sky-900 border-sky-200",
  "В продаже": "bg-emerald-100 text-emerald-900 border-emerald-200",
  Завершено: "bg-violet-100 text-violet-900 border-violet-200",
  Отменено: "bg-rose-100 text-rose-900 border-rose-200",
}

const sessionStatusVariantMap: Record<SessionStatus, string> = {
  Черновик: "bg-zinc-100 text-zinc-900 border-zinc-200",
  Регистрация: "bg-sky-100 text-sky-900 border-sky-200",
  "В продаже": "bg-emerald-100 text-emerald-900 border-emerald-200",
  Завершён: "bg-violet-100 text-violet-900 border-violet-200",
  Отменён: "bg-rose-100 text-rose-900 border-rose-200",
}

const formatNumber = (value: number) => new Intl.NumberFormat("ru-RU").format(value)

export function EventPreviewDialog({
  event,
  sessions,
  halls,
  onCreateSession,
  onOpenChange,
}: EventPreviewDialogProps) {
  const open = Boolean(event)

  const eventSessions = useMemo(
    () => (event ? sessions.filter((session) => session.eventId === event.id) : []),
    [event, sessions],
  )

  const totals = useMemo(() => {
    const totalSessions = eventSessions.length
    const totalCapacity = eventSessions.reduce((acc, session) => acc + session.capacity, 0)
    const totalSold = eventSessions.reduce((acc, session) => acc + session.sold, 0)
    const estimatedRevenue = eventSessions.reduce((acc, session) => acc + session.sold * (session.basePrice ?? 0), 0)
    const loadFactor = totalCapacity ? Math.round((totalSold / totalCapacity) * 100) : 0

    return {
      totalSessions,
      totalCapacity,
      totalSold,
      loadFactor,
      estimatedRevenue,
    }
  }, [eventSessions])

  const fundContracts = event
    ? [
        { id: `${event.id}-FND`, type: "Рамочный договор с фондом", status: "Подписан" },
        { id: `${event.id}-AGT`, type: "Договор с агентом", status: "Черновик" },
      ]
    : []

  const riskFlags = useMemo(() => {
    const flags: string[] = []
    if (totals.loadFactor < 40) {
      flags.push("Низкая загрузка (<40%)")
    }
    if (!eventSessions.some((session) => session.status === "В продаже")) {
      flags.push("Нет активных сеансов в продаже")
    }
    if (!flags.length) {
      flags.push("Критичных рисков не выявлено")
    }
    return flags
  }, [totals.loadFactor, eventSessions])

  const channelStats = useMemo(() => {
    const boxOffice = eventSessions.filter((session) => session.allowBoxOffice).length
    const agents = eventSessions.filter((session) => session.allowAgents).length
    const online = eventSessions.length // базовый онлайн-канал платформы
    return [
      { label: "Касса площадки", value: boxOffice },
      { label: "Агентские продажи", value: agents },
      { label: "Онлайн-каналы EESBO", value: online },
    ]
  }, [eventSessions])

  const hallMap = useMemo(
    () =>
      halls.reduce<Record<string, VenueHall>>((acc, hall) => {
        acc[hall.id] = hall
        return acc
      }, {}),
    [halls],
  )

  return (
    <Dialog open={open} onOpenChange={(value) => !value && onOpenChange(null)}>
      <DialogContent className="max-w-5xl">
        <DialogHeader>
          <div className="space-y-4">
            <DialogTitle className="text-2xl font-semibold">{event?.name}</DialogTitle>
            {event && (
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                  <Badge variant="outline" className={`${eventStatusVariantMap[event.status]} text-xs`}>
                    {event.status}
                  </Badge>
                  <span>{event.type}</span>
                  <span>
                    {new Date(event.startDate).toLocaleDateString("ru-RU")} —{" "}
                    {new Date(event.endDate).toLocaleDateString("ru-RU")}
                  </span>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline">Редактировать</Button>
                  <Button variant="ghost" className="text-rose-600 hover:text-rose-700">
                    Архивировать
                  </Button>
                </div>
              </div>
            )}
          </div>
        </DialogHeader>

        {event && (
          <div className="space-y-6">
            <Card className="shadow-mac-soft">
              <CardHeader>
                <CardTitle>Сводка по мероприятию</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <div className="rounded-2xl border bg-white/70 p-4">
                    <p className="text-sm text-muted-foreground">Всего сеансов</p>
                    <p className="text-2xl font-semibold">{totals.totalSessions}</p>
                  </div>
                  <div className="rounded-2xl border bg-white/70 p-4">
                    <p className="text-sm text-muted-foreground">Всего билетов</p>
                    <p className="text-2xl font-semibold">{formatNumber(totals.totalCapacity)}</p>
                  </div>
                  <div className="rounded-2xl border bg-white/70 p-4">
                    <p className="text-sm text-muted-foreground">Продано билетов</p>
                    <p className="text-2xl font-semibold">{formatNumber(totals.totalSold)}</p>
                  </div>
                  <div className="rounded-2xl border bg-white/70 p-4">
                    <p className="text-sm text-muted-foreground">Загрузка залов</p>
                    <p className="text-2xl font-semibold">{totals.loadFactor}%</p>
                  </div>
                  <div className="rounded-2xl border bg-white/70 p-4">
                    <p className="text-sm text-muted-foreground">Предварительная выручка</p>
                    <p className="text-2xl font-semibold">{formatNumber(totals.estimatedRevenue)} сум</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-mac-soft">
              <CardHeader>
                <CardTitle>Фонд: надзор и контроль</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm font-medium text-foreground">Связанные договоры</p>
                  <div className="mt-2 space-y-2">
                    {fundContracts.map((contract) => (
                      <div
                        key={contract.id}
                        className="flex items-center justify-between rounded-2xl border bg-white/60 px-3 py-2 text-sm"
                      >
                        <div>
                          <p className="font-medium">{contract.type}</p>
                          <p className="text-xs text-muted-foreground">№ {contract.id}</p>
                        </div>
                        <Badge variant="outline">{contract.status}</Badge>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium text-foreground">Риски и флаги</p>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-muted-foreground">
                    {riskFlags.map((flag) => (
                      <li key={flag}>{flag}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="text-sm font-medium text-foreground">Каналы продаж</p>
                  <div className="mt-2 grid gap-3 sm:grid-cols-3">
                    {channelStats.map((channel) => (
                      <div key={channel.label} className="rounded-2xl border bg-white/70 p-3 text-sm">
                        <p className="font-medium">{channel.label}</p>
                        <p className="text-xs text-muted-foreground">{channel.value} сеансов</p>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-mac-soft">
              <CardHeader className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <CardTitle>Площадка: операционная работа</CardTitle>
                <SessionCreateDialog event={event} halls={halls} onCreate={onCreateSession}>
                  <Button size="sm" variant="outline">
                    Добавить сеанс
                  </Button>
                </SessionCreateDialog>
              </CardHeader>
              <CardContent>
                <div className="rounded-2xl border bg-white/95 p-2">
                  <Table className="table-fixed">
                    <TableHeader>
                      <TableRow>
                        <TableHead>Дата и время</TableHead>
                        <TableHead>Зал</TableHead>
                        <TableHead>Статус</TableHead>
                        <TableHead>Вместимость</TableHead>
                        <TableHead>Продано</TableHead>
                        <TableHead className="text-right">Действия</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {eventSessions.length > 0 ? (
                        eventSessions.map((session) => (
                          <TableRow key={session.id}>
                            <TableCell>
                              {new Date(session.date).toLocaleDateString("ru-RU")} {session.time}
                            </TableCell>
                            <TableCell>{hallMap[session.hallId]?.name ?? "—"}</TableCell>
                            <TableCell>
                              <Badge variant="outline" className={`${sessionStatusVariantMap[session.status]} text-xs`}>
                                {session.status}
                              </Badge>
                            </TableCell>
                            <TableCell>{session.capacity}</TableCell>
                            <TableCell>{session.sold}</TableCell>
                            <TableCell className="text-right space-x-2">
                              <Button variant="ghost" size="sm" onClick={() => console.log("Открыть сеанс", session.id)}>
                                Открыть сеанс
                              </Button>
                              <Button variant="outline" size="sm" onClick={() => console.log("Настройки билетов", session.id)}>
                                Настроить билеты
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))
                      ) : (
                        <TableRow>
                          <TableCell colSpan={6} className="py-10 text-center text-sm text-muted-foreground">
                            Сеансы не добавлены.
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}


