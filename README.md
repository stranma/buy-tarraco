# Tarraco Checklist

A mobile-optimized web application for conducting structured vehicle inspections when purchasing a used SEAT Tarraco (or similar VAG vehicles).

## Features

- Multi-inspection support (multiple cars)
- Real-time progress tracking
- Problem annotation with notes
- Score calculation
- Shareable text reports
- Mobile-first responsive design

## Tech Stack

- **Frontend:** React 18, Tailwind CSS, Vite
- **Backend:** Node.js 20, Express 4, Prisma ORM
- **Database:** PostgreSQL 15 (Heroku Postgres)

## Local Development

### Prerequisites

- Node.js 20+
- PostgreSQL 15+
- npm 9+

### Setup

```bash
# Clone the repository
git clone <repo-url>
cd tarraco-checklist

# Install dependencies
npm install
cd client && npm install && cd ..

# Setup environment
cp .env.example .env
# Edit .env with your DATABASE_URL and JWT_SECRET

# Run database migrations
npx prisma migrate dev

# Start development server
npm run dev
```

The app will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:3000

## Deployment to Heroku

```bash
# Create Heroku app
heroku create tarraco-checklist

# Add PostgreSQL add-on
heroku addons:create heroku-postgresql:essential-0

# Set environment variables
heroku config:set JWT_SECRET=$(openssl rand -hex 32)
heroku config:set NODE_ENV=production

# Deploy
git push heroku main

# Run database migrations
heroku run npm run db:migrate

# Open app
heroku open
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Create user account |
| POST | `/api/auth/login` | Get auth token |
| GET | `/api/inspections` | List user's inspections |
| POST | `/api/inspections` | Create new inspection |
| GET | `/api/inspections/:id` | Get inspection with items |
| PATCH | `/api/inspections/:id` | Update inspection metadata |
| DELETE | `/api/inspections/:id` | Delete inspection |
| PATCH | `/api/inspections/:id/items` | Bulk update items |
| GET | `/api/inspections/:id/export` | Export as text |

## License

MIT
