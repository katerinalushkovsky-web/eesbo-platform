"use client"

import { useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { ContractListItem, ContractStatus, ContractType } from "@/components/contracts/types"

type Step = 0 | 1 | 2 | 3
type SignStage = "summary" | "select" | "result"

interface VenueContractCreateDialogProps {
  children: React.ReactNode
  onCreate?: (contract: ContractListItem) => void
}

type ContractFormBase = {
  type: ContractType | ""
  venue: string
  counterparty: string
  periodFrom: string
  periodTo: string
}

type AgentTerms = { venueShare: string; partnerShare: string }
type RentalTerms = { fixedAmount: string; currency: string; includeTickets: boolean; halls: string }
type ServiceTerms = { serviceTerms: string; comment: string }

type FormState = ContractFormBase & {
  agent: AgentTerms
  rental: RentalTerms
  service: ServiceTerms
}

const contractTypeOptions: ContractType[] = ["Договор с агентом", "Договор аренды зала", "Договор обслуживания"]
const currencyOptions = ["сум", "USD", "EUR"]
const signatureOptions = [
  { id: "e-imzo-pc", label: "E-IMZO (ключ на ПК)", description: "USB-токен или носитель" },
  { id: "e-imzo-cloud", label: "E-IMZO (облачная)", description: "Облачная подпись" },
  { id: "id-card", label: "ID-карта", description: "Подпись через ID-карту" },
]

const makeId = (type: ContractType) => {
  const prefix = type === "Договор аренды зала" ? "AR" : type === "Договор с агентом" ? "AG" : "SV"
  return `${prefix}-${Math.floor(Math.random() * 9000 + 1000)}`
}

const today = new Date().toISOString().slice(0, 10)

const formatDateShort = (value: string) =>
  new Intl.DateTimeFormat("ru-RU", { day: "2-digit", month: "2-digit", year: "2-digit" }).format(new Date(value))

const formatDateTimeFull = (value: string) =>
  new Intl.DateTimeFormat("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date(value))

export function VenueContractCreateDialog({ children, onCreate }: VenueContractCreateDialogProps) {
  const [open, setOpen] = useState(false)
  const [step, setStep] = useState<Step>(0)
  const [signStage, setSignStage] = useState<SignStage>("summary")
  const [selectedSignature, setSelectedSignature] = useState<string>(signatureOptions[0].id)
  const [signerName, setSignerName] = useState("")
  const [signResult, setSignResult] = useState<{ at: string; fiscalizationAt?: string } | null>(null)
  const [signedContractId, setSignedContractId] = useState<string | null>(null)
  const [form, setForm] = useState<FormState>({
    type: "",
    venue: "",
    counterparty: "",
    periodFrom: today,
    periodTo: today,
    agent: { venueShare: "70", partnerShare: "30" },
    rental: { fixedAmount: "0", currency: "сум", includeTickets: true, halls: "" },
    service: { serviceTerms: "По правилам платформы", comment: "" },
  })
  const router = useRouter()

  const canProceed = useMemo(() => {
    if (step === 0) return Boolean(form.type)
    if (step === 1) return Boolean(form.venue && form.counterparty && form.periodFrom && form.periodTo)
    if (step === 2) {
      if (form.type === "Договор с агентом") return Boolean(form.agent.venueShare && form.agent.partnerShare)
      if (form.type === "Договор аренды зала") return Boolean(form.rental.fixedAmount && form.rental.currency && form.rental.halls)
      if (form.type === "Договор обслуживания") return Boolean(form.service.serviceTerms)
    }
    return true
  }, [form, step])

  const requiresFiscalization = useMemo(() => form.type !== "Договор обслуживания", [form.type])

  const reset = () => {
    setStep(0)
    setSignStage("summary")
    setSelectedSignature(signatureOptions[0].id)
    setSignerName("")
    setSignResult(null)
    setSignedContractId(null)
    setForm({
      type: "",
      venue: "",
      counterparty: "",
      periodFrom: today,
      periodTo: today,
      agent: { venueShare: "70", partnerShare: "30" },
      rental: { fixedAmount: "0", currency: "сум", includeTickets: true, halls: "" },
      service: { serviceTerms: "По правилам платформы", comment: "" },
    })
  }

  const close = () => {
    setOpen(false)
    reset()
  }

  const asListItem = (status: ContractStatus, signedAt?: string): ContractListItem => {
    const id = makeId(form.type as ContractType)
    const now = new Date().toISOString()
    const base = {
      id,
      type: form.type as ContractType,
      counterparty: form.counterparty,
      related:
        form.type === "Договор аренды зала"
          ? `Аренда залов: ${form.rental.halls || "не выбраны"}`
          : form.type === "Договор с агентом"
          ? "Сотрудничество с агентом"
          : "Обслуживание площадки",
      period: `${formatDateShort(form.periodFrom)} — ${formatDateShort(form.periodTo)}`,
      amount:
        form.type === "Договор аренды зала"
          ? `${form.rental.fixedAmount} ${form.rental.currency}`
          : form.type === "Договор с агентом"
          ? "По процентам"
          : form.service.comment || "По правилам платформы",
      status,
      statusChangedAt: now,
      signedAt: status === "signed" ? signedAt ?? now : undefined,
      cooperation:
        form.type === "Договор с агентом"
          ? { kind: "share", venueShare: Number(form.agent.venueShare), partnerShare: Number(form.agent.partnerShare) }
          : form.type === "Договор аренды зала"
          ? { kind: "rental", label: "Фиксированная аренда" }
          : { kind: "service", description: form.service.serviceTerms },
    } as ContractListItem
    return base
  }

  const handleSaveDraft = () => {
    const item = asListItem("draft")
    onCreate?.(item)
    close()
  }

  const handleProceedToSigning = () => {
    setSignStage("select")
    setSignResult(null)
  }

  const handleSignConfirm = () => {
    const signedAt = new Date().toISOString()
    const item = asListItem("signed", signedAt)
    onCreate?.(item)
    setSignedContractId(item.id)
    setSignResult({ at: signedAt, fiscalizationAt: requiresFiscalization ? signedAt : undefined })
    setSignStage("result")
  }

  const handleViewContract = () => {
    if (signedContractId) {
      router.push(`/contracts/${signedContractId}`)
      close()
    }
  }

  const goPrev = () => {
    if (step === 3 && signStage !== "summary") {
      setSignStage("summary")
      setSignResult(null)
      return
    }
    setStep((prev) => (prev > 0 ? ((prev - 1) as Step) : prev))
  }

  const goNext = () => {
    if (step < 3) {
      const next = ((step + 1) as Step)
      setSignStage("summary")
      setSignResult(null)
      setSignedContractId(null)
      setSignerName("")
      setStep(next)
    }
  }

  const stepLabels = ["Тип договора", "Стороны и период", "Условия", "Подписание и итог"]

  return (
    <Dialog
      open={open}
      onOpenChange={(value) => {
        setOpen(value)
        if (!value) reset()
      }}
    >
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>Создание / редактирование договора</DialogTitle>
        </DialogHeader>

        <div className="flex items-center gap-3 rounded-2xl bg-muted/40 p-3 text-xs font-medium text-muted-foreground">
          {stepLabels.map((label, index) => (
            <div key={label} className="flex items-center gap-2">
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-full ${
                  step === index ? "bg-primary text-white" : index < step ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"
                }`}
              >
                {index + 1}
              </span>
              <span className="hidden text-[11px] uppercase md:block">{label}</span>
              {index < stepLabels.length - 1 && <span className="text-muted-foreground">→</span>}
            </div>
          ))}
        </div>

        {step === 0 && (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">Выберите тип договора, чтобы настроить дальнейшие шаги.</p>
            <div className="grid gap-3 md:grid-cols-3">
              {contractTypeOptions.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setForm((prev) => ({ ...prev, type: option }))}
                  className={`rounded-2xl border p-4 text-left text-sm transition ${
                    form.type === option ? "border-primary bg-primary/5" : "hover:border-primary/60"
                  }`}
                >
                  <div className="font-medium text-foreground">{option}</div>
                  <div className="text-xs text-muted-foreground">
                    {option === "Договор с агентом" && "Проценты сотрудничества"}
                    {option === "Договор аренды зала" && "Фиксированная ставка аренды"}
                    {option === "Договор обслуживания" && "Дополнительные услуги площадке"}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-4">
            <p className="text-xs uppercase text-muted-foreground">Стороны и период</p>
            <div className="grid gap-3 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Площадка</Label>
                <Input
                  placeholder="Например, Ташкентский театр"
                  value={form.venue}
                  onChange={(e) => setForm((prev) => ({ ...prev, venue: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label>Контрагент</Label>
                <Input
                  placeholder="Например, UzTickets Agent"
                  value={form.counterparty}
                  onChange={(e) => setForm((prev) => ({ ...prev, counterparty: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label>Дата начала</Label>
                <Input
                  type="date"
                  value={form.periodFrom}
                  onChange={(e) => setForm((prev) => ({ ...prev, periodFrom: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label>Дата окончания</Label>
                <Input
                  type="date"
                  value={form.periodTo}
                  onChange={(e) => setForm((prev) => ({ ...prev, periodTo: e.target.value }))}
                />
              </div>
              {form.type === "Договор аренды зала" && (
                <div className="space-y-2 md:col-span-2">
                  <Label>Залы</Label>
                  <Input
                    placeholder="Перечислите залы или выберите из списка"
                    value={form.rental.halls}
                    onChange={(e) => setForm((prev) => ({ ...prev, rental: { ...prev.rental, halls: e.target.value } }))}
                  />
                </div>
              )}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <p className="text-xs uppercase text-muted-foreground">Условия</p>
            {form.type === "Договор с агентом" && (
              <div className="grid gap-3 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Доля площадки, %</Label>
                  <Input
                    type="number"
                    value={form.agent.venueShare}
                    onChange={(e) => setForm((prev) => ({ ...prev, agent: { ...prev.agent, venueShare: e.target.value } }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Доля партнёра, %</Label>
                  <Input
                    type="number"
                    value={form.agent.partnerShare}
                    onChange={(e) => setForm((prev) => ({ ...prev, agent: { ...prev.agent, partnerShare: e.target.value } }))}
                  />
                </div>
              </div>
            )}

            {form.type === "Договор аренды зала" && (
              <div className="grid gap-3 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Фиксированная сумма аренды</Label>
                  <Input
                    type="number"
                    value={form.rental.fixedAmount}
                    onChange={(e) => setForm((prev) => ({ ...prev, rental: { ...prev.rental, fixedAmount: e.target.value } }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Валюта</Label>
                  <Select
                    value={form.rental.currency}
                    onValueChange={(value) => setForm((prev) => ({ ...prev, rental: { ...prev.rental, currency: value } }))}
                  >
                    <SelectTrigger className="rounded-2xl">
                      <SelectValue placeholder="Валюта" />
                    </SelectTrigger>
                    <SelectContent>
                      {currencyOptions.map((cur) => (
                        <SelectItem key={cur} value={cur}>
                          {cur}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center gap-2 md:col-span-2">
                  <Checkbox
                    id="includeTickets"
                    checked={form.rental.includeTickets}
                    onCheckedChange={(checked) =>
                      setForm((prev) => ({ ...prev, rental: { ...prev.rental, includeTickets: Boolean(checked) } }))
                    }
                  />
                  <Label htmlFor="includeTickets">Учитывать билеты арендатора в аналитике</Label>
                </div>
              </div>
            )}

            {form.type === "Договор обслуживания" && (
              <div className="space-y-3">
                <div className="space-y-2">
                  <Label>Условия обслуживания</Label>
                  <Textarea
                    rows={4}
                    value={form.service.serviceTerms}
                    onChange={(e) => setForm((prev) => ({ ...prev, service: { ...prev.service, serviceTerms: e.target.value } }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Комментарий</Label>
                  <Input
                    placeholder="Дополнительные условия"
                    value={form.service.comment}
                    onChange={(e) => setForm((prev) => ({ ...prev, service: { ...prev.service, comment: e.target.value } }))}
                  />
                </div>
              </div>
            )}
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            {signStage === "summary" && (
              <>
                <p className="text-xs uppercase text-muted-foreground">Резюме договора</p>
                <div className="grid gap-3 md:grid-cols-2">
                  <SummaryRow label="Тип" value={form.type || "Не выбран"} />
                  <SummaryRow label="Площадка" value={form.venue || "—"} />
                  <SummaryRow label="Контрагент" value={form.counterparty || "—"} />
                  <SummaryRow label="Период" value={`${form.periodFrom} — ${form.periodTo}`} />
                  {form.type === "Договор с агентом" && (
                    <SummaryRow label="Условия" value={`Площадка ${form.agent.venueShare}% / Партнёр ${form.agent.partnerShare}%`} />
                  )}
                  {form.type === "Договор аренды зала" && (
                    <SummaryRow
                      label="Условия"
                      value={`Фиксированная аренда ${form.rental.fixedAmount} ${form.rental.currency}${
                        form.rental.includeTickets ? ", учитывать билеты" : ""
                      }`}
                    />
                  )}
                  {form.type === "Договор обслуживания" && <SummaryRow label="Условия" value={form.service.serviceTerms || "—"} />}
                  <SummaryRow label="Фискализация" value={requiresFiscalization ? "Требуется" : "Не требуется"} />
                </div>
                <div className="flex items-center gap-3">
                  <Button variant="outline" onClick={handleSaveDraft} className="rounded-2xl">
                    Сохранить черновик
                  </Button>
                  <Button onClick={handleProceedToSigning} className="rounded-2xl">
                    Перейти к подписанию
                  </Button>
                </div>
              </>
            )}

            {signStage === "select" && (
              <div className="space-y-4">
                <p className="text-xs uppercase text-muted-foreground">Выбор ЭЦП</p>
                <div className="grid gap-3 md:grid-cols-3">
                  {signatureOptions.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setSelectedSignature(option.id)}
                      className={`rounded-2xl border p-4 text-left text-sm transition ${
                        selectedSignature === option.id ? "border-primary bg-primary/5" : "hover:border-primary/60"
                      }`}
                    >
                      <div className="font-medium text-foreground">{option.label}</div>
                      <div className="text-xs text-muted-foreground">{option.description}</div>
                    </button>
                  ))}
                </div>

                <div className="space-y-2">
                  <Label>Владелец ключа</Label>
                  <Input
                    placeholder="ФИО подписанта"
                    value={signerName}
                    onChange={(e) => setSignerName(e.target.value)}
                  />
                </div>

                <div className="rounded-2xl bg-amber-50 px-4 py-3 text-xs text-amber-700">
                  Подписание отправит договор в ГНК только если фискализация включена для этого типа. Сейчас:{" "}
                  {requiresFiscalization ? "требуется фискализация" : "фискализация не требуется"}.
                </div>

                <div className="flex items-center gap-3">
                  <Button variant="ghost" onClick={() => setSignStage("summary")}>
                    Назад
                  </Button>
                  <Button disabled={!selectedSignature || !signerName} onClick={handleSignConfirm} className="rounded-2xl">
                    Подписать
                  </Button>
                </div>
              </div>
            )}

            {signStage === "result" && signResult && (
              <div className="space-y-4">
                <p className="text-sm font-medium text-foreground">
                  {requiresFiscalization ? "Договор подписан и отправлен в ГНК" : "Договор подписан"}
                </p>
                <div className="grid gap-3 md:grid-cols-2">
                  <SummaryRow label="Дата подписи" value={formatDateTimeFull(signResult.at)} />
                  <SummaryRow label="Подписал" value={signerName || "—"} />
                  {requiresFiscalization ? (
                    <SummaryRow
                      label="Отправлен в ГНК"
                      value={signResult.fiscalizationAt ? formatDateTimeFull(signResult.fiscalizationAt) : "Готов к отправке"}
                    />
                  ) : (
                    <SummaryRow label="Фискализация" value="Не требуется" />
                  )}
                </div>
                <div className="flex items-center gap-3">
                  <Button variant="outline" onClick={close} className="rounded-2xl">
                    Закрыть
                  </Button>
                  <Button onClick={handleViewContract} className="rounded-2xl" disabled={!signedContractId}>
                    Перейти к договору
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}

        <div className="flex items-center justify-between">
          <Button variant="ghost" disabled={step === 0} onClick={goPrev}>
            Назад
          </Button>
          {step < 3 && (
            <Button disabled={!canProceed} onClick={goNext}>
              Далее
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-1 rounded-2xl border bg-white/90 p-3">
      <p className="text-[11px] uppercase text-muted-foreground">{label}</p>
      <p className="text-sm font-medium text-foreground">{value}</p>
    </div>
  )
}

