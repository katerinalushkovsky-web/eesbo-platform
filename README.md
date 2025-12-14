# EESBO Admin Platform

Административная панель для управления площадками, мероприятиями и сессиями EESBO.

## Технологии

- **Next.js 15** - React фреймворк
- **TypeScript** - типизация
- **Tailwind CSS** - стилизация
- **Recharts** - графики и аналитика
- **Radix UI** - UI компоненты

## Быстрый старт

### Установка зависимостей

```bash
npm install
```

### Запуск dev-сервера

```bash
npm run dev
```

> **Примечание**: В dev режиме отключены sourcemaps через `next.config.ts`, чтобы обойти
> ошибку `Invalid source map. Only conformant source maps can be used to find the original code`.
> Сборка/продакшн (`npm run build` / `npm run start`) остаются без изменений.

Откройте [http://localhost:3000](http://localhost:3000) в браузере.

### Сборка для продакшна

```bash
npm run build
npm run start
```

## Структура проекта

```
eesbo-admin/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   ├── events/            # Страницы мероприятий
│   ├── sessions/          # Страницы сессий
│   ├── venues/            # Страницы площадок
│   └── ...
├── components/            # React компоненты
│   ├── events/           # Компоненты мероприятий
│   ├── sessions/         # Компоненты сессий
│   ├── venues/           # Компоненты площадок
│   └── ui/               # UI kit (Radix UI)
└── lib/                  # Утилиты и типы
    ├── types/            # TypeScript типы
    └── mock/             # Mock данные
```

## Git Workflow

### Ветки

- `main` - стабильная версия для продакшна
- `develop` - основная ветка разработки

### Основные команды

```bash
# Проверить статус
git status

# Добавить изменения
git add .

# Создать коммит
git commit -m "Описание изменений"

# Переключиться на ветку develop
git checkout develop

# Создать новую feature ветку
git checkout -b feature/название-фичи

# Слить изменения
git merge feature/название-фичи

# Посмотреть историю
git log --oneline --graph --all
```

### Рекомендуемый процесс разработки

1. Переключитесь на `develop`: `git checkout develop`
2. Создайте feature ветку: `git checkout -b feature/new-feature`
3. Внесите изменения и коммитьте: `git commit -m "Add new feature"`
4. Переключитесь обратно на `develop`: `git checkout develop`
5. Слейте изменения: `git merge feature/new-feature`
6. Удалите feature ветку: `git branch -d feature/new-feature`

## Полезные ссылки

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Radix UI](https://www.radix-ui.com/)
- [Recharts](https://recharts.org/)
