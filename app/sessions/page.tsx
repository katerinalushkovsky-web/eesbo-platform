"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { SessionListTable } from "@/components/sessions/session-list-table"
import { SessionListItem } from "@/lib/types/sessions"
import { mapSessionStatusToBadge, mapSalesStatusToBadge } from "@/lib/mock/sessions-data"
import { useRouter } from "next/navigation"

const dateFormatter = new Intl.DateTimeFormat("ru-RU", { 
  day: "2-digit", 
  month: "2-digit",
  hour: "2-digit",
  minute: "2-digit"
})

export default function SessionsPage() {
  const router = useRouter()
  const [sessions, setSessions] = useState<SessionListItem[]>([])
  const [sessionsNow, setSessionsNow] = useState<SessionListItem[]>([])
  const [sessionsUpcoming, setSessionsUpcoming] = useState<SessionListItem[]>([])
  const [loading, setLoading] = useState(true)
  
  // Фильтры
  const [dateFilter, setDateFilter] = useState<string>("")
  const [eventFilter, setEventFilter] = useState<string>("")
  const [hallFilter, setHallFilter] = useState<string>("")
  const [sessionStatusFilter, setSessionStatusFilter] = useState<string>("")
  const [salesStatusFilter, setSalesStatusFilter] = useState<string>("")
  const [problemsOnly, setProblemsOnly] = useState(false)

  useEffect(() => {
    loadData()
  }, [dateFilter, eventFilter, hallFilter, sessionStatusFilter, salesStatusFilter, problemsOnly])

  const loadData = async () => {
    setLoading(true)
    
    // Загружаем основные данные
    const params = new URLSearchParams()
    if (dateFilter) params.set("date", dateFilter)
    if (eventFilter) params.set("eventId", eventFilter)
    if (hallFilter) params.set("hall", hallFilter)
    if (sessionStatusFilter) params.set("sessionStatus", sessionStatusFilter)
    if (salesStatusFilter) params.set("salesStatus", salesStatusFilter)
    if (problemsOnly) params.set("problemsOnly", "true")
    
    const [mainRes, nowRes, upcomingRes] = await Promise.all([
      fetch(`/api/sessions?${params.toString()}`),
      fetch("/api/sessions?scope=now"),
      fetch("/api/sessions?scope=upcoming"),
    ])
    
    const [mainData, nowData, upcomingData] = await Promise.all([
      mainRes.json(),
      nowRes.json(),
      upcomingRes.json(),
    ])
    
    setSessions(mainData)
    setSessionsNow(nowData)
    setSessionsUpcoming(upcomingData)
    setLoading(false)
  }

  const setDateFilterQuick = (type: "today" | "tomorrow") => {
    const date = new Date()
    if (type === "tomorrow") {
      date.setDate(date.getDate() + 1)
    }
    setDateFilter(date.toISOString().split("T")[0])
  }

  return (
    <div className="space-y-6">
      <Card className="shadow-mac-soft">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Сеансы</CardTitle>
            <CardDescription>Управление сеансами мероприятий</CardDescription>
          </div>
          <Button className="rounded-2xl">Создать сеанс</Button>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Быстрые фильтры по дате */}
          <div className="flex flex-wrap gap-2">
            <Button
              variant={dateFilter === new Date().toISOString().split("T")[0] ? "default" : "outline"}
              size="sm"
              className="rounded-2xl"
              onClick={() => setDateFilterQuick("today")}
            >
              Сегодня
            </Button>
            <Button
              variant={dateFilter === new Date(Date.now() + 86400000).toISOString().split("T")[0] ? "default" : "outline"}
              size="sm"
              className="rounded-2xl"
              onClick={() => setDateFilterQuick("tomorrow")}
            >
              Завтра
            </Button>
            <Button
              variant={!dateFilter ? "default" : "outline"}
              size="sm"
              className="rounded-2xl"
              onClick={() => setDateFilter("")}
            >
              Все даты
            </Button>
          </div>

          {/* Блок "Сейчас" */}
          {!dateFilter && (sessionsNow.length > 0 || sessionsUpcoming.length > 0) && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Сейчас</h3>
              
              {sessionsNow.length > 0 && (
                <div className="rounded-3xl border bg-white/95 p-4 shadow-mac-soft">
                  <h4 className="mb-3 text-sm font-semibold uppercase text-muted-foreground">
                    Идут сейчас ({sessionsNow.length})
                  </h4>
                  <div className="space-y-2">
                    {sessionsNow.map((session) => (
                      <SessionNowCard key={session.id} session={session} router={router} />
                    ))}
                  </div>
                </div>
              )}

              {sessionsUpcoming.length > 0 && (
                <div className="rounded-3xl border bg-white/95 p-4 shadow-mac-soft">
                  <h4 className="mb-3 text-sm font-semibold uppercase text-muted-foreground">
                    Начнутся в ближайшие 2 часа ({sessionsUpcoming.length})
                  </h4>
                  <div className="space-y-2">
                    {sessionsUpcoming.map((session) => (
                      <SessionNowCard key={session.id} session={session} router={router} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Фильтры */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold uppercase text-muted-foreground">Фильтры</h3>
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
              <Input
                placeholder="Поиск по мероприятию..."
                value={eventFilter}
                onChange={(e) => setEventFilter(e.target.value)}
                className="rounded-2xl"
              />
              <Input
                placeholder="Поиск по залу..."
                value={hallFilter}
                onChange={(e) => setHallFilter(e.target.value)}
                className="rounded-2xl"
              />
              <Select value={sessionStatusFilter} onValueChange={setSessionStatusFilter}>
                <SelectTrigger className="rounded-2xl">
                  <SelectValue placeholder="Статус сеанса" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Все статусы</SelectItem>
                  <SelectItem value="Запланирован">Запланирован</SelectItem>
                  <SelectItem value="Идёт">Идёт</SelectItem>
                  <SelectItem value="Завершён">Завершён</SelectItem>
                  <SelectItem value="Отменён">Отменён</SelectItem>
                </SelectContent>
              </Select>
              <Select value={salesStatusFilter} onValueChange={setSalesStatusFilter}>
                <SelectTrigger className="rounded-2xl">
                  <SelectValue placeholder="Статус продаж" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Все статусы</SelectItem>
                  <SelectItem value="Открыты">Открыты</SelectItem>
                  <SelectItem value="Пауза">Пауза</SelectItem>
                  <SelectItem value="Закрыты">Закрыты</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant={problemsOnly ? "default" : "outline"}
                size="sm"
                className="rounded-2xl"
                onClick={() => setProblemsOnly(!problemsOnly)}
              >
                {problemsOnly ? "✓ " : ""}Только проблемные
              </Button>
              {(dateFilter || eventFilter || hallFilter || sessionStatusFilter || salesStatusFilter || problemsOnly) && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="rounded-2xl"
                  onClick={() => {
                    setDateFilter("")
                    setEventFilter("")
                    setHallFilter("")
                    setSessionStatusFilter("")
                    setSalesStatusFilter("")
                    setProblemsOnly(false)
                  }}
                >
                  Сбросить фильтры
                </Button>
              )}
            </div>
          </div>

          {/* Таблица сеансов */}
          {loading ? (
            <div className="rounded-3xl border bg-white/95 p-8 text-center text-sm text-muted-foreground shadow-mac-soft">
              Загрузка...
            </div>
          ) : (
            <SessionListTable sessions={sessions} />
          )}
        </CardContent>
      </Card>
    </div>
  )
}

function SessionNowCard({ session, router }: { session: SessionListItem; router: any }) {
  const sessionStatus = mapSessionStatusToBadge(session.sessionStatus)
  const salesStatus = mapSalesStatusToBadge(session.salesStatus)

  return (
    <div className="flex flex-col gap-3 rounded-2xl border bg-white/90 p-3 transition hover:bg-muted/50 md:flex-row md:items-center md:justify-between">
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold">{session.time}</span>
          <Badge variant="outline" className={`rounded-full border px-2 py-0.5 text-xs ${sessionStatus.tone}`}>
            {sessionStatus.label}
          </Badge>
          <Badge variant="outline" className={`rounded-full border px-2 py-0.5 text-xs ${salesStatus.tone}`}>
            {salesStatus.label}
          </Badge>
        </div>
        <p className="text-sm font-medium text-foreground">{session.eventName}</p>
        <p className="text-xs text-muted-foreground">
          {session.venue} • {session.hall}
        </p>
      </div>
      
      <div className="flex flex-wrap items-center gap-3">
        <div className="space-y-1">
          <p className="text-xs text-muted-foreground">Продано / вместимость</p>
          <div className="flex items-center gap-2">
            <div className="h-1.5 w-32 overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full bg-emerald-500 transition-all"
                style={{ width: `${Math.min(100, session.soldPct)}%` }}
              />
            </div>
            <span className="text-xs font-semibold">{session.soldPct}%</span>
          </div>
        </div>
        
        {session.passedThrough > 0 && (
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">Прошло / продано</p>
            <div className="flex items-center gap-2">
              <div className="h-1.5 w-32 overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full bg-blue-500 transition-all"
                  style={{ width: `${Math.min(100, session.passedPct)}%` }}
                />
              </div>
              <span className="text-xs font-semibold">{session.passedPct}%</span>
            </div>
          </div>
        )}
        
        <Button
          size="sm"
          variant="outline"
          className="rounded-2xl"
          onClick={() => router.push(`/sessions/${session.id}/dashboard`)}
        >
          Открыть
        </Button>
      </div>
    </div>
  )
}
