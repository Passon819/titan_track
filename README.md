# Workout Tracker

A workout tracking application built with Next.js 15, Prisma, and NextAuth.js. Track your exercises, sets, reps, and weights across multiple users.

## Tech Stack

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Modern UI component library
- **Prisma ORM** - Type-safe database client
- **SQLite** - Database (development)
- **NextAuth.js v5** - Authentication
- **bcryptjs** - Password hashing

## Features

- **User Authentication** - Sign up and sign in with email/password
- **Workout Tracking** - Log workouts with multiple exercises
- **Exercise Management** - Track sets, reps, and weight for each exercise
- **User Isolation** - Each user can only see their own workouts
- **Responsive Design** - Works on desktop and mobile

## Project Structure

```
workspace/
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   └── [...nextauth]/  # NextAuth configuration
│   │   ├── auth/
│   │   │   └── register/        # User registration API
│   │   └── workouts/            # Workout CRUD API
│   ├── auth/
│   │   ├── signin/              # Sign-in page
│   │   └── register/            # Registration page
│   ├── workouts/
│   │   ├── page.tsx             # Workouts list
│   │   └── new/                 # Create new workout
│   ├── layout.tsx               # Root layout
│   └── page.tsx                 # Home page
├── components/
│   ├── ui/                      # shadcn/ui components
│   ├── auth/                    # Auth-related components
│   └── workout/                 # Workout-related components
├── lib/
│   ├── prisma.ts                # Prisma client
│   └── utils.ts                 # Utility functions
├── prisma/
│   └── schema.prisma            # Database schema
└── types/
    └── next-auth.d.ts           # NextAuth type extensions
```

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

Copy the example environment file:

```bash
cp .env.example .env
```

Generate a secure secret key:

```bash
openssl rand -base64 32
```

Update `.env` with your secret:

```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_SECRET="your-generated-secret-here"
NEXTAUTH_URL="http://localhost:3000"
```

### 3. Set Up Database

Initialize Prisma and create the database:

```bash
npx prisma migrate dev --name init
```

This will create:
- SQLite database at `prisma/dev.db`
- Prisma Client types
- Database schema (User, Workout, Exercise)

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npx prisma studio` - Open Prisma Studio (database GUI)
- `npx prisma migrate dev` - Create and apply migrations
- `npx prisma generate` - Generate Prisma Client

## Database Schema

### User
- id, name, email, password (hashed)
- Relationships: workouts, accounts, sessions

### Workout
- id, userId, date, notes
- Relationships: user, exercises

### Exercise
- id, workoutId, name, sets, reps, weight, order
- Relationships: workout

## API Routes

- `POST /api/auth/register` - Register new user
- `GET/POST /api/auth/[...nextauth]` - NextAuth authentication
- `POST /api/workouts` - Create new workout

## Pages

- `/auth/signin` - Sign in
- `/auth/register` - Register
- `/workouts` - View all workouts (requires authentication)
- `/workouts/new` - Create new workout (requires authentication)

## Deployment

### Vercel

1. Push code to GitHub
2. Import project in Vercel
3. Set up environment variables
4. Deploy

### Database for Production

For production, consider switching to PostgreSQL:

1. Set up a PostgreSQL database (Supabase, Neon, etc.)
2. Update `prisma.config.ts` with your DATABASE_URL
3. Run migrations: `npx prisma migrate deploy`
4. Regenerate Prisma Client: `npx prisma generate`

## License

MIT
