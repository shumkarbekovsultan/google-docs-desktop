#!/bin/bash

echo "=========================================="
echo "Загрузка проекта на GitHub"
echo "=========================================="
echo ""

# Проверка наличия git
if ! command -v git &> /dev/null; then
    echo "Ошибка: Git не установлен!"
    exit 1
fi

# Проверка статуса репозитория
if [ ! -d ".git" ]; then
    echo "Ошибка: Это не git репозиторий!"
    exit 1
fi

echo "Текущий статус репозитория:"
git status
echo ""

# Запрос информации о репозитории
read -p "Введите ваш GitHub username: " GITHUB_USERNAME
read -p "Введите название репозитория (по умолчанию: google-docs-desktop): " REPO_NAME
REPO_NAME=${REPO_NAME:-google-docs-desktop}

read -p "Репозиторий будет приватным? (y/n, по умолчанию: n): " IS_PRIVATE
IS_PRIVATE=${IS_PRIVATE:-n}

if [ "$IS_PRIVATE" = "y" ] || [ "$IS_PRIVATE" = "Y" ]; then
    REPO_VISIBILITY="--private"
else
    REPO_VISIBILITY="--public"
fi

echo ""
echo "Создание репозитория на GitHub..."
echo "URL репозитория: https://github.com/$GITHUB_USERNAME/$REPO_NAME"
echo ""

# Проверка наличия GitHub CLI
if command -v gh &> /dev/null; then
    echo "Используется GitHub CLI..."
    
    # Проверка авторизации
    if ! gh auth status &> /dev/null; then
        echo "Требуется авторизация в GitHub CLI..."
        gh auth login
    fi
    
    # Создание репозитория
    gh repo create "$REPO_NAME" $REPO_VISIBILITY --source=. --remote=origin --push
    
    if [ $? -eq 0 ]; then
        echo ""
        echo "✅ Репозиторий успешно создан и код загружен!"
        echo "📦 URL: https://github.com/$GITHUB_USERNAME/$REPO_NAME"
    else
        echo "❌ Ошибка при создании репозитория через GitHub CLI"
        echo "Попробуйте создать репозиторий вручную через веб-интерфейс"
        exit 1
    fi
else
    echo "GitHub CLI не установлен. Используем ручной метод..."
    echo ""
    echo "1. Создайте репозиторий на GitHub:"
    echo "   https://github.com/new"
    echo "   Название: $REPO_NAME"
    echo "   Видимость: $([ "$IS_PRIVATE" = "y" ] && echo "Private" || echo "Public")"
    echo "   НЕ создавайте README, .gitignore или лицензию!"
    echo ""
    read -p "Нажмите Enter после создания репозитория..."
    
    # Добавление remote и push
    echo ""
    echo "2. Подключение к GitHub..."
    git remote remove origin 2>/dev/null
    git remote add origin "https://github.com/$GITHUB_USERNAME/$REPO_NAME.git"
    git branch -M main
    
    echo ""
    echo "3. Загрузка кода..."
    git push -u origin main
    
    if [ $? -eq 0 ]; then
        echo ""
        echo "✅ Код успешно загружен!"
        echo "📦 URL: https://github.com/$GITHUB_USERNAME/$REPO_NAME"
    else
        echo ""
        echo "❌ Ошибка при загрузке кода"
        echo "Проверьте правильность URL репозитория и ваши права доступа"
        exit 1
    fi
fi

echo ""
echo "=========================================="
echo "Готово! 🎉"
echo "=========================================="
