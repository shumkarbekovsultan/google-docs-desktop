# Быстрая загрузка на GitHub

## ✅ Репозиторий уже инициализирован!

Все файлы добавлены и готовы к загрузке.

## Способ 1: Автоматический (рекомендуется)

Запустите скрипт:

```bash
./push-to-github.sh
```

Скрипт попросит:
- Ваш GitHub username
- Название репозитория (по умолчанию: `google-docs-desktop`)
- Приватный или публичный репозиторий

## Способ 2: Вручную

### Шаг 1: Создайте репозиторий на GitHub

1. Перейдите на https://github.com/new
2. Введите название: `google-docs-desktop`
3. Выберите Public или Private
4. **НЕ** создавайте README, .gitignore или лицензию
5. Нажмите "Create repository"

### Шаг 2: Подключите и загрузите

Замените `ВАШ_USERNAME` на ваш GitHub username:

```bash
git remote add origin https://github.com/ВАШ_USERNAME/google-docs-desktop.git
git branch -M main
git push -u origin main
```

## Готово! 🎉

После загрузки ваш репозиторий будет доступен по адресу:
`https://github.com/ВАШ_USERNAME/google-docs-desktop`
