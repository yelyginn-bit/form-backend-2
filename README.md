# Form Backend (Production Architecture)

Scalable Node.js + Express backend for video production website form:
- `POST /send-form`
- Telegram Bot API delivery
- Resend email delivery
- optional CRM webhook delivery
- Railway-ready deployment

## Tech stack
- Node.js `>=18`
- Express
- CORS
- Helmet
- express-rate-limit
- dotenv
- Resend

## Project architecture
```text
src/
  config/
    cors.js
    env.js
    index.js
  controllers/
    formController.js
  middleware/
    asyncHandler.js
    errorHandler.js
    requestLogger.js
    validateForm.js
  routes/
    formRoutes.js
  services/
    crmService.js
    emailService.js
    notificationService.js
    telegramService.js
  utils/
    logger.js
    sanitize.js
  app.js
  server.js
```

## API

### `GET /`
```json
{ "ok": true }
```

### `GET /health`
```json
{ "ok": true, "service": "form-backend" }
```

### `POST /send-form`
Request:
```json
{
  "name": "Юрий",
  "contact": "@YuriElygin",
  "message": "Нужно продакшн-видео"
}
```

Success (`200`):
```json
{
  "ok": true,
  "message": "Form sent successfully"
}
```

Validation error (`400`):
```json
{
  "ok": false,
  "error": "All fields are required: name, contact, message"
}
```

Server error (`500`):
```json
{
  "ok": false,
  "error": "Internal server error"
}
```

## Environment variables
Copy `.env.example` to `.env`:

```env
PORT=3000
BOT_TOKEN=your_telegram_bot_token
CHAT_ID=your_telegram_chat_id
RESEND_API_KEY=your_resend_api_key
EMAIL_TO=your@email.com
EMAIL_FROM=onboarding@resend.dev
CORS_ORIGIN=https://yelyginn.ru
CRM_ENABLED=false
CRM_WEBHOOK_URL=
NODE_ENV=production
```

Required:
- `BOT_TOKEN`
- `CHAT_ID`
- `RESEND_API_KEY`
- `EMAIL_TO`

## Run locally
```bash
npm install
npm run check
npm start
```

Dev mode:
```bash
npm run dev
```

## Railway deploy
1. Push backend folder to GitHub repository.
2. Open Railway → `New Project` → `Deploy from GitHub repo`.
3. Select repository and branch.
4. Add ENV variables from `.env.example` in Railway Variables.
5. Railway auto-injects `PORT`.
6. After deploy, open `Settings -> Domains` and copy production URL:
   `https://your-backend.up.railway.app`

## CORS setup for production frontend
- Set exact frontend domains in `CORS_ORIGIN`.
- One domain:
  - `CORS_ORIGIN=https://yelyginn.ru`
- Multiple:
  - `CORS_ORIGIN=https://yelyginn.ru,https://www.yelyginn.ru`

## Production best practices implemented
- Layered architecture: routes/controllers/services/middleware/config/utils
- Input sanitize and validation
- `helmet` security headers
- strict CORS policy by origin list
- rate limiting for `/send-form`
- centralized async and error handling
- JSON structured logging
- environment validation on startup
- graceful shutdown and startup error handling
- extension point for CRM integrations (`crmService`)
