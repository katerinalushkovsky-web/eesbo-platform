import {
  SessionListItem,
  SessionSummary,
  SessionDashboardData,
  SessionSalesData,
  SessionVisitorsData,
  SessionFinanceData,
  SessionDocument,
  SessionLogItem,
  SessionSettingsData,
  SessionContext,
  SessionStatus,
  SalesStatus,
  ReadinessStatus,
  SaleTempo,
} from "@/lib/types/sessions"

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

// Генерация сеансов на основе существующих мероприятий
const generateSessions = (): SessionListItem[] => {
  const events = [
    { id: "EV-2401", name: "Летний джаз на крыше", venue: "Sky Hall Rooftop" },
    { id: "EV-2402", name: "Ночь в музее", venue: "Музей современного искусства" },
    { id: "EV-2403", name: "Театральный фестиваль", venue: "Городской театр" },
    { id: "EV-2404", name: "Технический форум", venue: "Экспоцентр" },
  ]

  const halls = [
    ["Sky Hall", "Rooftop Terrace"],
    ["Основной зал", "Зал А", "Зал Б"],
    ["Большая сцена", "Малая сцена"],
    ["Экспо-зал A", "Экспо-зал B", "Конференц-зал"],
  ]

  const sessions: SessionListItem[] = []
  let sessionCounter = 1

  events.forEach((event, eventIdx) => {
    const hash = simpleHash(event.id)
    const sessionCount = 3 + Math.floor(seededRandom(hash, 0) * 5) // 3-7 сеансов на мероприятие
    
    for (let i = 0; i < sessionCount; i++) {
      const sessionId = `SES-${String(sessionCounter).padStart(4, "0")}`
      const seed = hash + i
      
      // Генерация даты (в пределах 30 дней от сегодня)
      const dayOffset = Math.floor(seededRandom(seed, 1) * 30) - 15
      const date = new Date()
      date.setDate(date.getDate() + dayOffset)
      const dateStr = date.toISOString().split("T")[0]
      
      // Время сеанса
      const hour = 10 + Math.floor(seededRandom(seed, 2) * 12) // 10:00 - 22:00
      const minutes = [0, 30][Math.floor(seededRandom(seed, 3) * 2)]
      const time = `${String(hour).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`
      
      // Зал
      const hallIdx = Math.floor(seededRandom(seed, 4) * halls[eventIdx].length)
      const hall = halls[eventIdx][hallIdx]
      
      // Вместимость
      const capacity = 300 + Math.floor(seededRandom(seed, 5) * 1200)
      
      // Продано
      const soldPct = Math.floor(20 + seededRandom(seed, 6) * 70)
      const sold = Math.floor((capacity * soldPct) / 100)
      
      // Прошло
      const isFinished = dayOffset < -1
      const passedPct = isFinished ? Math.floor(70 + seededRandom(seed, 7) * 25) : 0
      const passedThrough = Math.floor((sold * passedPct) / 100)
      
      // Статусы
      let sessionStatus: SessionStatus
      if (dayOffset < -1) sessionStatus = "Завершён"
      else if (dayOffset === 0) sessionStatus = "Идёт"
      else if (seededRandom(seed, 8) > 0.9) sessionStatus = "Отменён"
      else sessionStatus = "Запланирован"
      
      const salesStatus: SalesStatus = 
        sessionStatus === "Завершён" || sessionStatus === "Отменён" 
          ? "Закрыты" 
          : seededRandom(seed, 9) > 0.8 
          ? "Пауза" 
          : "Открыты"
      
      const readinessStatus: ReadinessStatus = 
        sessionStatus === "Завершён" 
          ? "Готов" 
          : seededRandom(seed, 10) > 0.85 
          ? "Проблемы" 
          : seededRandom(seed, 11) > 0.5 
          ? "Готов" 
          : "В подготовке"
      
      const salesTrend: SaleTempo = 
        soldPct > 60 
          ? "растёт" 
          : soldPct < 35 
          ? "падает" 
          : "стабильно"
      
      const basePrice = 150000 + Math.floor(seededRandom(seed, 12) * 200000)
      
      sessions.push({
        id: sessionId,
        eventId: event.id,
        eventName: event.name,
        date: dateStr,
        time,
        hall,
        venue: event.venue,
        capacity,
        sold,
        soldPct,
        passedThrough,
        passedPct: sold > 0 ? Math.floor((passedThrough / sold) * 100) : 0,
        sessionStatus,
        salesStatus,
        readinessStatus,
        salesTrend,
        basePrice,
      })
      
      sessionCounter++
    }
  })

  return sessions.sort((a, b) => {
    const dateA = new Date(`${a.date}T${a.time}`)
    const dateB = new Date(`${b.date}T${b.time}`)
    return dateA.getTime() - dateB.getTime()
  })
}

const sessions = generateSessions()

export function listSessions(filters?: {
  date?: string
  eventId?: string
  hall?: string
  sessionStatus?: SessionStatus
  salesStatus?: SalesStatus
  problemsOnly?: boolean
}): SessionListItem[] {
  let result = [...sessions]

  if (filters?.date) {
    result = result.filter((s) => s.date === filters.date)
  }
  if (filters?.eventId) {
    result = result.filter((s) => s.eventId === filters.eventId)
  }
  if (filters?.hall) {
    result = result.filter((s) => s.hall.toLowerCase().includes(filters.hall!.toLowerCase()))
  }
  if (filters?.sessionStatus) {
    result = result.filter((s) => s.sessionStatus === filters.sessionStatus)
  }
  if (filters?.salesStatus) {
    result = result.filter((s) => s.salesStatus === filters.salesStatus)
  }
  if (filters?.problemsOnly) {
    result = result.filter((s) => s.readinessStatus === "Проблемы" || s.salesStatus === "Пауза")
  }

  return result
}

export function getSession(sessionId: string): SessionSummary | null {
  const session = sessions.find((s) => s.id === sessionId)
  if (!session) return null

  const seed = simpleHash(sessionId)
  const revenue = session.sold * session.basePrice!

  return {
    id: session.id,
    eventId: session.eventId,
    eventName: session.eventName,
    date: session.date,
    time: session.time,
    venueId: `venue-${seed % 100}`,
    venueName: session.venue,
    hallId: `hall-${seed % 50}`,
    hallName: session.hall,
    sessionStatus: session.sessionStatus,
    salesStatus: session.salesStatus,
    readinessStatus: session.readinessStatus,
    capacity: session.capacity,
    sold: session.sold,
    soldPct: session.soldPct,
    passedThrough: session.passedThrough,
    passedPct: session.passedPct,
    returns: Math.floor(session.sold * 0.03),
    revenue,
    basePrice: session.basePrice!,
  }
}

export function getSessionDashboard(sessionId: string): SessionDashboardData | null {
  const session = getSession(sessionId)
  if (!session) return null

  const seed = simpleHash(sessionId)
  const problems: string[] = []

  if (session.readinessStatus === "Проблемы") {
    problems.push("Технические проблемы с оборудованием")
  }
  if (session.salesStatus === "Пауза") {
    problems.push("Продажи на паузе")
  }
  if (session.soldPct < 30) {
    problems.push("Низкая продаваемость (менее 30%)")
  }

  // Генерация данных о продажах по времени
  const now = new Date()
  const sessionDate = new Date(`${session.date}T${session.time}`)
  const daysUntil = Math.ceil((sessionDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
  
  const salesSeries: Array<{ time: string; sold: number; target: number }> = []
  const intervals = Math.min(10, Math.max(5, Math.abs(daysUntil)))
  
  for (let i = 0; i <= intervals; i++) {
    const progress = i / intervals
    const sold = Math.floor(session.sold * progress)
    const target = Math.floor(session.capacity * 0.7 * progress)
    const label = daysUntil > 0 ? `D-${intervals - i}` : `+${i}h`
    salesSeries.push({ time: label, sold, target })
  }

  // Данные о проходе
  const passedSeries: Array<{ time: string; passed: number }> = []
  if (session.sessionStatus === "Завершён" || session.sessionStatus === "Идёт") {
    for (let i = 0; i < 8; i++) {
      const hour = Math.floor(seededRandom(seed, 100 + i) * 4) + 17
      const progress = i / 8
      const passed = Math.floor(session.passedThrough * progress)
      passedSeries.push({ time: `${hour}:00`, passed })
    }
  }

  return {
    session,
    kpi: {
      sold: session.sold,
      capacity: session.capacity,
      soldPct: session.soldPct,
      passedThrough: session.passedThrough,
      passedPct: session.passedPct,
      returns: session.returns,
      revenue: session.revenue,
      salesTrend: session.soldPct > 60 ? "растёт" : session.soldPct < 35 ? "падает" : "стабильно",
    },
    problems,
    salesSeries,
    passedSeries,
  }
}

export function getSessionSales(sessionId: string): SessionSalesData | null {
  const session = getSession(sessionId)
  if (!session) return null

  const seed = simpleHash(sessionId)
  const tariffCount = 2 + Math.floor(seededRandom(seed, 20) * 2) // 2-3 тарифа

  const tariffs = []
  for (let i = 0; i < tariffCount; i++) {
    const quota = Math.floor(session.capacity / tariffCount)
    const sold = Math.floor(quota * (0.4 + seededRandom(seed, 21 + i) * 0.5))
    const price = session.basePrice * (1 + i * 0.3)
    
    tariffs.push({
      id: `tariff-${i + 1}`,
      name: i === 0 ? "Стандарт" : i === 1 ? "Комфорт" : "VIP",
      price: Math.floor(price),
      sold,
      quota,
      available: quota - sold,
      inheritedFromEvent: seededRandom(seed, 30 + i) > 0.5,
    })
  }

  const priceChanges = []
  const changeCount = Math.floor(seededRandom(seed, 40) * 3)
  for (let i = 0; i < changeCount; i++) {
    const tariff = tariffs[Math.floor(seededRandom(seed, 41 + i) * tariffs.length)]
    const changeDate = new Date(session.date)
    changeDate.setDate(changeDate.getDate() - (changeCount - i) * 3)
    
    priceChanges.push({
      id: `change-${i + 1}`,
      tariffName: tariff.name,
      oldPrice: Math.floor(tariff.price * 0.9),
      newPrice: tariff.price,
      changedAt: changeDate.toISOString(),
      changedBy: ["София Р.", "Алексей К.", "Дарья С."][Math.floor(seededRandom(seed, 42 + i) * 3)],
    })
  }

  const quotas = [
    { channel: "Онлайн", allocated: Math.floor(session.capacity * 0.6), used: 0, remaining: 0 },
    { channel: "Офлайн касса", allocated: Math.floor(session.capacity * 0.2), used: 0, remaining: 0 },
    { channel: "Партнёры", allocated: Math.floor(session.capacity * 0.15), used: 0, remaining: 0 },
    { channel: "POS", allocated: Math.floor(session.capacity * 0.05), used: 0, remaining: 0 },
  ]

  quotas.forEach((q, idx) => {
    q.used = Math.floor(q.allocated * (0.4 + seededRandom(seed, 50 + idx) * 0.5))
    q.remaining = q.allocated - q.used
  })

  return { tariffs, priceChanges, quotas }
}

export function getSessionVisitors(sessionId: string): SessionVisitorsData | null {
  const session = getSession(sessionId)
  if (!session) return null

  const seed = simpleHash(sessionId)
  const passedThrough = session.passedThrough
  const notArrived = session.sold - passedThrough
  const percentPassed = session.sold > 0 ? Math.floor((passedThrough / session.sold) * 100) : 0

  const problems = []
  if (notArrived > session.sold * 0.2) {
    problems.push({
      type: "Низкая явка",
      count: notArrived,
      description: "Более 20% купивших не пришли",
    })
  }
  if (seededRandom(seed, 60) > 0.85) {
    problems.push({
      type: "Проблемы сканирования",
      count: Math.floor(seededRandom(seed, 61) * 20),
      description: "Билеты не сканировались",
    })
  }

  const passedByTime = []
  for (let i = 0; i < 10; i++) {
    const hour = 17 + Math.floor(i / 2)
    const minute = (i % 2) * 30
    const time = `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`
    const count = Math.floor(seededRandom(seed, 70 + i) * (passedThrough / 10))
    passedByTime.push({ time, count })
  }

  return {
    passedThrough,
    notArrived,
    percentPassed,
    problems,
    passedByTime,
  }
}

export function getSessionFinance(sessionId: string): SessionFinanceData | null {
  const session = getSession(sessionId)
  if (!session) return null

  const seed = simpleHash(sessionId)
  const revenue = session.revenue
  const commissions = Math.floor(revenue * 0.15)
  const refunds = Math.floor(revenue * 0.03)
  const netRevenue = revenue - commissions - refunds

  const cashflow = []
  for (let i = 0; i < 7; i++) {
    const date = new Date(session.date)
    date.setDate(date.getDate() - (7 - i))
    const value = Math.floor((revenue / 7) * (i + 1) + seededRandom(seed, 80 + i) * 1000000)
    cashflow.push({ date: date.toISOString().split("T")[0], value })
  }

  return {
    revenue,
    commissions,
    refunds,
    netRevenue,
    cashflow,
  }
}

export function getSessionDocuments(sessionId: string): SessionDocument[] {
  const seed = simpleHash(sessionId)
  const docCount = 1 + Math.floor(seededRandom(seed, 90) * 4)

  const docs = []
  const types = ["Договор", "Акт", "Техрайдер", "Пресс-кит", "Отчёт"]
  const users = ["София Р.", "Алексей К.", "Дарья С.", "Сергей Р."]

  for (let i = 0; i < docCount; i++) {
    const date = new Date()
    date.setDate(date.getDate() - Math.floor(seededRandom(seed, 91 + i) * 30))
    
    docs.push({
      id: `doc-${sessionId}-${i + 1}`,
      name: `${types[i % types.length]}_${sessionId}.pdf`,
      type: types[i % types.length],
      uploadedAt: date.toISOString(),
      uploadedBy: users[Math.floor(seededRandom(seed, 92 + i) * users.length)],
      version: `v${1 + Math.floor(seededRandom(seed, 93 + i) * 3)}`,
      url: `/docs/${sessionId}-${i + 1}.pdf`,
    })
  }

  return docs
}

export function getSessionLogs(sessionId: string): SessionLogItem[] {
  const seed = simpleHash(sessionId)
  const logCount = 5 + Math.floor(seededRandom(seed, 100) * 10)

  const logs = []
  const actions = [
    "Создан сеанс",
    "Изменена базовая цена",
    "Открыты продажи",
    "Продажи поставлены на паузу",
    "Обновлена схема зала",
    "Загружен документ",
    "Изменён статус",
    "Проверено оборудование",
  ]
  const users = ["София Р.", "Алексей К.", "Дарья С.", "Сергей Р.", "Система"]

  for (let i = 0; i < logCount; i++) {
    const date = new Date()
    date.setHours(date.getHours() - Math.floor(seededRandom(seed, 101 + i) * 72))
    
    logs.push({
      id: `log-${sessionId}-${i + 1}`,
      actor: users[Math.floor(seededRandom(seed, 102 + i) * users.length)],
      action: actions[Math.floor(seededRandom(seed, 103 + i) * actions.length)],
      at: date.toISOString(),
      description: seededRandom(seed, 104 + i) > 0.7 ? "Дополнительная информация" : undefined,
    })
  }

  return logs.sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime())
}

export function getSessionSettings(sessionId: string): SessionSettingsData | null {
  const session = getSession(sessionId)
  if (!session) return null

  const seed = simpleHash(sessionId)
  const sessionDateTime = new Date(`${session.date}T${session.time}`)
  
  const openSalesDate = new Date(sessionDateTime)
  openSalesDate.setDate(openSalesDate.getDate() - 30)
  
  const closeSalesDate = new Date(sessionDateTime)
  closeSalesDate.setHours(closeSalesDate.getHours() - 2)
  
  const doorsOpenDate = new Date(sessionDateTime)
  doorsOpenDate.setMinutes(doorsOpenDate.getMinutes() - 30)

  return {
    salesRules: {
      openSalesAt: openSalesDate.toISOString(),
      closeSalesAt: closeSalesDate.toISOString(),
      allowOverbooking: seededRandom(seed, 110) > 0.5,
      maxOverbookingPct: 5,
    },
    sessionParams: {
      doorsOpenAt: doorsOpenDate.toISOString(),
      showStartsAt: sessionDateTime.toISOString(),
      estimatedDuration: 90 + Math.floor(seededRandom(seed, 111) * 60), // 90-150 минут
    },
    technical: {
      hallConfigId: `config-${seed % 100}`,
      seatingPlanUrl: `/plans/hall-${seed % 100}.pdf`,
      equipmentChecked: seededRandom(seed, 112) > 0.3,
    },
  }
}

export function getSessionContext(sessionId: string): SessionContext | null {
  const session = getSession(sessionId)
  if (!session) return null

  const siblings = sessions
    .filter((s) => s.eventId === session.eventId && s.id !== sessionId)
    .slice(0, 5)
    .map((s) => ({
      id: s.id,
      date: s.date,
      time: s.time,
      status: s.sessionStatus,
      soldPct: s.soldPct,
    }))

  return {
    event: {
      id: session.eventId,
      name: session.eventName,
    },
    siblings,
  }
}

export function mapSessionStatusToBadge(status: SessionStatus): { label: string; tone: string } {
  const tone: Record<SessionStatus, string> = {
    Запланирован: "bg-sky-100 text-sky-800 border-sky-200",
    Идёт: "bg-emerald-100 text-emerald-800 border-emerald-200",
    Завершён: "bg-violet-100 text-violet-800 border-violet-200",
    Отменён: "bg-rose-100 text-rose-800 border-rose-200",
  }
  return { label: status, tone: tone[status] }
}

export function mapSalesStatusToBadge(status: SalesStatus): { label: string; tone: string } {
  const tone: Record<SalesStatus, string> = {
    Открыты: "bg-emerald-100 text-emerald-800 border-emerald-200",
    Пауза: "bg-amber-100 text-amber-800 border-amber-200",
    Закрыты: "bg-slate-100 text-slate-800 border-slate-200",
  }
  return { label: status, tone: tone[status] }
}

export function mapReadinessStatusToBadge(status: ReadinessStatus): { label: string; tone: string } {
  const tone: Record<ReadinessStatus, string> = {
    Готов: "bg-emerald-100 text-emerald-800 border-emerald-200",
    "В подготовке": "bg-amber-100 text-amber-800 border-amber-200",
    Проблемы: "bg-rose-100 text-rose-800 border-rose-200",
  }
  return { label: status, tone: tone[status] }
}

// Получить сеансы, идущие сейчас
export function getSessionsNow(): SessionListItem[] {
  const now = new Date()
  const today = now.toISOString().split("T")[0]
  const currentHour = now.getHours()
  
  return sessions.filter((s) => {
    if (s.date !== today) return false
    const sessionHour = parseInt(s.time.split(":")[0])
    return sessionHour <= currentHour && sessionHour + 3 >= currentHour
  }).slice(0, 5)
}

// Получить сеансы, которые начнутся в ближайшие 2 часа
export function getSessionsUpcoming(): SessionListItem[] {
  const now = new Date()
  const twoHoursLater = new Date(now.getTime() + 2 * 60 * 60 * 1000)
  
  return sessions.filter((s) => {
    const sessionDateTime = new Date(`${s.date}T${s.time}`)
    return sessionDateTime > now && sessionDateTime <= twoHoursLater
  }).slice(0, 5)
}

