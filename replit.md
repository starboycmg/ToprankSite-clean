# Overview

This is a modern full-stack web application for C‑SUCCESS MULTISERVICE LTD, a Nigerian insecticide company that markets Toprank and Vanish pest control products specifically for residential and commercial indoor use (homes, offices, shops). The application serves as a professional product website with features for product showcasing, contact management, distributor applications, and regulatory compliance display. Built with a React frontend and Express backend, it emphasizes clean design, accessibility, and mobile-first responsiveness while maintaining NAFDAC and SON regulatory compliance requirements.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development practices
- **Routing**: Wouter for lightweight client-side routing without the complexity of React Router
- **Styling**: Tailwind CSS with custom CSS variables for consistent theming and responsive design
- **UI Components**: Radix UI primitives with shadcn/ui component system for accessible, customizable components
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **Build Tool**: Vite for fast development and optimized production builds

## Backend Architecture
- **Runtime**: Node.js with Express.js framework for RESTful API endpoints
- **Language**: TypeScript for full-stack type safety
- **API Design**: Simple REST endpoints for contact forms and distributor applications
- **Session Management**: Prepared for connect-pg-simple sessions (currently using in-memory storage)
- **Development**: Hot module replacement and development server integration with Vite

## Data Storage Solutions
- **Database ORM**: Drizzle ORM configured for PostgreSQL with type-safe schema definitions
- **Schema Management**: Centralized schema definitions in shared directory for type consistency
- **Migrations**: Drizzle Kit for database migrations and schema synchronization
- **Current State**: In-memory storage implementation with database infrastructure prepared for production

## Authentication and Authorization
- **User System**: Basic user schema defined with username/password authentication foundation
- **Session Storage**: Infrastructure prepared for PostgreSQL session storage
- **Current Implementation**: Minimal auth system focused on contact and distributor form submissions

## Design and UX Patterns
- **Theme System**: Light/dark mode support with CSS custom properties
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints
- **Accessibility**: WCAG AA compliance with proper ARIA labels, keyboard navigation, and color contrast
- **Animation**: Subtle micro-animations (fade, slide, scale) avoiding complex 3D effects
- **Typography**: Inter font family for professional, readable content

## Content Management
- **Regulatory Compliance**: Structured display of NAFDAC/SON certifications and manufacturer information
- **Product Information**: Detailed product pages for Toprank (primary) and Vanish (new) insecticides for residential/commercial indoor use
- **Nigerian Market Focus**: Naira currency formatting and locally relevant content targeting homes, offices, and shops
- **SEO Optimization**: Meta tags, Open Graph, and structured content for search visibility

# External Dependencies

## UI and Styling
- **@radix-ui/react-***: Comprehensive set of accessible UI primitives for dialogs, dropdowns, forms, and navigation
- **tailwindcss**: Utility-first CSS framework for rapid UI development
- **class-variance-authority**: Type-safe variant API for component styling
- **lucide-react**: Consistent icon system for UI elements

## Development and Build Tools
- **vite**: Modern build tool with hot module replacement and optimized bundling
- **@vitejs/plugin-react**: React integration for Vite with JSX support
- **typescript**: Static type checking across the entire application
- **@replit/vite-plugin-runtime-error-modal**: Development error handling for Replit environment

## Data and API Management
- **@tanstack/react-query**: Server state management with caching, background updates, and optimistic updates
- **drizzle-orm**: Type-safe database ORM with PostgreSQL support
- **drizzle-zod**: Integration between Drizzle schemas and Zod validation
- **@neondatabase/serverless**: PostgreSQL database connection for serverless environments

## Form Handling and Validation
- **react-hook-form**: Performant forms with minimal re-renders
- **@hookform/resolvers**: Validation resolver for Zod integration
- **zod**: Runtime type validation for form inputs and API data

## Utility Libraries
- **date-fns**: Date manipulation and formatting utilities
- **clsx**: Conditional className utility for dynamic styling
- **wouter**: Lightweight routing library for single-page application navigation

## Production Infrastructure
- **connect-pg-simple**: PostgreSQL session store for production deployment
- **express**: Web application framework for API endpoints and server-side logic
- **esbuild**: Fast JavaScript bundler for production server builds