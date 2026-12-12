# Pareto Learn — Project Framework

## Project Summary

A community platform for learning any topic faster using the 80/20 principle.
Users explore, submit, and discuss topic breakdowns focused on the 20% of concepts that give 80% of understanding.

An AI study partner:

* generates structured breakdowns
* compares beginner vs advanced learning paths
* creates quizzes on core concepts

Admins operate through a completely separate app to manage content, users, and analytics.

---

## Goals

* Help users learn faster by focusing only on high-impact concepts
* Enable community-driven refinement of knowledge
* Make AI act as a **draft generator**, not a final authority
* Maintain strict content quality through ranking + moderation

---

## Architecture — Monorepo

```
/apps/web      → paretolearn.com
/apps/admin    → admin.paretolearn.com
/packages/db   → shared Prisma schema
```

* Two **independent deployments**
* One shared PostgreSQL database
* No admin code leaks into public app

---

## Tech Stack

* Next.js 14 (App Router + TypeScript)
* Tailwind CSS + shadcn/ui
* Prisma ORM
* PostgreSQL
* NextAuth.js (separate instances per app)
* Zod + React Hook Form
* Anthropic Claude (web app only)

---

## Folder Structure

### /apps/web

* /app → pages + API routes
* /components/ui → primitives
* /components/features → feature logic
* /components/layout → layout
* /lib → utilities + AI wrapper
* /types → types

### /apps/admin

* /app → admin routes
* /components/admin → admin UI
* /lib → admin helpers

### /packages/db

* /prisma → schema
* /index.ts → Prisma client

---

## Core Entities

* User
* Topic
* Breakdown
* Vote
* Comment
* Quiz
* QuizAttempt
* SavedTopic

---

## Database Schema

```prisma
model User {
  id         String   @id @default(cuid())
  name       String
  email      String   @unique
  password   String
  role       Role     @default(USER)
  reputation Int      @default(0)
  streak     Int      @default(0)
  lastActive DateTime @default(now())
  banned     Boolean  @default(false)
  createdAt  DateTime @default(now())
}

model Topic {
  id          String   @id @default(cuid())
  slug        String   @unique
  title       String
  description String
  category    Category
  tags        String[]
  authorId    String
  upvotes     Int      @default(0)
  createdAt   DateTime @default(now())
}

model Breakdown {
  id            String   @id @default(cuid())
  topicId       String
  authorId      String
  isAIGenerated Boolean  @default(false)
  status        Status   @default(PENDING)
  coreConcepts  Json
  beginnerPath  Json
  advancedPath  Json
  whyItMatters  String
  upvotes       Int      @default(0)
  createdAt     DateTime @default(now())
}

model Vote {
  id          String @id @default(cuid())
  userId      String
  breakdownId String
  value       Int
  @@unique([userId, breakdownId])
}

model Comment {
  id          String   @id @default(cuid())
  userId      String
  breakdownId String
  body        String
  createdAt   DateTime @default(now())
}

model Quiz {
  id          String @id @default(cuid())
  breakdownId String @unique
  questions   Json
}

model QuizAttempt {
  id        String   @id @default(cuid())
  userId    String
  quizId    String
  answers   Json
  score     Float
  createdAt DateTime @default(now())
}

model SavedTopic {
  id        String   @id @default(cuid())
  userId    String
  topicId   String
  createdAt DateTime @default(now())
  @@unique([userId, topicId])
}

enum Role     { USER ADMIN }
enum Status   { PENDING APPROVED REJECTED AI_PENDING }
enum Category { SKILLS PRODUCTIVITY USER_SUBMITTED }
```

---

## AI-Generated Breakdown Flow

* AI breakdowns are created with:
  → `status: AI_PENDING`

### Behavior

* Visible immediately

* Clearly labeled:
  → **"AI-generated (unverified)"**

* Treated as **drafts, not final content**

---

### Validation System

1. Community voting (primary signal)
2. Admin moderation (final authority)

---

### Promotion Rules

AI_PENDING → APPROVED if:

* upvotes ≥ threshold
* AND low downvote ratio

OR:

* manually approved by admin

---

### Ranking Rules

1. APPROVED → highest priority
2. AI_PENDING → always below APPROVED

---

## AI Content Labeling (Mandatory)

Every AI breakdown must show:

* Badge: **AI-generated**
* Label: **Unverified content — community validation in progress**

---

## Auth & Security

### Public App

* NextAuth CredentialsProvider
* Reject banned users
* bcrypt password check
* Session includes:

  ```ts
  { id, name, email, role }
  ```

---

### Admin App

* Separate auth instance

* Must satisfy:

  * valid credentials
  * `role === ADMIN`

* Middleware:

  * block non-admin access

---

### Security Rules

* Passwords always hashed (bcrypt, cost 12)
* No plaintext storage
* No admin secrets in web app

---

## API Routes

### User API

```
POST /api/register
GET  /api/topics
POST /api/topics
GET  /api/topics/[slug]
POST /api/breakdowns
POST /api/breakdowns/[id]/vote
GET  /api/breakdowns/[id]/comments
POST /api/breakdowns/[id]/comments
GET  /api/breakdowns/[id]/quiz
POST /api/ai/breakdown
POST /api/ai/quiz
POST /api/ai/compare
POST /api/quiz/[id]/attempt
```

---

### Topic Fetch Logic

`GET /api/topics/[slug]` returns:

1. APPROVED breakdowns
2. AI_PENDING breakdowns

Ordering:

* APPROVED first
* AI_PENDING after

---

### Admin API

```
GET    /api/breakdowns?status=PENDING
POST   /api/breakdowns/[id]/approve
POST   /api/breakdowns/[id]/reject
GET    /api/topics
PUT    /api/topics/[id]
DELETE /api/topics/[id]
GET    /api/users
POST   /api/users/[id]/ban
POST   /api/users/[id]/unban
GET    /api/analytics
```

---

## Reputation Rules

| Action            | Change |
| ----------------- | ------ |
| Submit breakdown  | +10    |
| Upvote received   | +2     |
| Downvote received | -1     |
| Quiz score >80%   | +5     |

* No self-votes
* Reputation ≥ 0
* All updates via transactions

---

## Streak Rules

* Increment if user completes quiz daily
* Reset if skipped

---

## Slug Handling

* Auto-generate
* Resolve collisions:

  ```
  javascript → javascript-2 → javascript-3
  ```

---

## Analytics

```
totalUsers
totalTopics
totalBreakdowns
pendingBreakdowns
popularTopics
quizCompletionRate
newUsersThisWeek
```

---

## Coding Standards

* TypeScript only
* Zod validation everywhere
* No raw SQL
* Consistent `{ data, error }` responses
* No default exports

---

## Error Handling

* try/catch in all APIs
* Proper HTTP codes
* No raw DB errors exposed

---

## Environment Variables

### Web

```
DATABASE_URL=
NEXTAUTH_SECRET=
NEXTAUTH_URL=
ANTHROPIC_API_KEY=
```

### Admin

```
DATABASE_URL=
NEXTAUTH_SECRET=
NEXTAUTH_URL=
ADMIN_EMAIL=
ADMIN_PASSWORD=
```

---

## Out of Scope

* OAuth
* Real-time features
* Payments
* File uploads
* Multi-admin roles
