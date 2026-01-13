# Краткая напоминалка: Пуш нового репозитория в Git

## Первоначальная настройка (один раз)

```bash
# 1. Инициализация Git репозитория (если еще не инициализирован)
git init

# 2. Добавление всех файлов в staging
git add .

# 3. Первый коммит
git commit -m "Initial commit"

# 4. Добавление удаленного репозитория
git remote add origin https://github.com/username/repository-name.git
# или для SSH:
git remote add origin git@github.com:username/repository-name.git

# 5. Переименование ветки в main (если нужно)
git branch -M main

# 6. Пуш в удаленный репозиторий
git push -u origin main
```

## Последующие пуши

```bash
# 1. Добавить изменения
git add .

# 2. Создать коммит
git commit -m "Описание изменений"

# 3. Отправить в репозиторий
git push
```

## Полезные команды

```bash
# Проверить статус
git status

# Посмотреть удаленные репозитории
git remote -v

# Изменить URL удаленного репозитория
git remote set-url origin https://github.com/username/new-repo.git

# Посмотреть историю коммитов
git log --oneline
```

## Если репозиторий уже существует на GitHub

```bash
# 1. Клонировать существующий репозиторий
git clone https://github.com/username/repository-name.git

# 2. Перейти в папку
cd repository-name

# 3. Добавить свои файлы и закоммитить
git add .
git commit -m "Initial commit"

# 4. Запушить
git push
```

