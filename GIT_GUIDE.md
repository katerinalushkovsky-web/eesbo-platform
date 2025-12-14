# Git Шпаргалка для EESBO Admin

## Базовые команды

### Проверка статуса
```bash
git status                    # Показать текущий статус
git log --oneline            # История коммитов (кратко)
git log --oneline --graph    # История с графом веток
```

### Работа с изменениями
```bash
git add .                    # Добавить все изменения
git add файл.ts              # Добавить конкретный файл
git commit -m "Описание"     # Создать коммит
git diff                     # Показать изменения
```

### Работа с ветками
```bash
git branch                   # Список веток
git branch название          # Создать ветку
git checkout название        # Переключиться на ветку
git checkout -b название     # Создать и переключиться
git branch -d название       # Удалить ветку
git merge название           # Слить ветку в текущую
```

## Рабочий процесс

### Начало работы над новой функцией
```bash
git checkout develop
git checkout -b feature/новая-функция
# Вносите изменения...
git add .
git commit -m "feat: Добавлена новая функция"
```

### Завершение работы над функцией
```bash
git checkout develop
git merge feature/новая-функция
git branch -d feature/новая-функция
```

### Типы коммитов (Conventional Commits)
- `feat:` - новая функциональность
- `fix:` - исправление бага
- `docs:` - изменения в документации
- `style:` - форматирование кода
- `refactor:` - рефакторинг кода
- `test:` - добавление тестов
- `chore:` - рутинные задачи (обновление зависимостей и т.д.)

### Примеры хороших коммитов
```bash
git commit -m "feat: Add event analytics dashboard"
git commit -m "fix: Correct date formatting in session list"
git commit -m "docs: Update installation instructions"
git commit -m "refactor: Simplify venue data structure"
```

## Отмена изменений

### Отменить изменения в файле (до add)
```bash
git checkout -- файл.ts
```

### Убрать файл из staging (после add, до commit)
```bash
git reset HEAD файл.ts
```

### Отменить последний коммит (сохранив изменения)
```bash
git reset --soft HEAD~1
```

### Отменить последний коммит (удалив изменения)
```bash
git reset --hard HEAD~1
```

## Полезные команды

### Просмотр изменений
```bash
git diff                     # Изменения в рабочей директории
git diff --staged            # Изменения в staging
git show                     # Показать последний коммит
git show коммит-хеш          # Показать конкретный коммит
```

### Поиск
```bash
git log --grep="поиск"       # Поиск в сообщениях коммитов
git log --author="имя"       # Коммиты автора
git log -- файл.ts           # История конкретного файла
```

### Очистка
```bash
git clean -n                 # Показать неотслеживаемые файлы
git clean -f                 # Удалить неотслеживаемые файлы
git clean -fd                # Удалить файлы и директории
```

## Структура веток проекта

```
main (production-ready)
  └── develop (основная разработка)
       ├── feature/analytics
       ├── feature/reports
       └── feature/new-ui
```

## Настройка Git (если нужно изменить)

```bash
# Имя и email
git config user.name "Ваше Имя"
git config user.email "email@example.com"

# Глобальные настройки
git config --global user.name "Ваше Имя"
git config --global user.email "email@example.com"

# Настройка редактора
git config --global core.editor "code --wait"

# Просмотр настроек
git config --list
```

## Работа с удаленными репозиториями (GitHub/GitLab)

### Добавление удаленного репозитория
```bash
git remote add origin https://github.com/username/repo.git
git push -u origin main
```

### Отправка изменений
```bash
git push                     # Отправить в удаленный репозиторий
git push origin develop      # Отправить конкретную ветку
```

### Получение изменений
```bash
git pull                     # Получить и слить изменения
git fetch                    # Только получить изменения
```

## Быстрые команды для cmder

Если Git не доступен в PATH, добавьте в начало сессии:
```powershell
$env:Path += ";C:\Users\programs\cmder\vendor\git-for-windows\bin"
```

Или добавьте в профиль PowerShell для постоянного использования.


