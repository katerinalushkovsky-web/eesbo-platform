import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const kpis = [
  { label: "Активных площадок", value: "27", trend: "+3 за месяц" },
  { label: "Ближайших ивентов", value: "142", trend: "24 в работе" },
  { label: "Сеансов сегодня", value: "58", trend: "12 VIP" },
]

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <Card className="shadow-mac-soft">
        <CardHeader>
          <CardTitle>Главный дашборд фонда</CardTitle>
          <CardDescription>Быстрый обзор ключевых потоков</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-3">
          {kpis.map((item) => (
            <div key={item.label} className="rounded-2xl border bg-white/70 p-4">
              <div className="text-sm text-muted-foreground">{item.label}</div>
              <div className="text-3xl font-semibold text-foreground">{item.value}</div>
              <div className="text-xs text-primary">{item.trend}</div>
            </div>
          ))}
        </CardContent>
      </Card>
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="shadow-mac-soft">
          <CardHeader>
            <CardTitle>Предстоящие события</CardTitle>
            <CardDescription>Фокус на 7 дней</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            <p>• Театр драмы — 12 мероприятий</p>
            <p>• Музей современного искусства — 4 выставки</p>
            <p>• Экспоцентр — 8 форумов</p>
          </CardContent>
        </Card>
        <Card className="shadow-mac-soft">
          <CardHeader>
            <CardTitle>Сервисные уведомления</CardTitle>
            <CardDescription>Обновления интеграций</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            <p>• 2 площадки запросили продление лицензии</p>
            <p>• Новая версия API касс — 14.12</p>
            <p>• Интеграция банка подтверждена</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
