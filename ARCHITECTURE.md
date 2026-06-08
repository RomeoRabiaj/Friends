# Friends Platform — System Architecture Document

## 1. Overview

**Friends** is a unified "Operating System for Business & Community" — an AI-powered ecosystem that combines professional networking, project management, a services marketplace, and CRM into a single platform. This document describes the system architecture for the backend API.

### Core Capabilities
- **Professional Networking** — User profiles, connections, feeds, communities
- **Services Marketplace** — Listings, contracts, escrow payments, reviews
- **Course Platform** — Course creation, enrollment, progress tracking, certificates
- **CRM** — Contact management, pipelines, deals, tasks, analytics
- **AI Copilot** — Smart matching, content generation, insights, recommendations
- **Real-time Messaging** — Direct messages, group chats, notifications
- **Events & Communities** — Paid memberships, event ticketing, discussion forums

---

## 2. Technology Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Runtime** | Node.js 24 | Server-side JavaScript runtime |
| **Framework** | NestJS 11 | Modular, opinionated Node.js framework |
| **Language** | TypeScript 5 | Type safety, maintainability |
| **Database** | PostgreSQL (Neon) | Relational data persistence |
| **ORM** | Prisma 6 | Type-safe database access, migrations |
| **Auth** | JWT + Passport | Authentication & authorization |
| **API** | REST (Swagger) | RESTful API with OpenAPI docs |
| **Real-time** | WebSockets (Socket.io) | Live messaging, notifications |
| **Payments** | Stripe | Payment processing, subscriptions |
| **AI** | OpenAI / LangChain | AI Copilot features |
| **Validation** | class-validator + class-transformer | DTO validation |
| **Config** | @nestjs/config | Environment configuration |

---

## 3. Architecture Principles

### 3.1 Modular Monolith
The system follows a **modular monolith** architecture where each business domain is a separate NestJS module. This allows for clear separation of concerns while maintaining a single deployable unit. Future extraction to microservices is supported by the clean module boundaries.

### 3.2 Multi-Tenancy
All entities are tenant-aware using **shared-schema multi-tenancy** with a `tenantId` column on every tenant-scoped table. The tenant context is resolved from the authenticated user's JWT or subdomain.

### 3.3 API Design
- RESTful API with consistent naming conventions
- Versioned endpoints (`/api/v1/...`)
- Pagination using cursor-based pagination for feeds, offset-based for admin views
- Comprehensive error responses with standardized format
- Swagger/OpenAPI documentation

### 3.4 Security
- JWT-based authentication with refresh tokens
- Role-based access control (User, Admin, SuperAdmin)
- Tenant isolation enforced at the service layer
- Input validation at every endpoint
- Rate limiting on public endpoints

---

## 4. Database Schema Design

### 4.1 Entity Relationship Overview

```
Tenants ──┬── Users ──┬── Connections
           │            ├── Posts/Feed
           │            ├── Communities
           │            ├── Messages
           │            ├── Marketplace Listings
           │            ├── Enrollments (Courses)
           │            ├── CRM Contacts/Deals
           │            └── Notifications
           │
           ├── Marketplace ─┬── Service Listings
           │                  ├── Contracts
           │                  └── Reviews
           │
           ├── Courses ──────┬── Course Modules
           │                   ├── Lessons
           │                   ├── Enrollments
           │                   └── Progress
           │
           └── CRM ──────────┬── Contacts
                              ├── Pipelines
                              ├── Deals
                              └── Tasks
```

### 4.2 Multi-Tenancy Strategy
- **Strategy**: Shared table with `tenantId` discriminator
- **Isolation**: All queries filter by `tenantId` from the authenticated context
- **Migration**: `tenantId` is a required field with foreign key to `Tenant`

### 4.3 Key Design Decisions

| Decision | Rationale |
|----------|-----------|
| UUIDs for all PKs | Distributed-safe, no sequential guessing |
| Soft deletes | Data recovery, audit trails |
| Composite timestamps | `createdAt`, `updatedAt`, `deletedAt` on all tables |
| JSON fields for flexible data | User preferences, listing metadata |
| Enum-based status tracking | State machines for contracts, deals, orders |

---

## 5. Module Architecture

```
src/
├── main.ts                    # Application entry point
├── app.module.ts              # Root module
├── app.controller.ts          # Health check
│
├── config/                    # Environment configuration
│   └── config.module.ts
│
├── prisma/                    # Database service
│   ├── prisma.module.ts
│   └── prisma.service.ts
│
├── common/                    # Shared infrastructure
│   ├── decorators/            # @CurrentUser, @Roles, @Public
│   ├── guards/                # JwtAuthGuard, RolesGuard, TenantGuard
│   ├── filters/               # Global exception filter
│   ├── interceptors/          # Logging, transformation interceptors
│   └── pipes/                 # Validation pipe
│
├── auth/                      # Authentication & authorization
│   ├── auth.module.ts
│   ├── auth.controller.ts
│   ├── auth.service.ts
│   ├── strategies/            # JWT strategy, OAuth strategies
│   └── dto/                   # LoginDTO, RegisterDTO, etc.
│
├── users/                     # User profiles & management
│   ├── users.module.ts
│   ├── users.controller.ts
│   ├── users.service.ts
│   └── dto/
│
├── tenants/                   # Multi-tenant organization management
│   ├── tenants.module.ts
│   ├── tenants.controller.ts
│   ├── tenants.service.ts
│   └── dto/
│
├── connections/               # Professional networking
│   ├── connections.module.ts
│   ├── connections.controller.ts
│   ├── connections.service.ts
│   └── dto/
│
├── communities/               # Groups & communities
│   ├── communities.module.ts
│   ├── communities.controller.ts
│   ├── communities.service.ts
│   └── dto/
│
├── marketplace/               # Services marketplace
│   ├── marketplace.module.ts
│   ├── marketplace.controller.ts
│   ├── marketplace.service.ts
│   └── dto/
│
├── courses/                   # Course platform
│   ├── courses.module.ts
│   ├── courses.controller.ts
│   ├── courses.service.ts
│   └── dto/
│
├── crm/                       # CRM functionality
│   ├── crm.module.ts
│   ├── crm.controller.ts
│   ├── crm.service.ts
│   └── dto/
│
├── payments/                  # Payment processing (Stripe)
│   ├── payments.module.ts
│   ├── payments.controller.ts
│   ├── payments.service.ts
│   └── dto/
│
├── messaging/                 # Real-time & async messaging
│   ├── messaging.module.ts
│   ├── messaging.controller.ts
│   ├── messaging.service.ts
│   ├── gateways/              # WebSocket gateways
│   └── dto/
│
├── notifications/             # Push & in-app notifications
│   ├── notifications.module.ts
│   ├── notifications.controller.ts
│   ├── notifications.service.ts
│   └── dto/
│
├── events/                    # Events & ticketing
│   ├── events.module.ts
│   ├── events.controller.ts
│   ├── events.service.ts
│   └── dto/
│
├── skills/                    # User skills & endorsements
│   ├── skills.module.ts
│   ├── skills.controller.ts
│   ├── skills.service.ts
│   └── dto/
│
├── files/                     # File uploads & management
│   ├── files.module.ts
│   ├── files.controller.ts
│   ├── files.service.ts
│   └── dto/
│
└── ai/                        # AI Copilot
    ├── ai.module.ts
    ├── ai.controller.ts
    ├── ai.service.ts
    └── dto/
```

---

## 6. API Routes

### 6.1 Authentication
| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/v1/auth/register` | Register new user |
| POST | `/api/v1/auth/login` | Login, returns JWT |
| POST | `/api/v1/auth/refresh` | Refresh access token |
| POST | `/api/v1/auth/logout` | Invalidate refresh token |
| GET | `/api/v1/auth/me` | Get current user |

### 6.2 Users
| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/v1/users/:id` | Get user profile |
| PATCH | `/api/v1/users/:id` | Update profile |
| GET | `/api/v1/users/:id/skills` | Get user skills |
| GET | `/api/v1/users/search` | Search users |

### 6.3 Connections
| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/v1/connections/request` | Send connection request |
| PATCH | `/api/v1/connections/:id` | Accept/reject connection |
| GET | `/api/v1/connections` | List connections |
| DELETE | `/api/v1/connections/:id` | Remove connection |

### 6.4 Marketplace
| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/v1/marketplace/listings` | List service listings |
| POST | `/api/v1/marketplace/listings` | Create listing |
| GET | `/api/v1/marketplace/listings/:id` | Get listing details |
| POST | `/api/v1/marketplace/contracts` | Create contract |
| GET | `/api/v1/marketplace/contracts` | List contracts |

### 6.5 Courses
| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/v1/courses` | List courses |
| POST | `/api/v1/courses` | Create course |
| GET | `/api/v1/courses/:id` | Get course with modules |
| POST | `/api/v1/courses/:id/enroll` | Enroll in course |
| PATCH | `/api/v1/courses/progress/:id` | Update lesson progress |

### 6.6 CRM
| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/v1/crm/contacts` | List CRM contacts |
| POST | `/api/v1/crm/contacts` | Create contact |
| GET | `/api/v1/crm/pipelines` | List sales pipelines |
| POST | `/api/v1/crm/deals` | Create deal |
| PATCH | `/api/v1/crm/deals/:id` | Update deal stage |

### 6.7 Messaging
| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/v1/messaging/conversations` | List conversations |
| POST | `/api/v1/messaging/conversations` | Create conversation |
| GET | `/api/v1/messaging/conversations/:id/messages` | Get messages |
| WS | `/ws` | WebSocket for real-time messaging |

### 6.8 Payments
| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/v1/payments/create-intent` | Create payment intent |
| POST | `/api/v1/payments/webhook` | Stripe webhook |
| GET | `/api/v1/payments/plans` | List subscription plans |
| POST | `/api/v1/payments/subscribe` | Subscribe to plan |

### 6.9 AI Copilot
| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/v1/ai/generate-content` | AI content generation |
| POST | `/api/v1/ai/match-talent` | Match talent with opportunities |
| POST | `/api/v1/ai/recommendations` | Get recommendations |
| POST | `/api/v1/ai/insights` | Business insights |

---

## 7. Data Flow Patterns

### 7.1 Authentication Flow
```
Client → POST /auth/login → AuthService → Prisma → DB
    ↓
Returns { accessToken, refreshToken, user }
    ↓
Subsequent requests carry Authorization: Bearer <token>
    ↓
JwtAuthGuard validates → attaches user to request
```

### 7.2 Multi-Tenant Request Flow
```
Request → TenantGuard (extracts tenant from JWT/user)
    ↓
TenantContextService.set(tenantId)
    ↓
Service Layer → all queries automatically filter by tenantId
    ↓
Response ← Interceptor strips tenant context
```

### 7.3 Real-time Messaging Flow
```
Client connects via WebSocket → Gateway authenticates via JWT
    ↓
Client sends message → Gateway → MessagingService
    ↓
Message persisted to DB via Prisma
    ↓
Gateway emits to recipient(s) via WebSocket
    ↓
Notification created for offline users
```

---

## 8. Security Considerations

### 8.1 Authentication & Authorization
- JWT access tokens (15min expiry)
- Refresh tokens (7 day expiry, stored hashed in DB)
- Passwords hashed with bcrypt (12 rounds)
- Role-based guards: `@Roles('admin', 'superadmin')`

### 8.2 Tenant Isolation
- Every tenant-scoped query includes `WHERE tenantId = ?`
- TenantGuard rejects requests without valid tenant context
- Cross-tenant data access is impossible at the service layer

### 8.3 Input Validation
- All DTOs use `class-validator` decorators
- Global ValidationPipe with whitelist mode
- Sanitization of user-generated content

---

## 9. Performance & Scaling

### 9.1 Database Optimization
- Indexed columns: foreign keys, status fields, timestamps
- Composite indexes for frequent query patterns
- JSONB fields for flexible metadata (PostgreSQL)
- Connection pooling with Prisma

### 9.2 Caching Strategy
- Redis for session store (future)
- Response caching for public listings and course catalog
- Feed materialization for timeline performance

### 9.3 Real-time Scaling
- WebSocket adapter for horizontal scaling (Redis)
- Message queue for async notification delivery

---

## 10. Development & Deployment

### Environment Setup
```
# Development
DATABASE_URL=postgresql://...
JWT_SECRET=...
STRIPE_SECRET_KEY=...
OPENAI_API_KEY=...

# Run
npm run start:dev
```

### Scripts
| Command | Description |
|---------|-------------|
| `npm run start:dev` | Start with hot-reload |
| `npm run build` | Compile TypeScript |
| `npm run start:prod` | Start production server |
| `npx prisma migrate dev` | Run database migrations |
| `npx prisma studio` | Open Prisma Studio |

---

## 11. Future Considerations

### Potential Microservices Extraction
- **Messaging Service** — High-throughput real-time communication
- **AI Service** — GPU-optimized inference workloads
- **Payments Service** — PCI-compliant isolated service

### Planned Features
- Mobile app API support
- GraphQL federation gateway
- Event sourcing for audit trails
- Analytics pipeline (ClickHouse)