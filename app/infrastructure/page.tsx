import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function InfrastructurePage() {
  return (
    <Card className="shadow-mac-soft">
      <CardHeader>
        <CardTitle>Здания и залы</CardTitle>
        <CardDescription>Описание инфраструктуры подключённых площадок</CardDescription>
      </CardHeader>
      <CardContent className="space-y-2 text-sm text-muted-foreground">
        <p>• Визуализируйте площади, конфигурации залов и статус аренды.</p>
        <p>• Планируется интеграция с BIM и CAD-модулями.</p>
        <p>• Фильтры по вместимости, типу сцены и техническому оснащению.</p>
      </CardContent>
    </Card>
  )
}



