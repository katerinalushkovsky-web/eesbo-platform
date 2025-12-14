import { notFound } from "next/navigation"
import { ContractDetail } from "@/components/contracts/contract-detail"
import { contractDetailsMock, contractListMock } from "@/components/contracts/mock-contracts"
import { ContractDetail as ContractDetailType } from "@/components/contracts/types"
import { unwrapParams } from "@/lib/unwrap-params"

export default async function ContractPage({ params }: { params: Promise<{ contractId: string }> }) {
  const { contractId } = await unwrapParams(params)
  const contract = contractDetailsMock[contractId] ?? buildFallback(contractId)

  if (!contract) {
    return notFound()
  }

  return (
    <div className="w-full space-y-6">
      <ContractDetail contract={contract} />
    </div>
  )
}

function buildFallback(contractId: string): ContractDetailType | undefined {
  const item = contractListMock.find((c) => c.id === contractId)
  if (!item) return undefined

  const now = new Date().toISOString()

  return {
    ...item,
    conditionsSummary:
      item.cooperation.kind === "share"
        ? `Площадка ${item.cooperation.venueShare}% / Партнёр ${item.cooperation.partnerShare}%`
        : item.cooperation.kind === "rental"
          ? item.cooperation.label ?? "Фиксированная аренда"
          : item.cooperation.description,
    parties: {
      venue: "Площадка (данные по умолчанию)",
      counterparty: item.counterparty,
    },
    linkage: item.related,
    mainFile: {
      id: `${item.id}-main`,
      type: "Договор",
      name: `${item.id}.pdf`,
      createdAt: now,
      status: "Подписан",
    },
    documents: [],
    statusHistory: {
      draftAt: item.statusChangedAt ?? now,
      sentAt: item.statusChangedAt ?? now,
      signedByVenueAt: item.signedAt,
      signedByPartnerAt: item.signedAt,
      activeAt: item.signedAt,
      archivedAt: item.status === "archived" ? item.statusChangedAt ?? now : undefined,
    },
    timeline: [
      { key: "draft", title: "Черновик создан", at: item.statusChangedAt ?? now, state: "completed" },
      { key: "sent", title: "Отправлен на согласование", at: item.statusChangedAt ?? now, state: "completed" },
      {
        key: "pending-sign",
        title: "Ожидает подписи",
        at: item.status === "pending" ? item.statusChangedAt ?? now : item.signedAt ?? item.statusChangedAt ?? now,
        state: item.status === "pending" ? "current" : "completed",
      },
      {
        key: "signed",
        title: "Подписан сторонами",
        at: item.signedAt ?? item.statusChangedAt ?? now,
        state: item.status === "signed" || item.status === "archived" ? "completed" : "pending",
      },
      {
        key: "processed",
        title: "Принят/обработан",
        at: item.status === "archived" ? item.statusChangedAt ?? now : undefined,
        state: item.status === "archived" ? "completed" : "pending",
      },
    ],
    requiresFiscalization: false,
    fiscalizationStatus: "not_required",
  }
}

