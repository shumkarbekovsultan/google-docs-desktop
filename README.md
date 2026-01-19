# Google Docs Desktop

Desktop-приложение для централизованной работы с Google Docs.

## Описание

Приложение позволяет работать с большим количеством Google Docs без необходимости держать открытыми десятки вкладок браузера, снижая потребление оперативной памяти и повышая удобство навигации между документами.

## Возможности

- 📋 Управление списком документов
- 🔍 Быстрая навигация между документами
- 💾 Локальное хранение списка документов
- 🎨 Минималистичный интерфейс
- ⚡ Низкое потребление ресурсов

## Технологии

- **Tauri** - фреймворк для создания desktop-приложений
- **React** - UI библиотека
- **TypeScript** - типизированный JavaScript
- **Vite** - сборщик и dev-сервер

## Установка и запуск

### Для Windows

**Быстрый старт:**
1. Запустите `START_WINDOWS.bat` для автоматической установки зависимостей
2. Или следуйте подробным инструкциям в [WINDOWS_SETUP.md](./WINDOWS_SETUP.md)

**Сборка для Windows:**
```bash
npm run tauri:build:windows
```

### Требования

- Node.js 18+ и npm
- Rust и Cargo (для Tauri)
- **Для Windows**: Visual Studio Build Tools с компонентом "Desktop development with C++"
- **Для Windows**: WebView2 Runtime (обычно уже установлен)

### Установка зависимостей

```bash
npm install
```

### Разработка

```bash
npm run dev
```

### Сборка

```bash
npm run build
```

### Запуск через Tauri

```bash
npm run tauri:dev
# или
npm run tauri dev
```

### Сборка приложения

**Для текущей платформы:**
```bash
npm run tauri:build
# или
npm run tauri build
```

**Для Windows (на любой платформе):**
```bash
npm run tauri:build:windows
```

Подробные инструкции по сборке для Windows см. в [BUILD_WINDOWS.md](./BUILD_WINDOWS.md)

## Использование

1. Запустите приложение
2. Нажмите "Добавить" для добавления нового документа
3. Введите название и URL Google Docs
4. Выберите документ из списка для просмотра
5. Используйте кнопки редактирования и удаления для управления документами

## Структура проекта

```
.
├── src/                    # Исходный код React приложения
│   ├── components/         # React компоненты
│   ├── utils/              # Утилиты
│   ├── types.ts            # TypeScript типы
│   ├── App.tsx             # Главный компонент
│   └── main.tsx            # Точка входа
├── src-tauri/              # Код Tauri (Rust)
│   ├── src/
│   └── tauri.conf.json     # Конфигурация Tauri
├── package.json
└── README.md
```

## Лицензия

MIT
