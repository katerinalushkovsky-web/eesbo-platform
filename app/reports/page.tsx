import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function ReportsPage() {
  return (
    <Card className="shadow-mac-soft">
      <CardHeader>
        <CardTitle>Отчётность</CardTitle>
        <CardDescription>Конструктор аналитических дэшбордов</CardDescription>
      </CardHeader>
      <CardContent className="space-y-2 text-sm text-muted-foreground">
        <p>Финансовые отчёты, аудит, KPI и выгрузки в форматы для фонда и партнёров.</p>
        <p>• Экспорт в XLSX / PDF • Плановые и фактические показатели • Подпись документов</p>
      </CardContent>
    </Card>
  )
}



