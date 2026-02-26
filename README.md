# DevJobs Board

Tech job search platform built with React and Node.js.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=node.js&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?logo=prisma)
![Tailwind](https://img.shields.io/badge/Tailwind-3.4-06B6D4?logo=tailwindcss&logoColor=white)

## Features

- Job search with filters (type, level, keyword)
- Pagination
- Save/unsave favorite jobs
- Dark mode with toggle
- JWT authentication
- Responsive grid (1/2/3 columns)
- 12 realistic tech job listings seeded

## Setup

```bash
git clone https://github.com/jimerodriguez85/devjobs-board.git
cd devjobs-board && npm run install:all
cd backend && npx prisma db push && npm run db:seed
cd .. && npm run dev
```

Open `http://localhost:5174`

**Demo:** demo@devjobs.com / password123

## Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React 18, Tailwind CSS, Vite, React Router |
| Backend | Node.js, Express, Prisma, SQLite |
| Auth | JWT, bcryptjs |

## API

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/jobs?q=&type=&level=&page=` | Search jobs with filters |
| GET | `/api/jobs/:id` | Job details |
| POST | `/api/jobs/:id/save` | Toggle save (auth) |
| GET | `/api/jobs/saved` | User's saved jobs (auth) |
| POST | `/api/auth/login` | Login |
| POST | `/api/auth/register` | Register |

## License

MIT
