"use client"

import { useRouter } from "next/navigation"
import { type ComponentType, type KeyboardEvent, type MouseEvent, useMemo, useState } from "react"
import { FileSignature, Handshake, Wrench } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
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
import { ContractListItem, ContractStatus, ContractType, CooperationTerms } from "@/components/contracts/types"
import { contractListMock } from "@/components/contracts/mock-contracts"
import { VenueContractCreateDialog } from "@/components/venues/venue-contract-create-dialog"

const typeOptions: Array<"Все" | ContractType> = ["Все", "Договор с агентом", "Договор аренды зала", "Договор обслуживания"]

const statusOptions: Array<"Все" | ContractStatus> = ["Все", "draft", "pending", "signed", "archived"]

const statusMap: Record<ContractStatus, string> = {
  draft: "bg-slate-50 text-slate-600 border-slate-200",
  pending: "bg-amber-50 text-amber-600 border-amber-200",
  signed: "bg-emerald-50 text-emerald-600 border-emerald-200",
  archived: "bg-slate-50 text-slate-500 border-slate-200",
}

const statusLabel: Record<ContractStatus, string> = {
  draft: "Черновик",
  pending: "Ожидает подписи",
  signed: "Подписан",
  archived: "Архив",
}

const typeIconMap: Record<ContractType, ComponentType<{ className?: string }>> = {
  "Договор с агентом": Handshake,
  "Договор аренды зала": FileSignature,
  "Договор обслуживания": Wrench,
}

const dateTimeFormatter = new Intl.DateTimeFormat("ru-RU", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
})

function formatCollaboration(terms: CooperationTerms) {
  switch (terms.kind) {
    case "share":
      return `Площадка ${terms.venueShare}% / Партнёр ${terms.partnerShare}%`
    case "rental":
      return terms.label ?? "Фиксированная аренда"
    case "service":
      return terms.description
    default:
      return "-"
  }
}

const formatDateTime = (value?: string) => {
  if (!value) return undefined

  const parts = dateTimeFormatter.formatToParts(new Date(value))
  const partMap = Object.fromEntries(parts.map(({ type, value: partValue }) => [type, partValue]))
  const day = partMap.day as string | undefined
  const month = partMap.month as string | undefined
  const year = partMap.year as string | undefined
  const hour = partMap.hour as string | undefined
  const minute = partMap.minute as string | undefined

  if (day && month && year && hour && minute) {
    return `${day}.${month}.${year} ${hour}:${minute}`
  }

  return dateTimeFormatter.format(new Date(value)).replace(/\s*,\s*/, " ")
}

const isInteractiveElement = (target: HTMLElement | null) =>
  Boolean(target?.closest("a, button, input, select, textarea, [role='checkbox']"))

interface VenueContractsTabProps {
  contracts?: ContractListItem[]
}

export function VenueContractsTab({ contracts = contractListMock }: VenueContractsTabProps) {
  const [items, setItems] = useState<ContractListItem[]>(contracts)
  const [search, setSearch] = useState("")
  const [typeFilter, setTypeFilter] = useState<"Все" | ContractType>("Все")
  const [statusFilter, setStatusFilter] = useState<"Все" | ContractStatus>("Все")
  const router = useRouter()

  const filteredContracts = useMemo(() => {
    return items.filter((contract) => {
      const matchesSearch =
        contract.id.toLowerCase().includes(search.toLowerCase()) ||
        contract.counterparty.toLowerCase().includes(search.toLowerCase()) ||
        contract.related.toLowerCase().includes(search.toLowerCase())
      const matchesType = typeFilter === "Все" || contract.type === typeFilter
      const matchesStatus = statusFilter === "Все" || contract.status === statusFilter
      return matchesSearch && matchesType && matchesStatus
    })
  }, [items, search, typeFilter, statusFilter])

  const handleCreate = (contract: ContractListItem) => {
    setItems((prev) => [contract, ...prev])
  }

  const openContract = (contractId: string) => {
    router.push(`/contracts/${contractId}`)
  }

  const handleRowClick = (contractId: string) => (event: MouseEvent<HTMLTableRowElement>) => {
    if (isInteractiveElement(event.target as HTMLElement)) return
    openContract(contractId)
  }

  const handleRowKeyDown = (contractId: string) => (event: KeyboardEvent<HTMLTableRowElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault()
      openContract(contractId)
    }
  }

  return (
    <div className="w-full space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-1 flex-col gap-3 md:flex-row">
          <div className="flex flex-1 items-center gap-2 rounded-2xl border bg-white/95 px-3 py-2">
            <Input
              className="border-0 bg-transparent shadow-none focus-visible:ring-0"
              placeholder="Поиск по номеру, контрагенту или событию"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
          <Select value={typeFilter} onValueChange={(value) => setTypeFilter(value as "Все" | ContractType)}>
            <SelectTrigger className="rounded-2xl border bg-white/95">
              <SelectValue placeholder="Тип документа" />
            </SelectTrigger>
            <SelectContent>
              {typeOptions.map((option) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={statusFilter} onValueChange={(value) => setStatusFilter(value as "Все" | ContractStatus)}>
            <SelectTrigger className="rounded-2xl border bg-white/95">
              <SelectValue placeholder="Статус" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Все">Все</SelectItem>
              <SelectItem value="draft">Черновик</SelectItem>
              <SelectItem value="pending">Ожидает подписи</SelectItem>
              <SelectItem value="signed">Подписан</SelectItem>
              <SelectItem value="archived">Архив</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <VenueContractCreateDialog onCreate={handleCreate}>
          <Button className="rounded-2xl shadow-mac-soft">Создать договор</Button>
        </VenueContractCreateDialog>
      </div>

      <div className="rounded-3xl border bg-white/95 p-2 shadow-mac-soft">
        <Table className="table-fixed">
          <TableHeader>
            <TableRow>
              <TableHead>№</TableHead>
              <TableHead>Тип</TableHead>
              <TableHead>Контрагент</TableHead>
              <TableHead>Связан с</TableHead>
              <TableHead>Период</TableHead>
              <TableHead>Сумма</TableHead>
              <TableHead>Условия сотрудничества</TableHead>
              <TableHead>Статус</TableHead>
              <TableHead>Подписан</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredContracts.map((contract) => {
            const Icon = typeIconMap[contract.type]
            const signedAt = formatDateTime(contract.signedAt)
              return (
                <TableRow
                  key={contract.id}
                  role="button"
                  tabIndex={0}
                  onClick={handleRowClick(contract.id)}
                  onKeyDown={handleRowKeyDown(contract.id)}
                  className="cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                >
                  <TableCell className="font-medium">{contract.id}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Icon className="h-4 w-4 text-primary" />
                      {contract.type}
                    </div>
                  </TableCell>
                  <TableCell>{contract.counterparty}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{contract.related}</TableCell>
                  <TableCell>{contract.period}</TableCell>
                  <TableCell>{contract.amount}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{formatCollaboration(contract.cooperation)}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={`rounded-full border px-3 py-1 text-xs font-semibold ${statusMap[contract.status]}`}>
                      {statusLabel[contract.status]}
                    </Badge>
                  </TableCell>
                  <TableCell className="whitespace-nowrap text-sm text-muted-foreground">{signedAt ?? "—"}</TableCell>
                </TableRow>
              )
            })}
            {filteredContracts.length === 0 && (
              <TableRow>
                <TableCell colSpan={9} className="py-10 text-center text-sm text-muted-foreground">
                  Договоры не найдены по текущим параметрам.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

