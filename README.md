<p align="center">
  <a href="https://game-store.runasp.net/">
    <img src="docs/assets/banner.webp" alt="GameStore storefront: home hero, game library and game details pages" width="100%">
  </a>
</p>

<p align="center">
  <a href="https://github.com/ZyadKhaled-ZK/Game-Store-System/actions/workflows/ci.yml">
    <img src="https://github.com/ZyadKhaled-ZK/Game-Store-System/actions/workflows/ci.yml/badge.svg?branch=main" alt="CI status">
  </a>
  <a href="https://game-store.runasp.net/">
    <img src="https://img.shields.io/badge/live%20demo-game--store.runasp.net-d91f47?style=flat-square&logo=googlechrome&logoColor=white" alt="Live demo">
  </a>
  <img src="https://img.shields.io/badge/.NET-8.0-512bd4?style=flat-square&logo=dotnet&logoColor=white" alt=".NET 8">
  <img src="https://img.shields.io/badge/EF%20Core-9.0-512bd4?style=flat-square" alt="EF Core 9">
  <img src="https://img.shields.io/badge/tests-487%20passing-1f8a5b?style=flat-square&logo=xunit&logoColor=white" alt="487 tests">
  <img src="https://img.shields.io/badge/Docker-compose-2496ed?style=flat-square&logo=docker&logoColor=white" alt="Docker Compose">
</p>

<p align="center">
  <b>Storefront, Stripe checkout, real-time social and three role-based portals - one codebase.</b><br>
  <sub>ASP.NET Core 8 MVC &middot; EF Core 9 &middot; SQL Server &middot; Redis &middot; Stripe &middot; SignalR &middot; xUnit</sub>
</p>

<p align="center">
  <a href="#highlights">Highlights</a> &nbsp;·&nbsp;
  <a href="#screenshots">Screenshots</a> &nbsp;·&nbsp;
  <a href="#live-demo">Live demo</a> &nbsp;·&nbsp;
  <a href="#features">Features</a> &nbsp;·&nbsp;
  <a href="#architecture">Architecture</a> &nbsp;·&nbsp;
  <a href="#roles--security">Security</a> &nbsp;·&nbsp;
  <a href="#quick-start">Quick start</a> &nbsp;·&nbsp;
  <a href="#testing--ci">Testing</a> &nbsp;·&nbsp;
  <a href="#routes--endpoints">Routes</a> &nbsp;·&nbsp;
  <a href="#roadmap">Roadmap</a>
</p>

---

## Highlights

**GameStore** is a full-stack digital game store where customers buy and download games, independent developers publish and sell them, and administrators run the whole catalog from one dashboard. It is a four-project .NET solution - three layers plus an xUnit test project - with a custom **Afterglow** storefront theme and **487 xUnit tests** wired into GitHub Actions. Project planning, SRS, analysis, testing reports and the final presentation live in [`docs/deliverables/`](docs/deliverables).

| | |
|:--|:--|
| **Storefront** | Responsive catalog with featured carousel, category pills, debounced search, sorting, pagination, wishlist and game detail modals |
| **Commerce** | Cart, Stripe Checkout (hosted redirect), signature-verified webhook, order history, library downloads, store-credit refunds |
| **Real-time** | SignalR hub for live notifications, unread badges, friend requests and a chat drawer |
| **Three portals** | Customer storefront, Developer area (5 controllers) and Admin area (11 controllers) behind role-based authorization |
| **Data layer** | EF Core 9 with SQL Server (23 entities, 20 migrations, repository + unit of work) plus JSON stores for refunds, credit, requirements and versions |
| **Ops & quality** | Docker Compose stack (SQL Server 2022 + Redis 7 + app), health check at `/health`, rate limiting, CI with real SQL Server and Redis services |

---

## Screenshots

> Real pages from the **Afterglow** theme, captured from the app's Razor markup and `wwwroot/css/storefront.css` with the live demo catalog. Click any image to open it full size.

| Storefront hero | Library grid |
|:---:|:---:|
| [![Storefront home with the featured hero carousel](docs/screenshots/home-hero.webp)](docs/screenshots/home-hero.webp) | [![Library grid with categories, search, sort and pagination](docs/screenshots/home-library.webp)](docs/screenshots/home-library.webp) |
| Featured carousel, gold "coming soon" badge and the redesigned hero actions | Category pills, live search, sort control, game cards and pagination |

| Game details & trailer | Signed-in navigation |
|:---:|:---:|
| [![Game details modal with trailer embed and wishlist actions](docs/screenshots/game-details.webp)](docs/screenshots/game-details.webp) | [![Signed-in navigation with role badge, cart count and More menu](docs/screenshots/signed-in-nav.webp)](docs/screenshots/signed-in-nav.webp) |
| Modal with cover art, metadata, embedded trailer and wishlist/download actions | Admin role badge, cart counter, notifications and the expandable "More" menu |

| Sign in | Create account | Support center |
|:---:|:---:|:---:|
| [![Login page](docs/screenshots/login.webp)](docs/screenshots/login.webp) | [![Registration page](docs/screenshots/register.webp)](docs/screenshots/register.webp) | [![Support ticket form](docs/screenshots/support.webp)](docs/screenshots/support.webp) |
| Clean credentials form with Google sign-in | Username, email and password with inline guidance | Guest-accessible support ticket form |

---

## Live demo

**Try it live at [game-store.runasp.net](https://game-store.runasp.net/)** (hosted on MonsterASP.NET with SQL Server).

<details>
<summary><b>Demo accounts (seeded on startup)</b></summary>

| Role | Username | Email | Password |
|:--|:--|:--|:--|
| Admin | `Admin` | `admin@gamestore.com` | `Admin@1234` |
| Developer | `Developer` | `dev@gamestore.com` | `Dev@1234` |

`SeedService` creates these accounts at startup when no user with that role exists. They exist so the three portals can be explored without signing up. **Change or remove them before using this project in production.**

</details>

> [!NOTE]
> The live site may still serve an older visual build until the next publish. The screenshots above show the storefront in this repository.

---

## Features

### Storefront
- **Hero carousel** - featured and pre-release games with cover art, category tags, price, rating, wishlist and a details modal.
- **Catalog browsing** - category filter pills, debounced search (150 ms), sorting, pagination and AJAX navigation via `/Home/GetGameGrid`.
- **Game modal** - description, screenshots, system requirements, versions, YouTube trailer embedded through `youtube-nocookie.com`, reviews and ratings.
- **Wishlist** - toggle from any card or the game modal, add straight to the cart.
- **Responsive layout** - mobile navigation sheet, adaptive grid and reduced-motion support.

### Checkout, library & refunds
- **Cart** - add, remove, live item counter (`/Cart/GetCount`) and quantity summary.
- **Stripe Checkout** - hosted payment session with success/cancel pages.
- **Stripe webhook** - `POST /stripe/webhook` verifies the Stripe signature, marks orders as paid and grants library ownership.
- **Library** - owned games with download and preview-download endpoints; downloads are gated by ownership checks.
- **Orders & refunds** - order history with details; customers can request a refund within 14 days of purchase, and admins approve or reject it. Approved refunds add store credit, mark the order refunded and remove the game from the library.
- **Store credit** - a per-user credit ledger; approved refunds are applied automatically at the next checkout.

### Social & real-time
- **Friends** - search, friend requests, accept/reject, remove and weighted suggestions (mutual games ×10, mutual friends ×7, wishlist items ×5, same developer ×4, same category ×3).
- **Chat** - 1-to-1 conversations with message history and unread counts.
- **Posts** - short community posts with a 30-second cooldown between posts.
- **Notifications** - persisted notifications and live updates through `/hub/notifications`; bell dropdown, unread badge, mark-as-read and mark-all-read.

### Developer portal (`/Developer`)
- Apply to become a developer with a short bio, link and CV upload (`/BecomeDeveloper`); admins approve or reject applications.
- Publish and manage games: metadata, cover art, screenshots, system requirements, versions and downloadable files (100 MB upload limit).
- Dashboard with per-game downloads, ratings, gross revenue and net revenue after commission.
- Discount sales - submit a sale request (new price and date window) for admin approval.
- Reviews list and profile editor.

### Admin console (`/Admin`)
- **Dashboard** - users, orders, revenue, top games and monthly charts.
- **Catalog** - games, categories, developers and developer applications.
- **Orders & sales** - inspect orders, approve or reject discount sale requests, and approve or reject refunds.
- **Community** - moderate reviews and answer support tickets (Open → InProgress → Resolved → Closed).
- **Users** - view accounts and change roles.

### Feature matrix

| Capability | Customer | Developer | Admin |
|:--|:--:|:--:|:--:|
| Browse, search and wishlist | ✅ | ✅ | ✅ |
| Cart, checkout and library downloads | ✅ | ✅ | ✅ |
| Reviews, friends, chat and posts | ✅ | ✅ | ✅ |
| Submit support tickets | ✅ | ✅ | ✅ |
| Request refunds | ✅ | — | ✅ |
| Publish and version games | — | ✅ | ✅ |
| Revenue and commission dashboard | — | ✅ | ✅ |
| Manage users, categories and catalog | — | — | ✅ |
| Approve developers, refunds and sales | — | — | ✅ |
| Answer support tickets | — | — | ✅ |

---

## Architecture

```mermaid
flowchart TB
    UI["Browser - Razor views, storefront.js, Bootstrap Icons"]

    subgraph PL["GameStore.PL - ASP.NET Core 8 MVC"]
        MW["Middleware - compression, security headers, rate limiting, session, cookie auth"]
        CTRL["17 root controllers + Admin area (11) + Developer area (5)"]
        PLSVC["Refund, credit, requirements and version services"]
        JSON[("JsonFileStore - wwwroot/data")]
        HUB["SignalR NotificationHub - /hub/notifications"]
        UPL["Static files + wwwroot/uploads"]
    end

    subgraph BLL["GameStore.BLL - domain services"]
        SVC["20 service contracts - orders, library, friends, chat, sales, reviews"]
        MAP["AutoMapper profiles"]
    end

    subgraph DAL["GameStore.DAL - data access"]
        REPO["IRepository + UnitOfWork"]
        EF["EF Core 9 DbContext - 23 entities, 20 migrations"]
    end

    DB[("SQL Server")]
    REDIS[("Redis - session and cache store")]
    STRIPE["Stripe - Checkout + webhook"]
    MAIL["Mailjet - verification and reset email"]
    GOOGLE["Google OAuth"]
    CDN["External cover art / trailers"]

    UI -->|HTTPS| MW --> CTRL
    CTRL --> SVC
    CTRL --> PLSVC --> JSON
    CTRL --> UPL
    CTRL --> HUB
    HUB -.->|WebSocket / SSE| UI
    SVC --> MAP
    SVC --> REPO --> EF --> DB
    PL -.-> REDIS
    CTRL --> STRIPE
    CTRL --> MAIL
    CTRL --> GOOGLE
    UI --> CDN
```

<details>
<summary><b>Solution structure</b></summary>

```text
Game-Store-System/
├── .github/workflows/ci.yml        # restore → build → test → publish on push / PR
├── docker-compose.yml              # SQL Server 2022 + Redis 7 + app on http://localhost:5000
├── docs/
│   ├── assets/banner.webp
│   ├── deliverables/               # project planning, SRS, analysis, testing, presentation
│   └── screenshots/*.webp          # Afterglow theme screenshots used in this README
└── GameStore.PL123/
    ├── GameStore.PL.sln
    ├── Game-Store/                 # GameStore.PL - presentation layer (MVC)
    │   ├── Areas/
    │   │   ├── Admin/              # 11 controllers + views (catalog, orders, users, support…)
    │   │   └── Developer/          # 5 controllers + views (games, sales, reviews, profile)
    │   ├── Controllers/            # 17 root controllers (storefront, cart, auth, social…)
    │   ├── Filters/                # AdminOnlyFilter, DeveloperOnlyFilter
    │   ├── Hubs/                   # NotificationHub + ConnectionTracker
    │   ├── Services/               # Credit, Email, GameVersion, JsonFileStore, Notification, Refund, Requirements, TokenCleanup…
    │   ├── Views/                  # Razor views, layout, partials, shared modals
    │   ├── wwwroot/                # css, js, images, uploads, data (JSON stores), lib
    │   ├── Program.cs              # DI, middleware, auth, rate limits, SignalR, output cache
    │   └── Dockerfile
    ├── GameStore.BLL/              # business logic: Models + 20 service contracts / implementations
    ├── GameStore.DAL/              # EF Core DbContext, 23 entities, 20 migrations, repository + UoW
    └── GameStore.Tests/            # 52 xUnit test files, 487 test cases
```

</details>

<details>
<summary><b>Request pipeline (Program.cs)</b></summary>

1. **Exception guard** - logs unhandled exceptions and redirects to `/Home/Error` outside Development.
2. **Response compression** - Brotli and Gzip.
3. **HTTPS redirection** and **static files** with a one-year immutable cache for `/css`, `/js`, `/lib`, `/images` and favicons.
4. **Security headers** - `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`; removes `Server` and `X-Powered-By`.
5. **Routing & CORS** - same-origin with credentials.
6. **Rate limiter** - `AuthLogin` 10/min, `AuthRegister` 3 per 10 min, `AuthResend` 3 per 15 min, `AuthVerify` 10/min (returns `429`).
7. **Output cache** - 10-minute default TTL plus a `NoCache` policy.
8. **Session** - `.GameStore.Session` cookie with 8-hour idle timeout; Redis-backed when `ConnectionStrings:Redis` is set, in-memory otherwise.
9. **Authentication & authorization** - cookie scheme `.GameStore.Auth` (claims: user id, name, role; 8-hour sliding expiry), Google OAuth, policies `AdminOnly`, `DeveloperOnly`, `CustomerOnly`.
10. **Email verification gate** - signed-in users whose session has `EmailConfirmed=False` are redirected to `/Auth/VerifyEmailNotice` until they verify (auth routes and static assets are allow-listed).
11. **Endpoints** - `/health`, SignalR `/hub/notifications`, area route `{area:exists}/{controller=Dashboard}/{action=Index}/{id?}`, default route `{controller=Home}/{action=Index}/{id?}`.

Also configured at startup: global antiforgery validation, 100 MB upload limit (Kestrel + form options), Stripe and Mailjet clients, `TokenCleanupService` hosted service that removes used or expired email-verification tokens hourly, DataProtection keys persisted in `App_Data/DataProtectionKeys`, migrations applied in Development or when `ApplyMigrations=true`, and `SeedService` always running.

</details>

<details>
<summary><b>Data model (simplified)</b></summary>

```mermaid
erDiagram
    USER ||--o{ ORDER : places
    ORDER ||--|{ ORDER_ITEM : contains
    GAME ||--o{ ORDER_ITEM : sold_as
    USER ||--o{ CART : owns
    CART ||--o{ CART_ITEM : holds
    GAME ||--o{ CART_ITEM : added_as
    USER ||--o{ LIBRARY : owns
    LIBRARY ||--o{ LIBRARY_GAME : holds
    GAME ||--o{ LIBRARY_GAME : owned_as
    USER ||--o{ REVIEW : writes
    GAME ||--o{ REVIEW : receives
    USER ||--o{ WISHLIST_ITEM : saves
    GAME ||--o{ WISHLIST_ITEM : saved_as
    USER ||--o| DEVELOPER : has
    DEVELOPER ||--o{ GAME : publishes
    GAME ||--o{ GAME_CATEGORY : tagged
    CATEGORY ||--o{ GAME_CATEGORY : groups
    DEVELOPER ||--o{ SALE : runs
    GAME ||--o{ SALE : discounted_by
    USER ||--o{ SUPPORT_TICKET : opens
    SUPPORT_TICKET ||--o{ SUPPORT_TICKET_REPLY : contains
    USER ||--o{ POST : writes
```


All 23 EF Core entities live in `GameStore.DAL/Entities`: `User`, `Developer`, `DeveloperApplication`, `Game`, `Category`, `GameCategory`, `Cart`, `CartItem`, `Order`, `OrderItem`, `Library`, `LibraryGame`, `WishlistItem`, `Review`, `Sale`, `SupportTicket`, `SupportTicketReply`, `Post`, `Message`, `Friendship`, `UserNotification`, `EmailVerificationToken` and `PasswordResetToken`.

A few documents live outside SQL Server as JSON files under `wwwroot/data`, read and written through `JsonFileStore` (per-file locking plus a path-traversal guard): refund requests (`refunds/_all.json`), per-user store-credit ledgers (`credits/{userId}.json`), system requirements (`requirements/{gameId}.json`) and game-version metadata/files (`versions/`).

</details>

<details>
<summary><b>Tech stack & key packages</b></summary>

| Layer | Technology | Notes |
|:--|:--|:--|
| Runtime | .NET 8 / ASP.NET Core MVC | `net8.0` web SDK |
| ORM | EF Core 9.0.8 + SQL Server | 20 migrations, design-time tools |
| Data access | Repository + Unit of Work | `EfRepository<T>`, `IRepository<T>`, `IUnitOfWork` |
| JSON stores | `JsonFileStore` (`wwwroot/data`) | Refund requests, store-credit ledgers, system requirements, game-version metadata |
| Mapping | AutoMapper 12.0.1 | View models ↔ entities |
| Auth | Cookie auth + claims + roles, Google OAuth 8.0.10 | BCrypt.Net-Next 4.0.3 with legacy SHA-256 upgrade path |
| Payments | Stripe.net 52.1.0 | Checkout sessions + signed webhook |
| Real-time | SignalR | `/hub/notifications` |
| Cache / session | `Microsoft.Extensions.Caching.StackExchangeRedis` 10.0.9 | Optional Redis; falls back to in-memory `IDistributedCache` |
| Email | Mailjet HTTP API via `HttpClient` | `MailjetEmailService`; the SendGrid 9.29.3 package is still referenced but unused |
| Security | `System.Threading.RateLimiting` 10.0.9, `Microsoft.AspNetCore.DataProtection.Extensions` 10.0.9 | Antiforgery, headers, token cleanup |
| Frontend | Razor, vanilla JS, Bootstrap Icons, Google Fonts | Oxanium, Schibsted Grotesk, DM Mono; custom Afterglow CSS layer |
| Tests | xUnit 2.9.3, Moq 4.20.72, FluentAssertions 6.12.2, EF InMemory | coverlet collector 6.0.4 |
| CI/CD | GitHub Actions | SQL Server 2022 + Redis 7 services, artifact `gamestore-app` |

</details>

---

## Roles & security

Three roles are defined in `GameStore.DAL/Enum/Role.cs`: **CUSTOMER**, **DEVELOPER** and **ADMIN**. Admin and Developer area controllers use `[ServiceFilter(typeof(AdminOnlyFilter))]` and `[ServiceFilter(typeof(DeveloperOnlyFilter))]`, which check the `Role` claim on the auth cookie and fall back to session role data. Named policies (`AdminOnly`, `DeveloperOnly`, `CustomerOnly`) are also registered in `Program.cs` for claim-based authorization.

- **Passwords** - hashed with BCrypt; legacy SHA-256 hashes are upgraded on successful login.
- **Two auth schemes** - cookie auth (`.GameStore.Auth`: name identifier, name and `Role` claims; 8-hour sliding expiry) and session (`.GameStore.Session`, 8-hour idle) holding the user id, role and email-confirmation flag read by customer controllers and area filters.
- **Email verification** - tokens stored in the database, cleaned up by a hosted `TokenCleanupService`; unverified accounts are held at `/Auth/VerifyEmailNotice`.
- **Rate limiting** - fixed-window limits on login, registration, verification and resend endpoints; violations receive `429`.
- **CSRF** - global antiforgery filter; all state-changing forms post antiforgery tokens.
- **Uploads** - 100 MB request cap; game files and images restricted to expected extensions by the upload services; stored under `wwwroot/uploads/{avatars,cvs,games/{gameId}/{images|files}}`.
- **Webhook** - Stripe signature validation against `Stripe:WebhookSecret` before an order is marked paid.
- **Secrets** - `appsettings.json` and `appsettings.Development.json` are gitignored; use environment variables or user secrets. Set `PasswordSalt` explicitly if you have legacy SHA-256 hashes, because `AuthService` falls back to a built-in salt when it is missing.

> [!IMPORTANT]
> The seeded demo accounts (`admin@gamestore.com`, `dev@gamestore.com`) use fixed passwords and are meant for local demos. Change them, rotate API keys and use a strong SQL password before exposing any deployment publicly.

---

## Quick start

**Prerequisites:** [.NET 8 SDK](https://dotnet.microsoft.com/download/dotnet/8.0), SQL Server 2022 / Express / LocalDB (or Docker Desktop), optional Redis 7 and Stripe/Mailjet/Google API keys.

<details open>
<summary><b>Option 1 - Docker Compose (SQL Server + Redis + app)</b></summary>

```bash
git clone https://github.com/ZyadKhaled-ZK/Game-Store-System.git
cd Game-Store-System

# Optional: add Stripe, Mailjet and Google keys to docker-compose.yml for full functionality
docker compose up --build -d
```

- App: **http://localhost:5000** (HTTP inside the container on port 8080; terminate TLS at a reverse proxy when deploying).
- Health check: **http://localhost:5000/health**
- Services: SQL Server 2022 (`1433`), Redis 7 (`6379`), uploads persisted in the `uploads` volume.
- Database: Compose sets `ApplyMigrations=true`, so EF Core migrations run and `SeedService` creates the demo accounts on a fresh database.
- Before sharing any environment: change the placeholder SA password in `docker-compose.yml` and fill in real keys through environment variables or an untracked `.env` file.

</details>

<details>
<summary><b>Option 2 - .NET CLI</b></summary>

```bash
git clone https://github.com/ZyadKhaled-ZK/Game-Store-System.git
cd Game-Store-System/GameStore.PL123

dotnet restore GameStore.PL.sln
dotnet build GameStore.PL.sln -c Debug
dotnet run --project Game-Store/GameStore.PL.csproj
```

Set configuration with user secrets (recommended) or a local `appsettings.Development.json`. `appsettings.json` is gitignored in this repository; use `Game-Store/appsettings.Production.json` as a reference for the expected keys:

```bash
cd Game-Store
dotnet user-secrets set "ConnectionStrings:GameStoreConnection" "Server=localhost;Database=GameStoreDB;Trusted_Connection=True;TrustServerCertificate=True;"
dotnet user-secrets set "Stripe:SecretKey" "sk_test_..."
dotnet user-secrets set "Stripe:PublishableKey" "pk_test_..."
dotnet user-secrets set "Stripe:WebhookSecret" "whsec_..."
dotnet user-secrets set "Mailjet:ApiKey" "..."
dotnet user-secrets set "Mailjet:SecretKey" "..."
dotnet user-secrets set "Mailjet:FromEmail" "you@example.com"
dotnet user-secrets set "Google:ClientId" "..."
dotnet user-secrets set "Google:ClientSecret" "..."
```

In Development, EF Core migrations are applied on startup and the seed accounts are created automatically. To apply migrations manually:

```bash
dotnet tool install --global dotnet-ef --version 9.*
dotnet ef database update --project ../GameStore.DAL --startup-project .
```

</details>

<details>
<summary><b>Option 3 - Visual Studio 2022</b></summary>

1. Open `GameStore.PL123/GameStore.PL.sln`.
2. Set **GameStore.PL** as the startup project.
3. Right-click the project → **Manage User Secrets** and paste the keys shown in Option 2.
4. Press **F5**; the app starts on the selected Kestrel profile (HTTPS or HTTP), applies migrations and seeds the database in Development.

</details>

<details>
<summary><b>Configuration reference</b></summary>

| Key | Required | Purpose |
|:--|:--:|:--|
| `ConnectionStrings:GameStoreConnection` | ✅ | SQL Server connection string |
| `ConnectionStrings:Redis` | — | Enables Redis session/cache; omit to use in-memory |
| `ApplyMigrations` | — | Apply EF migrations on startup outside Development |
| `Stripe:SecretKey` / `Stripe:PublishableKey` | ✅ for payments | Stripe API keys |
| `Stripe:WebhookSecret` | ✅ for payments | Verifies `POST /stripe/webhook` signatures |
| `Mailjet:ApiKey` / `Mailjet:SecretKey` / `Mailjet:FromEmail` / `Mailjet:FromName` | ✅ for email | Verification and password-reset emails |
| `Google:ClientId` / `Google:ClientSecret` | — | Enables "Sign in with Google" |
| `PasswordSalt` | Legacy only | Salt for verifying old SHA-256 hashes; set explicitly if legacy hashes exist |

</details>

---

## Testing & CI

The test project contains **487 test cases across 52 files** covering services, controllers, filters, error handling, integration flows and security helpers.

```bash
dotnet test GameStore.PL123/GameStore.PL.sln -c Release
```

<details>
<summary><b>Largest test suites</b></summary>

| Test file | Cases |
|:--|--:|
| `AuthServiceTests` | 74 |
| `PasswordSecurityTests` | 20 |
| `RefundServiceTests` | 18 |
| `FriendServiceTests` | 17 |
| `SaleServiceTests` | 16 |
| `UserServiceTests` | 16 |
| `CreditServiceTests` | 15 |
| `JsonFileStoreTests` | 15 |
| `InputSanitizationTests` | 15 |
| `DeveloperServiceTests` | 13 |
| `GameServiceTests` | 13 |
| `DevelopersControllerTests` (Admin) | 12 |
| `SupportTicketServiceTests` | 12 |
| 39 more files (controllers, admin area, filters, integration, error handling, remaining services) | 231 |

Tools: **xUnit**, **Moq**, **FluentAssertions**, **EF Core InMemory** and **coverlet**.

</details>

### Continuous integration

`.github/workflows/ci.yml` runs on every push to `main` / `develop` and every pull request to `main`:

1. Spins up **SQL Server 2022** and **Redis 7** service containers on `ubuntu-latest`.
2. Restores and builds the solution in `Release`.
3. Runs the full xUnit suite (EF Core InMemory + Moq; the current tests do not require an external database).
4. Publishes `Game-Store/GameStore.PL.csproj` and uploads the `gamestore-app` artifact.

---

## Routes & endpoints

<details>
<summary><b>Storefront &amp; customer routes</b></summary>

| Route | Purpose |
|:--|:--|
| `/` · `/Home/Index` | Featured carousel, categories and game grid |
| `/Home/GetGameGrid` | AJAX grid partial (search, category, sort, page) |
| `/Home/GetRequirements` · `/Home/GetVersions` | Game modal data |
| `/Cart` · `/Cart/AddToCart` · `/Cart/Remove` · `/Cart/GetCount` | Cart operations |
| `/Cart/Checkout` → `/Cart/Success` / `/Cart/Cancel` | Stripe Checkout flow |
| `/Library` · `/Library/Download` · `/Library/PreviewDownload` | Owned games and downloads |
| `/Orders` · `/Orders/Details` | Order history |
| `/Wishlist` · `/Wishlist/ToggleWishlist` · `/Wishlist/Remove` · `/Wishlist/AddToCart` | Wishlist |
| `/Reviews/AddReview` | Rate and review a game |
| `/Refunds` · `/Refunds/Submit` | Refund requests |
| `/Support` · `/Support/MyTickets` · `/Support/Details` · `/Support/Reply` | Support tickets |
| `/Profile` · `/Profile/Edit` · `/Profile/UpdateEmail` · `/Profile/ChangePassword` · `/Profile/GetAvatarUrl` | Account settings |
| `/Developers` · `/Developers/Details` | Public developer pages |
| `/BecomeDeveloper` | Developer application with CV upload |
| `/Friends` · `/Friends/Requests` · `/Friends/SendRequest` · `/Friends/AcceptRequest` · `/Friends/RejectRequest` · `/Friends/RemoveFriend` · `/Friends/Search` | Friends |
| `/Chat` · `/Chat/GetMessages` · `/Chat/GetUnreadCount` | Live chat |
| `/Posts/Create` · `/Posts/Delete` | Community posts |
| `/Notifications` · `/Notifications/GetUnreadCount` · `/Notifications/GetRecent` · `/Notifications/MarkAsRead` · `/Notifications/MarkAllAsRead` | Notification center |
| `/Auth/Login` · `/Auth/Register` · `/Auth/Logout` · `/Auth/ExternalLogin` · `/Auth/ExternalCallback` · `/Auth/CompleteRegistration` | Authentication |
| `/Auth/VerifyEmail` · `/Auth/VerifyEmailNotice` · `/Auth/ResendVerification` · `/Auth/CheckUsername` | Email verification helpers |
| `/Auth/ForgotPassword` · `/Auth/ResetPassword` | Password recovery |
| `POST /stripe/webhook` | Stripe webhook |
| `/health` | Health probe |

</details>

<details>
<summary><b>Admin area (<code>/Admin/...</code>)</b></summary>

| Route | Purpose |
|:--|:--|
| `/Admin` · `/Admin/Dashboard` | Platform overview |
| `/Admin/Users` | User management |
| `/Admin/Games` · `/Admin/Categories` | Catalog management |
| `/Admin/Developers` · `/Admin/DeveloperApplications` | Developer and application review |
| `/Admin/Orders` · `/Admin/Refunds` · `/Admin/Sales` | Order history, refund approvals and discount sale approvals |
| `/Admin/Reviews` | Review moderation |
| `/Admin/SupportTickets` | Support queue and replies |

</details>

<details>
<summary><b>Developer area (<code>/Developer/...</code>) and real-time endpoints</b></summary>

| Route | Purpose |
|:--|:--|
| `/Developer` · `/Developer/Dashboard` | Developer dashboard: downloads, ratings and revenue |
| `/Developer/Games` | Publish and manage games, versions, files and screenshots |
| `/Developer/Sales` | Submit and track discount sale requests |
| `/Developer/Reviews` | Reviews on your games |
| `/Developer/Profile` | Developer profile |
| `/hub/notifications` | SignalR hub (notifications, unread counts) |

</details>

---

## Roadmap

- [x] Layered solution with repository + unit of work
- [x] Cookie auth, Google OAuth, roles and policies
- [x] Stripe Checkout and signed webhook
- [x] SignalR notifications, chat and friend suggestions
- [x] Developer and admin portals
- [x] 487 xUnit tests and GitHub Actions CI
- [x] Docker Compose stack with SQL Server and Redis
- [x] Afterglow storefront redesign (accessible contrast, keyboard focus, reduced motion)
- [ ] Publish the Afterglow theme to the live site and automate deployment from `main`
- [ ] Move JSON-file-backed refunds, credits, requirements and versions into EF Core
- [ ] Add a license and contributor guide
- [ ] Product recommendations on the storefront
- [ ] Email notification digests and price-drop alerts
- [ ] End-to-end browser tests with Playwright

---

## Author

**Zyad Khaled** - [@ZyadKhaled-ZK](https://github.com/ZyadKhaled-ZK)

If GameStore helps you or you find it interesting, consider leaving a star - it helps the project reach more people.

<p align="center">
  <a href="https://github.com/ZyadKhaled-ZK/Game-Store-System">
    <img src="https://img.shields.io/badge/%E2%AD%90%20Star%20Game--Store--System-18171f?style=for-the-badge&logo=github&logoColor=white" alt="Star Game-Store-System on GitHub">
  </a>
</p>

<sub>No license file has been added yet. If you would like to reuse the code, please open an issue first.</sub>
