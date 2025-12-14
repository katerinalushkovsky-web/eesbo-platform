"use client"

import { useMemo, useState } from "react"
import { MoreHorizontal } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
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

type PartnerStatus = "Активен" | "На проверке" | "Заблокирован"
type PartnerType = "Агент" | "Подрядчик" | "Арендатор" | "Поставщик"

interface PartnerRow {
  id: string
  name: string
  type: PartnerType
  channel: string
  model: string
  activeContracts: number
  status: PartnerStatus
  pendingContracts?: number
}

const partnersData: PartnerRow[] = [
  {
    id: "partner-1",
    name: "UzTickets",
    type: "Агент",
    channel: "Онлайн продажи",
    model: "Процент от продаж",
    activeContracts: 4,
    status: "Активен",
    pendingContracts: 1,
  },
  {
    id: "partner-2",
    name: "Samarkand Expo LLC",
    type: "Арендатор",
    channel: "Оффлайн касса",
    model: "Фикс аренда",
    activeContracts: 2,
    status: "На проверке",
  },
  {
    id: "partner-3",
    name: "iTicket",
    type: "Агент",
    channel: "Онлайн продажи",
    model: "Процент от продаж",
    activeContracts: 3,
    status: "Активен",
  },
  {
    id: "partner-4",
    name: "Aurora Production",
    type: "Подрядчик",
    channel: "Техподдержка",
    model: "Гибрид",
    activeContracts: 1,
    status: "Активен",
  },
  {
    id: "partner-5",
    name: "City Catering",
    type: "Поставщик",
    channel: "Кейтеринг",
    model: "Гибрид",
    activeContracts: 1,
    status: "Заблокирован",
    pendingContracts: 1,
  },
]

const partnerTypeOptions: PartnerType[] = ["Агент", "Подрядчик", "Арендатор", "Поставщик"]
const statusOptions: PartnerStatus[] = ["Активен", "На проверке", "Заблокирован"]

const statusVariantMap: Record<PartnerStatus, string> = {
  Активен: "bg-emerald-100 text-emerald-900 border-emerald-200",
  "На проверке": "bg-amber-100 text-amber-900 border-amber-200",
  Заблокирован: "bg-rose-100 text-rose-900 border-rose-200",
}

export function VenuePartnersTab() {
  const [typeFilter, setTypeFilter] = useState<string>("all")
  const [statusFilter, setStatusFilter] = useState<string>("all")

  const filteredPartners = useMemo(() => {
    return partnersData.filter((partner) => {
      const typeMatches = typeFilter === "all" || partner.type === typeFilter
      const statusMatches = statusFilter === "all" || partner.status === statusFilter
      return typeMatches && statusMatches
    })
  }, [typeFilter, statusFilter])

  const summary = useMemo(() => {
    const totalAgents = partnersData.filter((partner) => partner.type === "Агент").length
    const activeContracts = partnersData.reduce((acc, partner) => acc + partner.activeContracts, 0)
    const awaitingSignature = partnersData.reduce((acc, partner) => acc + (partner.pendingContracts ?? 0), 0)
    return { totalAgents, activeContracts, awaitingSignature }
  }, [])

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-3xl border bg-white/95 p-6 shadow-mac-soft lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-foreground">Партнёры и агенты</h2>
          <p className="text-sm text-muted-foreground">Агенты, подрядчики и контрагенты площадки</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button variant="outline" className="rounded-2xl border-foreground/30">
            Добавить партнёра
          </Button>
          <Button className="rounded-2xl">Создать договор</Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Агентов всего</p>
            <p className="mt-2 text-3xl font-semibold text-foreground">{summary.totalAgents}</p>
          </CardContent>
        </Card>
        <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Активных договоров</p>
            <p className="mt-2 text-3xl font-semibold text-foreground">{summary.activeContracts}</p>
          </CardContent>
        </Card>
        <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">В ожидании подписи</p>
            <p className="mt-2 text-3xl font-semibold text-foreground">{summary.awaitingSignature}</p>
          </CardContent>
        </Card>
      </div>

      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <CardTitle>Список партнёров</CardTitle>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-[200px] rounded-2xl border bg-white">
                <SelectValue placeholder="Тип партнёра" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Все типы</SelectItem>
                {partnerTypeOptions.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[200px] rounded-2xl border bg-white">
                <SelectValue placeholder="Статус" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Все статусы</SelectItem>
                {statusOptions.map((status) => (
                  <SelectItem key={status} value={status}>
                    {status}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Партнёр</TableHead>
                <TableHead>Тип</TableHead>
                <TableHead>Канал</TableHead>
                <TableHead>Модель сотрудничества</TableHead>
                <TableHead>Активных договоров</TableHead>
                <TableHead>Статус</TableHead>
                <TableHead className="text-right">Действия</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPartners.map((partner) => (
                <TableRow key={partner.id}>
                  <TableCell className="font-medium text-foreground">{partner.name}</TableCell>
                  <TableCell>{partner.type}</TableCell>
                  <TableCell>{partner.channel}</TableCell>
                  <TableCell>{partner.model}</TableCell>
                  <TableCell>
                    <Button variant="outline" size="sm" className="rounded-2xl">
                      {partner.activeContracts} открыть
                    </Button>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={`rounded-full border px-3 py-1 text-xs font-medium ${statusVariantMap[partner.status]}`}>
                      {partner.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="rounded-full">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>Открыть</DropdownMenuItem>
                        <DropdownMenuItem>Создать договор</DropdownMenuItem>
                        <DropdownMenuItem>Пауза сотрудничества</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
              {filteredPartners.length === 0 && (
                <TableRow>
                  <TableCell colSpan={7} className="py-10 text-center text-sm text-muted-foreground">
                    Нет партнёров по заданным фильтрам.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}


