"use client"

import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ContractDetail as ContractDetailType, ContractStatus } from "@/components/contracts/types"
import { cn } from "@/lib/utils"
import {
  CalendarClock,
  Check,
  Circle,
  CircleDot,
  Download,
  ExternalLink,
  FileDown,
  FileText,
  History,
} from "lucide-react"

const dateTimeFormatter = new Intl.DateTimeFormat("ru-RU", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
})

const formatDateTime = (value?: string) => {
  if (!value) return "—"
  const parts = dateTimeFormatter.formatToParts(new Date(value))
  const map = Object.fromEntries(parts.map(({ type, value: partValue }) => [type, partValue]))
  const day = map.day as string | undefined
  const month = map.month as string | undefined
  const year = map.year as string | undefined
  const hour = map.hour as string | undefined
  const minute = map.minute as string | undefined
  if (day && month && year && hour && minute) {
    return `${day}.${month}.${year} ${hour}:${minute}`
  }
  return dateTimeFormatter.format(new Date(value)).replace(/\s*,\s*/, " ")
}

const statusLabel: Record<ContractStatus, string> = {
  draft: "Черновик",
  pending: "Ожидает подписи",
  signed: "Подписан",
  archived: "Архив",
  cancelled: "Отменён",
}

const statusStyle: Record<ContractStatus, string> = {
  draft: "border-slate-200 bg-slate-50 text-slate-700",
  pending: "border-amber-200 bg-amber-50 text-amber-700",
  signed: "border-emerald-200 bg-emerald-50 text-emerald-700",
  archived: "border-slate-200 bg-slate-50 text-slate-600",
  cancelled: "border-rose-200 bg-rose-50 text-rose-700",
}

const actionMap: Record<
  ContractStatus,
  { label: string; variant?: "outline" | "secondary" | "destructive"; icon?: React.ComponentType<{ className?: string }> }[]
> = {
  draft: [
    { label: "Редактировать", variant: "secondary", icon: FileText },
    { label: "Отправить на подпись" },
    { label: "Удалить черновик", variant: "outline" },
  ],
  pending: [
    { label: "Подписать ЭЦП", icon: FileText },
    { label: "Отозвать", variant: "outline" },
    { label: "История", variant: "secondary", icon: History },
  ],
  signed: [
    { label: "Скачать PDF", variant: "secondary", icon: Download },
    { label: "Скачать пакет документов", variant: "outline", icon: FileDown },
    { label: "История", variant: "outline", icon: History },
  ],
  archived: [
    { label: "Скачать PDF", variant: "secondary", icon: Download },
    { label: "История", variant: "outline", icon: History },
  ],
  cancelled: [{ label: "История", variant: "outline", icon: History }],
}

export function ContractDetail({ contract }: { contract: ContractDetailType }) {
  const actions = actionMap[contract.status] ?? []
  const timeline = contract.timeline ?? []

  return (
    <div className="w-full space-y-6">
      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader className="gap-3">
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <CardTitle className="text-xl font-semibold">Договор {contract.id}</CardTitle>
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline" className={cn("rounded-full border px-3 py-1 text-xs font-semibold", statusStyle[contract.status])}>
                {statusLabel[contract.status]}
              </Badge>
              <Badge variant="outline" className="rounded-full border px-3 py-1 text-xs font-semibold">
                {contract.type}
              </Badge>
              <Badge variant="secondary" className="rounded-full px-3 py-1 text-xs font-semibold">
                {contract.period}
              </Badge>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">
            Площадка: {contract.parties.venue} • Контрагент: {contract.parties.counterparty} • Связка: {contract.linkage}
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <InfoItem label="Площадка" value={contract.parties.venue} />
            <InfoItem label="Контрагент" value={contract.parties.counterparty} />
            <InfoItem label="Связан с" value={contract.linkage} />
            <InfoItem label="Период" value={contract.period} />
            <InfoItem label="Сотрудничество" value={contract.conditionsSummary} />
            <InfoItem label="Фискализация" value={contract.requiresFiscalization ? "Требуется" : "Не требуется"} />
          </div>
          <div className="flex flex-wrap gap-2">
            {actions.map((action) => {
              const Icon = action.icon
              return (
                <Button key={action.label} variant={action.variant ?? "default"} className="rounded-2xl">
                  {Icon && <Icon className="mr-2 h-4 w-4" />}
                  {action.label}
                </Button>
              )
            })}
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader>
          <CardTitle>Ход договора</CardTitle>
          <p className="text-sm text-muted-foreground">Этапы согласования и подписания</p>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <div className="absolute left-[14px] top-3 bottom-3 w-px bg-muted" />
            <div className="space-y-4">
              {[
                { key: "created", title: "Создан", at: contract.statusHistory.draftAt },
                { key: "sent", title: "Отправлен партнёру", at: contract.statusHistory.sentAt },
                { key: "signed_partner", title: "Подписан партнёром", at: contract.statusHistory.signedByPartnerAt },
                { key: "signed_venue", title: "Подписан площадкой", at: contract.statusHistory.signedByVenueAt },
              ].map((step) => (
                <div key={step.key} className="relative flex items-start gap-3">
                  <TimelineDot state={step.at ? "completed" : "pending"} />
                  <div className="space-y-1">
                    <div className="text-sm font-medium text-foreground">{step.title}</div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <CalendarClock className="h-3.5 w-3.5" />
                      {step.at ? formatDateTime(step.at) : "Нет данных"}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
          <CardHeader>
            <CardTitle>Файл договора</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex flex-wrap items-center gap-3 rounded-2xl border bg-muted/30 px-4 py-3">
              <Badge variant="outline" className="rounded-full px-3 py-1 text-xs font-semibold">
                Основной договор
              </Badge>
              <span className="flex items-center gap-2 font-medium text-foreground">
                <FileText className="h-4 w-4 text-primary" />
                {contract.mainFile.name}
              </span>
              <span className="text-xs text-muted-foreground">
                обновлён {formatDateTime(contract.mainFile.createdAt ?? contract.mainFile.uploadedAt)}
              </span>
              <div className="ml-auto flex flex-wrap gap-2">
                <Button size="sm" variant="outline" className="rounded-2xl">
                  <Download className="mr-2 h-4 w-4" />
                  Скачать
                </Button>
                <Button size="sm" variant="secondary" className="rounded-2xl">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Открыть
                </Button>
              </div>
            </div>
            <div className="space-y-1 text-sm text-muted-foreground">
              <div>Фискализация: {contract.requiresFiscalization ? "требуется" : "не требуется"}</div>
              {contract.requiresFiscalization && (
                <div>
                  Статус ГНК:{" "}
                  {contract.fiscalizationStatus === "sent"
                    ? "Отправлен"
                    : contract.fiscalizationStatus === "delivered"
                    ? "Принят"
                    : "Подготовлен"}
                  {contract.fiscalizationAt ? ` • ${formatDateTime(contract.fiscalizationAt)}` : null}
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
          <CardHeader>
            <CardTitle>Реквизиты и условия</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
            <InfoItem label="Контрагент" value={contract.parties.counterparty} />
            <InfoItem label="Площадка" value={contract.parties.venue} />
            <InfoItem label="Предмет договора" value={contract.linkage} />
            <InfoItem label="Период" value={contract.period} />
            <InfoItem label="Проценты сотрудничества" value={contract.conditionsSummary} />
            <InfoItem label="Валюта" value="UZS" />
            <InfoItem label="ID договора" value={contract.id} />
          </CardContent>
        </Card>
      </div>

      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader>
          <CardTitle>Связанные документы</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="grid grid-cols-5 rounded-2xl bg-muted/40 px-4 py-2 text-xs font-semibold uppercase text-muted-foreground">
            <span>Тип</span>
            <span>Номер</span>
            <span>Дата</span>
            <span>Сумма</span>
            <span>Статус</span>
          </div>
          <div className="overflow-hidden rounded-2xl border">
            {contract.documents.map((doc, index) => (
              <Link
                key={doc.id}
                href={`/documents/${doc.id}`}
                className={cn(
                  "grid grid-cols-5 items-center px-4 py-3 text-sm transition hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:ring-offset-2 focus-visible:ring-offset-white",
                  index % 2 === 0 ? "bg-white" : "bg-muted/20",
                )}
              >
                <span className="font-medium text-foreground">{doc.type}</span>
                <span className="truncate text-muted-foreground">{doc.number ?? "—"}</span>
                <span className="text-muted-foreground">{formatDateTime(doc.createdAt ?? doc.uploadedAt)}</span>
                <span className="text-muted-foreground">{doc.amount ?? "—"}</span>
                <span>
                  <Badge variant="outline" className="rounded-full border px-3 py-1 text-xs font-semibold">
                    {doc.status}
                  </Badge>
                </span>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="flex items-center justify-end gap-3">
        <Button variant="outline" asChild className="rounded-2xl">
          <Link href="/venues">Назад к площадкам</Link>
        </Button>
        <Button className="rounded-2xl">Скачать PDF</Button>
      </div>
    </div>
  )
}

function TimelineDot({ state }: { state: "completed" | "current" | "pending" }) {
  if (state === "completed") {
    return (
      <span className="mt-1 flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500 text-white">
        <Check className="h-4 w-4" />
      </span>
    )
  }
  if (state === "current") {
    return (
      <span className="mt-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-primary bg-primary/10 text-primary">
        <CircleDot className="h-4 w-4" />
      </span>
    )
  }
  return (
    <span className="mt-1 flex h-7 w-7 items-center justify-center rounded-full border border-muted-foreground/40 bg-white text-muted-foreground">
      <Circle className="h-3.5 w-3.5" />
    </span>
  )
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-1 rounded-2xl border bg-white/90 p-3">
      <p className="text-[11px] uppercase text-muted-foreground">{label}</p>
      <p className="text-sm font-medium text-foreground">{value}</p>
    </div>
  )
}

