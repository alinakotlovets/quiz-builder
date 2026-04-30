# Quiz Builder

## How to start

### Backend
```bash
cd backend
npm install
cp .env.example .env
npx prisma migrate dev
npm run dev
```
Runs on http://localhost:3000

### Frontend
```bash
cd frontend
npm install
npm run dev
```
Runs on http://localhost:3001

## Database setup

1. Copy env file: `cp backend/.env.example backend/.env`
2. Run migrations: `npx prisma migrate dev` (inside `/backend`)

SQLite database will be created automatically at `backend/prisma/dev.db`

## Create a sample quiz

Send POST request to `http://localhost:3000/quizzes`:

```json
{
  "title": "Sample Quiz",
  "questions": [
    {
      "text": "Is TypeScript a superset of JavaScript?",
      "type": "boolean",
      "options": [
        { "text": "True", "isCorrect": true },
        { "text": "False", "isCorrect": false }
      ]
    },
    {
      "text": "What is your favorite framework?",
      "type": "input"
    },
    {
      "text": "Which are JS-based languages?",
      "type": "checkbox",
      "options": [
        { "text": "TypeScript", "isCorrect": true },
        { "text": "Python", "isCorrect": false },
        { "text": "CoffeeScript", "isCorrect": true }
      ]
    }
  ]
}
```

## Environment variables

Create `backend/.env` (see `.env.example`):
```
DATABASE_URL="file:./dev.db"
FRONT_URL="http://localhost:3001"
```