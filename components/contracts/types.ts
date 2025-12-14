export type ContractType = "Договор с агентом" | "Договор аренды зала" | "Договор обслуживания"

export type ContractStatus = "draft" | "pending" | "signed" | "archived" | "cancelled"

export type CooperationTerms =
  | { kind: "share"; venueShare: number; partnerShare: number }
  | { kind: "rental"; label?: string }
  | { kind: "service"; description: string }

export type StatusHistory = {
  draftAt?: string
  sentAt?: string
  signedByVenueAt?: string
  signedByPartnerAt?: string
  activeAt?: string
  archivedAt?: string
}

export type ContractDocumentType = "Договор" | "Акт" | "Счёт-фактура" | "Доп. соглашение" | "Приложение" | "Счёт"

export type ContractDocumentStatus = "Черновик" | "Отправлен" | "Подписан"

export type ContractDocument = {
  id: string
  type: ContractDocumentType
  name: string
  number?: string
  createdAt?: string
  uploadedAt?: string
  amount?: string
  status: ContractDocumentStatus
  downloadUrl?: string
  openUrl?: string
}

export type ContractTimelineState = "completed" | "current" | "pending"

export type ContractTimelineStep = {
  key: string
  title: string
  at?: string
  state: ContractTimelineState
  description?: string
  optional?: boolean
}

export type ContractFile = {
  id: string
  type: ContractDocumentType
  name: string
  number?: string
  createdAt?: string
  uploadedAt?: string
  amount?: string
  status?: ContractDocumentStatus
  downloadUrl?: string
  openUrl?: string
}

export type ContractListItem = {
  id: string
  type: ContractType
  counterparty: string
  related: string
  period: string
  amount: string
  cooperation: CooperationTerms
  status: ContractStatus
  statusChangedAt?: string
  signedAt?: string
}

export type ContractDetail = ContractListItem & {
  statusHistory: StatusHistory
  conditionsSummary: string
  parties: {
    venue: string
    counterparty: string
  }
  linkage: string
  mainFile: ContractFile
  documents: ContractFile[]
  timeline: ContractTimelineStep[]
  requiresFiscalization: boolean
  fiscalizationStatus?: "not_required" | "queued" | "sent" | "delivered"
  fiscalizationAt?: string
}

