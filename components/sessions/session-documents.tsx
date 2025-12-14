import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { SessionDocument } from "@/lib/types/sessions"
import { Download, FileText } from "lucide-react"

const dateFormatter = new Intl.DateTimeFormat("ru-RU", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
})

export function SessionDocuments({ documents }: { documents: SessionDocument[] }) {
  if (documents.length === 0) {
    return (
      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Документы</CardTitle>
            <Button size="sm" className="rounded-2xl">
              Загрузить документ
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-2xl border bg-white/90 p-8 text-center text-sm text-muted-foreground">
            Документы не загружены
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Документы</CardTitle>
          <Button size="sm" className="rounded-2xl">
            Загрузить документ
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {documents.map((doc) => (
            <div
              key={doc.id}
              className="flex items-center justify-between rounded-2xl border bg-white/90 p-4 transition hover:bg-muted/50"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                  <FileText className="h-5 w-5 text-primary" />
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-semibold">{doc.name}</p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Badge variant="outline" className="rounded-full px-2 py-0.5 text-xs">
                      {doc.type}
                    </Badge>
                    <span>•</span>
                    <span>{doc.version}</span>
                    <span>•</span>
                    <span>{doc.uploadedBy}</span>
                    <span>•</span>
                    <span>{dateFormatter.format(new Date(doc.uploadedAt))}</span>
                  </div>
                </div>
              </div>
              <Button size="sm" variant="outline" className="rounded-2xl">
                <Download className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

