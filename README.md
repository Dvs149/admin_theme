# Admin Theme

A modern, responsive admin dashboard built with React, Vite, and Tailwind CSS. Features multiple layout versions and a rich set of UI components.

## Tech Stack

- **React 18** — UI framework
- **Vite** — build tool and dev server
- **Tailwind CSS** — utility-first styling
- **React Router v6** — client-side routing
- **Recharts** — chart components
- **Lucide React** — icon library

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── assets/          # Images and static files
├── components/
│   ├── charts/      # Chart components
│   ├── forms/       # Form input components
│   ├── layout/      # Layout wrappers (V1–V4)
│   └── ui/          # Reusable UI primitives
├── context/         # React context providers
├── hooks/           # Custom hooks
├── pages/           # Route-level page components
│   ├── auth/        # Login, Register, OTP, Forgot Password
│   ├── analytics/   # Analytics dashboards
│   ├── settings/    # Settings sub-pages
│   ├── users/       # User management
│   └── v2/          # Version 2 pages
└── utils/           # Utility helpers
```

## Features

- Multiple dashboard layout themes (V1 – V4)
- Dark / light mode support
- Authentication pages (Login, Register, OTP, Forgot Password)
- Analytics & chart pages
- User management (list, create, roles)
- Orders, Products, Calendar, Messages
- Settings (Profile, Security, Billing, API, Integrations, Notifications, Theme)
- Reusable UI component library (Button, Modal, Table, Badge, Toast, etc.)
- Responsive sidebar with collapsible navigation
