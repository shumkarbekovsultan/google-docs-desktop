# Сборка приложения для Windows

## Требования для сборки на Windows

### Обязательные компоненты

1. **Visual Studio Build Tools** или **Visual Studio Community**
   - Скачайте с [visualstudio.microsoft.com](https://visualstudio.microsoft.com/downloads/)
   - При установке выберите компонент "Desktop development with C++"
   - Это включает компилятор MSVC и необходимые библиотеки

2. **Rust**
   - Установите с [rustup.rs](https://rustup.rs/)
   - После установки выполните:
     ```bash
     rustup default stable-x86_64-pc-windows-msvc
     rustup target add x86_64-pc-windows-msvc
     ```

3. **Node.js и npm**
   - Скачайте с [nodejs.org](https://nodejs.org/)
   - Рекомендуется версия 18 или выше

4. **WebView2 Runtime**
   - Обычно уже установлен в Windows 10/11
   - Если нет, скачайте с [developer.microsoft.com](https://developer.microsoft.com/microsoft-edge/webview2/)

## Установка проекта

1. **Клонируйте или распакуйте проект**

2. **Установите зависимости npm**
   ```bash
   npm install
   ```

3. **Создайте иконки**
   - Разместите файл `icon.ico` в папке `src-tauri/icons/`
   - Минимальные размеры: 32x32, 128x128, 256x256 пикселей
   - Можно использовать онлайн-конвертеры для создания .ico файла

## Сборка приложения

### Режим разработки

```bash
npm run tauri:dev
```

Это запустит приложение в режиме разработки с hot-reload.

### Сборка для Windows

```bash
npm run tauri:build:windows
```

Или используйте стандартную команду:

```bash
npm run tauri:build
```

### Результат сборки

После успешной сборки файлы будут находиться в:

- **MSI установщик**: `src-tauri/target/release/bundle/msi/Google Docs Desktop_1.0.0_x64_en-US.msi`
- **NSIS установщик**: `src-tauri/target/release/bundle/nsis/Google Docs Desktop_1.0.0_x64-setup.exe`
- **Портативная версия**: `src-tauri/target/release/google-docs-desktop.exe`

## Распространение приложения

### MSI установщик (рекомендуется)

MSI файл можно распространять пользователям. При установке:
- Создастся ярлык в меню "Пуск"
- Можно добавить ярлык на рабочий стол
- Приложение будет доступно через "Удаление программ"

### NSIS установщик

NSIS установщик предоставляет больше опций:
- Выбор папки установки
- Создание ярлыков
- Автозапуск при старте Windows (опционально)

### Портативная версия

EXE файл можно запускать напрямую без установки. Все данные будут храниться в папке рядом с исполняемым файлом.

## Решение проблем

### Ошибка: "link.exe not found"

Установите Visual Studio Build Tools с компонентом "Desktop development with C++".

### Ошибка: "WebView2 not found"

Установите WebView2 Runtime с официального сайта Microsoft.

### Ошибка компиляции Rust

```bash
# Обновите Rust
rustup update

# Убедитесь, что установлен правильный target
rustup target add x86_64-pc-windows-msvc
```

### Ошибка с иконками

Убедитесь, что файл `icon.ico` находится в `src-tauri/icons/` и имеет правильный формат.

### Большой размер исполняемого файла

Это нормально для Tauri приложений. Размер обычно составляет 10-30 MB из-за включенного WebView2.

## Оптимизация размера

Для уменьшения размера можно:

1. Использовать UPX для сжатия (не рекомендуется для подписанных приложений)
2. Настроить strip в Cargo.toml:
   ```toml
   [profile.release]
   strip = true
   ```

## Подпись приложения (опционально)

Для распространения через Microsoft Store или для избежания предупреждений Windows Defender:

1. Получите код-подписывающий сертификат
2. Добавьте в `tauri.conf.json`:
   ```json
   "windows": {
     "certificateThumbprint": "ваш_отпечаток_сертификата"
   }
   ```

## Проверка совместимости

Приложение совместимо с:
- Windows 10 (версия 1809 и выше)
- Windows 11
- Windows Server 2019/2022

Минимальные требования:
- 4 GB RAM
- 100 MB свободного места на диске
- Подключение к интернету для работы с Google Docs
