'use client'

import React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, LayoutDashboard, Building2, CalendarDays, Layers3, MapPinned, FileChartColumn, Settings, CreditCard } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const navItems = [
  { label: "Дашборд", href: "/", icon: LayoutDashboard },
  { label: "Площадки", href: "/venues", icon: Building2 },
  { label: "Мероприятия", href: "/events", icon: CalendarDays },
  { label: "Сеансы", href: "/sessions", icon: Layers3 },
  { label: "Здания и залы", href: "/infrastructure", icon: MapPinned },
  { label: "Интерфейс кассира", href: "/pos", icon: CreditCard },
  { label: "Отчётность", href: "/reports", icon: FileChartColumn },
  { label: "Настройки", href: "/settings", icon: Settings },
]

interface AppShellProps {
  children: React.ReactNode
}

export function AppShell({ children }: AppShellProps) {
  const pathname = usePathname()

  return (
    <div className="flex min-h-screen bg-[#f5f6fb] text-foreground">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r bg-[#f9fafc]/95 backdrop-blur-xl md:flex">
        <div className="flex h-full w-full flex-col">
          <div className="px-6 pb-4 pt-8">
            <div className="text-xs uppercase text-muted-foreground">EESBO Aggregator</div>
            <h1 className="text-2xl font-semibold tracking-tight text-foreground">Фонд</h1>
            <p className="text-sm text-muted-foreground">Управление экосистемой</p>
          </div>
          <ScrollArea className="flex-1 px-2">
            <nav className="flex flex-col gap-1 pb-8">
              {navItems.map((item) => {
                const Icon = item.icon
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname?.startsWith(item.href) ?? false
                return (
                  <Link key={item.href} href={item.href}>
                    <span
                      className={cn(
                        "group flex items-center gap-3 rounded-xl px-4 py-2 text-sm font-medium text-muted-foreground transition-colors",
                        "hover:bg-white hover:text-foreground",
                        isActive && "bg-white text-foreground shadow-mac-soft"
                      )}
                    >
                      <Icon className="h-4 w-4 text-primary" />
                      {item.label}
                    </span>
                  </Link>
                )
              })}
            </nav>
          </ScrollArea>
          <div className="border-t px-6 py-4 text-xs text-muted-foreground">v0.1 • макет фонда</div>
        </div>
      </aside>

      <div className="flex w-full flex-col md:pl-64">
        <header className="border-b bg-white/80 backdrop-blur-lg">
          <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 py-4">
            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Панель управления</p>
              <h2 className="text-2xl font-semibold text-foreground">EESBO Aggregator</h2>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm" className="hidden md:inline-flex">
                <Menu className="mr-2 h-4 w-4" /> Быстрые действия
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="gap-3 rounded-full px-2">
                    <Avatar className="h-10 w-10 shadow-mac-soft">
                      <AvatarImage src="https://i.pravatar.cc/64?img=13" alt="Контролёр" />
                      <AvatarFallback>AK</AvatarFallback>
                    </Avatar>
                    <div className="hidden text-left text-sm leading-tight md:block">
                      <div className="font-medium">Алексей К.</div>
                      <div className="text-xs text-muted-foreground">Фонд • Супервайзер</div>
                    </div>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 rounded-2xl">
                  <DropdownMenuLabel>Пользователь</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>Профиль</DropdownMenuItem>
                  <DropdownMenuItem>Центр уведомлений</DropdownMenuItem>
                  <DropdownMenuItem>Документация</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-destructive">Выйти</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>
        <main className="flex-1 bg-gradient-to-b from-white/80 via-[#f6f7fb] to-[#f0f1f5]">
          <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-6 py-8 min-h-[calc(100vh-160px)]">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}

