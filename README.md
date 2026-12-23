# CS2 Pro Guide

Интерактивный справочник и тренажёр по CS2: тактика, механики, гранаты, оружие, экономика, тренировки и проверка реакции — в одном веб-интерфейсе.

## Стек

- **Backend:** Node.js + Express
- **Frontend:** HTML5 + Tailwind CSS (сборка через PostCSS) + Vanilla JS (ES-модули)
- **БД:** JSON-файл (`backend/data/messages.json`) для заявок с формы
- **Деплой:** Docker (`node:18-alpine`) + Railway

## Структура
.
├── backend/
│ ├── constants/ # JSON-константы (tips, maps, messages)
│ ├── data/ # messages.json (создаётся автоматически)
│ ├── db.js # работа с JSON-БД
│ └── server.js # Express: статика + API
├── public/
│ ├── css/ # tailwind.css (собирается, в .gitignore)
│ ├── images/ # скриншоты раскидок, GIF механик/отдачи
│ ├── js/
│ │ ├── components/ # Sidebar.js
│ │ └── pages/ # TipsPage, MapsPage, GrenadesPage, ...
│ └── .html # 10 страниц
├── src/input.css # исходник Tailwind (слои + кастомные классы)
├── tailwind.config.js # палитра brand., шрифты
├── postcss.config.js
├── package.json # скрипты build:css / watch:css
├── Dockerfile
└── railway.json

## Запуск локально

Требуется **Node.js 18+**.

# 1. Зависимости фронтенда (Tailwind) и сборка CSS
npm install
npm run build:css

# 2. Зависимости backend
cd backend
npm install

# 3. Запуск сервера
node server.js
Открой http://localhost:3000

Разработка
При изменении классов в HTML/JS/CSS — пересобрать CSS:

npm run build:css
Или в режиме наблюдения:

npm run watch:css

API

Метод URL Описание
GET/  api/tipsКатегории советов
GET/  api/mapsСписок карт с подсказками
POST/ api/contactОтправка формы (name, email?, question)

Деплой (Railway)
Деплой идёт через Dockerfile (в railway.json указано "builder": "DOCKERFILE", startCommand не задан — используется CMD из образа).

Порядок сборки в образе:

npm install для backend

npm ci для корня (Tailwind)

npm run build:css — сборка CSS внутри образа

node /app/backend/server.js

Volume для заявок
Чтобы messages.json сохранялся между рестартами, в Railway → сервис → Settings → Volumes примонтируй том в /app/backend/data.

Команда
Андрей Клепач — Backend + Frontend + Деплой

Никита Бочкарев — Дизайн / Текстуры / Контент

Лицензия
Учебный проект.
