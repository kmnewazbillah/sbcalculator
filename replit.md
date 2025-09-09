# Overview

This is a UK accounting firm website with interactive tax calculators built as a full-stack web application. The application provides professional tax calculation tools for VAT, employment comparisons, business expenses, salary vs dividend analysis, and take-home pay calculations. It serves as both a lead generation tool and educational resource for UK taxpayers and businesses.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **React 18** with TypeScript for the user interface
- **Wouter** for client-side routing (lightweight React router alternative)
- **TanStack Query** for server state management and API caching
- **React Hook Form** with Zod validation for form handling
- **Tailwind CSS** with shadcn/ui components for styling
- **Vite** as the build tool and development server

## Backend Architecture
- **Express.js** server with TypeScript
- **RESTful API** design with `/api` prefix for all endpoints
- **In-memory storage** for development (MemStorage class)
- **Drizzle ORM** configured for PostgreSQL database schema
- **Modular route handling** with centralized error management

## Component Design
- **Compound component pattern** for complex UI elements
- **Form components** with integrated validation and error handling
- **Calculator components** for each tax calculation type
- **Shared UI components** based on Radix UI primitives
- **Responsive design** with mobile-first approach

## Data Layer
- **Schema-first approach** using Drizzle ORM with Zod validation
- **Type-safe database operations** with TypeScript inference
- **Contact form submissions** storage and retrieval
- **User management** schema (prepared for authentication)

## State Management
- **Server state** managed by TanStack Query with automatic caching
- **Form state** handled by React Hook Form with Zod schemas
- **Component state** using React hooks for UI interactions
- **Global state** through React Context for cross-component data

## Tax Calculation Engine
- **UK tax year 2024/25** rates and thresholds
- **Modular calculation functions** for different tax scenarios
- **Comprehensive tax logic** including VAT, National Insurance, Income Tax
- **Business expense tracking** and deduction calculations
- **Employment vs self-employment** comparison tools

# External Dependencies

## Core Framework Dependencies
- **@neondatabase/serverless** - Neon PostgreSQL database driver
- **drizzle-orm** and **drizzle-kit** - Type-safe database ORM and migration tools
- **@tanstack/react-query** - Server state management and caching
- **react-hook-form** with **@hookform/resolvers** - Form state management
- **zod** and **drizzle-zod** - Runtime type validation and schema generation

## UI and Styling
- **@radix-ui/* components** - Accessible, unstyled UI primitives
- **tailwindcss** - Utility-first CSS framework
- **class-variance-authority** and **clsx** - Dynamic className generation
- **lucide-react** - Icon library for UI elements

## Development Tools
- **vite** - Fast build tool and development server
- **tsx** - TypeScript execution for Node.js
- **esbuild** - Fast JavaScript bundler for production builds
- **@replit/vite-plugin-*** - Replit-specific development plugins

## Database and Session Management
- **connect-pg-simple** - PostgreSQL session store for Express
- **PostgreSQL** database (configured via DATABASE_URL environment variable)

## Utility Libraries
- **date-fns** - Date manipulation and formatting
- **embla-carousel-react** - Carousel/slider components
- **cmdk** - Command palette interface
- **nanoid** - Unique ID generation