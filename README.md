# WB Analytics - Django + React

Современное веб-приложение для аналитики товаров Wildberries, построенное на Django REST API и React с TypeScript.

## 🚀 Особенности

- **Django REST API** - мощный backend с JWT аутентификацией
- **React + TypeScript** - современный frontend с Material-UI
- **SQLite база данных** - использует существующую базу данных
- **Адаптивный дизайн** - работает на всех устройствах
- **Управление товарами** - полный CRUD для товаров
- **Аналитика** - дашборд со статистикой
- **Загрузка цен** - массовое обновление цен из Excel
- **Управление складами** - информация об остатках

## 📁 Структура проекта

```
wb_analytics_django_react/
├── backend/                 # Django REST API
│   ├── wb_analytics/       # Основные настройки Django
│   ├── users/              # Управление пользователями
│   ├── products/           # Управление товарами
│   ├── analytics/          # Аналитика и отчеты
│   ├── requirements.txt    # Python зависимости
│   └── migrate_data.py     # Скрипт миграции данных
└── frontend/               # React приложение
    ├── src/
    │   ├── components/     # React компоненты
    │   ├── pages/          # Страницы приложения
    │   ├── services/       # API сервисы
    │   ├── types/          # TypeScript типы
    │   └── contexts/       # React контексты
    └── package.json        # Node.js зависимости
```

## 🛠 Установка и запуск

### Backend (Django)

1. Перейдите в папку backend:
```bash
cd backend
```

2. Создайте и активируйте виртуальное окружение:
```bash
python -m venv venv
# Windows
.\venv\Scripts\activate
# Linux/Mac
source venv/bin/activate
```

3. Установите зависимости:
```bash
pip install -r requirements.txt
```

4. Выполните миграции:
```bash
python manage.py makemigrations
python manage.py migrate
```

5. (Опционально) Мигрируйте существующие данные:
```bash
python migrate_data.py
```

6. Создайте суперпользователя:
```bash
python manage.py createsuperuser
```

7. Запустите сервер:
```bash
python manage.py runserver
```

Backend будет доступен по адресу: http://localhost:8000

### Frontend (React)

1. Перейдите в папку frontend:
```bash
cd frontend
```

2. Установите зависимости:
```bash
npm install
```

3. Запустите приложение:
```bash
npm run dev
```

Frontend будет доступен по адресу: http://localhost:3000

## 📊 API Endpoints

### Аутентификация
- `POST /api/auth/login/` - Вход в систему
- `POST /api/auth/register/` - Регистрация
- `GET /api/auth/profile/` - Профиль пользователя
- `PUT /api/auth/profile/update/` - Обновление профиля
- `POST /api/auth/refresh/` - Обновление JWT токена

### Товары
- `GET /api/products/products/` - Список товаров
- `POST /api/products/products/` - Создание товара
- `GET /api/products/products/{id}/` - Детали товара
- `PUT /api/products/products/{id}/` - Обновление товара
- `DELETE /api/products/products/{id}/` - Удаление товара
- `GET /api/products/products/stats/` - Статистика товаров
- `GET /api/products/products/{id}/sales/` - Продажи товара
- `GET /api/products/products/{id}/stocks/` - Остатки товара

### Склады
- `GET /api/products/warehouses/` - Список складов
- `POST /api/products/warehouses/toggle_selection/` - Переключение выбора склада

### Аналитика
- `GET /api/analytics/dashboard/current/` - Статистика дашборда
- `POST /api/analytics/price-uploads/` - Загрузка файла цен
- `GET /api/analytics/price-uploads/history/` - История загрузок

## 🗄 База данных

Приложение использует SQLite базу данных (`wb_data.db`), расположенную в директории backend. Все данные из оригинального Flask приложения автоматически мигрируют в Django модели.

## 🔧 Технологии

### Backend
- Django 4.2.7
- Django REST Framework
- JWT Authentication
- SQLite
- CORS Headers

### Frontend
- React 18
- TypeScript
- Material-UI (MUI)
- React Router
- Axios
- Vite

## 📱 Функциональность

### Дашборд
- Общая статистика товаров
- Количество товаров, остатков, планов
- Информация о выручке
- Быстрые действия

### Управление товарами
- Просмотр списка товаров с фильтрацией
- Детальная информация о товаре
- Характеристики, остатки, продажи
- Поиск и сортировка

### Загрузка цен
- Массовое обновление цен из Excel
- История загрузок
- Отслеживание статуса обработки

### Профиль пользователя
- Управление личной информацией
- Просмотр токенов API
- История активности

## 🔐 Аутентификация

Приложение использует JWT токены для аутентификации. Токены автоматически обновляются при истечении срока действия.

## 📈 Развитие

### Планируемые функции
- Графики и диаграммы аналитики
- Экспорт данных в Excel/PDF
- Уведомления о изменениях
- Интеграция с Wildberries API
- Мобильное приложение

### Возможности расширения
- Добавление новых типов отчетов
- Интеграция с другими маркетплейсами
- Система ролей и разрешений
- API для внешних интеграций

## 🐛 Устранение неполадок

### Backend не запускается
- Проверьте, что виртуальное окружение активировано
- Убедитесь, что все зависимости установлены
- Проверьте настройки базы данных в `settings.py`

### Frontend не подключается к API
- Убедитесь, что Django сервер запущен на порту 8000
- Проверьте настройки CORS в Django
- Проверьте URL API в `services/api.ts`

### Ошибки миграции данных
- Убедитесь, что файл `wb_data.db` существует
- Проверьте права доступа к файлу базы данных
- Запустите миграцию вручную: `python migrate_data.py`

## 📄 Лицензия

MIT License

## 🤝 Поддержка

Для получения поддержки или сообщения об ошибках создайте issue в репозитории проекта.


