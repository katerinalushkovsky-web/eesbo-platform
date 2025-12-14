import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { EventFinanceData } from "@/lib/types/events"

const currencyFormatter = new Intl.NumberFormat("ru-RU", { style: "currency", currency: "UZS", maximumFractionDigits: 0 })

export function EventFinance({ finance }: { finance: EventFinanceData | null }) {
  if (!finance) {
    return (
      <div className="rounded-3xl border bg-white/95 p-6 text-sm text-muted-foreground shadow-mac-soft">
        Финансовые данные недоступны.
      </div>
    )
  }

  const coop = finance.cooperation

  return (
    <div className="space-y-6">
      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader>
          <CardTitle>Условия сотрудничества</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          <Info label="Модель" value={modelLabel(coop.model)} />
          {coop.rate !== undefined && <Info label="Процент площадки" value={percent(coop.rate)} />}
          {coop.fixed !== undefined && <Info label="Фикс" value={currencyFormatter.format(coop.fixed)} />}
          {coop.mix && <Info label="Микс" value={`${currencyFormatter.format(coop.mix.fixed)} + ${percent(coop.mix.share)}`} />}
          <Info label="Комиссии" value={percent(coop.commissions)} />
          <Info label="Агентская комиссия" value={percent(coop.agentsFees)} />
          <Info label="Аренда" value={currencyFormatter.format(coop.rent)} />
          <Info label="Налог" value={percent(coop.tax)} />
        </CardContent>
      </Card>

      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader>
          <CardTitle>Финансы мероприятия</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          <Info label="Планируемая выручка" value={currencyFormatter.format(finance.plannedRevenue)} />
          <Info label="Фактическая выручка" value={currencyFormatter.format(finance.actualRevenue)} />
          <Info label="Прогноз выручки" value={currencyFormatter.format(finance.forecastRevenue)} />
          <Info label="Чистая прибыль" value={currencyFormatter.format(finance.netProfit)} />
        </CardContent>
      </Card>

      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader>
          <CardTitle>Расходы мероприятия</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {finance.expenses.map((expense) => (
            <div key={expense.id} className="flex items-center justify-between rounded-2xl border bg-white/90 px-4 py-3 text-sm">
              <span className="text-muted-foreground">{expense.name}</span>
              <span className="font-semibold text-foreground">{currencyFormatter.format(expense.amount)}</span>
            </div>
          ))}
          {finance.expenses.length === 0 && <p className="text-sm text-muted-foreground">Расходы не указаны.</p>}
        </CardContent>
      </Card>
    </div>
  )
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-1 rounded-2xl border bg-white/90 p-3">
      <p className="text-[11px] uppercase text-muted-foreground">{label}</p>
      <p className="text-sm font-semibold text-foreground">{value}</p>
    </div>
  )
}

function modelLabel(model: EventFinanceData["cooperation"]["model"]) {
  if (model === "share") return "Процент"
  if (model === "fixed") return "Фикс"
  return "Смешанная"
}

const percent = (v: number) => `${Math.round(v * 100)}%`

