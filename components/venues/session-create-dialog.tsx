"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { VenueEvent, VenueHall, VenueSession } from "@/components/venues/venue-data"

interface SessionCreateDialogProps {
  event: VenueEvent
  halls: VenueHall[]
  onCreate: (session: VenueSession) => void
  children: React.ReactNode
}

const sessionStatusOptions: VenueSession["status"][] = ["Черновик", "Регистрация", "В продаже"]

export function SessionCreateDialog({ event, halls, onCreate, children }: SessionCreateDialogProps) {
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({
    hallId: halls[0]?.id ?? "",
    date: event.startDate,
    time: "18:00",
    status: "Черновик" as VenueSession["status"],
    basePrice: "",
    saleModel: "fixed" as "fixed" | "categories",
    allowBoxOffice: true,
    allowAgents: true,
  })

  const selectedHall = halls.find((hall) => hall.id === form.hallId)

  const reset = () => {
    setForm({
      hallId: halls[0]?.id ?? "",
      date: event.startDate,
      time: "18:00",
      status: "Черновик",
      basePrice: "",
      saleModel: "fixed",
      allowBoxOffice: true,
      allowAgents: true,
    })
  }

  const handleSubmit = () => {
    const session: VenueSession = {
      id: `S-${Math.floor(Math.random() * 9000 + 1000)}`,
      eventId: event.id,
      venueId: selectedHall?.id ?? event.venueId,
      hallId: form.hallId,
      date: form.date,
      time: form.time,
      status: form.status,
      capacity: selectedHall?.capacity ?? 0,
      sold: 0,
      basePrice: form.basePrice ? Number(form.basePrice) : null,
      allowBoxOffice: form.allowBoxOffice,
      allowAgents: form.allowAgents,
    }
    onCreate(session)
    setOpen(false)
    window.alert("Сеанс создан (mock)")
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(value) => {
        setOpen(value)
        if (!value) reset()
      }}
    >
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Создать сеанс</DialogTitle>
          <DialogDescription>Заполните параметры показа для мероприятия.</DialogDescription>
        </DialogHeader>

        <div className="space-y-6 text-sm text-muted-foreground">
          <section className="space-y-3 rounded-2xl border bg-white p-4">
            <p className="text-xs uppercase text-muted-foreground">Основные параметры</p>
            <div className="space-y-2">
              <Label>Мероприятие</Label>
              <Input value={event.name} disabled />
            </div>
            <div className="space-y-2">
              <Label>Зал</Label>
              <Select value={form.hallId} onValueChange={(value) => setForm((prev) => ({ ...prev, hallId: value }))}>
                <SelectTrigger className="rounded-2xl">
                  <SelectValue placeholder="Выберите зал" />
                </SelectTrigger>
                <SelectContent>
                  {halls.map((hall) => (
                    <SelectItem key={hall.id} value={hall.id}>
                      {hall.name} • вместимость {hall.capacity}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Дата</Label>
                <Input type="date" value={form.date} onChange={(event) => setForm((prev) => ({ ...prev, date: event.target.value }))} />
              </div>
              <div className="space-y-2">
                <Label>Время</Label>
                <Input type="time" value={form.time} onChange={(event) => setForm((prev) => ({ ...prev, time: event.target.value }))} />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Статус после создания</Label>
              <Select value={form.status} onValueChange={(value) => setForm((prev) => ({ ...prev, status: value as VenueSession["status"] }))}>
                <SelectTrigger className="rounded-2xl">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {sessionStatusOptions.map((status) => (
                    <SelectItem key={status} value={status}>
                      {status}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </section>

          <section className="space-y-3 rounded-2xl border bg-white p-4">
            <p className="text-xs uppercase text-muted-foreground">Параметры продажи</p>
            <div className="grid gap-3 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Базовая цена, сум</Label>
                <Input
                  type="number"
                  min="0"
                  placeholder="Например, 250000"
                  value={form.basePrice}
                  onChange={(event) => setForm((prev) => ({ ...prev, basePrice: event.target.value }))}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Модель продаж</Label>
              <RadioGroup
                value={form.saleModel}
                onValueChange={(value) => setForm((prev) => ({ ...prev, saleModel: value as "fixed" | "categories" }))}
                className="space-y-2"
              >
                <div className="flex items-center gap-2 rounded-2xl border bg-muted/40 px-3 py-2">
                  <RadioGroupItem value="fixed" id="sale-fixed" />
                  <Label htmlFor="sale-fixed" className="text-sm font-medium">
                    Фиксированная цена
                  </Label>
                </div>
                <div className="space-y-1 rounded-2xl border bg-muted/40 px-3 py-2">
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="categories" id="sale-categories" />
                    <Label htmlFor="sale-categories" className="text-sm font-medium">
                      Категории мест (по схеме зала)
                    </Label>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Настройки категорий будут доступны после загрузки схемы зала.
                  </p>
                </div>
              </RadioGroup>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <Checkbox
                  checked={form.allowBoxOffice}
                  onCheckedChange={(checked) => setForm((prev) => ({ ...prev, allowBoxOffice: Boolean(checked) }))}
                  id="allow-box-office"
                />
                <Label htmlFor="allow-box-office">Разрешить продажу в кассе</Label>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox
                  checked={form.allowAgents}
                  onCheckedChange={(checked) => setForm((prev) => ({ ...prev, allowAgents: Boolean(checked) }))}
                  id="allow-agents"
                />
                <Label htmlFor="allow-agents">Разрешить продажу через агентов</Label>
              </div>
            </div>
          </section>

          <section className="space-y-3 rounded-2xl border bg-white p-4 text-sm text-muted-foreground">
            <p className="text-xs uppercase text-muted-foreground">Проверка</p>
            <div className="grid gap-2 md:grid-cols-2">
              <div>
                <p className="text-xs text-muted-foreground">Мероприятие</p>
                <p className="font-medium text-foreground">{event.name}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Зал</p>
                <p className="font-medium text-foreground">
                  {selectedHall?.name} • вместимость {selectedHall?.capacity ?? 0}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Дата и время</p>
                <p className="font-medium text-foreground">
                  {form.date} • {form.time}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Статус</p>
                <p className="font-medium text-foreground">{form.status}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Базовая цена</p>
                <p className="font-medium text-foreground">{form.basePrice ? `${Number(form.basePrice).toLocaleString("ru-RU")} сум` : "—"}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Продажи</p>
                <p className="font-medium text-foreground">
                  {form.allowBoxOffice ? "Касса • " : ""}
                  {form.allowAgents ? "Агенты" : ""}
                  {!form.allowBoxOffice && !form.allowAgents && "Онлайн"}
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between pt-2">
              <Button variant="ghost" onClick={() => setOpen(false)}>
                Отмена
              </Button>
              <Button onClick={handleSubmit}>Создать сеанс</Button>
            </div>
          </section>
        </div>
      </DialogContent>
    </Dialog>
  )
}



