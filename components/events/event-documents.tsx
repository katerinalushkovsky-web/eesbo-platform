import { Download, Upload } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { EventDocument } from "@/lib/types/events"

const dateFormatter = new Intl.DateTimeFormat("ru-RU", { day: "2-digit", month: "2-digit", year: "numeric" })

export function EventDocuments({ documents }: { documents: EventDocument[] }) {
  return (
    <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
      <CardHeader className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <CardTitle>Документы мероприятия</CardTitle>
        <Button variant="outline" className="rounded-2xl">
          <Upload className="mr-2 h-4 w-4" />
          Загрузить документ
        </Button>
      </CardHeader>
      <CardContent className="space-y-3">
        {documents.length === 0 && <p className="text-sm text-muted-foreground">Документы отсутствуют.</p>}
        {documents.length > 0 && (
          <div className="overflow-hidden rounded-2xl border bg-white/90">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Название документа</TableHead>
                  <TableHead>Тип</TableHead>
                  <TableHead>Дата загрузки</TableHead>
                  <TableHead>Статус</TableHead>
                  <TableHead className="text-right">Действия</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {documents.map((doc) => (
                  <TableRow key={doc.id}>
                    <TableCell className="font-semibold text-foreground">{doc.name}</TableCell>
                    <TableCell className="text-muted-foreground">{doc.type}</TableCell>
                    <TableCell className="text-muted-foreground">{dateFormatter.format(new Date(doc.date))}</TableCell>
                    <TableCell>
                      <span className="rounded-full border bg-white px-3 py-1 text-xs font-semibold text-foreground">
                        {doc.status}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button asChild size="sm" variant="outline" className="mr-2 rounded-2xl">
                        <a href={doc.url ?? "#"} download>
                          <Download className="mr-2 h-4 w-4" />
                          Скачать
                        </a>
                      </Button>
                      <Button size="sm" variant="secondary" className="rounded-2xl">
                        Просмотр
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

