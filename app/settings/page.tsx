import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function SettingsPage() {
  return (
    <Card className="shadow-mac-soft">
      <CardHeader>
        <CardTitle>Настройки</CardTitle>
        <CardDescription>Права доступа, интеграции и уведомления</CardDescription>
      </CardHeader>
      <CardContent className="space-y-2 text-sm text-muted-foreground">
        <p>Задайте роли пользователей, конфигурацию шлюзов оплаты и параметры уведомлений.</p>
        <p>Позже здесь появятся сервисные токены, логирование и контроль соответствия.</p>
      </CardContent>
    </Card>
  )
}



