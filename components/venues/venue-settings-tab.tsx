"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

export interface VenueSettings {
  timezone: string
  workSchedule: string
  notifications: {
    lowLoad: boolean
    contractDelays: boolean
    newSessions: boolean
  }
  cashier: {
    selfSalesAllowed: boolean
    requirePhone: boolean
    autoCloseShift: boolean
  }
}

const defaultSettings: VenueSettings = {
  timezone: "Asia/Tashkent",
  workSchedule: "Пн-Пт: 09:00 — 21:00\nСб-Вс: 10:00 — 22:00",
  notifications: {
    lowLoad: true,
    contractDelays: true,
    newSessions: false,
  },
  cashier: {
    selfSalesAllowed: true,
    requirePhone: true,
    autoCloseShift: false,
  },
}

const timezones = ["Asia/Tashkent", "Europe/Moscow", "Asia/Almaty", "Europe/Berlin"]

export function VenueSettingsTab() {
  const [settings, setSettings] = useState<VenueSettings>(defaultSettings)
  const [editing, setEditing] = useState(false)
  const form = useForm<VenueSettings>({ defaultValues: settings })

  const onSave = (values: VenueSettings) => {
    setSettings(values)
    setEditing(false)
  }

  const onCancel = () => {
    form.reset(settings)
    setEditing(false)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Настройки компании</h2>
        {!editing ? (
          <Button className="rounded-2xl" onClick={() => setEditing(true)}>
            Редактировать настройки
          </Button>
        ) : (
          <div className="flex gap-2">
            <Button variant="ghost" className="rounded-2xl" onClick={onCancel}>
              Отмена
            </Button>
            <Button className="rounded-2xl" onClick={form.handleSubmit(onSave)}>
              Сохранить изменения
            </Button>
          </div>
        )}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
          <CardHeader>
            <CardTitle>Основные параметры</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <FormField
              label="Часовой пояс площадки"
              error={form.formState.errors.timezone?.message}
              input={
                <Select
                  value={form.watch("timezone")}
                  onValueChange={(value) => form.setValue("timezone", value, { shouldValidate: true })}
                  disabled={!editing}
                >
                  <SelectTrigger className="rounded-2xl">
                    <SelectValue placeholder="Выберите часовой пояс" />
                  </SelectTrigger>
                  <SelectContent>
                    {timezones.map((tz) => (
                      <SelectItem key={tz} value={tz}>
                        {tz}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              }
            />
            <FormField
              label="Рабочий график"
              error={form.formState.errors.workSchedule?.message}
              input={
                <Textarea
                  rows={4}
                  {...form.register("workSchedule", { required: "Укажите график работы" })}
                  disabled={!editing}
                />
              }
            />
          </CardContent>
        </Card>

        <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
          <CardHeader>
            <CardTitle>Настройки уведомлений</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <ToggleField
              label="Уведомления о низкой загрузке залов"
              checked={form.watch("notifications.lowLoad")}
              disabled={!editing}
              onCheckedChange={(checked) => form.setValue("notifications.lowLoad", Boolean(checked))}
            />
            <ToggleField
              label="Уведомления о просроченных договорах"
              checked={form.watch("notifications.contractDelays")}
              disabled={!editing}
              onCheckedChange={(checked) => form.setValue("notifications.contractDelays", Boolean(checked))}
            />
            <ToggleField
              label="Уведомления о новых сеансах"
              checked={form.watch("notifications.newSessions")}
              disabled={!editing}
              onCheckedChange={(checked) => form.setValue("notifications.newSessions", Boolean(checked))}
            />
          </CardContent>
        </Card>

        <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
          <CardHeader>
            <CardTitle>Кассовые настройки</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <ToggleField
              label="Разрешены самостоятельные продажи"
              checked={form.watch("cashier.selfSalesAllowed")}
              disabled={!editing}
              onCheckedChange={(checked) => form.setValue("cashier.selfSalesAllowed", Boolean(checked))}
            />
            <ToggleField
              label="Требовать телефон у покупателя"
              checked={form.watch("cashier.requirePhone")}
              disabled={!editing}
              onCheckedChange={(checked) => form.setValue("cashier.requirePhone", Boolean(checked))}
            />
            <ToggleField
              label="Автоматическое закрытие смены"
              checked={form.watch("cashier.autoCloseShift")}
              disabled={!editing}
              onCheckedChange={(checked) => form.setValue("cashier.autoCloseShift", Boolean(checked))}
            />
          </CardContent>
        </Card>
      </div>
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

function ToggleField({
  label,
  checked,
  onCheckedChange,
  disabled,
}: {
  label: string
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  disabled: boolean
}) {
  return (
    <div className="flex items-center justify-between rounded-2xl border bg-white/80 px-3 py-2">
      <span className="text-sm text-foreground">{label}</span>
      <Checkbox checked={checked} onCheckedChange={(val) => onCheckedChange(Boolean(val))} disabled={disabled} />
    </div>
  )
}

