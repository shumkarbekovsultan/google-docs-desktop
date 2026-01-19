#!/bin/bash

# Скрипт для создания placeholder иконок
# Требует ImageMagick: brew install imagemagick (macOS) или apt-get install imagemagick (Linux)

ICON_DIR="src-tauri/icons"
mkdir -p "$ICON_DIR"

# Создаем простую синюю иконку с буквой "G"
# Размер 1024x1024 для исходника
convert -size 1024x1024 xc:"#1a73e8" \
  -gravity center \
  -pointsize 600 \
  -fill white \
  -font Arial-Bold \
  -annotate +0+0 "G" \
  temp_icon.png

# Создаем PNG иконки разных размеров
convert temp_icon.png -resize 32x32 "$ICON_DIR/32x32.png"
convert temp_icon.png -resize 128x128 "$ICON_DIR/128x128.png"
convert temp_icon.png -resize 256x256 "$ICON_DIR/128x128@2x.png"

# Создаем .icns для macOS
mkdir -p icon.iconset
convert temp_icon.png -resize 16x16 icon.iconset/icon_16x16.png
convert temp_icon.png -resize 32x32 icon.iconset/icon_32x32.png
convert temp_icon.png -resize 128x128 icon.iconset/icon_128x128.png
convert temp_icon.png -resize 256x256 icon.iconset/icon_256x256.png
convert temp_icon.png -resize 512x512 icon.iconset/icon_512x512.png
convert temp_icon.png -resize 1024x1024 icon.iconset/icon_1024x1024.png

if command -v iconutil &> /dev/null; then
  iconutil -c icns icon.iconset -o "$ICON_DIR/icon.icns"
  rm -rf icon.iconset
else
  echo "iconutil не найден. Пропускаем создание .icns файла."
fi

# Создаем .ico для Windows
convert temp_icon.png -define icon:auto-resize=256,128,64,48,32,16 "$ICON_DIR/icon.ico"

# Удаляем временный файл
rm -f temp_icon.png

echo "Placeholder иконки созданы в $ICON_DIR"
