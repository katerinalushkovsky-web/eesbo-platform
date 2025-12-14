export type EventStatus = "Черновик" | "Запланировано" | "В продаже" | "Завершено" | "Отменено"

export type SessionStatus = "Черновик" | "Регистрация" | "В продаже" | "Завершён" | "Отменён"

export type VenueHall = {
  id: string
  name: string
  capacity: number
  type: string
  status: "active" | "inactive"
  note?: string
}

export type VenueEvent = {
  id: string
  name: string
  type: string
  venueId: string
  venueName: string
  startDate: string
  endDate: string
  status: EventStatus
  description: string
}

export type VenueSession = {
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

export const initialHalls: VenueHall[] = [
  { id: "hall-main", name: "Главная сцена", capacity: 1500, type: "Большой зал", status: "active" },
  { id: "hall-aurora", name: "Aurora Hall", capacity: 900, type: "Концертный зал", status: "active" },
  { id: "hall-registan", name: "Регистан Арена", capacity: 2000, type: "Стадион", status: "inactive", note: "Зал на реконструкции до 15.08" },
  { id: "hall-ilkhom", name: "Ilkhom Stage", capacity: 450, type: "Экспериментальная сцена", status: "inactive", note: "Временная приостановка использования" },
]

export const initialEvents: VenueEvent[] = [
  {
    id: "EV-1001",
    name: "Navruz Fest",
    type: "Фестиваль",
    venueId: "hall-main",
    venueName: "Ташкентский театр",
    startDate: "2024-03-20",
    endDate: "2024-03-25",
    status: "В продаже",
    description: "Весенний фестиваль с дневными и вечерними программами.",
  },
  {
    id: "EV-1002",
    name: "Samarkand Light Show",
    type: "Шоу",
    venueId: "hall-registan",
    venueName: "Самарканд Арена",
    startDate: "2024-04-10",
    endDate: "2024-04-15",
    status: "Запланировано",
    description: "Проекция истории Самарканда на фасадах старого города.",
  },
  {
    id: "EV-1003",
    name: "Bukhara Jazz Night",
    type: "Концерт",
    venueId: "hall-aurora",
    venueName: "Bukhara Stage",
    startDate: "2024-02-05",
    endDate: "2024-02-07",
    status: "Завершено",
    description: "Серия ночных концертов с международными артистами.",
  },
  {
    id: "EV-1004",
    name: "Ilkhom Contemporary",
    type: "Спектакль",
    venueId: "hall-ilkhom",
    venueName: "Театр Ilkhom",
    startDate: "2024-05-01",
    endDate: "2024-05-30",
    status: "Черновик",
    description: "Новая постановка от экспериментальной труппы Ilkhom.",
  },
]

export const initialSessions: VenueSession[] = [
  {
    id: "S-01",
    eventId: "EV-1001",
    venueId: "hall-main",
    hallId: "hall-main",
    date: "2024-03-20",
    time: "18:00",
    status: "В продаже",
    capacity: 1500,
    sold: 1120,
    basePrice: 250000,
    allowBoxOffice: true,
    allowAgents: true,
  },
  {
    id: "S-02",
    eventId: "EV-1001",
    venueId: "hall-main",
    hallId: "hall-main",
    date: "2024-03-21",
    time: "18:00",
    status: "Регистрация",
    capacity: 1500,
    sold: 240,
    basePrice: 250000,
    allowBoxOffice: true,
    allowAgents: false,
  },
  {
    id: "S-03",
    eventId: "EV-1002",
    venueId: "hall-registan",
    hallId: "hall-registan",
    date: "2024-04-10",
    time: "21:00",
    status: "Черновик",
    capacity: 2000,
    sold: 0,
    basePrice: 180000,
    allowBoxOffice: false,
    allowAgents: true,
  },
]

