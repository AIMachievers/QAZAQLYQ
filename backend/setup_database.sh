#!/bin/bash

echo "🚀 Настройка базы данных Qazaqlyq..."

# Цвета для вывода
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

# Переходим в директорию backend
cd backend

echo -e "${YELLOW}📦 Шаг 1: Удаляем старые миграции...${NC}"
find . -path "*/migrations/*.py" -not -name "__init__.py" -delete
find . -path "*/migrations/*.pyc" -delete

echo -e "${YELLOW}📦 Шаг 2: Создаём новые миграции...${NC}"
python manage.py makemigrations users
python manage.py makemigrations traditions
python manage.py makemigrations articles
python manage.py makemigrations events
python manage.py makemigrations social
python manage.py makemigrations notifications

echo -e "${YELLOW}📦 Шаг 3: Применяем миграции...${NC}"
python manage.py migrate

echo -e "${YELLOW}📦 Шаг 4: Создаём суперпользователя...${NC}"
python manage.py shell << EOF
from django.contrib.auth import get_user_model
User = get_user_model()
if not User.objects.filter(username='admin').exists():
    User.objects.create_superuser('admin', 'admin@qazaqlyq.kz', 'admin123', role='admin')
    print('✅ Superuser created: admin / admin123')
else:
    print('ℹ️  Superuser already exists')
EOF

echo -e "${YELLOW}📦 Шаг 5: Заполняем базу данных...${NC}"
python manage.py seed_db

echo -e "${GREEN}✅ База данных настроена!${NC}"
echo ""
echo "🔐 Учётные данные:"
echo "   Admin: admin@qazaqlyq.kz / admin123"
echo "   User:  user@qazaqlyq.kz / user123"
echo ""
echo "🚀 Запустите сервер: python manage.py runserver"