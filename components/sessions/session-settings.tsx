"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { SessionSettingsData } from "@/lib/types/sessions"
import { CheckCircle2, XCircle } from "lucide-react"

const dateFormatter = new Intl.DateTimeFormat("ru-RU", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
})

export function SessionSettings({ settings }: { settings: SessionSettingsData }) {
  return (
    <div className="space-y-6">
      {/* Правила продаж */}
      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Правила продаж</CardTitle>
            <Button size="sm" variant="outline" className="rounded-2xl">
              Изменить
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="rounded-2xl border bg-white/90 p-3">
              <p className="mb-1 text-xs uppercase text-muted-foreground">Открытие продаж</p>
              <p className="text-sm font-semibold">
                {settings.salesRules.openSalesAt
                  ? dateFormatter.format(new Date(settings.salesRules.openSalesAt))
                  : "Не установлено"}
              </p>
            </div>
            <div className="rounded-2xl border bg-white/90 p-3">
              <p className="mb-1 text-xs uppercase text-muted-foreground">Закрытие продаж</p>
              <p className="text-sm font-semibold">
                {settings.salesRules.closeSalesAt
                  ? dateFormatter.format(new Date(settings.salesRules.closeSalesAt))
                  : "Не установлено"}
              </p>
            </div>
            <div className="rounded-2xl border bg-white/90 p-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="mb-1 text-xs uppercase text-muted-foreground">Оверб��кинг</p>
                  <p className="text-sm font-semibold">
                    {settings.salesRules.allowOverbooking ? "Разрешён" : "Запрещён"}
                  </p>
                </div>
                {settings.salesRules.allowOverbooking ? (
                  <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                ) : (
                  <XCircle className="h-5 w-5 text-rose-600" />
                )}
              </div>
              {settings.salesRules.allowOverbooking && (
                <p className="mt-2 text-xs text-muted-foreground">
                  Максимум: {settings.salesRules.maxOverbookingPct}%
                </p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Параметры сеанса */}
      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Параметры сеанса</CardTitle>
            <Button size="sm" variant="outline" className="rounded-2xl">
              Изменить
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="rounded-2xl border bg-white/90 p-3">
              <p className="mb-1 text-xs uppercase text-muted-foreground">Открытие дверей</p>
              <p className="text-sm font-semibold">
                {dateFormatter.format(new Date(settings.sessionParams.doorsOpenAt))}
              </p>
            </div>
            <div className="rounded-2xl border bg-white/90 p-3">
              <p className="mb-1 text-xs uppercase text-muted-foreground">Начало шоу</p>
              <p className="text-sm font-semibold">
                {dateFormatter.format(new Date(settings.sessionParams.showStartsAt))}
              </p>
            </div>
            <div className="rounded-2xl border bg-white/90 p-3">
              <p className="mb-1 text-xs uppercase text-muted-foreground">Планируемая длительность</p>
              <p className="text-sm font-semibold">{settings.sessionParams.estimatedDuration} минут</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Служебные настройки */}
      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Служебные настройки</CardTitle>
            <Button size="sm" variant="outline" className="rounded-2xl">
              Изменить
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="rounded-2xl border bg-white/90 p-3">
              <p className="mb-1 text-xs uppercase text-muted-foreground">ID конфигурации зала</p>
              <p className="text-sm font-mono font-semibold">{settings.technical.hallConfigId}</p>
            </div>
            {settings.technical.seatingPlanUrl && (
              <div className="rounded-2xl border bg-white/90 p-3">
                <p className="mb-2 text-xs uppercase text-muted-foreground">Схема рассадки</p>
                <Button size="sm" variant="outline" className="rounded-2xl">
                  Открыть схему
                </Button>
              </div>
            )}
            <div className="rounded-2xl border bg-white/90 p-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="mb-1 text-xs uppercase text-muted-foreground">Оборудование проверено</p>
                  <p className="text-sm font-semibold">
                    {settings.technical.equipmentChecked ? "Да" : "Нет"}
                  </p>
                </div>
                {settings.technical.equipmentChecked ? (
                  <Badge variant="outline" className="rounded-full bg-emerald-100 px-3 py-1 text-xs text-emerald-800">
                    ✓ Проверено
                  </Badge>
                ) : (
                  <Badge variant="outline" className="rounded-full bg-amber-100 px-3 py-1 text-xs text-amber-800">
                    Требуется проверка
                  </Badge>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

