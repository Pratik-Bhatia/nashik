# Nashik Kumbh Mela 2027 – Static Landing Page

A high-performance, fully static landing page for Nashik Kumbh Mela 2027, built with Next.js App Router and deployed via Docker.

## Stack

- Next.js 15 (App Router, Static Export)
- TypeScript (strict mode)
- Tailwind CSS 3
- Lucide React icons
- Nginx (Alpine) for production serving

## Quick Start

```bash
# Install dependencies
npm install

# Development server (localhost:3000)
npm run dev

# Static build
npm run build
```

## Docker Deployment

```bash
# Build and run on port 3006
docker compose up -d --build

# Access at http://localhost:3006
```

The container serves the fully static site via Nginx on port 3006.

## Project Structure

```
src/
├── app/
│   ├── layout.tsx        # Root layout with metadata
│   ├── page.tsx          # Main page composition
│   └── globals.css       # Tailwind + global styles
├── components/
│   ├── header/
│   │   ├── live-ticker.tsx   # Live updates ticker bar
│   │   └── main-nav.tsx      # Sticky navigation
│   ├── hero/
│   │   └── hero-section.tsx  # Hero with glassmorphism stats
│   ├── updates/
│   │   └── updates-section.tsx  # News + live status
│   ├── trending/
│   │   └── trending-section.tsx # Articles + key events
│   └── footer/
│       └── footer-section.tsx  # Newsletter + footer columns
```
