"use client"

export type EventStatus = "Черновик" | "Запланировано" | "В продаже" | "Завершено" | "Отменено"
export type SessionStatus = "Черновик" | "Регистрация" | "В продаже" | "Завершён" | "Отменён"

export const eventStatusVariants: Record<EventStatus, string> = {
  Черновик: "bg-zinc-100 text-zinc-900 border-zinc-200",
  Запланировано: "bg-sky-100 text-sky-900 border-sky-200",
  "В продаже": "bg-emerald-100 text-emerald-900 border-emerald-200",
  Завершено: "bg-violet-100 text-violet-900 border-violet-200",
  Отменено: "bg-rose-100 text-rose-900 border-rose-200",
}

export const sessionStatusVariants: Record<SessionStatus, string> = {
  Черновик: "bg-zinc-100 text-zinc-900 border-zinc-200",
  Регистрация: "bg-sky-100 text-sky-900 border-sky-200",
  "В продаже": "bg-emerald-100 text-emerald-900 border-emerald-200",
  Завершён: "bg-violet-100 text-violet-900 border-violet-200",
  Отменён: "bg-rose-100 text-rose-900 border-rose-200",
}

export type VenueHall = {
  id: string
  venueId: string
  name: string
  capacity: number
}

export type VenueEvent = {
  id: string
  venueId: string
  name: string
  type: string
  venue: string
  startDate: string
  endDate: string
  status: EventStatus
  description: string
  contracts: Array<{ id: string; title: string }>
}

export type Session = {
  id: string
  eventId: string
  venueId: string
  hallId: string
  date: string
  time: string
  status: SessionStatus
  capacity: number
  sold: number
  basePrice: number | null
  allowBoxOffice: boolean
  allowAgents: boolean
}

