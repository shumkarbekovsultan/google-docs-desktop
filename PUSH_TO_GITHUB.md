# Загрузка проекта на GitHub

## Вариант 1: Через веб-интерфейс GitHub

1. **Создайте новый репозиторий на GitHub:**
   - Перейдите на https://github.com/new
   - Введите название репозитория (например: `google-docs-desktop`)
   - Выберите Public или Private
   - НЕ создавайте README, .gitignore или лицензию (они уже есть)
   - Нажмите "Create repository"

2. **Подключите локальный репозиторий к GitHub:**
   ```bash
   git remote add origin https://github.com/ВАШ_USERNAME/google-docs-desktop.git
   git branch -M main
   git push -u origin main
   ```

   Замените `ВАШ_USERNAME` на ваш GitHub username.

## Вариант 2: Через GitHub CLI (если установлен)

```bash
gh repo create google-docs-desktop --public --source=. --remote=origin --push
```

## Вариант 3: Использовать готовый скрипт

Запустите скрипт `push-to-github.sh` и следуйте инструкциям:

```bash
chmod +x push-to-github.sh
./push-to-github.sh
```

## После загрузки

После успешной загрузки ваш репозиторий будет доступен по адресу:
`https://github.com/ВАШ_USERNAME/google-docs-desktop`
