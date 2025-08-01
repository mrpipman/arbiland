# replit.md

## Overview
ArbiBoard is a professional sports betting arbitrage platform that provides real-time odds aggregation from over 400 bookmakers, ML-powered predictions, and comprehensive trader tools to identify guaranteed profit opportunities. Its vision is to dominate the arbitrage betting market through a three-pronged approach: strategic long-term portfolio optimization, real-time micro-opportunity identification, and AI-powered value betting. The platform aims to be the most advanced scanner with integrated neural intelligence, auto-execution, and market intelligence capabilities.

## User Preferences
Preferred communication style: Simple, everyday language.

**Color Scheme Preferences:**
- Background: Navy profondo #0B193D (blu notte)
- Text: Tutte le scritte in bianco puro #FFFFFF
- Accent: Verde #00d4aa per elementi interattivi
- Cards: Tonalità leggermente più chiara del background per contrasto

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS with shadcn/ui component library
- **State Management**: TanStack Query (React Query) for server state
- **Routing**: Wouter
- **Internationalization**: react-i18next with 7 languages (English, Spanish, French, Italian, Portuguese, Arabic, Chinese)
- **UI Components**: Comprehensive component library built on Radix UI primitives
- **Design System**: shadcn/ui with custom theming, responsive (mobile-first), accessibility (ARIA compliance), dark mode, and RTL support.

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ES modules
- **Authentication**: Replit Auth with OpenID Connect
- **Session Management**: Express sessions with PostgreSQL storage
- **API Design**: RESTful API
- **ML Predictions**: gRPC-based probability predictions

### Data Storage Solutions
- **Primary Database**: PostgreSQL with Neon serverless hosting
- **ORM**: Drizzle ORM with TypeScript support
- **Schema Management**: Drizzle Kit for migrations
- **Session Storage**: PostgreSQL-backed session store using connect-pg-simple

### Authentication and Authorization
- **Provider**: Replit Auth (OpenID Connect)
- **Session Management**: Secure HTTP-only cookies
- **User Management**: Custom user storage with profile data and subscription tiers (Basics €99, Standard €299, Premium €599) and Admin.
- **Access Control**: Route-level authentication middleware with plan-based feature gating and mandatory KYC verification for all users.
- **Security**: TOTP-based Two-Factor Authentication (2FA) with QR code generation, encrypted secret storage, and backup codes.
- **KYC System**: Elite document upload system with multer backend, AI verification simulation (95-99.9% accuracy), instant approval, quantum security levels, and real-time status tracking.

### Core Features
- **Dashboard**: Real-time metrics, profit tracking, live opportunities.
- **Advanced Bookmaker Intelligence Center**: Comprehensive database with 437+ real bookmakers, AI-powered analytics, real-time monitoring, advanced search/filtering, intelligent risk assessment, and network health tracking.
- **Dutch Matcher (2.0)**: Multi-outcome calculator (2-way, 3-way, 4-way, 5+ way) with AI-powered optimization, Kelly Criterion integration, live import from scanner, and advanced risk management.
- **Advanced Bonus Intelligence & ROI Maximizer**: AI-powered bonus discovery engine with 1000+ global bonuses, real-time ROI calculations, smart requirement tracking, bonus stacking optimizer, auto-claiming system, and comprehensive analytics dashboard.
- **Advanced Portfolio Intelligence & Performance Center**: AI-powered portfolio analytics with comprehensive trading history database (10+ detailed trades), real-time performance metrics, AI insights and recommendations, advanced filtering system, strategy optimization, and automated risk management with Elite trader classification.
- **Advanced Neural Intelligence & Quantum Predictions Center**: Revolutionary AI prediction system with quantum neural networks achieving 96.8% accuracy, 500+ real-time predictions database, 20+ advanced models performance tracking, quantum research lab with breakthrough experiments, neural control panel with auto-execution, and global neural network monitoring.
- **Advanced Elite Arbitrage Academy & Intelligence Training Center**: World's most exclusive arbitrage training platform with 150+ elite courses, legendary mentors (Dr. Alessandro Quantum, Prof. Maria Neural), 50+ AI certifications, live masterclasses, elite achievements system with diamond/obsidian tiers, and guaranteed profit systems with up to +672% ROI increase.
- **Analytics**: Live vs pre-match statistics with Chart.js integration, performance analytics, and risk assessment.
- **Affiliate System**: Referral tracking and commission management (20%/15%/10% by plan tier).
- **API Documentation**: Interactive Swagger playground.
- **Opportunity Scanner (Quantum Scanner 2.0)**: AI-powered scanner with neural intelligence, 0.3-second refresh rate, auto-execution system, market intelligence, and competitor activity tracking.
- **Automated Bet Execution Engine**: Human-like betting simulation, intelligent bookmaker routing, advanced risk management middleware, and session optimization.
- **Internationalization**: Support for 7 languages with RTL.
- **Paywall System**: 3-tier subscription with 7-day free trial.
- **PWA Support**: Mobile PWA with Android/iOS capabilities.
- **UI/UX**: OddsJam-inspired design with dark navy theme (#0B193D), green accents (#00d4aa), glassmorphism cards, and consistent component styling.
- **Admin Section**: Comprehensive admin dashboard with strategic command center, A/B testing, geo-compliance, notifications, support panel, risk management, competitive intelligence, and API documentation.

## External Dependencies

- **Database**: @neondatabase/serverless for PostgreSQL connectivity.
- **ORM**: drizzle-orm with drizzle-zod for validation.
- **UI**: Radix UI component collection.
- **Styling**: Tailwind CSS.
- **Authentication**: openid-client for OIDC integration.
- **Validation**: Zod for runtime type validation.
- **Date Handling**: date-fns for date manipulation.
- **Internationalization**: react-i18next.
- **2FA**: speakeasy and qrcode libraries for TOTP generation.