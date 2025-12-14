"use client"

import { useMemo, useState } from "react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

type EmployeeStatus = "Активен" | "Заблокирован" | "Приглашён"

interface EmployeeRow {
  id: string
  fullName: string
  role: string
  accessLevel: string
  status: EmployeeStatus
  lastLogin: string | null
}

const employeesData: EmployeeRow[] = [
  {
    id: "emp-1",
    fullName: "Алина Абдуллаева",
    role: "Администратор",
    accessLevel: "Админ площадки",
    status: "Активен",
    lastLogin: "2024-06-05T10:45:00",
  },
  {
    id: "emp-2",
    fullName: "Жахонгир Саидов",
    role: "Кассир",
    accessLevel: "Кассир",
    status: "Активен",
    lastLogin: "2024-06-04T18:30:00",
  },
  {
    id: "emp-3",
    fullName: "София Каримова",
    role: "Маркетолог",
    accessLevel: "Маркетинг",
    status: "Приглашён",
    lastLogin: null,
  },
  {
    id: "emp-4",
    fullName: "Илья Мирзаев",
    role: "Техподдержка",
    accessLevel: "Техподдержка",
    status: "Заблокирован",
    lastLogin: "2024-05-28T09:15:00",
  },
]

const employeeStatusMap: Record<EmployeeStatus, string> = {
  Активен: "bg-emerald-100 text-emerald-900 border-emerald-200",
  Заблокирован: "bg-rose-100 text-rose-900 border-rose-200",
  Приглашён: "bg-sky-100 text-sky-900 border-sky-200",
}

const employeeStatusOptions: EmployeeStatus[] = ["Активен", "Приглашён", "Заблокирован"]

const dateTimeFormatter = new Intl.DateTimeFormat("ru-RU", {
  day: "2-digit",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
})

export function VenuePeopleTab() {
  const [employees, setEmployees] = useState<EmployeeRow[]>(employeesData)
  const [profileEmployee, setProfileEmployee] = useState<EmployeeRow | null>(null)
  const [profileOpen, setProfileOpen] = useState(false)
  const [createOpen, setCreateOpen] = useState(false)
  const [newEmployee, setNewEmployee] = useState<Omit<EmployeeRow, "id" | "lastLogin">>({
    fullName: "",
    role: "",
    accessLevel: "",
    status: "Активен",
  })

  const sortedEmployees = useMemo(() => {
    return [...employees].sort((a, b) => a.fullName.localeCompare(b.fullName, "ru"))
  }, [employees])

  const openProfile = (employee: EmployeeRow) => {
    setProfileEmployee(employee)
    setProfileOpen(true)
  }

  const resetCreate = () => {
    setNewEmployee({ fullName: "", role: "", accessLevel: "", status: "Активен" })
  }

  const handleCreate = () => {
    if (!newEmployee.fullName || !newEmployee.role || !newEmployee.accessLevel) return
    const id = `emp-${Date.now()}`
    setEmployees((prev) => [
      {
        id,
        ...newEmployee,
        lastLogin: null,
      },
      ...prev,
    ])
    resetCreate()
    setCreateOpen(false)
  }

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border bg-white/95 p-6 shadow-mac-soft">
        <h2 className="text-2xl font-semibold text-foreground">Сотрудники площадки</h2>
        <p className="text-sm text-muted-foreground">Управление доступами и профилями сотрудников</p>
      </div>

      <Card className="rounded-3xl border bg-white/95 shadow-mac-soft">
        <CardHeader className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <CardTitle>Сотрудники</CardTitle>
          <Button className="rounded-2xl" onClick={() => setCreateOpen(true)}>
            Добавить сотрудника
          </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ФИО</TableHead>
                <TableHead>Роль</TableHead>
                <TableHead>Уровень доступа</TableHead>
                <TableHead>Статус</TableHead>
                <TableHead>Последний вход</TableHead>
                <TableHead className="text-right">Профиль</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedEmployees.map((employee) => (
                <TableRow key={employee.id}>
                  <TableCell className="font-medium text-foreground">{employee.fullName}</TableCell>
                  <TableCell>{employee.role}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="rounded-full border px-3 py-1 text-xs font-medium">
                      {employee.accessLevel}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={`rounded-full border px-3 py-1 text-xs font-medium ${employeeStatusMap[employee.status]}`}>
                      {employee.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {employee.lastLogin ? (
                      dateTimeFormatter.format(new Date(employee.lastLogin))
                    ) : (
                      <span className="text-sm text-muted-foreground">Нет</span>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" className="rounded-2xl" onClick={() => openProfile(employee)}>
                      Открыть профиль
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={profileOpen} onOpenChange={setProfileOpen}>
        <DialogContent className="max-w-lg rounded-3xl">
          <DialogHeader>
            <DialogTitle>Профиль сотрудника</DialogTitle>
          </DialogHeader>
          {profileEmployee && (
            <div className="space-y-3 text-sm">
              <InfoLine label="ФИО" value={profileEmployee.fullName} />
              <InfoLine label="Роль" value={profileEmployee.role} />
              <InfoLine label="Уровень доступа" value={profileEmployee.accessLevel} />
              <InfoLine label="Статус" value={profileEmployee.status} />
              <InfoLine
                label="Последний вход"
                value={
                  profileEmployee.lastLogin
                    ? dateTimeFormatter.format(new Date(profileEmployee.lastLogin))
                    : "Нет входов"
                }
              />
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" className="rounded-2xl" onClick={() => setProfileOpen(false)}>
              Закрыть
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={createOpen} onOpenChange={(open) => { setCreateOpen(open); if (!open) resetCreate() }}>
        <DialogContent className="max-w-lg rounded-3xl">
          <DialogHeader>
            <DialogTitle>Новый сотрудник</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <div className="space-y-2">
              <Label>ФИО</Label>
              <Input
                value={newEmployee.fullName}
                onChange={(e) => setNewEmployee((prev) => ({ ...prev, fullName: e.target.value }))}
                placeholder="Например, Алиса Иванова"
              />
            </div>
            <div className="space-y-2">
              <Label>Роль</Label>
              <Input
                value={newEmployee.role}
                onChange={(e) => setNewEmployee((prev) => ({ ...prev, role: e.target.value }))}
                placeholder="Администратор, Кассир..."
              />
            </div>
            <div className="space-y-2">
              <Label>Уровень доступа</Label>
              <Input
                value={newEmployee.accessLevel}
                onChange={(e) => setNewEmployee((prev) => ({ ...prev, accessLevel: e.target.value }))}
                placeholder="Админ площадки / Кассир / Маркетинг"
              />
            </div>
            <div className="space-y-2">
              <Label>Статус</Label>
              <Select
                value={newEmployee.status}
                onValueChange={(value) => setNewEmployee((prev) => ({ ...prev, status: value as EmployeeStatus }))}
              >
                <SelectTrigger className="rounded-2xl">
                  <SelectValue placeholder="Статус" />
                </SelectTrigger>
                <SelectContent>
                  {employeeStatusOptions.map((status) => (
                    <SelectItem key={status} value={status}>
                      {status}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" className="rounded-2xl" onClick={() => { setCreateOpen(false); resetCreate() }}>
              Отмена
            </Button>
            <Button className="rounded-2xl" onClick={handleCreate} disabled={!newEmployee.fullName || !newEmployee.role || !newEmployee.accessLevel}>
              Создать
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}


