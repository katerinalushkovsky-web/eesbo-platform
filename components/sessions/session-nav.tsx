"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

interface SessionNavProps {
  sessionId: string
}

const tabs = [
  { slug: "/dashboard", label: "Dashboard" },
  { slug: "/sales", label: "Продажи" },
  { slug: "/visitors", label: "Посетители" },
  { slug: "/finance", label: "Финансы" },
  { slug: "/documents", label: "Документы" },
  { slug: "/logs", label: "Логи" },
  { slug: "/settings", label: "Настройки" },
]

export function SessionNav({ sessionId }: SessionNavProps) {
  const pathname = usePathname()
  const base = `/sessions/${sessionId}`

  const isActive = (slug: string) => {
    if (slug === "/dashboard") return pathname.startsWith(`${base}${slug}`)
    return pathname.startsWith(`${base}${slug}`)
  }

  return (
    <div className="w-full overflow-x-auto">
      <div className="flex w-full min-w-max items-center gap-2 rounded-3xl border bg-white/90 p-3 shadow-mac-soft">
        {tabs.map((tab) => (
          <Link
            key={tab.slug}
            href={`${base}${tab.slug}`}
            className={cn(
              "rounded-2xl px-4 py-2 text-sm font-medium transition",
              isActive(tab.slug)
                ? "bg-primary/10 text-primary border border-primary/40 shadow-sm"
                : "text-muted-foreground hover:text-foreground border border-transparent"
            )}
          >
            {tab.label}
          </Link>
        ))}
      </div>
    </div>
  )
}

