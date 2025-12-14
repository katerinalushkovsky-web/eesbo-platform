import {
  EventListItem,
  EventAnalyticsData,
  EventDashboardData,
  EventDocument,
  EventFinanceData,
  EventHallsData,
  EventLogItem,
  EventSessionDetail,
  EventSessionRow,
  EventSettingsData,
  EventSummary,
  EventStatus,
} from "@/lib/types/events"

const events: EventSummary[] = [
  {
    id: "EV-2401",
    name: "Летний джаз на крыше",
    type: "Концерт",
    venueId: "venue-sky",
    venueName: "Sky Hall Rooftop",
    startDate: "2024-07-12",
    endDate: "2024-07-14",
    status: "Регистрация",
    manager: "София Р.",
    priority: "Высокий",
    geography: "Ташкент",
    description: "Серия вечерних джазовых концертов под открытым небом.",
  },
  {
    id: "EV-2402",
    name: "Ночь в музее",
    type: "Выставка",
    venueId: "venue-museum",
    venueName: "Музей современного искусства",
    startDate: "2024-06-10",
    endDate: "2024-06-20",
    status: "Планируется",
    manager: "Дарья С.",
    priority: "Средний",
    geography: "Ташкент",
    description: "Серия ночных показов экспонатов с интерактивными инсталляциями.",
  },
  {
    id: "EV-2403",
    name: "Театральный фестиваль",
    type: "Фестиваль",
    venueId: "venue-city-theatre",
    venueName: "Городской театр",
    startDate: "2024-07-05",
    endDate: "2024-07-18",
    status: "В продаже",
    manager: "Алексей К.",
    priority: "Средний",
    geography: "Ташкент",
    description: "Подборка лучших постановок и премьеры от независимых трупп.",
  },
  {
    id: "EV-2404",
    name: "Технический форум",
    type: "Конференция",
    venueId: "venue-expo",
    venueName: "Экспоцентр",
    startDate: "2024-08-01",
    endDate: "2024-08-03",
    status: "Идёт",
    manager: "Сергей Р.",
    priority: "Высокий",
    geography: "Ташкент",
    description: "Форум о промышленной автоматизации, ИИ и новых материалах.",
  },
]

const sessions: EventSessionRow[] = [
  {
    id: "S-2401",
    eventId: "EV-2401",
    date: "2024-07-12",
    time: "20:00",
    hall: "Sky Hall",
    capacity: 600,
    sold: 180,
    available: 420,
    loadPct: 30,
    pace: "растёт",
    status: "Регистрация",
    basePrice: 180000,
  },
  {
    id: "S-2402",
    eventId: "EV-2401",
    date: "2024-07-13",
    time: "20:00",
    hall: "Sky Hall",
    capacity: 600,
    sold: 260,
    available: 340,
    loadPct: 43,
    pace: "растёт",
    status: "Регистрация",
    basePrice: 180000,
  },
  {
    id: "S-2403",
    eventId: "EV-2402",
    date: "2024-06-12",
    time: "19:00",
    hall: "Основной зал",
    capacity: 800,
    sold: 220,
    available: 580,
    loadPct: 28,
    pace: "стабильно",
    status: "Планируется",
    basePrice: 180000,
  },
  {
    id: "S-2404",
    eventId: "EV-2402",
    date: "2024-06-15",
    time: "21:00",
    hall: "Основной зал",
    capacity: 800,
    sold: 340,
    available: 460,
    loadPct: 43,
    pace: "стабильно",
    status: "Планируется",
    basePrice: 210000,
  },
  {
    id: "S-2405",
    eventId: "EV-2403",
    date: "2024-07-06",
    time: "18:30",
    hall: "Большая сцена",
    capacity: 1200,
    sold: 980,
    available: 220,
    loadPct: 82,
    pace: "растёт",
    status: "В продаже",
    basePrice: 250000,
  },
  {
    id: "S-2406",
    eventId: "EV-2403",
    date: "2024-07-12",
    time: "19:00",
    hall: "Малая сцена",
    capacity: 600,
    sold: 310,
    available: 290,
    loadPct: 52,
    pace: "падает",
    status: "В продаже",
    basePrice: 190000,
  },
  {
    id: "S-2407",
    eventId: "EV-2404",
    date: "2024-08-01",
    time: "10:00",
    hall: "Экспо-зал A",
    capacity: 1500,
    sold: 780,
    available: 720,
    loadPct: 52,
    pace: "стабильно",
    status: "Идёт",
    basePrice: 300000,
  },
  {
    id: "S-2408",
    eventId: "EV-2404",
    date: "2024-08-02",
    time: "10:00",
    hall: "Экспо-зал A",
    capacity: 1500,
    sold: 620,
    available: 880,
    loadPct: 41,
    pace: "падает",
    status: "Идёт",
    basePrice: 300000,
  },
]

const analyticsByEvent: Record<string, EventAnalyticsData> = {
  "EV-2401": {
    salesDynamic: "растёт",
    channels: [
      { name: "Онлайн", value: 55 },
      { name: "Офлайн", value: 15 },
      { name: "Агенты", value: 20 },
      { name: "Самовыкуп", value: 10 },
    ],
    returns: { qty: 4, amount: 620000 },
    avgSpeed: "120 билетов/день",
    peakLoad: "13.07 — вечер",
  },
  "EV-2402": {
    salesDynamic: "стабильно",
    channels: [
      { name: "Онлайн", value: 48 },
      { name: "Офлайн", value: 22 },
      { name: "Агенты", value: 20 },
      { name: "Самовыкуп", value: 10 },
    ],
    returns: { qty: 6, amount: 840000 },
    avgSpeed: "85 билетов/день",
    peakLoad: "15.06 — 21:00",
  },
  "EV-2403": {
    salesDynamic: "растёт",
    channels: [
      { name: "Онлайн", value: 50 },
      { name: "Офлайн", value: 20 },
      { name: "Агенты", value: 20 },
      { name: "Самовыкуп", value: 10 },
    ],
    returns: { qty: 10, amount: 1500000 },
    avgSpeed: "210 билетов/день",
    peakLoad: "06.07 — прайм",
  },
  "EV-2404": {
    salesDynamic: "падает",
    channels: [
      { name: "Онлайн", value: 42 },
      { name: "Офлайн", value: 26 },
      { name: "Агенты", value: 22 },
      { name: "Самовыкуп", value: 10 },
    ],
    returns: { qty: 12, amount: 2100000 },
    avgSpeed: "160 билетов/день",
    peakLoad: "01.08 — открытие",
  },
}

const financeByEvent: Record<string, EventFinanceData> = {
  "EV-2401": {
    cooperation: {
      model: "share",
      rate: 0.28,
      commissions: 0.05,
      agentsFees: 0.07,
      rent: 85000000,
      tax: 0.12,
    },
    plannedRevenue: 350000000,
    actualRevenue: 220000000,
    forecastRevenue: 360000000,
    expenses: [
      { id: "exp-1", name: "Охрана", amount: 18000000 },
      { id: "exp-2", name: "Персонал", amount: 24000000 },
      { id: "exp-3", name: "Оборудование", amount: 32000000 },
    ],
    netProfit: 220000000 - 18000000 - 24000000 - 32000000 - 85000000,
  },
  "EV-2402": {
    cooperation: {
      model: "mixed",
      mix: { fixed: 90000000, share: 0.18 },
      commissions: 0.05,
      agentsFees: 0.06,
      rent: 75000000,
      tax: 0.12,
    },
    plannedRevenue: 280000000,
    actualRevenue: 185000000,
    forecastRevenue: 305000000,
    expenses: [
      { id: "exp-4", name: "Маркетинг", amount: 22000000 },
      { id: "exp-5", name: "Оборудование", amount: 18000000 },
      { id: "exp-6", name: "Страхование", amount: 9000000 },
    ],
    netProfit: 185000000 - 22000000 - 18000000 - 9000000 - 75000000 - 90000000,
  },
  "EV-2403": {
    cooperation: {
      model: "fixed",
      fixed: 210000000,
      commissions: 0.04,
      agentsFees: 0.05,
      rent: 150000000,
      tax: 0.12,
    },
    plannedRevenue: 480000000,
    actualRevenue: 320000000,
    forecastRevenue: 520000000,
    expenses: [
      { id: "exp-7", name: "Охрана", amount: 25000000 },
      { id: "exp-8", name: "Персонал", amount: 34000000 },
      { id: "exp-9", name: "Оборудование", amount: 38000000 },
    ],
    netProfit: 320000000 - 25000000 - 34000000 - 38000000 - 150000000 - 210000000,
  },
  "EV-2404": {
    cooperation: {
      model: "share",
      rate: 0.24,
      commissions: 0.04,
      agentsFees: 0.05,
      rent: 120000000,
      tax: 0.12,
    },
    plannedRevenue: 520000000,
    actualRevenue: 450000000,
    forecastRevenue: 540000000,
    expenses: [
      { id: "exp-10", name: "Логистика", amount: 26000000 },
      { id: "exp-11", name: "Техподдержка", amount: 30000000 },
      { id: "exp-12", name: "Маркетинг", amount: 40000000 },
    ],
    netProfit: 450000000 - 26000000 - 30000000 - 40000000 - 120000000,
  },
}

const hallsByEvent: Record<string, EventHallsData> = {
  "EV-2401": {
    heatmap: [
      { zone: "Партер левый", loadPct: 32 },
      { zone: "Партер центр", loadPct: 64 },
      { zone: "Партер правый", loadPct: 41 },
      { zone: "Балкон левый", loadPct: 22 },
      { zone: "Балкон правый", loadPct: 18 },
    ],
    averageLoad: 35,
    bestZone: "Партер центр",
    worstZone: "Балкон правый",
    fillTrend: "растёт",
  },
  "EV-2402": {
    heatmap: [
      { zone: "Основной зал, ряд 1-5", loadPct: 48 },
      { zone: "Основной зал, ряд 6-10", loadPct: 36 },
      { zone: "Основной зал, балкон", loadPct: 24 },
    ],
    averageLoad: 36,
    bestZone: "Основной зал, ряд 1-5",
    worstZone: "Основной зал, балкон",
    fillTrend: "стабильно",
  },
  "EV-2403": {
    heatmap: [
      { zone: "Большая сцена — партер", loadPct: 82 },
      { zone: "Большая сцена — балкон", loadPct: 54 },
      { zone: "Малая сцена — партер", loadPct: 52 },
    ],
    averageLoad: 63,
    bestZone: "Большая сцена — партер",
    worstZone: "Малая сцена — партер",
    fillTrend: "растёт",
  },
  "EV-2404": {
    heatmap: [
      { zone: "Экспо A — центр", loadPct: 58 },
      { zone: "Экспо A — левый блок", loadPct: 44 },
      { zone: "Экспо A — правый блок", loadPct: 39 },
    ],
    averageLoad: 47,
    bestZone: "Экспо A — центр",
    worstZone: "Экспо A — правый блок",
    fillTrend: "падает",
  },
}

const documentsByEvent: Record<string, EventDocument[]> = {
  "EV-2401": [
    { id: "doc-1", name: "Договор с площадкой.pdf", type: "Договор", date: "2024-05-10", status: "подписан", url: "/docs/doc-1.pdf" },
    { id: "doc-2", name: "Афиша джазового вечера.jpg", type: "Афиша", date: "2024-05-12", status: "в работе", url: "/docs/doc-2.jpg" },
  ],
  "EV-2402": [
    { id: "doc-3", name: "Договор с труппой.pdf", type: "Договор", date: "2024-05-20", status: "подписан", url: "/docs/doc-3.pdf" },
    { id: "doc-4", name: "Прайс-файл.xlsx", type: "Доп соглашение", date: "2024-05-22", status: "на согласовании", url: "/docs/doc-4.xlsx" },
  ],
  "EV-2403": [
    { id: "doc-5", name: "Техрайдер форума.pdf", type: "Техрайдер", date: "2024-06-01", status: "подписан", url: "/docs/doc-5.pdf" },
    { id: "doc-6", name: "Пресс-кит.zip", type: "Пресс-кит", date: "2024-06-03", status: "в работе", url: "/docs/doc-6.zip" },
  ],
  "EV-2404": [
    { id: "doc-7", name: "Договор с экспоцентром.pdf", type: "Договор", date: "2024-06-15", status: "подписан", url: "/docs/doc-7.pdf" },
    { id: "doc-8", name: "Приложение по технике.pdf", type: "Приложение", date: "2024-06-18", status: "в работе", url: "/docs/doc-8.pdf" },
  ],
}

const logsByEvent: Record<string, EventLogItem[]> = {
  "EV-2401": [
    { id: "log-1", actor: "София Р.", action: "Создала сеанс 12.07", at: "2024-05-15T09:10:00Z", description: "Sky Hall, 20:00" },
    { id: "log-2", actor: "София Р.", action: "Изменила базовую цену", at: "2024-05-20T11:00:00Z", description: "180 000 → 190 000" },
    { id: "log-3", actor: "Маркетинг", action: "Загрузил афишу", at: "2024-05-22T08:30:00Z" },
  ],
  "EV-2402": [
    { id: "log-4", actor: "Дарья С.", action: "Обновила расписание", at: "2024-05-25T10:00:00Z", description: "Добавлен сеанс 15.06" },
    { id: "log-5", actor: "Операционный отдел", action: "Проверил зал", at: "2024-06-01T12:00:00Z", description: "Готовность подтверждена" },
  ],
  "EV-2403": [
    { id: "log-6", actor: "Билетный отдел", action: "Скорректировал квоты", at: "2024-07-01T09:00:00Z" },
    { id: "log-7", actor: "Алексей К.", action: "Опубликовал фестиваль", at: "2024-07-03T15:00:00Z" },
  ],
  "EV-2404": [
    { id: "log-8", actor: "Техдиректор", action: "Обновил схему зала", at: "2024-07-10T11:30:00Z" },
    { id: "log-9", actor: "Сергей Р.", action: "Перевёл статус в Идёт", at: "2024-07-30T09:00:00Z" },
  ],
}

const settingsByEvent: Record<string, EventSettingsData> = {
  "EV-2401": {
    name: "Летний джаз на крыше",
    type: "Концерт",
    venue: "Sky Hall Rooftop",
    startDate: "2024-07-12",
    endDate: "2024-07-14",
    organizer: "Sky Music",
    responsibles: ["София Р.", "Артём Л."],
    salesChannels: ["Онлайн", "Партнёры", "Офлайн касса"],
    published: true,
    categories: [
      { id: "cat-1", name: "Стандарт", price: 180000, quota: 400 },
      { id: "cat-2", name: "VIP", price: 350000, quota: 150 },
    ],
  },
  "EV-2402": {
    name: "Ночь в музее",
    type: "Выставка",
    venue: "Музей современного искусства",
    startDate: "2024-06-10",
    endDate: "2024-06-20",
    organizer: "Городской музей",
    responsibles: ["Дарья С.", "Игорь Т."],
    salesChannels: ["Онлайн", "Офлайн касса"],
    published: false,
    categories: [
      { id: "cat-3", name: "Стандарт", price: 180000, quota: 400 },
      { id: "cat-4", name: "VIP", price: 320000, quota: 120 },
    ],
  },
  "EV-2403": {
    name: "Театральный фестиваль",
    type: "Фестиваль",
    venue: "Городской театр",
    startDate: "2024-07-05",
    endDate: "2024-07-18",
    organizer: "Комитет культуры",
    responsibles: ["Алексей К.", "PR отдел"],
    salesChannels: ["Онлайн", "Партнёры", "Офлайн касса", "POS"],
    published: true,
    categories: [
      { id: "cat-5", name: "Партер", price: 250000, quota: 600 },
      { id: "cat-6", name: "Балкон", price: 150000, quota: 500 },
    ],
  },
  "EV-2404": {
    name: "Технический форум",
    type: "Конференция",
    venue: "Экспоцентр",
    startDate: "2024-08-01",
    endDate: "2024-08-03",
    organizer: "Ассоциация инженеров",
    responsibles: ["Сергей Р.", "Ольга Н."],
    salesChannels: ["Онлайн", "B2B", "Партнёры"],
    published: true,
    categories: [
      { id: "cat-7", name: "Стандарт", price: 300000, quota: 800 },
      { id: "cat-8", name: "Бизнес", price: 450000, quota: 500 },
    ],
  },
}

const findSession = (id: string) => sessions.find((s) => s.id === id)!

const sessionDetails: Record<string, EventSessionDetail> = {
  "S-2401": {
    session: findSession("S-2401"),
    salesSeries: [
      { label: "D-14", value: 40 },
      { label: "D-10", value: 80 },
      { label: "D-7", value: 140 },
      { label: "D-3", value: 200 },
      { label: "D-1", value: 220 },
    ],
    loadSeries: [
      { label: "D-14", value: 10 },
      { label: "D-10", value: 15 },
      { label: "D-7", value: 20 },
      { label: "D-3", value: 26 },
      { label: "D-1", value: 30 },
    ],
    channels: { online: 55, offline: 18, agents: 17, self: 10 },
    refunds: { qty: 4, amount: 720000, trend: "flat" },
    forecast: { loadForecast: 56, revenueForecast: 240000000 },
  },
  "S-2402": {
    session: findSession("S-2402"),
    salesSeries: [
      { label: "D-14", value: 60 },
      { label: "D-10", value: 110 },
      { label: "D-7", value: 180 },
      { label: "D-3", value: 260 },
      { label: "D-1", value: 340 },
    ],
    loadSeries: [
      { label: "D-14", value: 15 },
      { label: "D-10", value: 22 },
      { label: "D-7", value: 30 },
      { label: "D-3", value: 36 },
      { label: "D-1", value: 43 },
    ],
    channels: { online: 52, offline: 20, agents: 18, self: 10 },
    refunds: { qty: 5, amount: 900000, trend: "down" },
    forecast: { loadForecast: 64, revenueForecast: 280000000 },
  },
  "S-2403": {
    session: findSession("S-2403"),
    salesSeries: [
      { label: "D-10", value: 120 },
      { label: "D-7", value: 220 },
      { label: "D-5", value: 300 },
      { label: "D-3", value: 360 },
      { label: "D-1", value: 420 },
    ],
    loadSeries: [
      { label: "D-10", value: 15 },
      { label: "D-7", value: 22 },
      { label: "D-5", value: 30 },
      { label: "D-3", value: 36 },
      { label: "D-1", value: 42 },
    ],
    channels: { online: 48, offline: 24, agents: 18, self: 10 },
    refunds: { qty: 6, amount: 1100000, trend: "down" },
    forecast: { loadForecast: 58, revenueForecast: 210000000 },
  },
  "S-2405": {
    session: findSession("S-2405"),
    salesSeries: [
      { label: "D-30", value: 120 },
      { label: "D-20", value: 320 },
      { label: "D-14", value: 520 },
      { label: "D-7", value: 800 },
      { label: "D-1", value: 980 },
    ],
    loadSeries: [
      { label: "D-30", value: 10 },
      { label: "D-20", value: 27 },
      { label: "D-14", value: 43 },
      { label: "D-7", value: 67 },
      { label: "D-1", value: 82 },
    ],
    channels: { online: 48, offline: 24, agents: 18, self: 10 },
    refunds: { qty: 8, amount: 1500000, trend: "down" },
    forecast: { loadForecast: 94, revenueForecast: 360000000 },
  },
  "S-2406": {
    session: findSession("S-2406"),
    salesSeries: [
      { label: "D-20", value: 90 },
      { label: "D-14", value: 160 },
      { label: "D-7", value: 240 },
      { label: "D-3", value: 290 },
      { label: "D-1", value: 310 },
    ],
    loadSeries: [
      { label: "D-20", value: 15 },
      { label: "D-14", value: 27 },
      { label: "D-7", value: 40 },
      { label: "D-3", value: 48 },
      { label: "D-1", value: 52 },
    ],
    channels: { online: 44, offline: 26, agents: 20, self: 10 },
    refunds: { qty: 6, amount: 1100000, trend: "up" },
    forecast: { loadForecast: 72, revenueForecast: 210000000 },
  },
  "S-2407": {
    session: findSession("S-2407"),
    salesSeries: [
      { label: "D-10", value: 400 },
      { label: "D-7", value: 520 },
      { label: "D-5", value: 600 },
      { label: "D-3", value: 690 },
      { label: "D-1", value: 780 },
    ],
    loadSeries: [
      { label: "D-10", value: 26 },
      { label: "D-7", value: 34 },
      { label: "D-5", value: 40 },
      { label: "D-3", value: 46 },
      { label: "D-1", value: 52 },
    ],
    channels: { online: 42, offline: 28, agents: 20, self: 10 },
    refunds: { qty: 12, amount: 2000000, trend: "up" },
    forecast: { loadForecast: 68, revenueForecast: 520000000 },
  },
  "S-2408": {
    session: findSession("S-2408"),
    salesSeries: [
      { label: "D-10", value: 350 },
      { label: "D-7", value: 430 },
      { label: "D-5", value: 510 },
      { label: "D-3", value: 560 },
      { label: "D-1", value: 620 },
    ],
    loadSeries: [
      { label: "D-10", value: 23 },
      { label: "D-7", value: 29 },
      { label: "D-5", value: 34 },
      { label: "D-3", value: 37 },
      { label: "D-1", value: 41 },
    ],
    channels: { online: 40, offline: 26, agents: 24, self: 10 },
    refunds: { qty: 10, amount: 1700000, trend: "up" },
    forecast: { loadForecast: 60, revenueForecast: 470000000 },
  },
}

export function listEvents(): EventListItem[] {
  return events.map((event) => ({
    id: event.id,
    name: event.name,
    type: event.type,
    venue: event.venueName,
    period: { from: event.startDate, to: event.endDate },
    status: event.status,
  }))
}

export function getEvent(eventId: string): EventSummary | undefined {
  return events.find((event) => event.id === eventId)
}

function calcKpi(eventId: string): EventDashboardData["kpi"] {
  const eventSessions = sessions.filter((session) => session.eventId === eventId)
  const actualRevenue = eventSessions.reduce((acc, s) => acc + s.sold * (s.basePrice ?? 0), 0)
  const plannedRevenue = eventSessions.reduce((acc, s) => acc + s.capacity * (s.basePrice ?? 0), 0) || actualRevenue
  const averageLoad =
    eventSessions.reduce((acc, s) => acc + s.loadPct, 0) / Math.max(eventSessions.length, 1)
  const soldTickets = eventSessions.reduce((acc, s) => acc + s.sold, 0)

  const hasFalling = eventSessions.some((s) => s.pace === "падает")
  const hasGrowing = eventSessions.some((s) => s.pace === "растёт")
  const salesTrend: EventDashboardData["kpi"]["salesTrend"] = hasFalling ? "падает" : hasGrowing ? "растёт" : "стабильно"

  return {
    sessionsCount: eventSessions.length,
    plannedRevenue,
    actualRevenue,
    averageLoad: Math.round(averageLoad),
    soldTickets,
    salesTrend,
  }
}

function deriveRisks(eventId: string): string[] {
  const data = sessions.filter((s) => s.eventId === eventId)
  const risks: string[] = []

  if (data.length === 0) {
    risks.push("Нет будущих сеансов")
  }
  const minLoad = Math.min(...data.map((s) => s.loadPct))
  if (Number.isFinite(minLoad) && minLoad < 40) {
    risks.push("Низкая загрузка залов (ниже 40%)")
  }
  const falling = data.some((s) => s.pace === "падает")
  if (falling) {
    risks.push("Давно не было продаж")
  }
  return risks
}

export function getEventDashboard(eventId: string): EventDashboardData | null {
  const event = getEvent(eventId)
  if (!event) return null

  const upcomingSessions = sessions
    .filter((session) => session.eventId === eventId)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 3)
    .map((session) => ({
      id: session.id,
      date: session.date,
      time: session.time,
      hall: session.hall,
      loadPct: session.loadPct,
      pace: session.pace,
      status: session.status,
      sold: session.sold,
      capacity: session.capacity,
    }))

  return {
    event,
    kpi: calcKpi(eventId),
    risks: deriveRisks(eventId),
    upcomingSessions,
  }
}

export function getEventSessions(eventId: string): EventSessionRow[] {
  return sessions.filter((session) => session.eventId === eventId)
}

export function getEventSessionDetail(eventId: string, sessionId: string): EventSessionDetail | null {
  const detail = sessionDetails[sessionId]
  if (!detail || detail.session.eventId !== eventId) return null
  return detail
}

export function getEventAnalytics(eventId: string): EventAnalyticsData | null {
  return analyticsByEvent[eventId] ?? null
}

export function getEventFinance(eventId: string): EventFinanceData | null {
  return financeByEvent[eventId] ?? null
}

export function getEventHalls(eventId: string): EventHallsData | null {
  return hallsByEvent[eventId] ?? null
}

export function getEventDocuments(eventId: string): EventDocument[] {
  return documentsByEvent[eventId] ?? []
}

export function getEventLogs(eventId: string): EventLogItem[] {
  return logsByEvent[eventId] ?? []
}

export function getEventSettings(eventId: string): EventSettingsData | null {
  return settingsByEvent[eventId] ?? null
}

export function updateEventSettings(eventId: string, payload: Partial<EventSettingsData>): EventSettingsData | null {
  const current = settingsByEvent[eventId]
  if (!current) return null
  const updated = {
    ...current,
    ...payload,
    categories: payload.categories ?? current.categories,
    responsibles: payload.responsibles ?? current.responsibles,
    salesChannels: payload.salesChannels ?? current.salesChannels,
    published: payload.published ?? current.published,
  }
  settingsByEvent[eventId] = updated
  return updated
}

export function mapStatusToBadge(status: EventStatus): { label: string; tone: string } {
  const tone: Record<EventStatus, string> = {
    Черновик: "bg-slate-100 text-slate-800 border-slate-200",
    Планируется: "bg-amber-100 text-amber-800 border-amber-200",
    Регистрация: "bg-sky-100 text-sky-800 border-sky-200",
    "В продаже": "bg-emerald-100 text-emerald-800 border-emerald-200",
    Идёт: "bg-cyan-100 text-cyan-800 border-cyan-200",
    Завершено: "bg-violet-100 text-violet-800 border-violet-200",
    Отменено: "bg-rose-100 text-rose-800 border-rose-200",
  }
  return { label: status, tone: tone[status] }
}

// ============ CHART DATA FUNCTIONS ============

// Helper: Простой хэш для детерминированной генерации
function simpleHash(str: string): number {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i)
    hash = hash & hash
  }
  return Math.abs(hash)
}

// Детерминированное псевдослучайное число
function seededRandom(seed: number, index: number): number {
  const x = Math.sin(seed + index) * 10000
  return x - Math.floor(x)
}

// Динамика продаж (для dashboard и analytics)
export function getEventSalesTrend(eventId: string): Array<{ date: string; value: number }> {
  const hash = simpleHash(eventId)
  const days = 30
  const result = []
  for (let i = 0; i < days; i++) {
    const date = new Date()
    date.setDate(date.getDate() - (days - i))
    const base = 50 + seededRandom(hash, i) * 100
    result.push({
      date: date.toISOString().split("T")[0],
      value: Math.round(base),
    })
  }
  return result
}

// Продажи по каналам (stacked)
export function getEventChannelsSales(eventId: string): Array<{ date: string; value: number; channel: string }> {
  const hash = simpleHash(eventId)
  const channels = ["Онлайн", "Офлайн касса", "Партнёры", "POS"]
  const days = 14
  const result = []
  for (let i = 0; i < days; i++) {
    const date = new Date()
    date.setDate(date.getDate() - (days - i))
    const dateStr = date.toISOString().split("T")[0]
    channels.forEach((channel, chIdx) => {
      const base = 10 + seededRandom(hash + chIdx, i) * 40
      result.push({
        date: dateStr,
        value: Math.round(base),
        channel,
      })
    })
  }
  return result
}

// Распределение по каналам (pie/donut)
export function getEventChannelsDistribution(eventId: string): Array<{ type: string; value: number }> {
  const hash = simpleHash(eventId)
  return [
    { type: "Онлайн", value: Math.round(40 + seededRandom(hash, 0) * 20) },
    { type: "Офлайн касса", value: Math.round(25 + seededRandom(hash, 1) * 15) },
    { type: "Партнёры", value: Math.round(15 + seededRandom(hash, 2) * 10) },
    { type: "POS", value: Math.round(10 + seededRandom(hash, 3) * 10) },
  ]
}

// Heatmap часы × дни недели
export function getEventHeatmapData(eventId: string): Array<{ hour: string; day: string; value: number }> {
  const hash = simpleHash(eventId)
  const days = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"]
  const hours = Array.from({ length: 24 }, (_, i) => `${i}:00`)
  const result = []
  for (let d = 0; d < days.length; d++) {
    for (let h = 0; h < hours.length; h++) {
      const base = h >= 18 && h <= 22 ? 60 : h >= 10 && h <= 16 ? 30 : 5
      const value = Math.round(base + seededRandom(hash, d * 24 + h) * 40)
      result.push({
        day: days[d],
        hour: hours[h],
        value,
      })
    }
  }
  return result
}

// Загрузка залов по зонам (для heatmap)
export function getEventHallsZoneLoad(eventId: string): Array<{ zone: string; load: number }> {
  const hash = simpleHash(eventId)
  const zones = ["Партер A", "Партер B", "Балкон левый", "Балкон правый", "VIP ложа 1", "VIP ложа 2"]
  return zones.map((zone, idx) => ({
    zone,
    load: Math.round(40 + seededRandom(hash, idx) * 50),
  }))
}

// Загрузка залов (bar)
export function getEventHallsLoad(eventId: string): Array<{ hall: string; load: number }> {
  const hash = simpleHash(eventId)
  return [
    { hall: "Основной зал", load: Math.round(70 + seededRandom(hash, 0) * 20) },
    { hall: "Малый зал", load: Math.round(50 + seededRandom(hash, 1) * 30) },
    { hall: "VIP зона", load: Math.round(60 + seededRandom(hash, 2) * 25) },
    { hall: "Фойе", load: Math.round(40 + seededRandom(hash, 3) * 20) },
  ]
}

// Финансы waterfall
export function getEventFinanceWaterfall(eventId: string): Array<{ type: string; value: number }> {
  const hash = simpleHash(eventId)
  const revenue = 10000000 + seededRandom(hash, 0) * 5000000
  const commissions = revenue * 0.15
  const costs = revenue * 0.25
  const profit = revenue - commissions - costs
  return [
    { type: "Выручка", value: Math.round(revenue) },
    { type: "Комиссии", value: -Math.round(commissions) },
    { type: "Расходы", value: -Math.round(costs) },
    { type: "Прибыль", value: Math.round(profit) },
  ]
}

// Cashflow
export function getEventCashflow(eventId: string): Array<{ date: string; value: number }> {
  const hash = simpleHash(eventId)
  const weeks = 12
  const result = []
  for (let i = 0; i < weeks; i++) {
    const date = new Date()
    date.setDate(date.getDate() - (weeks - i) * 7)
    const base = 500000 + seededRandom(hash, i) * 1000000
    result.push({
      date: date.toISOString().split("T")[0],
      value: Math.round(base),
    })
  }
  return result
}

// Активность в логах
export function getEventLogsActivity(eventId: string): Array<{ date: string; count: number }> {
  const hash = simpleHash(eventId)
  const days = 14
  const result = []
  for (let i = 0; i < days; i++) {
    const date = new Date()
    date.setDate(date.getDate() - (days - i))
    const base = 5 + seededRandom(hash, i) * 20
    result.push({
      date: date.toISOString().split("T")[0],
      count: Math.round(base),
    })
  }
  return result
}

// Типы документов
export function getEventDocumentsTypes(eventId: string): Array<{ type: string; value: number }> {
  const hash = simpleHash(eventId)
  return [
    { type: "Договоры", value: Math.round(3 + seededRandom(hash, 0) * 5) },
    { type: "Акты", value: Math.round(2 + seededRandom(hash, 1) * 4) },
    { type: "Прочие", value: Math.round(1 + seededRandom(hash, 2) * 3) },
  ]
}

// Загрузка сеансов по датам
export function getEventSessionsLoad(eventId: string): Array<{ date: string; load: number }> {
  const hash = simpleHash(eventId)
  const eventSessions = sessions.filter((s) => s.eventId === eventId)
  if (eventSessions.length === 0) {
    // Если сеансов нет, генерируем mock данные
    const days = 14
    const result = []
    for (let i = 0; i < days; i++) {
      const date = new Date()
      date.setDate(date.getDate() - (days - i))
      const base = 40 + seededRandom(hash, i) * 40
      result.push({
        date: date.toISOString().split("T")[0],
        load: Math.round(base),
      })
    }
    return result
  }
  return eventSessions.map((s) => ({
    date: s.date,
    load: s.loadPct,
  }))
}

