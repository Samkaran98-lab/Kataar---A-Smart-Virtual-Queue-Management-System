# Kataar

**Skip the line. Own your time.**

Kataar is a virtual queue management system for clinics, hospitals and service counters. This repository contains the **Phase 1 frontend**: a complete set of responsive, accessible screens built with Spring Boot, Thymeleaf, Bootstrap 5 and plain JavaScript.

Phase 1 is intentionally frontend-only. Screens use clearly marked dummy data, forms do not persist anything, and no queue, database or WebSocket logic is wired up yet.

---

## Tech stack

- Java 17 and Spring Boot 3.3.5
- Thymeleaf templates with reusable fragments
- Bootstrap 5.3.3 for layout and utilities
- Hand-written CSS design system
- Plain JavaScript (no React, Angular or jQuery)
- Lucide icons, Space Grotesk / Inter / JetBrains Mono

---

## Run locally

### Prerequisites

- JDK 17+
- Maven 3.9+

### Start the app

```bash
mvn spring-boot:run
```

Open <http://localhost:8080>.

### Build a runnable jar

```bash
mvn -DskipTests package
java -jar target/kataar-0.0.1-SNAPSHOT.jar
```

The app starts on port `8080` by default.

---

## Screens

| Route | Screen | Purpose |
| --- | --- | --- |
| `/` | Landing page | Product story, features, sample impact stats and testimonials |
| `/login` | Log in | Customer sign-in with demo validation |
| `/register` | Create account | Customer registration with password strength and match checks |
| `/dashboard` | Customer dashboard | Active token, live progress, services, history and notifications |
| `/book-token` | Book a token | Service, location, date, notes and priority selection |
| `/my-token` | Token detail | Large token view, queue position, QR, timeline and token actions |
| `/staff` | Staff panel | Now-serving token, live queue, call/skip/complete actions and counter stats |
| `/admin` | Admin dashboard | Summary metrics, sample analytics, queue health and queue table |
| `/display` | Public display | Full-screen now-serving board, up-next list, clock and QR |

---

## Preview loading, empty and error states

Every data-driven screen supports a demo state query parameter:

```text
/dashboard?state=loading
/dashboard?state=empty
/dashboard?state=error
```

The same works for `/`, `/book-token`, `/my-token`, `/staff`, `/admin` and `/display`. The selected state hides the normal content and shows the matching skeleton, empty or error panel. Error panels include a retry action that removes the query parameter.

---

## Demo interactions

All interactions run in the browser against sample data:

- Log in or register with any valid email and an 8+ character password.
- Book a token and open the success dialog.
- Cancel the active token and see the empty state.
- Search services on the customer dashboard.
- Mark notifications as read.
- Copy a token number.
- Call the next token, skip a no-show or complete service in the staff panel.
- Filter the staff queue by priority.
- Search and filter queues, and switch chart ranges, in the admin dashboard.
- Open the navigation and dashboard sidebars on mobile.
- View live toasts and native `<dialog>` modals.

Nothing is submitted to a backend and no data survives a page reload.

---

## Project structure

```text
src/main/java/com/kataar/
  KataarApplication.java      Spring Boot entry point
  PageController.java         View routes for all Phase 1 screens

src/main/resources/
  templates/
    fragments/                Head, navbar, footers, sidebar, mobile dock, states
    auth/                     Login and registration
    user/                     Dashboard, booking and token detail
    staff/                    Staff panel
    admin/                    Admin dashboard
    index.html                Landing page
    display.html              Public display board
  static/
    css/style.css             Design system and responsive styles
    js/app.js                 Shared interactions
    img/                      Favicon and QR placeholder
```

---

## Design system

Core tokens live at the top of `src/main/resources/static/css/style.css`:

```css
--primary: #A3E635;
--secondary: #7C3AED;
--bg-dark: #111827;
--surface-dark: #1F2937;
--bg-light: #F8FAFC;
--coral: #FF6B4A;
--cyan: #06B6D4;
--text: #111827;
--text-muted: #64748B;
--border: #E2E8F0;
```

Rules followed across the screens:

- Dark text on lime, never white on lime.
- No lime text on light backgrounds.
- Space Grotesk for headings and branding.
- Inter for body copy and buttons.
- JetBrains Mono for token numbers and timers.
- 16–20px card radii, soft shadows, subtle borders and hover transitions.
- Mobile-first layouts, visible focus states and reduced-motion support.

---

## Phase 1 scope

Included:

- Static, responsive screens for customers, staff, admins and public displays.
- Reusable Thymeleaf fragments.
- Loading, empty and error states on every data screen.
- Client-side validation, dialogs, toasts, counters, progress bars and demo actions.
- Keyboard-friendly navigation and `prefers-reduced-motion` handling.

Not included yet:

- Authentication, sessions and role-based access control.
- Database models, repositories and queue business rules.
- Live updates over SockJS/STOMP.
- Real Chart.js analytics.
- Email/SMS notifications and QR check-in.

Those belong to later phases.

---

## Notes for the team

- Dummy blocks are marked with `<!-- DUMMY -->` comments.
- Use `th:href` and `th:src` for app links and assets.
- Avoid inline styles and scripts; shared behavior belongs in `static/js/app.js`.
- Keep new screen filenames lowercase and hyphenated.
- Tell the team before changing another member’s screen.
