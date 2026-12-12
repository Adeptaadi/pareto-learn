# Pareto Learn

> **Learn 80% of any subject by mastering the vital 20%.**

Pareto Learn is an interactive, AI-assisted knowledge exploration platform built around the **Pareto Principle (80/20 rule)**. Instead of presenting subjects as dense articles or linear lists, every topic is modeled as a **recursive radial concept graph** where the high-leverage 20% core concepts stand out visually and users can drill down step by step until they reach atomic first principles (*Bedrock Truths*).

---

## Objective

Modern learners are often overwhelmed by flat, unfocused documentation that treats trivia and foundational truths equally. **Pareto Learn** solves this by:

1. **Isolating the Vital 20%** — Highlighting the core concepts that deliver ~80% of practical comprehension with visual prominence, impact scores, and coverage metrics.
2. **Enabling Recursive First-Principles Exploration** — Letting learners drill down from a broad topic into sub-concepts, mechanisms, and fundamental laws (similar to zooming from a compound → element → atom → subatomic particles).
3. **Treating AI as a Draft Generator, Not Final Authority** — Using AI to generate structured `ConceptNode` trees marked as drafts while allowing the community to inspect nodes and submit targeted edit suggestions (`ADD_NODE`, `EDIT_NODE`, `REMOVE_NODE`).
4. **Providing an Interactive Pareto Lens** — Allowing users to dynamically adjust the visibility of supporting 80% context relative to the core 20% pillars.

---

## Core Experience & Features

- **Orbital Concept Canvas (`ParetoOrbitalCanvas`)**: Displays the active concept at the center surrounded by its 20% core children (highlighted in glowing amber) and supporting 80% context nodes on an outer ring.
- **Pareto Lens Slider (`ParetoLensSlider`)**: Interactive `20%–100%` slider controlling how prominently outer supporting concepts appear.
- **Node Inspector Panel (`NodeInspectorPanel`)**: Shows impact score, subject coverage, plain-English explanation, key sub-concepts, and a **Drill Deeper** action.
- **Bedrock Truth Mode**: When drilling reaches an indivisible first principle (e.g., *Mass* under *Mechanics → Newton's Laws → Law of Inertia → Force*), the interface transitions into an emerald-themed atomic view with governing equations (such as $F = ma$), variable definitions, ancestry chain, and related concepts.
- **AI Graph Generation + Deterministic Fallback**: Uses Anthropic Claude (`claude-3-5-sonnet-20241022`) with a fixed Pareto system prompt when `ANTHROPIC_API_KEY` is configured, or falls back to a built-in structured Pareto tree generator so the app runs out of the box.
- **Authentication & Community Suggestions**: Email/password registration and login via NextAuth (`bcryptjs` cost factor 12, banned-user checks) plus authenticated suggestion endpoints.

---

## Repository Structure

This project is organized as a **pnpm + Turborepo** monorepo:

```text
pareto-learn/
├── .agent/
│   └── skills/
│       └── SKILL.md                  # Architecture, schema, and engineering guidelines
├── apps/
│   └── web/                          # Public Next.js 14 App Router application (port 3001)
│       ├── app/
│       │   ├── api/
│       │   │   ├── auth/[...nextauth]/route.ts   # NextAuth Credentials handler
│       │   │   ├── register/route.ts             # POST /api/register
│       │   │   └── topics/
│       │   │       ├── route.ts                  # GET (paginated) & POST /api/topics
│       │   │       └── [slug]/
│       │   │           ├── route.ts              # GET /api/topics/[slug]
│       │   │           ├── graph/route.ts        # GET /api/topics/[slug]/graph
│       │   │           └── suggestions/route.ts  # POST /api/topics/[slug]/suggestions
│       │   ├── login/page.tsx                    # Sign-in page
│       │   ├── register/page.tsx                 # Sign-up page
│       │   ├── topics/
│       │   │   ├── page.tsx                      # Topic browser (search + category filters)
│       │   │   └── [slug]/page.tsx               # Interactive orbital concept graph explorer
│       │   ├── globals.css
│       │   ├── layout.tsx
│       │   └── page.tsx                          # Landing page
│       ├── components/
│       │   ├── features/
│       │   │   ├── graph/
│       │   │   │   ├── NodeInspectorPanel.tsx    # Concept details & Drill Deeper drawer
│       │   │   │   ├── ParetoLensSlider.tsx      # 20%–100% visibility slider
│       │   │   │   └── ParetoOrbitalCanvas.tsx   # Orbital graph & Bedrock Truth view
│       │   │   ├── suggestions/
│       │   │   │   └── SuggestEditModal.tsx      # Modal to suggest node edits
│       │   │   └── topics/
│       │   │       ├── NewTopicModal.tsx         # Create topic & trigger AI graph
│       │   │       └── TopicCard.tsx             # Topic preview card
│       │   ├── layout/
│       │   │   ├── AppHeader.tsx                 # Top nav, search, 20%/80% gauge
│       │   │   ├── Footer.tsx
│       │   │   ├── LeftIconRail.tsx              # Graph workspace icon rail
│       │   │   └── Navbar.tsx
│       │   └── providers/
│       │       └── AuthProvider.tsx              # NextAuth SessionProvider
│       ├── lib/
│       │   ├── ai.ts                             # Fixed Pareto system prompt & AI generator
│       │   ├── auth.ts                           # NextAuth options & callbacks
│       │   ├── prisma.ts                         # Prisma client singleton
│       │   ├── slugify.ts                        # Unique slug generator (-2, -3, ...)
│       │   └── validators.ts                     # Zod request validation schemas
│       └── types/
│           └── graph.ts                          # ConceptNode & ConceptGraph interfaces
├── packages/
│   └── db/                                       # Shared Prisma schema & database seeding
│       ├── prisma/
│       │   └── schema.prisma                     # User, Topic, ConceptGraph, Suggestion models
│       └── src/
│           ├── index.ts                          # Prisma client export
│           └── seed.ts                           # Sample seed (Mechanics 80/20 tree)
├── .env.example                                  # Environment variable template
├── .gitignore
├── package.json                                  # Root Turborepo & DB scripts
├── pnpm-workspace.yaml                           # Workspace package definitions
└── turbo.json                                    # Turborepo task pipeline
```

---

## Tech Stack

- **Framework**: Next.js 14 (App Router, TypeScript)
- **Styling**: Tailwind CSS & Lucide icons
- **Database & ORM**: PostgreSQL + Prisma (`@pareto/db`)
- **Authentication**: NextAuth.js (`CredentialsProvider`, JWT strategy, `bcryptjs`)
- **Validation**: Zod
- **AI Integration**: Anthropic Claude (`claude-3-5-sonnet-20241022`) with deterministic fallback
- **Monorepo Tooling**: pnpm workspaces + Turborepo

---

## Data Model Overview

Defined in [schema.prisma](packages/db/prisma/schema.prisma):

- **`User`**: Registered learners and admins (`role`: `USER | ADMIN`, `banned` flag, bcrypt password hash).
- **`Topic`**: Subject metadata (`slug`, `title`, `description`, `category`: `SKILLS | PRODUCTIVITY | SCIENCE | PROGRAMMING | USER_SUBMITTED`).
- **`ConceptGraph`**: Stores the recursive `rootNode` JSON tree (`ConceptNode`) and `isAIDraft` flag per topic.
- **`Suggestion`**: Community edit proposals tied to a specific `nodeId` (`ADD_NODE | EDIT_NODE | REMOVE_NODE`, `status`: `PENDING | ACCEPTED | REJECTED`).

---

## API Routes

All API endpoints return a consistent `{ data, error }` JSON envelope:

| Endpoint | Method | Auth | Purpose |
| --- | --- | --- | --- |
| `/api/register` | `POST` | Public | Register a new user (bcrypt cost factor 12) |
| `/api/auth/[...nextauth]` | `GET`/`POST` | Public | Sign in / manage JWT session |
| `/api/topics` | `GET` | Public | Paginated topic listing (`page`, `limit`, `search`, `category`) |
| `/api/topics` | `POST` | Required | Create a topic, resolve unique slug, and generate its concept graph |
| `/api/topics/[slug]` | `GET` | Public | Fetch topic metadata |
| `/api/topics/[slug]/graph` | `GET` | Public | Fetch cached `ConceptGraph` or generate lazily on first visit |
| `/api/topics/[slug]/suggestions` | `POST` | Required | Submit a community suggestion for a node |

---

## Getting Started

### Prerequisites

- **Node.js** `>= 20`
- **pnpm** (`>= 9`, repo uses `pnpm@12.23.0`)
- **PostgreSQL** instance running locally or remotely

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env`, `packages/db/.env`, and `apps/web/.env.local` (or set the variables in your environment):

```env
DATABASE_URL="postgresql://user:password@localhost:5432/paretolearn"
NEXTAUTH_SECRET="your-secret-key"
NEXTAUTH_URL="http://localhost:3001"
ANTHROPIC_API_KEY=""
```

### 3. Set Up & Seed the Database

```bash
pnpm db:generate
pnpm db:push
pnpm db:seed
```

### 4. Run the Development Server

```bash
pnpm --filter web dev
```

Open [http://localhost:3001](http://localhost:3001) — explore the seeded **Mechanics** concept map at [http://localhost:3001/topics/mechanics](http://localhost:3001/topics/mechanics).

---

## Available Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Run all workspace apps in dev mode via Turborepo |
| `pnpm --filter web dev` | Start the Next.js web app on port `3001` |
| `pnpm build` | Build all workspace packages |
| `pnpm lint` | Run linting across workspaces |
| `pnpm db:generate` | Generate Prisma Client |
| `pnpm db:push` | Push Prisma schema to PostgreSQL |
| `pnpm db:seed` | Seed sample Pareto topic graphs |

---

## Roadmap

- Separate Admin moderation application (`/apps/admin`) to review `PENDING` suggestions and publish verified graphs
- Community voting and reputation system for validating AI drafts
- Interactive quizzes and daily learning streaks on core concepts
