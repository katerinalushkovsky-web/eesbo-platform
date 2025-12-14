import { ContractDetail, ContractFile, ContractListItem, ContractStatus, ContractTimelineStep, StatusHistory } from "./types"

const formatPeriod = (from: string, to: string) => `${from} — ${to}`

const baseHistory = (overrides: Partial<StatusHistory>): StatusHistory => ({
  draftAt: "2024-02-01T10:00:00Z",
  sentAt: undefined,
  signedByVenueAt: undefined,
  signedByPartnerAt: undefined,
  activeAt: undefined,
  archivedAt: undefined,
  ...overrides,
})

export const contractListMock: ContractListItem[] = [
  {
    id: "AG-2211",
    type: "Договор с агентом",
    counterparty: "UzTickets Agent",
    related: "Ilkhom Jazz Week",
    period: formatPeriod("15.02.24", "30.04.24"),
    amount: "80 млн сум",
    cooperation: { kind: "share", venueShare: 82, partnerShare: 18 },
    status: "pending",
    statusChangedAt: "2024-02-10T10:30:00Z",
    signedAt: undefined,
  },
  {
    id: "AR-9090",
    type: "Договор аренды зала",
    counterparty: "Samarkand Expo LLC",
    related: "Аренда зала «Регистан»",
    period: formatPeriod("01.05.24", "31.05.24"),
    amount: "150 млн сум",
    cooperation: { kind: "rental", label: "Фиксированная аренда" },
    status: "pending",
    statusChangedAt: "2024-04-15T09:00:00Z",
    signedAt: undefined,
  },
  {
    id: "SV-1045",
    type: "Договор обслуживания",
    counterparty: "EESBO Services",
    related: "Платформа EESBO",
    period: formatPeriod("01.04.24", "01.06.24"),
    amount: "60 млн сум",
    cooperation: { kind: "service", description: "По правилам платформы" },
    status: "draft",
    signedAt: undefined,
  },
  {
    id: "AG-3100",
    type: "Договор с агентом",
    counterparty: "Orient Event Group",
    related: "Самаркандский open-air",
    period: formatPeriod("10.02.24", "20.05.24"),
    amount: "130 млн сум",
    cooperation: { kind: "share", venueShare: 78, partnerShare: 22 },
    status: "archived",
    statusChangedAt: "2024-06-01T18:00:00Z",
    signedAt: "2024-02-17T09:00:00Z",
  },
  {
    id: "AR-5560",
    type: "Договор аренды зала",
    counterparty: "Bukhara Stage LLC",
    related: "Аренда зала «Регистан»",
    period: formatPeriod("10.06.24", "30.06.24"),
    amount: "110 млн сум",
    cooperation: { kind: "rental", label: "Фиксированная аренда" },
    status: "signed",
    statusChangedAt: "2024-06-05T11:10:00Z",
    signedAt: "2024-06-05T11:10:00Z",
  },
]

const documents = (id: string): ContractFile[] => [
  {
    id: `${id}-act-1`,
    type: "Акт",
    name: `Акт_${id}_1.pdf`,
    number: `${id}-ACT-1`,
    createdAt: "2024-03-01T12:00:00Z",
    amount: "15 000 000 сум",
    status: "Отправлен",
  },
  {
    id: `${id}-invoice-1`,
    type: "Счёт-фактура",
    name: `СФ_${id}_1.pdf`,
    number: `${id}-SF-1`,
    createdAt: "2024-03-05T09:30:00Z",
    amount: "30 000 000 сум",
    status: "Подписан",
  },
  {
    id: `${id}-add-1`,
    type: "Доп. соглашение",
    name: `ДС_${id}_1.pdf`,
    number: `${id}-DS-1`,
    createdAt: "2024-03-12T16:20:00Z",
    status: "Черновик",
  },
]

const buildTimelineFromHistory = (
  history: StatusHistory,
  signedAt?: string,
  requiresFiscalization?: boolean,
  fiscalizationAt?: string,
): ContractTimelineStep[] => {
  const steps: ContractTimelineStep[] = [
    { key: "draft", title: "Черновик создан", at: history.draftAt, state: "pending" },
    { key: "sent", title: "Отправлен на согласование", at: history.sentAt, state: "pending" },
    { key: "pending-sign", title: "Ожидает подписи", at: history.sentAt ?? history.signedByVenueAt ?? history.signedByPartnerAt, state: "pending" },
    { key: "signed", title: "Подписан сторонами", at: signedAt ?? history.signedByPartnerAt ?? history.signedByVenueAt, state: "pending" },
  ]

  if (requiresFiscalization) {
    steps.push({ key: "gnk", title: "Отправлен в ГНК", at: fiscalizationAt, state: "pending" })
  }

  steps.push({ key: "processed", title: "Принят/обработан", at: history.activeAt ?? history.archivedAt, state: "pending" })

  const firstMissingIndex = steps.findIndex((step) => !step.at)
  const currentIndex = firstMissingIndex === -1 ? steps.length : firstMissingIndex

  return steps.map((step, index) => {
    if (step.at) {
      return { ...step, state: index < currentIndex ? "completed" : index === currentIndex ? "current" : "pending" }
    }
    return { ...step, state: index === currentIndex ? "current" : "pending" }
  })
}

const detail = (
  id: string,
  status: ContractStatus,
  overrides: Partial<ContractDetail>,
  historyOverrides: Partial<StatusHistory> = {},
): ContractDetail => {
  const listItem = contractListMock.find((contract) => contract.id === id)!
  const statusHistory = baseHistory(historyOverrides)
  const requiresFiscalization = overrides.requiresFiscalization ?? false

  const timeline =
    overrides.timeline ??
    buildTimelineFromHistory(
      statusHistory,
      overrides.signedAt ?? listItem.signedAt,
      requiresFiscalization,
      overrides.fiscalizationAt,
    )

  return {
    ...listItem,
    ...overrides,
    status,
    statusHistory,
    conditionsSummary: overrides.conditionsSummary ?? "По правилам платформы",
    parties: overrides.parties ?? {
      venue: "Ташкентский театр",
      counterparty: "UzTickets Agent",
    },
    linkage: overrides.linkage ?? "Привязано к площадке",
    mainFile:
      overrides.mainFile ??
      ({
        id: `${id}-main`,
        type: "Договор",
        name: `${id}.pdf`,
        createdAt: "2024-02-01T10:05:00Z",
        status: "Подписан",
      } as ContractFile),
    documents: overrides.documents ?? documents(id),
    timeline,
    requiresFiscalization,
    fiscalizationStatus: overrides.fiscalizationStatus ?? (requiresFiscalization ? "sent" : "not_required"),
    fiscalizationAt: overrides.fiscalizationAt,
  }
}

export const contractDetailsMock: Record<string, ContractDetail> = {
  "AG-2211": detail(
    "AG-2211",
    "pending",
    {
      conditionsSummary: "Площадка 82% / Партнёр 18%",
      linkage: "Ивент Ilkhom Jazz Week",
      parties: { venue: "Ташкентский театр", counterparty: "UzTickets Agent" },
      requiresFiscalization: true,
      fiscalizationStatus: "queued",
    },
    { sentAt: "2024-02-10T10:30:00Z" },
  ),
  "AR-9090": detail(
    "AR-9090",
    "pending",
    {
      conditionsSummary: "Фиксированная аренда 150 млн сум",
      linkage: "Аренда зала «Регистан»",
      parties: { venue: "Площадка Самарканд", counterparty: "Samarkand Expo LLC" },
      requiresFiscalization: true,
      fiscalizationStatus: "queued",
    },
    { sentAt: "2024-04-15T09:00:00Z" },
  ),
  "SV-1045": detail(
    "SV-1045",
    "draft",
    {
      conditionsSummary: "По правилам платформы",
      linkage: "Обслуживание площадки",
      parties: { venue: "EESBO Aggregator", counterparty: "EESBO Services" },
      requiresFiscalization: false,
    },
    { draftAt: "2024-04-01T10:00:00Z" },
  ),
  "AG-3100": detail(
    "AG-3100",
    "archived",
    {
      conditionsSummary: "Площадка 78% / Партнёр 22%",
      linkage: "Самаркандский open-air",
      parties: { venue: "Самарканд Арена", counterparty: "Orient Event Group" },
      mainFile: {
        id: "AG-3100-main",
        type: "Договор",
        name: "AG-3100.pdf",
        createdAt: "2024-02-11T10:00:00Z",
        status: "Подписан",
      },
      documents: documents("AG-3100"),
      requiresFiscalization: true,
      fiscalizationStatus: "delivered",
      fiscalizationAt: "2024-06-01T18:05:00Z",
    },
    {
      sentAt: "2024-02-12T12:00:00Z",
      signedByVenueAt: "2024-02-15T12:00:00Z",
      signedByPartnerAt: "2024-02-17T09:00:00Z",
      activeAt: "2024-02-20T10:00:00Z",
      archivedAt: "2024-06-01T18:00:00Z",
    },
  ),
  "AR-5560": detail(
    "AR-5560",
    "signed",
    {
      conditionsSummary: "Фиксированная аренда 110 млн сум",
      linkage: "Аренда зала «Регистан»",
      parties: { venue: "Регистан Холл", counterparty: "Bukhara Stage LLC" },
      requiresFiscalization: true,
      fiscalizationStatus: "sent",
      fiscalizationAt: "2024-06-05T12:00:00Z",
    },
    {
      sentAt: "2024-06-02T11:00:00Z",
      signedByVenueAt: "2024-06-03T13:00:00Z",
      signedByPartnerAt: "2024-06-05T11:10:00Z",
      activeAt: "2024-06-06T09:00:00Z",
    },
  ),
}

