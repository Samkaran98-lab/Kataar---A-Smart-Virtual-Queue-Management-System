# AGENTS.md: Kataar Multi-Store

## Product
Kataar is a general-purpose virtual queue platform. Store owners add their stores, and customers join a store's queue online. It works for any business: salons, restaurants, banks, repair shops, government offices, college counters, retail stores and clinics. No screen or table may assume a medical use.

Tagline: "Skip the line. Own your time."

## Stack
Java 17, Spring Boot, Spring Security, Spring Data JPA, MySQL, Thymeleaf, Bootstrap 5, plain JavaScript. Follow the colours and fonts in the main frontend AGENTS.md.

## Roles
| Role | Can do |
|---|---|
| Owner | Add and edit own stores, services and counters; run the queue; view reports |
| Staff | Call next, skip, complete for their assigned store |
| Customer | Search stores, join a queue, track or cancel a token |
| Admin | Approve or block stores |

## Database
| Table | Fields |
|---|---|
| users | id, name, email, password_hash, role |
| stores | id, owner_id, name, category, address, city, open_time, close_time, status |
| services | id, store_id, name, default_minutes |
| counters | id, store_id, name, active |
| store_staff | store_id, user_id |
| tokens | id, store_id, service_id, user_id, number, priority, status, created_at, called_at, completed_at |

`category` is free to extend (Salon, Restaurant, Bank, Retail, Other, and so on).

## Queue time estimate
- Record `created_at`, `called_at` and `completed_at` on every token.
- Actual service time = `completed_at` - `called_at`.
- Average = mean of the last 20 completed tokens for that store and service.
- With fewer than 5 records, use `default_minutes` set by the owner.
- Estimate = people ahead x average / active counters (minimum 1).
- Actual wait = `called_at` - `created_at`; use it in reports.

## Screens
- Owner: register, my stores, add/edit store, services and counters, live queue panel, reports
- Customer: store list with search by city and category, store page showing current wait, my token
- Admin: store approval list

## Rules
- Token numbers restart daily for each store.
- Every query for owner or staff data must check store ownership or assignment on the server.
- A customer can hold one active token per service per store.
- Booking is allowed only for approved stores during opening hours.
- Token status: WAITING, CALLED, COMPLETED, SKIPPED, CANCELLED.
- Generate token numbers inside a transaction with locking, so none repeat.

## Build order
1. Login and roles
2. Owner: add store and services
3. Customer: find store and book token
4. Queue panel and time recording
5. Estimates, reports, admin approval

## Team
- Member 1: login, roles, store management
- Member 2: store search, tokens, estimates
- Member 3: queue panel, live display, reports, admin

## Agent instructions
Work on one feature at a time, ask before adding libraries, test each feature and list changed files.