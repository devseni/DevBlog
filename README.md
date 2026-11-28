# DevBlog

![DevBlog Demo](public/DevBlog-demo.jpg)

A modern, full-stack blog platform built with Next.js 16, React 19, TypeScript, and PostgreSQL. Features a clean, responsive UI with real-time interactions, infinite scrolling, and comprehensive author tooling.

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-blue?logo=postgresql)](https://www.postgresql.org/)
[![Drizzle ORM](https://img.shields.io/badge/Drizzle-ORM-orange?logo=drizzle)](https://orm.drizzle.team/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss)](https://tailwindcss.com/)


## ✨ Features

### 🎯 Core Blogging
- **Create & Edit Posts** — Rich content with HTML support, cover images, draft/published states
- **Tag System** — Organize content with customizable tags (up to 4 per post)
- **SEO-Friendly URLs** — Auto-generated slugs for clean, shareable links
- **Excerpts** — Auto-generated or custom post summaries

### 👥 Social Features
- **Follow System** — Follow/unfollow authors, see follower/following counts
- **Likes & Bookmarks** — Engage with content, save posts for later
- **Comments** — Threaded discussions on posts with real-time updates
- **Notifications** — In-app notifications for likes, comments, and follows
- **User Profiles** — Public profiles with bio, stats, and post history

### 🔍 Discovery
- **Infinite Scroll Feed** — Smooth, performant content loading with IntersectionObserver
- **Search & Filter** — Full-text search with tag filtering
- **Explore Page** — Discover content by tags or search queries
- **Trending Posts** — Algorithmically ranked popular content
- **Top Authors** — Leaderboard of most engaged creators

### 📊 Author Dashboard
- **Post Management** — View, edit, and track all your posts
- **Analytics** — Views, likes, comments, and top-performing posts
- **Real-time Stats** — Weekly activity tracking
- **Draft Workflow** — Save as draft or publish instantly

### 🛡️ Authentication & Security
- **JWT Authentication** — Secure, stateless auth with httpOnly cookies
- **Password Hashing** — bcrypt with cost factor 12
- **Protected Routes** — Server-side auth guards
- **Role-Based Access** — User roles with extensible permissions


## 🏗️ Tech Stack

| Category | Technology |
|----------|------------|
| **Framework** | Next.js 16 (App Router, Server Components) |
| **Language** | TypeScript 5 |
| **Database** | PostgreSQL (Neon serverless) |
| **ORM** | Drizzle ORM |
| **Auth** | jose (JWT) + bcryptjs |
| **State Management** | TanStack Query v5 |
| **Styling** | Tailwind CSS v4 + shadcn/ui |
| **UI Components** | @base-ui/react (headless) |
| **Validation** | Zod v4 |
| **Icons** | Lucide React |
| **Dev Tools** | ESLint, tsx, drizzle-kit |


## 📁 Project Structure

```
devblog/
├── app/                          # Next.js App Router pages
│   ├── (auth)/                   # Auth route group
│   │   ├── login/page.tsx
│   │   └── register/page.tsx
│   ├── dashboard/                # Author dashboard
│   │   ├── page.tsx              # Overview & stats
│   │   ├── new/page.tsx          # Create post
│   │   ├── edit/[slug]/page.tsx  # Edit post
│   │   ├── analytics/page.tsx    # Performance metrics
│   │   └── settings/page.tsx     # Profile settings
│   ├── explore/page.tsx          # Search & discovery
│   ├── post/[slug]/page.tsx      # Post detail + comments
│   ├── profile/[username]/page.tsx # Public user profiles
│   ├── notifications/page.tsx    # Notification center
│   ├── components/               # Shared UI components
│   │   ├── LeftSidebar.tsx
│   │   ├── RightSidebar.tsx
│   │   ├── Feed.tsx
│   │   ├── TrendingPosts.tsx
│   │   ├── TopAuthors.tsx
│   │   ├── PopularTags.tsx
│   │   └── WelcomeCard.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx                  # Home feed
│
├── features/                     # Feature-based modules
│   ├── auth/actions/             # Auth server actions
│   ├── feed/
│   │   ├── actions/              # Feed mutations (like, bookmark, follow)
│   │   ├── components/           # Feed UI (PostCard, FeedContainer)
│   │   └── hooks/                # TanStack Query hooks
│   ├── post/actions/             # Post CRUD actions
│   ├── post/components/          # PostActions (like, bookmark, share)
│   ├── notifications/            # Notification components & actions
│   └── search/                   # Search functionality
│
├── components/ui/                # shadcn/ui base components
│
├── db/
│   ├── schema.ts                 # Drizzle schema (10 tables)
│   ├── index.ts                  # Database connection
│   └── seed.ts                   # Development seed data
│
├── lib/
│   ├── auth.ts                   # JWT auth utilities
│   └── utils.ts                  # Helper functions
│
├── public/                       # Static assets
├── next.config.ts
├── tsconfig.json
├── eslint.config.mjs
└── package.json
```

## 🎨 UI Highlights

### Design System
- **shadcn/ui** — Accessible, customizable components built on Radix UI
- **Tailwind CSS v4** — Modern utility-first styling with CSS variables
- **Responsive** — Mobile-first, breakpoints at 640px, 1024px, 1280px

### Key Components
| Component | Description |
|-----------|-------------|
| `PostCard` | Feed item with author, tags, actions, engagement counts |
| `FeedContainer` | Infinite scroll with IntersectionObserver + TanStack Query |
| `PostActions` | Like, bookmark, share with optimistic updates |
| `FollowButton` | Follow/unfollow with real-time count |
| `SearchHeader` | Debounced search + tag filter chips |
| `CommentSection` | Threaded comments with pagination |
| `DashboardSidebar` | Collapsible navigation for author area |


## 🗄️ Database Schema

### Core Tables (10 total)

```
users          — Accounts, profiles, auth
posts          — Articles with content, status, metrics
tags           — Categorization with colors
post_tags      — Many-to-many post ↔ tag
comments       — Threaded discussions
likes          — User ❤ post (unique constraint)
bookmarks      — User 🔖 post (unique constraint)
follows        — User ↔ User (unique constraint)
notifications  — In-app alerts with actor/post links
```

### Relations
- **User** → Posts, Comments, Likes, Bookmarks, Notifications, Followers, Following
- **Post** → Author, Comments, Likes, Bookmarks, Tags
- **Tag** → Posts (via post_tags)
- **Comment** → Post, Author, Parent (for threading)
- **Notification** → User, Actor, Post


## 🔐 Authentication Flow

```
1. Register/Login → Server validates credentials
2. Server creates JWT (7-day expiry, HS256)
3. JWT stored in httpOnly, Secure, SameSite=Lax cookie
4. Middleware/Server Components verify token via jose
5. User payload available via getCurrentUser()
6. Logout → Cookie deleted
```


## 📈 Performance Optimizations

- **Server Components** — Default rendering, zero client JS for static content
- **Streaming & Suspense** — Progressive loading with skeleton fallbacks
- **TanStack Query** — Smart caching, deduping, background refetching
- **Infinite Queries** — Cursor-based pagination, no offset
- **Database Indexes** — Optimized for feed, search, and profile queries
- **Image Optimization** — Next.js Image component for cover images
- **Turbopack** — Fast HMR in development


<!-- ## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request -->

### Code Style
- TypeScript strict mode enabled
- ESLint with Next.js config
- Prettier formatting (via editor)
- Conventional commits preferred

---

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) — The React Framework
- [Drizzle ORM](https://orm.drizzle.team/) — Type-safe SQL
- [shadcn/ui](https://ui.shadcn.com/) — Beautiful accessible components
- [TanStack Query](https://tanstack.com/query) — Server state management
- [Lucide](https://lucide.dev/) — Clean icon set
- [Neon](https://neon.tech/) — Serverless Postgres

---

<div align="center">
  <strong>Built with ❤️ using Next.js 16 + React 19</strong>
  <br />
  <sub>Showcasing full-stack TypeScript development skills</sub>
</div>