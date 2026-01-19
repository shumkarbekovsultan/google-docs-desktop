# Иконки приложения

Для сборки приложения необходимы иконки в следующих форматах:

- `32x32.png` - 32x32 пикселей
- `128x128.png` - 128x128 пикселей  
- `128x128@2x.png` - 256x256 пикселей (для Retina дисплеев)
- `icon.icns` - для macOS
- `icon.ico` - для Windows

## Создание иконок

### Вариант 1: Использование онлайн-генератора

1. Создайте иконку размером 1024x1024 пикселей
2. Используйте онлайн-сервис для конвертации:
   - https://icoconvert.com/ (для создания .ico)
   - https://cloudconvert.com/png-to-icns (для создания .icns)
   - https://www.icoconverter.com/ (универсальный конвертер)

3. Разместите файлы в папке `src-tauri/icons/`

### Вариант 2: Использование ImageMagick

```bash
# Установите ImageMagick (если еще не установлен)
# macOS: brew install imagemagick
# Linux: sudo apt-get install imagemagick

# Создайте PNG иконки из исходного изображения (icon.png 1024x1024)
convert icon.png -resize 32x32 src-tauri/icons/32x32.png
convert icon.png -resize 128x128 src-tauri/icons/128x128.png
convert icon.png -resize 256x256 src-tauri/icons/128x128@2x.png

# Для macOS (требуется iconutil)
mkdir icon.iconset
convert icon.png -resize 16x16 icon.iconset/icon_16x16.png
convert icon.png -resize 32x32 icon.iconset/icon_32x32.png
convert icon.png -resize 128x128 icon.iconset/icon_128x128.png
convert icon.png -resize 256x256 icon.iconset/icon_256x256.png
convert icon.png -resize 512x512 icon.iconset/icon_512x512.png
convert icon.png -resize 1024x1024 icon.iconset/icon_1024x1024.png
iconutil -c icns icon.iconset -o src-tauri/icons/icon.icns
rm -rf icon.iconset

# Для Windows (требуется ImageMagick с поддержкой ICO)
convert icon.png -define icon:auto-resize=256,128,64,48,32,16 src-tauri/icons/icon.ico
```

### Вариант 3: Временные placeholder иконки

Для тестирования можно использовать простые цветные квадраты или скачать готовые иконки из интернета.

## Размещение файлов

Все иконки должны быть размещены в директории:
```
src-tauri/icons/
```

Файлы:
- `32x32.png`
- `128x128.png`
- `128x128@2x.png`
- `icon.icns`
- `icon.ico`
