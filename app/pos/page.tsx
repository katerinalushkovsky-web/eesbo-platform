import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function PosPage() {
  return (
    <Card className="shadow-mac-soft">
      <CardHeader>
        <CardTitle>Интерфейс кассира</CardTitle>
        <CardDescription>Рабочее место фронт-офиса</CardDescription>
      </CardHeader>
      <CardContent className="space-y-2 text-sm text-muted-foreground">
        <p>В этом разделе появится macOS-подобный POS-интерфейс с быстрым поиском билетов, возвратами и скидками.</p>
        <p>• Подключение терминалов оплаты и печати чеков</p>
        <p>• Контроль смен и журнал операций кассиров</p>
      </CardContent>
    </Card>
  )
}



