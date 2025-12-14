"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { Filter, LayoutGrid, MapPin, Rows, Search } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

type VenueType = "theatre" | "museum" | "hotel" | "stadium" | "cinema" | "concert"
type VenueStatus = "active" | "pending" | "suspended" | "blocked"
type RiskLevel = "ok" | "low-load" | "no-events"

interface RegistryVenue {
  id: string
  name: string
  type: VenueType
  city: string
  inn: string
  status: VenueStatus
  activeEvents: number
  avgLoad: number
  monthlyEvents: number
  lastActivity: string
}

const typeLabelMap: Record<VenueType, string> = {
  theatre: "Театр",
  museum: "Музей",
  hotel: "Гостиница",
  stadium: "Стадион",
  cinema: "Кинотеатр",
  concert: "Концертный зал",
}

const statusLabelMap: Record<VenueStatus, string> = {
  active: "Активна",
  pending: "На проверке",
  suspended: "Приостановлена",
  blocked: "Заблокирована",
}

const statusBadgeMap: Record<VenueStatus, string> = {
  active: "bg-emerald-100 text-emerald-900 border-emerald-200",
  pending: "bg-amber-100 text-amber-900 border-amber-200",
  suspended: "bg-orange-100 text-orange-900 border-orange-200",
  blocked: "bg-red-100 text-red-900 border-red-200",
}

const venuesData: RegistryVenue[] = [
  {
    id: "venue-001",
    name: "Ташкентский театр",
    type: "theatre",
    city: "Ташкент",
    inn: "3023456789",
    status: "active",
    activeEvents: 24,
    avgLoad: 82,
    monthlyEvents: 12,
    lastActivity: "2024-05-22",
  },
  {
    id: "venue-002",
    name: "Музей Афросиаб",
    type: "museum",
    city: "Самарканд",
    inn: "3098124567",
    status: "pending",
    activeEvents: 8,
    avgLoad: 54,
    monthlyEvents: 4,
    lastActivity: "2024-05-18",
  },
  {
    id: "venue-003",
    name: "Bukhara Expo Center",
    type: "concert",
    city: "Бухара",
    inn: "3005679812",
    status: "active",
    activeEvents: 28,
    avgLoad: 78,
    monthlyEvents: 14,
    lastActivity: "2024-05-25",
  },
  {
    id: "venue-004",
    name: "Хива Hall",
    type: "concert",
    city: "Хива",
    inn: "3045678921",
    status: "suspended",
    activeEvents: 5,
    avgLoad: 38,
    monthlyEvents: 3,
    lastActivity: "2024-05-10",
  },
  {
    id: "venue-005",
    name: "Гостиница «Чорсу»",
    type: "hotel",
    city: "Нукус",
    inn: "3056789123",
    status: "active",
    activeEvents: 6,
    avgLoad: 41,
    monthlyEvents: 2,
    lastActivity: "2024-05-20",
  },
  {
    id: "venue-006",
    name: "Кинотеатр «Янги авлод»",
    type: "cinema",
    city: "Наманган",
    inn: "3034598761",
    status: "blocked",
    activeEvents: 0,
    avgLoad: 0,
    monthlyEvents: 0,
    lastActivity: "2024-04-28",
  },
  {
    id: "venue-007",
    name: "Стадион Регистан",
    type: "stadium",
    city: "Самарканд",
    inn: "3051239876",
    status: "active",
    activeEvents: 17,
    avgLoad: 66,
    monthlyEvents: 9,
    lastActivity: "2024-05-24",
  },
  {
    id: "venue-008",
    name: "Aurora Hotel & Events",
    type: "hotel",
    city: "Ташкент",
    inn: "3012349876",
    status: "pending",
    activeEvents: 3,
    avgLoad: 32,
    monthlyEvents: 1,
    lastActivity: "2024-05-15",
  },
  {
    id: "venue-009",
    name: "Samarkand Cinema",
    type: "cinema",
    city: "Самарканд",
    inn: "3076543210",
    status: "active",
    activeEvents: 9,
    avgLoad: 59,
    monthlyEvents: 5,
    lastActivity: "2024-05-19",
  },
  {
    id: "venue-010",
    name: "Театр Ilkhom",
    type: "theatre",
    city: "Ташкент",
    inn: "3019876543",
    status: "active",
    activeEvents: 20,
    avgLoad: 88,
    monthlyEvents: 11,
    lastActivity: "2024-05-23",
  },
]

const typeFilterOptions = [{ label: "Все типы", value: "all" }, ...Object.entries(typeLabelMap).map(([value, label]) => ({ value, label }))]
const statusFilterOptions = [
  { label: "Все статусы", value: "all" },
  ...Object.entries(statusLabelMap).map(([value, label]) => ({ value, label })),
]

const riskMap: Record<RiskLevel, { label: string; className: string }> = {
  ok: { label: "Без рисков", className: "bg-emerald-50 text-emerald-900 border-emerald-100" },
  "low-load": { label: "Низкая загрузка", className: "bg-amber-50 text-amber-900 border-amber-100" },
  "no-events": { label: "Нет мероприятий", className: "bg-slate-100 text-slate-900 border-slate-200" },
}

function getRisk(venue: RegistryVenue): RiskLevel {
  if (venue.activeEvents === 0) return "no-events"
  if (venue.avgLoad < 40) return "low-load"
  return "ok"
}

export default function VenuesPage() {
  const [search, setSearch] = useState("")
  const [typeFilter, setTypeFilter] = useState<VenueType | "all">("all")
  const [statusFilter, setStatusFilter] = useState<VenueStatus | "all">("all")
  const [cityFilter, setCityFilter] = useState<string>("all")
  const [viewMode, setViewMode] = useState<"table" | "cards">("table")

  const cities = useMemo(() => {
    const unique = Array.from(new Set(venuesData.map((venue) => venue.city)))
    return ["Все города", ...unique]
  }, [])

  const summary = useMemo(() => {
    const total = venuesData.length
    const active = venuesData.filter((venue) => venue.status === "active").length
    const pending = venuesData.filter((venue) => venue.status === "pending").length
    const blocked = venuesData.filter((venue) => venue.status === "blocked").length
    const cityStats = venuesData.reduce<Record<string, number>>((acc, venue) => {
      acc[venue.city] = (acc[venue.city] ?? 0) + 1
      return acc
    }, {})
    const topCity = Object.entries(cityStats).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "—"
    const topVenues = [...venuesData].sort((a, b) => b.activeEvents - a.activeEvents).slice(0, 5)
    return {
      total,
      active,
      pending,
      blocked,
      cities: Object.keys(cityStats).length,
      topCity,
      topVenues,
    }
  }, [])

  const filteredVenues = useMemo(() => {
    return venuesData.filter((venue) => {
      const searchMatch =
        venue.name.toLowerCase().includes(search.toLowerCase()) ||
        venue.inn.toLowerCase().includes(search.toLowerCase())
      const typeMatch = typeFilter === "all" || venue.type === typeFilter
      const statusMatch = statusFilter === "all" || venue.status === statusFilter
      const cityMatch = cityFilter === "all" || venue.city === cityFilter
      return searchMatch && typeMatch && statusMatch && cityMatch
    })
  }, [search, typeFilter, statusFilter, cityFilter])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-foreground">Площадки фонда</h1>
        <p className="text-sm text-muted-foreground">Стратегический реестр всех подключённых площадок по стране.</p>
      </div>
      <VenuesSummary summary={summary} />
      <VenuesFilters
        search={search}
        onSearchChange={setSearch}
        typeFilter={typeFilter}
        onTypeChange={(value) => setTypeFilter(value as VenueType | "all")}
        statusFilter={statusFilter}
        onStatusChange={(value) => setStatusFilter(value as VenueStatus | "all")}
        cityFilter={cityFilter}
        onCityChange={setCityFilter}
        cities={cities}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
      />
      {viewMode === "table" ? <VenuesTable venues={filteredVenues} /> : <VenuesCards venues={filteredVenues} />}
    </div>
  )
}

function VenuesSummary({
  summary,
}: {
  summary: { total: number; active: number; pending: number; blocked: number; cities: number; topCity: string; topVenues: RegistryVenue[] }
}) {
  const cards = [
    { label: "Всего площадок", value: summary.total },
    { label: "Активных", value: summary.active },
    { label: "На модерации", value: summary.pending },
    { label: "Заблокированных", value: summary.blocked },
    { label: "Города", value: summary.cities },
    { label: "ТОП-город", value: summary.topCity },
  ]

  return (
    <Card className="shadow-mac-soft">
      <CardHeader className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <CardTitle>Сводка по площадкам</CardTitle>
        <div className="rounded-2xl border bg-white/80 p-3 text-sm text-muted-foreground">
          <p className="font-medium text-foreground">ТОП-5 по количеству мероприятий</p>
          <ul className="mt-2 space-y-1">
            {summary.topVenues.map((venue) => (
              <li key={venue.id} className="flex items-center justify-between text-xs">
                <span>{venue.name}</span>
                <span className="font-semibold text-foreground">{venue.activeEvents}</span>
              </li>
            ))}
          </ul>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {cards.map((metric) => (
            <div key={metric.label} className="rounded-2xl border bg-white/80 p-4">
              <p className="text-sm text-muted-foreground">{metric.label}</p>
              <p className="text-2xl font-semibold text-foreground">{metric.value}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

function VenuesFilters({
  search,
  onSearchChange,
  typeFilter,
  onTypeChange,
  statusFilter,
  onStatusChange,
  cityFilter,
  onCityChange,
  cities,
  viewMode,
  onViewModeChange,
}: {
  search: string
  onSearchChange: (value: string) => void
  typeFilter: VenueType | "all"
  onTypeChange: (value: VenueType | "all") => void
  statusFilter: VenueStatus | "all"
  onStatusChange: (value: VenueStatus | "all") => void
  cityFilter: string
  onCityChange: (value: string) => void
  cities: string[]
  viewMode: "table" | "cards"
  onViewModeChange: (value: "table" | "cards") => void
}) {
  return (
    <Card className="shadow-mac-soft">
      <CardContent className="space-y-4 pt-6">
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          <div className="flex items-center gap-2 rounded-2xl border bg-white px-3 py-2">
            <Search className="h-4 w-4 text-muted-foreground" />
            <Input
              className="border-0 bg-transparent shadow-none focus-visible:ring-0"
              placeholder="Поиск по названию или ИНН"
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
            />
          </div>
          <Select value={typeFilter} onValueChange={(value) => onTypeChange(value as VenueType | "all")}>
            <SelectTrigger className="rounded-2xl border bg-white">
              <SelectValue placeholder="Тип площадки" />
            </SelectTrigger>
            <SelectContent>
              {typeFilterOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={statusFilter} onValueChange={(value) => onStatusChange(value as VenueStatus | "all")}>
            <SelectTrigger className="rounded-2xl border bg-white">
              <SelectValue placeholder="Статус" />
            </SelectTrigger>
            <SelectContent>
              {statusFilterOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={cityFilter} onValueChange={onCityChange}>
            <SelectTrigger className="rounded-2xl border bg-white">
              <SelectValue placeholder="Город" />
            </SelectTrigger>
            <SelectContent>
              {cities.map((city) => (
                <SelectItem key={city} value={city === "Все города" ? "all" : city}>
                  {city}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="inline-flex items-center rounded-2xl border bg-white p-1">
            <Button
              variant={viewMode === "table" ? "default" : "ghost"}
              className="gap-2 rounded-2xl"
              onClick={() => onViewModeChange("table")}
            >
              <Rows className="h-4 w-4" />
              Таблица
            </Button>
            <Button
              variant={viewMode === "cards" ? "default" : "ghost"}
              className="gap-2 rounded-2xl"
              onClick={() => onViewModeChange("cards")}
            >
              <LayoutGrid className="h-4 w-4" />
              Карточки
            </Button>
          </div>
          <Button className="rounded-2xl shadow-mac-soft">
            <Filter className="mr-2 h-4 w-4" />
            Добавить площадку
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

function VenuesTable({ venues }: { venues: RegistryVenue[] }) {
  return (
    <Card className="shadow-mac-soft">
      <CardContent className="space-y-4 pt-6">
        <Table className="table-fixed">
          <TableHeader>
            <TableRow>
              <TableHead>Название</TableHead>
              <TableHead>Тип</TableHead>
              <TableHead>Город</TableHead>
              <TableHead>Статус</TableHead>
              <TableHead>Активных мероприятий</TableHead>
              <TableHead>Средняя загрузка</TableHead>
              <TableHead>Последняя активность</TableHead>
              <TableHead>Флаг риска</TableHead>
              <TableHead className="text-right">Действия</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {venues.length ? (
              venues.map((venue) => {
                const risk = getRisk(venue)
                return (
                  <TableRow key={venue.id}>
                    <TableCell className="font-medium">{venue.name}</TableCell>
                    <TableCell>{typeLabelMap[venue.type]}</TableCell>
                    <TableCell>{venue.city}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={`rounded-full px-3 py-1 text-xs font-medium ${statusBadgeMap[venue.status]}`}>
                        {statusLabelMap[venue.status]}
                      </Badge>
                    </TableCell>
                    <TableCell>{venue.activeEvents}</TableCell>
                    <TableCell>{venue.avgLoad}%</TableCell>
                    <TableCell>{new Date(venue.lastActivity).toLocaleDateString("ru-RU")}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={`rounded-full px-3 py-1 text-xs font-medium ${riskMap[risk].className}`}>
                        {riskMap[risk].label}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button size="sm" variant="outline" asChild>
                        <Link href={`/venues/${venue.id}`}>Открыть</Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                )
              })
            ) : (
              <TableRow>
                <TableCell colSpan={9} className="py-10 text-center text-sm text-muted-foreground">
                  Площадки не найдены. Измените параметры фильтрации.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}

function VenuesCards({ venues }: { venues: RegistryVenue[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {venues.length ? (
        venues.map((venue) => {
          const risk = getRisk(venue)
          const tags: string[] = []
          if (venue.activeEvents > 15 || venue.avgLoad > 75) tags.push("Популярная")
          if (risk === "low-load") tags.push("Низкая загрузка")
          if (risk === "no-events") tags.push("Нет мероприятий")

          return (
            <Card key={venue.id} className="rounded-3xl border bg-white/95 shadow-mac-soft">
              <CardHeader className="space-y-1">
                <p className="text-xs uppercase text-muted-foreground">{typeLabelMap[venue.type]}</p>
                <CardTitle className="text-xl font-semibold">{venue.name}</CardTitle>
                <p className="text-sm text-muted-foreground flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-primary" />
                  {venue.city}
                </p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-2xl border bg-muted/20 p-3">
                    <p className="text-xs uppercase text-muted-foreground">Мероприятий / мес</p>
                    <p className="text-lg font-semibold">{venue.monthlyEvents}</p>
                  </div>
                  <div className="rounded-2xl border bg-muted/20 p-3">
                    <p className="text-xs uppercase text-muted-foreground">Средняя загрузка</p>
                    <p className="text-lg font-semibold">{venue.avgLoad}%</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {tags.length === 0 ? (
                    <Badge variant="outline" className="rounded-full bg-emerald-50 text-emerald-900 border-emerald-100">
                      Без рисков
                    </Badge>
                  ) : (
                    tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="rounded-full bg-white text-muted-foreground">
                        {tag}
                      </Badge>
                    ))
                  )}
                </div>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>Последняя активность</span>
                  <span className="font-medium text-foreground">{new Date(venue.lastActivity).toLocaleDateString("ru-RU")}</span>
                </div>
                <Button className="w-full rounded-2xl" asChild>
                  <Link href={`/venues/${venue.id}`}>Открыть профиль</Link>
                </Button>
              </CardContent>
            </Card>
          )
        })
      ) : (
        <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
          <CardContent className="py-16 text-center text-sm text-muted-foreground">
            Не найдено площадок по текущим фильтрам.
          </CardContent>
        </Card>
      )}
    </div>
  )
}

