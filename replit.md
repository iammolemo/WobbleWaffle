# Wobble Waffle - Mobile Waffle Cart Website

## Overview

This is a marketing and informational website for Wobble Waffle, a mobile waffle cart business operating in South Africa. The application showcases their menu, services, and provides customer contact options. Built as a modern single-page application with React frontend and Express backend, it's designed to attract customers at farmer's markets, school events, and corporate gatherings.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System:**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast HMR (Hot Module Replacement)
- Wouter for lightweight client-side routing
- Single-page application architecture with component-based design

**UI Component System:**
- Shadcn/ui component library built on Radix UI primitives
- Tailwind CSS for utility-first styling with custom design tokens
- CSS variables for theming (supports light/dark mode infrastructure)
- Custom color palette focused on warm, inviting tones (pinks, creams, neutrals)
- Multiple font families: Quicksand (headings), Inter (body), Playfair Display (display)

**State Management & Data Fetching:**
- TanStack Query (React Query) for server state management
- Custom query client with fetch-based API requests
- Centralized API request handling with error handling utilities

**Animation & Interactions:**
- Framer Motion for scroll-triggered animations and transitions
- InView hooks for scroll-based element reveals
- Animated hero sections, service cards, and menu items

**Key Pages & Components:**
- Home page with Hero, About, Menu, Services, Contact, and Footer sections
- Fixed navigation bar with smooth scrolling to all sections
  - Desktop: Horizontal navigation with centered links
  - Mobile: Hamburger menu icon that opens full-screen overlay
  - Mobile menu features vertical navigation links with smooth transitions
  - Menu auto-closes after link selection with delayed smooth scroll
- Floating WhatsApp contact button for instant customer engagement
- Contact form with email notification system
- Fully responsive design with mobile-first approach
  - Mobile breakpoint: < 768px (hamburger menu, stacked layout)
  - Desktop breakpoint: ≥ 768px (horizontal navigation, grid layouts)
- Image assets stored in `/attached_assets` directory

**Menu Configuration:**
- 3 waffle options (fully loaded):
  1. Classic Belgian (R35)
  2. Chocolate Delight (R45)
  3. Berry Bliss (R55)
- Customization: Customers can add any toppings to their chosen waffle
- Sauces & Spreads (R6 each): Chocolate Sauce, White Chocolate Sauce, Caramel Sauce
- Sweet Toppings (sorted by price): Fresh Strawberries (R7), Blueberries (R7), Banana Slices (R7), Whipped Cream (R10), Ice Cream (R10)
- Extras & Crunch (sorted by price): Chocolate Chips (R6), Crushed Nuts (R6), Cinnamon Sugar (R6), Sprinkles (R6), Crushed Oreos (R10)

**Services Offered:**
- Markets
- School Events
- Corporate Events
- Private Parties
- Kids Festivals/Events
- Baby Showers

### Backend Architecture

**Server Framework:**
- Express.js with TypeScript for type-safe server development
- ESM (ES Modules) architecture
- RESTful API pattern with `/api` prefix for all routes

**Development & Production:**
- Vite middleware integration for development mode
- Custom logging system with timestamps for request tracking
- Response interception for API request/response logging
- Server-side rendering setup for production builds

**Storage Layer:**
- In-memory storage implementation (`MemStorage`) as default
- Interface-based storage pattern (`IStorage`) for easy database swapping
- User management capabilities (CRUD operations)
- UUID-based ID generation

**Session Management:**
- Connect-pg-simple for PostgreSQL session storage (configured but not yet implemented)
- Express session middleware ready for authentication flows

### Database Strategy

**ORM & Schema:**
- Drizzle ORM with PostgreSQL dialect
- Schema defined in `/shared/schema.ts` for type sharing between client/server
- Drizzle-Zod integration for runtime validation
- Migration support via Drizzle Kit

**Current Schema:**
- Users table with UUID primary keys, username, and password fields
- Contact Inquiries table for storing customer booking requests with name, email, phone, event type, event date, and message
- Testimonials table for customer reviews (with visibility toggle)
- Events table for tracking upcoming appearances

**Database Provider:**
- Neon Database serverless PostgreSQL (@neondatabase/serverless)
- Connection pooling support
- Environment-based configuration via `DATABASE_URL`

**Migration Strategy:**
- Migrations stored in `/migrations` directory
- `db:push` script for schema synchronization
- Separate drizzle.config.ts for migration management

### External Dependencies

**Third-Party Services:**
- WhatsApp Business integration (click-to-chat with phone number +27733681722)
- Instagram social media presence (@wobble_wafflesss) - https://www.instagram.com/wobble_wafflesss?igsh=eHJudzBkY2NsYmp5
- TikTok social media integration (@wobble_waffles) - https://www.tiktok.com/@wobble_waffles?_t=ZM-90caaEw8RX1&_r=1
- Google Fonts CDN for custom typography

**Development Tools:**
- Replit-specific plugins for development experience:
  - Runtime error overlay modal
  - Cartographer for code navigation
  - Dev banner for development mode indication

**Build & Deployment:**
- esbuild for server bundle compilation
- Vite for client bundle optimization
- Two-stage build process (client → server)
- Node.js production runtime

**Asset Management:**
- Static images served from `/attached_assets`
- Unsplash and Pixabay for menu item placeholder images
- Local logo and product images

**API Integrations:**
- Resend email service (via Replit connector) for transactional emails
  - Business notification emails: ✅ Working - sent to wobblewaffles@outlook.com
  - Customer confirmation emails: ⚠️ Requires domain verification for production use
  - Note: Using onboarding@resend.dev (test address) - verify custom domain for full functionality
- Contact form submissions automatically sent to wobblewaffles@outlook.com
- Social media link integrations (Instagram, TikTok, WhatsApp)
- Email contact system (wobblewaffles@outlook.com)
- All contact inquiries saved to PostgreSQL database

### Security & Authentication

**Planned Features:**
- User authentication system (schema exists, implementation pending)
- Password hashing infrastructure ready
- Session-based authentication with PostgreSQL storage
- Form validation with React Hook Form and Zod schemas

### Development Workflow

**Scripts:**
- `dev`: Development mode with tsx watch
- `build`: Production build (client + server bundle)
- `start`: Production server
- `check`: TypeScript type checking
- `db:push`: Database schema push

**Path Aliases:**
- `@/*`: Client source files
- `@shared/*`: Shared types/schemas
- `@assets/*`: Static assets

**Code Organization:**
- `/client`: Frontend React application
- `/server`: Backend Express application
- `/shared`: Shared TypeScript types and schemas
- `/migrations`: Database migrations
- `/attached_assets`: Static media files