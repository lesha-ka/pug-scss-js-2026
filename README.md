# Pug-SCSS-JS Starter

Стартер для веб-проектов на Pug, SCSS и Vanilla JavaScript с Gulp сборкой.

## Установка

```bash
npm i
npm run dev
```

Откроется браузер на `http://localhost:3000` с hot reload.

## Команды

| Команда | Описание |
|---------|----------|
| `npm run dev` | Разработка (watch, hot reload, source maps) |
| `npm run build` | Production сборка (минификация, оптимизация) |
| `npm run test` | Тестовая сборка (тестовые URL) |
| `npm run lint` | Проверка кода (ESLint, Stylelint, pug-lint) |
| `npm run format` | Форматирование (Prettier) |

## Структура проекта

```
src/
├── components/
│   ├── ui/                 # UI элементы (кнопки, инпуты, модалки)
│   ├── modules/            # Крупные компоненты (header, footer, modals)
│   ├── pages/              # Страницы и их секции
│   ├── layouts/            # Базовые макеты
│   └── mixins/             # Pug миксины
├── scss/
│   ├── base/               # Reset, переменные, миксины, шрифты
│   ├── global/             # Глобальные стили (container)
│   └── main.scss           # Главный файл стилей
├── js/
│   ├── config/             # Конфигурация окружения
│   ├── common/             # Общая логика
│   ├── utils/              # Утилиты (media-query, scroll-lock, helpers)
│   └── main.js             # Точка входа
├── assets/
│   ├── img/                # Изображения (icons/ → SVG спрайт)
│   ├── fonts/              # Шрифты
│   └── videos/             # Видео
└── static/                 # Статика (favicon, robots.txt) → корень dist/
```

## Работа с компонентами

### Уровни компонентов

- **UI** — простые элементы, используются везде
- **Modules** — крупные компоненты, используются на нескольких страницах
- **Pages** — страницы и секции, уникальные для одной страницы

### Создание компонента

1. Создай папку: `src/components/[ui|modules|pages/page-name]/my-component/`
2. Создай файлы: `my-component.pug`, `_my-component.scss`, `my-component.js`
3. Добавь импорт стилей в соответствующий `_*.scss` файл
4. Добавь импорт JS в `modules.js` или `pages.js`

## JavaScript

Собирается один бандл `main.js` (+ `main.min.js` в production).

### Утилиты для CMS интеграции

Утилиты экспортируются в `window.Utils` для использования в CMS:

```javascript
// В консоли браузера или в коде CMS
Utils.isDesktop()              // true/false
Utils.onResize(() => { ... })  // подписка на resize
Utils.onDesktopChange((isDesktop) => { ... })
```

Чтобы добавить новую утилиту — добавь экспорт в `main.js`.

## Переменные окружения

**Pug** — плейсхолдеры заменяются при сборке:
```pug
a(href="__DOMAIN__") Главная
script(src="__API_URL__/endpoint")
```

**JavaScript** — через `process.env`:
```javascript
process.env.DOMAIN
process.env.API_URL
process.env.TESTLINK
process.env.APP_ENV
```

Настройки: `gulp/config-env.js`

## Git hooks

При коммите автоматически запускаются линтеры. Если блокирует — `npm run format` или `git commit --no-verify`.
