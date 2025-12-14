"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import type { VenueEvent } from "@/components/venues/venue-data"

interface EventCreateDialogProps {
  children: React.ReactNode
  onCreate: (event: VenueEvent) => void
}

const eventTypes = ["Фестиваль", "Концерт", "Спектакль", "Выставка", "Форум", "Шоу"]

export function EventCreateDialog({ children, onCreate }: EventCreateDialogProps) {
  const [open, setOpen] = useState(false)
  const [step, setStep] = useState(0)
  const [oneDay, setOneDay] = useState(false)
  const [form, setForm] = useState({
    name: "",
    type: eventTypes[0],
    description: "",
    startDate: "",
    endDate: "",
    status: "Черновик",
    autoOpenSales: true,
  })

  const resetState = () => {
    setStep(0)
    setOneDay(false)
    setForm({
      name: "",
      type: eventTypes[0],
      description: "",
      startDate: "",
      endDate: "",
      status: "Черновик",
      autoOpenSales: true,
    })
  }

  const handleSubmit = () => {
    const newEvent: VenueEvent = {
      id: `EV-${Math.floor(Math.random() * 9000 + 1000)}`,
      venueId: "venue-001",
      name: form.name,
      type: form.type,
      venue: "Ташкентский театр",
      startDate: form.startDate,
      endDate: form.endDate || form.startDate,
      sessions: 0,
      status: form.status as VenueEvent["status"],
      description: form.description,
      contracts: [],
      sessionDetails: [],
    }
    onCreate(newEvent)
    setOpen(false)
    window.alert("Мероприятие создано (mock)")
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(value) => {
        setOpen(value)
        if (!value) resetState()
      }}
    >
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>Создание мероприятия</DialogTitle>
          <DialogDescription>Заполните основные сведения. После сохранения добавьте сеансы.</DialogDescription>
        </DialogHeader>

        <div className="flex items-center gap-3 rounded-2xl bg-muted/40 p-3 text-xs font-medium text-muted-foreground">
          {["Информация", "Период", "Публикация"].map((label, index) => (
            <div key={label} className="flex items-center gap-2">
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-full ${
                  step === index ? "bg-primary text-white" : index < step ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"
                }`}
              >
                {index + 1}
              </span>
              <span className="hidden text-[11px] uppercase md:block">{label}</span>
              {index < 2 && <span className="text-muted-foreground">→</span>}
            </div>
          ))}
        </div>

        {step === 0 && (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Название мероприятия</Label>
              <Input value={form.name} onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))} />
            </div>
            <div className="space-y-2">
              <Label>Тип мероприятия</Label>
              <Select value={form.type} onValueChange={(value) => setForm((prev) => ({ ...prev, type: value }))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {eventTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Краткое описание</Label>
              <Textarea
                rows={4}
                value={form.description}
                onChange={(event) => setForm((prev) => ({ ...prev, description: event.target.value }))}
              />
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label>Дата начала</Label>
              <Input
                type="date"
                value={form.startDate}
                onChange={(event) => setForm((prev) => ({ ...prev, startDate: event.target.value }))}
              />
            </div>
            {!oneDay && (
              <div className="space-y-2">
                <Label>Дата окончания</Label>
                <Input
                  type="date"
                  value={form.endDate}
                  onChange={(event) => setForm((prev) => ({ ...prev, endDate: event.target.value }))}
                />
              </div>
            )}
            <div className="col-span-full flex items-center gap-2">
              <Checkbox checked={oneDay} onCheckedChange={(checked) => {
                setOneDay(Boolean(checked))
                if(checked) setForm((prev)=>({ ...prev, endDate: prev.startDate }))
              }} id="one-day" />
              <Label htmlFor="one-day">Один день, без даты окончания</Label>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Статус после создания</Label>
              <Select value={form.status} onValueChange={(value) => setForm((prev) => ({ ...prev, status: value }))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Черновик">Черновик</SelectItem>
                  <SelectItem value="Запланировано">Запланировано</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-start gap-2">
              <Checkbox
                checked={form.autoOpenSales}
                onCheckedChange={(checked) => setForm((prev) => ({ ...prev, autoOpenSales: Boolean(checked) }))}
                id="auto-sales"
              />
              <Label htmlFor="auto-sales" className="text-sm text-muted-foreground">
                Сразу открыть продажу после добавления первого сеанса
              </Label>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between pt-4">
          <Button variant="ghost" disabled={step === 0} onClick={() => setStep((prev) => Math.max(0, prev - 1))}>
            Назад
          </Button>
          <div className="flex gap-2">
            {step < 2 && (
              <Button disabled={step === 0 && !form.name} onClick={() => setStep((prev) => Math.min(2, prev + 1))}>
                Дальше
              </Button>
            )}
            {step === 2 && (
              <Button onClick={handleSubmit}>Создать мероприятие</Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

