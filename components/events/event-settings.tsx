"use client"

import { useState } from "react"
import { Plus, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { EventSettingsData } from "@/lib/types/events"

interface EventSettingsProps {
  data: EventSettingsData
}

export function EventSettings({ data }: EventSettingsProps) {
  const [form, setForm] = useState<EventSettingsData>(data)
  const [isEditing, setIsEditing] = useState(false)
  const channelOptions = ["Онлайн", "Офлайн касса", "Партнёры", "POS", "B2B"]

  const handleChange = (field: keyof EventSettingsData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const handleCategoryChange = (id: string, field: "name" | "price" | "quota", value: string) => {
    setForm((prev) => ({
      ...prev,
      categories: prev.categories.map((cat) =>
        cat.id === id ? { ...cat, [field]: field === "name" ? value : Number(value) || 0 } : cat
      ),
    }))
  }

  const toggleChannel = (channel: string, checked: boolean) => {
    setForm((prev) => ({
      ...prev,
      salesChannels: checked ? [...prev.salesChannels, channel] : prev.salesChannels.filter((c) => c !== channel),
    }))
  }

  const handleResponsiblesChange = (value: string) => {
    const items = value
      .split(",")
      .map((i) => i.trim())
      .filter(Boolean)
    setForm((prev) => ({ ...prev, responsibles: items }))
  }

  const addCategory = () => {
    setForm((prev) => ({
      ...prev,
      categories: [...prev.categories, { id: `cat-${Date.now()}`, name: "Новая категория", price: 0, quota: 0 }],
    }))
  }

  const removeCategory = (id: string) => {
    setForm((prev) => ({ ...prev, categories: prev.categories.filter((cat) => cat.id !== id) }))
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsEditing(false)
  }

  return (
    <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
      <CardHeader className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <CardTitle>Настройки мероприятия</CardTitle>
        <div className="flex gap-2">
          {!isEditing && (
            <Button variant="outline" className="rounded-2xl" onClick={() => setIsEditing(true)}>
              Редактировать
            </Button>
          )}
          {isEditing && (
            <>
              <Button type="submit" form="event-settings-form" className="rounded-2xl">
                Сохранить
              </Button>
              <Button variant="outline" className="rounded-2xl" onClick={() => setIsEditing(false)}>
                Отменить
              </Button>
            </>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <form id="event-settings-form" className="space-y-4" onSubmit={handleSubmit}>
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Название">
              <Input value={form.name} disabled={!isEditing} onChange={(e) => handleChange("name", e.target.value)} />
            </Field>
            <Field label="Тип">
              <Select disabled={!isEditing} value={form.type} onValueChange={(v) => handleChange("type", v)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Выставка">Выставка</SelectItem>
                  <SelectItem value="Концерт">Концерт</SelectItem>
                  <SelectItem value="Фестиваль">Фестиваль</SelectItem>
                  <SelectItem value="Другое">Другое</SelectItem>
                </SelectContent>
              </Select>
            </Field>
            <Field label="Площадка">
              <Input value={form.venue} disabled={!isEditing} onChange={(e) => handleChange("venue", e.target.value)} />
            </Field>
            <Field label="Организатор">
              <Input
                value={form.organizer}
                disabled={!isEditing}
                onChange={(e) => handleChange("organizer", e.target.value)}
              />
            </Field>
            <Field label="Дата начала">
              <Input
                type="date"
                value={form.startDate}
                disabled={!isEditing}
                onChange={(e) => handleChange("startDate", e.target.value)}
              />
            </Field>
            <Field label="Дата конца">
              <Input
                type="date"
                value={form.endDate}
                disabled={!isEditing}
                onChange={(e) => handleChange("endDate", e.target.value)}
              />
            </Field>
            <Field label="Ответственные">
              <Input
                value={form.responsibles.join(", ")}
                disabled={!isEditing}
                onChange={(e) => handleResponsiblesChange(e.target.value)}
                placeholder="Имена через запятую"
              />
            </Field>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-sm font-semibold">Категории билетов</Label>
              {isEditing && (
                <Button type="button" variant="outline" size="sm" className="rounded-2xl" onClick={addCategory}>
                  <Plus className="mr-2 h-4 w-4" />
                  Добавить
                </Button>
              )}
            </div>
            <div className="space-y-3">
              {form.categories.map((cat) => (
                <div key={cat.id} className="grid gap-2 rounded-2xl border bg-white/90 p-3 md:grid-cols-4 md:items-center">
                  <Input
                    value={cat.name}
                    disabled={!isEditing}
                    onChange={(e) => handleCategoryChange(cat.id, "name", e.target.value)}
                  />
                  <Input
                    type="number"
                    value={cat.price}
                    disabled={!isEditing}
                    onChange={(e) => handleCategoryChange(cat.id, "price", e.target.value)}
                  />
                  <Input
                    type="number"
                    value={cat.quota}
                    disabled={!isEditing}
                    onChange={(e) => handleCategoryChange(cat.id, "quota", e.target.value)}
                  />
                  {isEditing && (
                    <Button
                      type="button"
                      variant="ghost"
                      className="justify-self-start rounded-2xl text-rose-600"
                      onClick={() => removeCategory(cat.id)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              ))}
              {form.categories.length === 0 && <p className="text-sm text-muted-foreground">Категории не заданы.</p>}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-3 rounded-2xl border bg-white/90 p-3">
              <Label className="text-xs uppercase text-muted-foreground">Каналы продаж</Label>
              <div className="space-y-2">
                {channelOptions.map((channel) => (
                  <label key={channel} className="flex items-center gap-2 text-sm text-foreground">
                    <Checkbox
                      checked={form.salesChannels.includes(channel)}
                      disabled={!isEditing}
                      onCheckedChange={(checked) => toggleChannel(channel, Boolean(checked))}
                    />
                    {channel}
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-3 rounded-2xl border bg-white/90 p-3">
              <Label className="text-xs uppercase text-muted-foreground">Видимость на платформе</Label>
              <div className="flex items-center justify-between rounded-xl border bg-white px-3 py-2">
                <span className="text-sm text-foreground">Published</span>
                <Checkbox
                  checked={form.published}
                  disabled={!isEditing}
                  onCheckedChange={(checked) => setForm((prev) => ({ ...prev, published: Boolean(checked) }))}
                />
              </div>
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1">
      <Label className="text-xs uppercase text-muted-foreground">{label}</Label>
      {children}
    </div>
  )
}

