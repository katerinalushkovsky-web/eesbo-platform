"use client"

export type MonetizationModel = "revenue_share" | "fixed_rent" | "agent_block"

export type EventFinanceModel = {
  eventId: string
  title: string
  venueId: string
  monetizationModel: MonetizationModel
  baseTicketPrice: number
  rentalAmount?: number
  agentBlockAmount?: number
}

export type TicketStats = {
  eventId: string
  totalTickets: number
  soldOnline: number
  soldOffline: number
  soldAgents: number
  gifted: number
  refunded: number
  unused: number
  revenueTickets: number
}

export type RentalContract = {
  id: string
  eventId?: string
  hallName: string
  renterName: string
  period: { from: string; to: string }
  amount: number
  status: "paid" | "pending" | "overdue"
}

export type Payment = {
  id: string
  type: "incoming" | "outgoing"
  source: "tickets" | "rental" | "agent" | "other"
  counterparty: string
  eventId?: string
  contractId?: string
  date: string
  amount: number
  status: "completed" | "processing" | "failed"
}

export type FinanceDocument = {
  id: string
  type: "invoice" | "act" | "statement"
  counterparty: string
  eventId?: string
  contractId?: string
  date: string
  amount: number
  status: "draft" | "awaiting_signature" | "signed" | "paid" | "overdue"
}

export type TicketCategoryStat = {
  category: "Стандарт" | "VIP" | "Льготные" | "Пригласительные"
  sold: number
  gifted: number
  revenue: number
}

export const eventFinanceModels: EventFinanceModel[] = [
  {
    eventId: "EV-1001",
    title: "Navruz Fest",
    venueId: "hall-main",
    monetizationModel: "revenue_share",
    baseTicketPrice: 250000,
  },
  {
    eventId: "EV-1002",
    title: "Samarkand Light Show",
    venueId: "hall-registan",
    monetizationModel: "fixed_rent",
    baseTicketPrice: 180000,
    rentalAmount: 95000000,
  },
  {
    eventId: "EV-1003",
    title: "Bukhara Jazz Night",
    venueId: "hall-aurora",
    monetizationModel: "agent_block",
    baseTicketPrice: 320000,
    agentBlockAmount: 75000000,
  },
  {
    eventId: "EV-1004",
    title: "Ilkhom Contemporary",
    venueId: "hall-ilkhom",
    monetizationModel: "revenue_share",
    baseTicketPrice: 210000,
  },
]

export const ticketStatsMock: TicketStats[] = [
  {
    eventId: "EV-1001",
    totalTickets: 6000,
    soldOnline: 3200,
    soldOffline: 1500,
    soldAgents: 800,
    gifted: 200,
    refunded: 120,
    unused: 380,
    revenueTickets: 1_250_000_000,
  },
  {
    eventId: "EV-1002",
    totalTickets: 8000,
    soldOnline: 2600,
    soldOffline: 2000,
    soldAgents: 2400,
    gifted: 150,
    refunded: 90,
    unused: 760,
    revenueTickets: 1_360_000_000,
  },
  {
    eventId: "EV-1003",
    totalTickets: 4200,
    soldOnline: 1800,
    soldOffline: 900,
    soldAgents: 600,
    gifted: 120,
    refunded: 60,
    unused: 720,
    revenueTickets: 980_000_000,
  },
  {
    eventId: "EV-1004",
    totalTickets: 3000,
    soldOnline: 900,
    soldOffline: 700,
    soldAgents: 400,
    gifted: 80,
    refunded: 40,
    unused: 880,
    revenueTickets: 420_000_000,
  },
]

export const rentalContractsMock: RentalContract[] = [
  {
    id: "RENT-001",
    eventId: "EV-1002",
    hallName: "Регистан Арена",
    renterName: "Samarkand Expo LLC",
    period: { from: "2024-04-01", to: "2024-04-15" },
    amount: 95_000_000,
    status: "paid",
  },
  {
    id: "RENT-002",
    hallName: "Aurora Hall",
    renterName: "UzEvent Partners",
    period: { from: "2024-05-10", to: "2024-05-20" },
    amount: 65_000_000,
    status: "pending",
  },
  {
    id: "RENT-003",
    hallName: "Ilkhom Stage",
    renterName: "Art House Agency",
    period: { from: "2024-03-05", to: "2024-03-08" },
    amount: 28_000_000,
    status: "overdue",
  },
]

export const paymentsMock: Payment[] = [
  {
    id: "PAY-1001",
    type: "incoming",
    source: "tickets",
    counterparty: "UzTickets",
    eventId: "EV-1001",
    date: "2024-05-05",
    amount: 480_000_000,
    status: "completed",
  },
  {
    id: "PAY-1002",
    type: "incoming",
    source: "tickets",
    counterparty: "Payme",
    eventId: "EV-1002",
    date: "2024-05-06",
    amount: 520_000_000,
    status: "completed",
  },
  {
    id: "PAY-1003",
    type: "incoming",
    source: "rental",
    counterparty: "Samarkand Expo LLC",
    contractId: "RENT-001",
    date: "2024-05-02",
    amount: 95_000_000,
    status: "completed",
  },
  {
    id: "PAY-1004",
    type: "incoming",
    source: "agent",
    counterparty: "Orient Agent Group",
    eventId: "EV-1003",
    date: "2024-05-08",
    amount: 210_000_000,
    status: "processing",
  },
  {
    id: "PAY-2001",
    type: "outgoing",
    source: "tickets",
    counterparty: "Navruz Fest Partner",
    eventId: "EV-1001",
    date: "2024-05-10",
    amount: 180_000_000,
    status: "completed",
  },
  {
    id: "PAY-2002",
    type: "outgoing",
    source: "agent",
    counterparty: "Bukhara Jazz Agency",
    eventId: "EV-1003",
    date: "2024-05-12",
    amount: 95_000_000,
    status: "processing",
  },
  {
    id: "PAY-2003",
    type: "outgoing",
    source: "other",
    counterparty: "Aurora Maintenance",
    date: "2024-05-04",
    amount: 32_000_000,
    status: "failed",
  },
]

export const financeDocumentsMock: FinanceDocument[] = [
  {
    id: "DOC-INV-2024-01",
    type: "invoice",
    counterparty: "UzTickets",
    eventId: "EV-1001",
    date: "2024-05-01",
    amount: 320_000_000,
    status: "awaiting_signature",
  },
  {
    id: "DOC-ACT-2024-04",
    type: "act",
    counterparty: "Samarkand Expo LLC",
    contractId: "RENT-001",
    date: "2024-05-03",
    amount: 95_000_000,
    status: "signed",
  },
  {
    id: "DOC-INV-2024-05",
    type: "invoice",
    counterparty: "Orient Agent Group",
    eventId: "EV-1003",
    date: "2024-05-05",
    amount: 210_000_000,
    status: "draft",
  },
  {
    id: "DOC-STMT-2024-02",
    type: "statement",
    counterparty: "Navruz Fest Partner",
    eventId: "EV-1001",
    date: "2024-05-07",
    amount: 180_000_000,
    status: "paid",
  },
  {
    id: "DOC-INV-2024-06",
    type: "invoice",
    counterparty: "Art House Agency",
    contractId: "RENT-003",
    date: "2024-05-09",
    amount: 28_000_000,
    status: "overdue",
  },
]

export const ticketCategoryStats: TicketCategoryStat[] = [
  { category: "Стандарт", sold: 7200, gifted: 220, revenue: 1_050_000_000 },
  { category: "VIP", sold: 1800, gifted: 40, revenue: 680_000_000 },
  { category: "Льготные", sold: 900, gifted: 60, revenue: 140_000_000 },
  { category: "Пригласительные", sold: 0, gifted: 180, revenue: 0 },
]


