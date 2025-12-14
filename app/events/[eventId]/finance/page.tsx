import { EventFinance } from "@/components/events/event-finance"
import { FinanceCharts } from "@/components/events/charts/FinanceCharts"
import { getEventFinance, getEventFinanceWaterfall, getEventCashflow } from "@/lib/mock/events-data"
import { unwrapParams } from "@/lib/unwrap-params"

export default async function EventFinancePage({ params }: { params: Promise<{ eventId: string }> }) {
  const { eventId } = await unwrapParams(params)
  const finance = getEventFinance(eventId)
  const waterfall = getEventFinanceWaterfall(eventId)
  const cashflow = getEventCashflow(eventId)

  return (
    <div className="space-y-6">
      <FinanceCharts waterfall={waterfall} cashflow={cashflow} />
      <EventFinance finance={finance} />
    </div>
  )
}

