# AI Storyboard Studio

## Overview

DreamMachine is an AI-powered storyboard generation application that transforms scripts into visual stories. The platform provides users with tools to create, preview, and export professional storyboards using artificial intelligence to generate frames from script descriptions. The application features multiple visual style templates, animation preview capabilities, and comprehensive export options for various formats.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**React Single Page Application**: Built with React 18 and TypeScript, utilizing modern hooks and functional components for state management and UI rendering.

**UI Component System**: Implements Radix UI primitives with shadcn/ui styling system, providing a comprehensive set of accessible and customizable components including dialogs, dropdowns, carousels, and form controls.

**Styling Framework**: Uses Tailwind CSS with custom CSS variables for theming, supporting both light and dark modes with a purple/orange color scheme. Custom glass morphism effects and hover animations enhance the visual experience.

**State Management**: Employs TanStack Query (React Query) for server state management and caching, with local React state for UI interactions. Form handling is managed through React Hook Form with Zod validation.

**Routing**: Implements client-side routing using Wouter, a lightweight alternative to React Router, with current routes for dashboard and 404 pages.

### Backend Architecture

**Express.js Server**: Node.js server using Express with TypeScript, providing RESTful API endpoints with comprehensive request/response logging and error handling middleware.

**Storage Layer**: Implements an interface-based storage pattern with both in-memory and database implementations. The current MemStorage class provides CRUD operations for users, with plans for database integration.

**Session Management**: Configured for session-based authentication using connect-pg-simple for PostgreSQL session storage, though authentication routes are not yet implemented.

**Development Environment**: Vite integration for hot module replacement during development, with separate build processes for client and server code.

### Data Storage Solutions

**Database Schema**: Drizzle ORM with PostgreSQL as the target database, defining user entities with UUID primary keys, unique usernames, and password fields.

**Schema Validation**: Zod schemas for runtime type validation, ensuring data integrity between client and server communications.

**Migration System**: Drizzle Kit configuration for database migrations and schema management, with migrations stored in dedicated directory.

### Authentication and Authorization

**Session-Based Auth**: Infrastructure prepared for cookie-based sessions with PostgreSQL storage, though authentication logic is not yet implemented.

**User Management**: Basic user CRUD operations defined in storage interface, ready for integration with authentication flows.

### External Dependencies

**Neon Database**: PostgreSQL database hosting service integration via @neondatabase/serverless package for serverless database connections.

**AI Integration**: Architecture prepared for AI service integration to generate storyboard frames from script descriptions, though specific AI service endpoints are not yet configured.

**File Upload Processing**: Infrastructure for handling script uploads and processing, with drag-and-drop interface components ready for integration.

**Image Generation**: Framework established for AI-powered image generation based on script content and selected visual style templates.

**Export Services**: Components prepared for multiple export formats including PDF storyboards, GIF animations, and various video formats.

**Font Integration**: Google Fonts integration with Manrope and Satoshi typography for enhanced visual design.

**Development Tools**: Replit-specific plugins for cartographer and runtime error overlay during development, plus TypeScript checking and ESLint configuration.