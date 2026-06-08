# Zenith Flow Dashboard

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/dyuti-repo/zenithflow-enterprise-task-progress-dashboard)

A modern, production-ready React application template built for Cloudflare Workers. This template provides a complete full-stack foundation with React frontend, Hono API routes, Durable Objects for persistent state, and a beautiful shadcn/ui component system.

## Features

- **Full-stack architecture** - React frontend with Hono-powered API on Cloudflare Workers
- **Durable Objects integration** - Built-in counter and demo item management using Cloudflare's Durable Objects
- **Modern UI system** - Pre-configured shadcn/ui components with Tailwind CSS and dark mode support
- **Type-safe development** - Complete TypeScript setup with separate configs for app, worker, and node
- **Developer experience** - Hot reload, error boundaries, React Query, and Immer for state management
- **Cloudflare native** - Optimized for Workers, Durable Objects, and global deployment
- **Production ready** - Includes routing, theming, mobile support, and error reporting

## Technology Stack

**Frontend**
- React 18 + TypeScript
- Vite for fast development and builds
- React Router v6
- TanStack Query for data fetching
- Tailwind CSS with custom design system
- shadcn/ui components (New York style)

**Backend**
- Hono framework on Cloudflare Workers
- Cloudflare Durable Objects (GlobalDurableObject)
- TypeScript with @cloudflare/workers-types

**Tooling**
- Bun package manager
- ESLint + TypeScript ESLint
- PostCSS and Autoprefixer

## Prerequisites

- Bun (v1.0+)
- A Cloudflare account (for deployment)

## Installation

Clone the repository and install dependencies:

```bash
bun install
```

Start the development server:

```bash
bun dev
```

The application will be available at `http://localhost:3000`.

## Development

**Available scripts:**

- `bun dev` - Start Vite development server with Workers support
- `bun build` - Build the application for production
- `bun preview` - Preview the production build locally
- `bun lint` - Run ESLint checks
- `bun deploy` - Build and deploy to Cloudflare Workers

**Project structure:**
- `src/` - React frontend application
- `worker/` - Cloudflare Workers API routes and Durable Objects
- `shared/` - Shared TypeScript types and mock data

**API routes** are defined in `worker/userRoutes.ts`. The main server logic is in `worker/index.ts` (do not modify directly).

**Durable Objects** provide persistent storage for counters and demo items via `GlobalDurableObject`.

## Deployment

Deploy to Cloudflare Workers:

```bash
bun deploy
```

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/dyuti-repo/zenithflow-enterprise-task-progress-dashboard)

The deployment uses Wrangler with the configuration in `wrangler.jsonc`. Durable Object migrations and bindings are automatically handled.

## Configuration

- Environment variables and bindings are managed in `wrangler.jsonc`
- Tailwind configuration is in `tailwind.config.js`
- TypeScript paths alias `@/` to `src/` and `@shared/` to `shared/`

This template is designed for rapid development of Cloudflare-powered full-stack applications. Replace the placeholder HomePage content with your application UI while keeping the existing infrastructure intact.