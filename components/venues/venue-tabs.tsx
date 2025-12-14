"use client"

import { useState } from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { VenueContractsTab } from "@/components/venues/venue-contracts-tab"
import { VenueCalendarTab } from "@/components/venues/venue-calendar-tab"
import { VenueDashboardTab } from "@/components/venues/venue-dashboard-tab"
import { VenueEventsTab } from "@/components/venues/venue-events-tab"
import { VenueFinanceTab } from "@/components/venues/venue-finance-tab"
import { VenueHallsTab } from "@/components/venues/venue-halls-tab"
import { VenueSessionsTab } from "@/components/venues/venue-sessions-tab"
import { VenuePartnersTab } from "@/components/venues/venue-partners-tab"
import { VenueEvent, VenueHall, VenueSession } from "@/components/venues/venue-data"
import { VenuePeopleTab } from "@/components/venues/venue-people-tab"
import { ContractListItem } from "@/components/contracts/types"
import { VenueLegalTab } from "@/components/venues/venue-legal-tab"
import { VenueLogsTab } from "@/components/venues/venue-logs-tab"
import { VenueSettingsTab } from "@/components/venues/venue-settings-tab"

type Sale = { date: string; amount: number }

interface VenueTabsProps {
  events: VenueEvent[]
  sessions: VenueSession[]
  halls: VenueHall[]
  contracts: ContractListItem[]
  sales?: Sale[]
}

export function VenueTabs({ events, sessions, halls, contracts, sales = [] }: VenueTabsProps) {
  const [eventState, setEventState] = useState<VenueEvent[]>(events)
  const [sessionState, setSessionState] = useState<VenueSession[]>(sessions)

  const handleCreateEvent = (event: VenueEvent) => setEventState((prev) => [event, ...prev])
  const handleCreateSession = (session: VenueSession) => setSessionState((prev) => [...prev, session])

  const tabs = [
    {
      value: "dashboard",
      label: "Дашборд",
      content: <VenueDashboardTab events={eventState} sessions={sessionState} halls={halls} contracts={contracts} sales={sales} />,
    },
    {
      value: "contracts",
      label: "Договоры / ЭДО",
      content: <VenueContractsTab contracts={contracts} />,
    },
    {
      value: "calendar",
      label: "Календарь",
      content: <VenueCalendarTab events={eventState} sessions={sessionState} halls={halls} />,
    },
    {
      value: "finance",
      label: "Финансы и продажи",
      content: <VenueFinanceTab />,
    },
    {
      value: "events",
      label: "Каталог мероприятий",
      content: (
        <VenueEventsTab
          events={eventState}
          sessions={sessionState}
          onCreateEvent={handleCreateEvent}
        />
      ),
    },
    {
      value: "sessions",
      label: "Сеансы",
      content: (
        <VenueSessionsTab
          events={eventState}
          sessions={sessionState}
          halls={halls}
        />
      ),
    },
    {
      value: "halls",
      label: "Залы",
      content: <VenueHallsTab halls={halls} />,
    },
    {
      value: "partners",
      label: "Партнёры",
      content: <VenuePartnersTab />,
    },
    {
      value: "clients",
      label: "Клиенты / Сотрудники",
      content: <VenuePeopleTab />,
    },
    {
      value: "legal",
      label: "Юридическая информация",
      content: <VenueLegalTab />,
    },
    {
      value: "logs",
      label: "Логи действий",
      content: <VenueLogsTab />,
    },
    {
      value: "settings",
      label: "Настройки компании",
      content: <VenueSettingsTab />,
    },
  ]

  return (
    <>
      <Tabs defaultValue="dashboard" className="w-full space-y-6">
        <TabsList className="w-full rounded-3xl border bg-white/90 p-3 shadow-mac-soft">
          {tabs.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value} className="text-sm">
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {tabs.map((tab) => (
          <TabsContent key={tab.value} value={tab.value}>
            {tab.content}
          </TabsContent>
        ))}
      </Tabs>

    </>
  )
}

function PlaceholderCard({ title, description }: { title: string; description: string }) {
  return (
    <Card className="w-full rounded-3xl border bg-white/95 shadow-mac-soft">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent className="text-sm text-muted-foreground leading-relaxed">{description}</CardContent>
    </Card>
  )
}


