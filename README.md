# Portfolio — Tojiboyev Shakhzod

Персональный сайт-портфолио full-stack разработчика: проекты, сертификаты, контакты и CLI-форма обратной связи.

## Возможности

- Одностраничный интерфейс с навигацией по секциям
- Интерактивный фон (canvas)
- Форма **Contact with me** в стиле терминала (ФИО → телефон → вопрос)
- Уведомления в Telegram: посещения страниц и новые заявки

## Стек

- HTML / CSS / JavaScript
- Node.js + Express
- Telegram Bot API

## Быстрый старт

### Требования

- [Node.js](https://nodejs.org/) 18+

### Установка

```bash
git clone https://github.com/YOUR_USERNAME/my-portfolio.git
cd my-portfolio
npm install
```

### Переменные окружения

Скопируйте пример и заполните значения:

```bash
cp .env.example .env
```

| Переменная | Описание |
|------------|----------|
| `TELEGRAM_BOT_TOKEN` | Токен бота от [@BotFather](https://t.me/BotFather) |
| `TELEGRAM_CHAT_ID` | ID чата, куда приходят сообщения |

Узнать `chat_id`: напишите боту и откройте  
`https://api.telegram.org/bot<TOKEN>/getUpdates`

### Запуск

```bash
npm start
```

Сайт: [http://localhost:3000](http://localhost:3000)

> API (`/api/telemetry`, `/api/contact`) работает только при запуске через сервер.  
> Открытие `index.html` как файла не отправит данные в Telegram.

## Структура проекта

```
├── index.html      # Фронтенд
├── server.js       # Express + Telegram
├── .env.example    # Шаблон секретов
├── package.json
└── README.md
```

## Деплой

Нужен хостинг с Node.js (не GitHub Pages), например:

- [Render](https://render.com)
- [Railway](https://railway.app)
- VPS + `npm start`

На платформе задайте переменные `TELEGRAM_BOT_TOKEN` и `TELEGRAM_CHAT_ID` в настройках сервиса.

**Build command:** `npm install`  
**Start command:** `npm start`  
**Port:** используется `PORT` из окружения (по умолчанию `3000`)

## Безопасность

- Не коммитьте файл `.env`
- Не публикуйте токен бота в коде или в Issues
- При утечке токена перевыпустите его у BotFather

## Лицензия

Приватный проект. Все права защищены.
