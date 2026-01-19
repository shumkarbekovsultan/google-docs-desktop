# Инструкция по установке и запуску

## Требования

### Обязательные зависимости

1. **Node.js** (версия 18 или выше)
   - Скачайте с [nodejs.org](https://nodejs.org/)
   - Проверьте установку: `node --version`

2. **npm** (обычно устанавливается вместе с Node.js)
   - Проверьте установку: `npm --version`

3. **Rust** (для сборки Tauri приложения)
   - Установите с [rustup.rs](https://rustup.rs/)
   - Проверьте установку: `rustc --version`

### Дополнительные зависимости для macOS

```bash
# Установите Xcode Command Line Tools
xcode-select --install

# Установите Homebrew (если еще не установлен)
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

### Дополнительные зависимости для Windows

1. **Microsoft Visual C++ Build Tools**
   - Скачайте с [visualstudio.microsoft.com](https://visualstudio.microsoft.com/visual-cpp-build-tools/)

2. **WebView2** (обычно уже установлен в Windows 10+)

## Установка проекта

1. **Клонируйте или скачайте проект**

2. **Установите зависимости npm**
   ```bash
   cd "путь/к/проекту"
   npm install
   ```

3. **Создайте иконки приложения** (см. ICONS.md)
   - Разместите иконки в `src-tauri/icons/`
   - Или используйте временные placeholder иконки для тестирования

## Запуск в режиме разработки

```bash
npm run tauri dev
```

Эта команда:
- Запустит Vite dev-сервер на порту 1420
- Скомпилирует Rust код
- Откроет окно приложения

## Сборка приложения

### Для текущей платформы

```bash
npm run tauri build
```

Собранное приложение будет находиться в:
- macOS: `src-tauri/target/release/bundle/macos/`
- Windows: `src-tauri/target/release/bundle/msi/` или `src-tauri/target/release/bundle/nsis/`

### Для конкретной платформы

```bash
# Для Windows (на macOS/Linux)
npm run tauri build -- --target x86_64-pc-windows-msvc

# Для macOS (на macOS)
npm run tauri build -- --target x86_64-apple-darwin
npm run tauri build -- --target aarch64-apple-darwin  # для Apple Silicon
```

## Решение проблем

### Ошибка при установке зависимостей

```bash
# Очистите кэш npm
npm cache clean --force

# Удалите node_modules и package-lock.json
rm -rf node_modules package-lock.json

# Переустановите зависимости
npm install
```

### Ошибка компиляции Rust

```bash
# Обновите Rust
rustup update

# Проверьте установку компонентов
rustup component add rust-src
```

### Ошибка с иконками

- Убедитесь, что все файлы иконок находятся в `src-tauri/icons/`
- Проверьте, что файлы имеют правильные имена (см. ICONS.md)
- Для тестирования можно использовать временные placeholder иконки

### Проблемы с WebView

- **macOS**: Убедитесь, что установлены Xcode Command Line Tools
- **Windows**: Убедитесь, что установлен WebView2 Runtime

## Дополнительная информация

- Документация Tauri: https://tauri.app/
- Документация React: https://react.dev/
- Документация Vite: https://vitejs.dev/
