"use client"

import { useMemo, useState } from "react"
import { useForm } from "react-hook-form"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

type LicenseStatus = "valid" | "expired" | "pending"

interface LicenseItem {
  id: string
  name: string
  issuedAt: string
  status: LicenseStatus
}

export interface LegalInfoModel {
  companyName: string
  registrationNumber: string
  orgType: string
  address: string
  director: string
  licenses: LicenseItem[]
  bank?: {
    name: string
    mfo: string
    account: string
  }
}

const licenseStatusBadge: Record<LicenseStatus, string> = {
  valid: "bg-emerald-100 text-emerald-800 border-emerald-200",
  expired: "bg-rose-100 text-rose-800 border-rose-200",
  pending: "bg-amber-100 text-amber-800 border-amber-200",
}

const formatDate = (value: string) =>
  new Intl.DateTimeFormat("ru-RU", { day: "2-digit", month: "2-digit", year: "numeric" }).format(new Date(value))

const defaultLegal: LegalInfoModel = {
  companyName: "ООО “Ташкентский театр”",
  registrationNumber: "302345678",
  orgType: "Театр",
  address: "г. Ташкент, ул. Навои, 12",
  director: "Иван Петров",
  licenses: [
    { id: "lic-1", name: "Лицензия на культурную деятельность", issuedAt: "2023-02-01", status: "valid" },
    { id: "lic-2", name: "Разрешение на массовые мероприятия", issuedAt: "2022-11-10", status: "pending" },
  ],
  bank: { name: "TBC Bank", mfo: "01111", account: "2020 0000 1234 5678 9012" },
}

export function VenueLegalTab() {
  const [legalInfo, setLegalInfo] = useState<LegalInfoModel>(defaultLegal)
  const [open, setOpen] = useState(false)

  const form = useForm<LegalInfoModel>({
    defaultValues: legalInfo,
  })

  const orgTypes = useMemo(() => ["Театр", "Музей", "Гостиница", "Концертная площадка", "Конференц-центр"], [])

  const onSubmit = (values: LegalInfoModel) => {
    setLegalInfo(values)
    setOpen(false)
  }

  const handleCancel = () => {
    form.reset(legalInfo)
    setOpen(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Юридическая информация</h2>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="rounded-2xl">Редактировать юридическую информацию</Button>
          </DialogTrigger>
          <DialogContent className="max-w-3xl">
            <DialogHeader>
              <DialogTitle>Редактировать юридическую информацию</DialogTitle>
            </DialogHeader>
            <form
              className="space-y-4"
              onSubmit={form.handleSubmit(onSubmit)}
              onReset={(e) => {
                e.preventDefault()
                handleCancel()
              }}
            >
              <div className="grid gap-4 md:grid-cols-2">
                <FormField
                  label="Юридическое название компании"
                  error={form.formState.errors.companyName?.message}
                  input={
                    <Input
                      {...form.register("companyName", { required: "Укажите юридическое название" })}
                      placeholder="ООО “Ташкентский театр”"
                    />
                  }
                />
                <FormField
                  label="ИНН / Регистрационный номер"
                  error={form.formState.errors.registrationNumber?.message}
                  input={
                    <Input
                      {...form.register("registrationNumber", { required: "Укажите регистрационный номер" })}
                      placeholder="302345678"
                    />
                  }
                />
                <FormField
                  label="Тип организации"
                  error={form.formState.errors.orgType?.message}
                  input={
                    <Select
                      value={form.watch("orgType")}
                      onValueChange={(value) => form.setValue("orgType", value, { shouldValidate: true })}
                    >
                      <SelectTrigger className="rounded-2xl">
                        <SelectValue placeholder="Выберите тип" />
                      </SelectTrigger>
                      <SelectContent>
                        {orgTypes.map((type) => (
                          <SelectItem key={type} value={type}>
                            {type}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  }
                />
                <FormField
                  label="Руководитель / ответственное лицо"
                  error={form.formState.errors.director?.message}
                  input={
                    <Input
                      {...form.register("director", { required: "Укажите руководителя" })}
                      placeholder="Иван Петров"
                    />
                  }
                />
              </div>

              <FormField
                label="Юридический адрес"
                error={form.formState.errors.address?.message}
                input={
                  <Textarea
                    rows={2}
                    {...form.register("address", { required: "Укажите юридический адрес" })}
                    placeholder="г. Ташкент, ул. Навои, 12"
                  />
                }
              />

              <div className="grid gap-4 md:grid-cols-3">
                <FormField
                  label="Банк"
                  input={<Input {...form.register("bank.name")} placeholder="Наименование банка" />}
                  error={form.formState.errors.bank?.name?.message as string | undefined}
                />
                <FormField
                  label="МФО"
                  input={<Input {...form.register("bank.mfo")} placeholder="МФО" />}
                  error={form.formState.errors.bank?.mfo?.message as string | undefined}
                />
                <FormField
                  label="Расчётный счёт"
                  input={<Input {...form.register("bank.account")} placeholder="Р/с" />}
                  error={form.formState.errors.bank?.account?.message as string | undefined}
                />
              </div>

              <DialogFooter className="flex gap-3 sm:justify-end">
                <Button type="reset" variant="ghost" className="rounded-2xl">
                  Отмена
                </Button>
                <Button type="submit" className="rounded-2xl">
                  Сохранить изменения
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
          <CardHeader>
            <CardTitle>Основные сведения</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <InfoRow label="Юридическое название" value={legalInfo.companyName} />
            <InfoRow label="ИНН / Рег. номер" value={legalInfo.registrationNumber} />
            <InfoRow label="Тип организации" value={legalInfo.orgType} />
            <InfoRow label="Адрес" value={legalInfo.address} />
            <InfoRow label="Руководитель" value={legalInfo.director} />
          </CardContent>
        </Card>

        <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
          <CardHeader>
            <CardTitle>Банковские реквизиты</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <InfoRow label="Банк" value={legalInfo.bank?.name ?? "—"} />
            <InfoRow label="МФО" value={legalInfo.bank?.mfo ?? "—"} />
            <InfoRow label="Расчётный счёт" value={legalInfo.bank?.account ?? "—"} />
          </CardContent>
        </Card>
      </div>

      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader>
          <CardTitle>Лицензии и разрешения</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {legalInfo.licenses.map((lic) => (
            <div
              key={lic.id}
              className="flex flex-col gap-1 rounded-2xl border bg-white/90 px-4 py-3 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between"
            >
              <div>
                <p className="font-medium text-foreground">{lic.name}</p>
                <p className="text-xs">Дата выдачи: {formatDate(lic.issuedAt)}</p>
              </div>
              <Badge variant="outline" className={`rounded-full px-3 py-1 text-xs font-semibold ${licenseStatusBadge[lic.status]}`}>
                {lic.status === "valid" ? "Действует" : lic.status === "pending" ? "На рассмотрении" : "Истёк"}
              </Badge>
            </div>
          ))}
          {legalInfo.licenses.length === 0 && <p className="text-sm text-muted-foreground">Лицензии не добавлены.</p>}
        </CardContent>
      </Card>
    </div>
  )
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-0.5">
      <p className="text-xs uppercase text-muted-foreground">{label}</p>
      <p className="font-medium text-foreground">{value}</p>
    </div>
  )
}

function FormField({ label, input, error }: { label: string; input: React.ReactNode; error?: string }) {
  return (
    <div className="space-y-1">
      <Label className="text-xs uppercase text-muted-foreground">{label}</Label>
      {input}
      {error && <p className="text-xs text-rose-600">{error}</p>}
    </div>
  )
}

