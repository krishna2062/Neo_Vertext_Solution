# TODO.md

## Phase 4 – Public Website Synchronization (Admin CMS → Public)

### Step 1: Repo + UI Inventory
- [x] Locate public UI source (App.tsx contains all public pages/components).
- [ ] Identify every hardcoded/static dataset and form submission handler.
- [ ] Map each UI section to backend controller endpoints.

### Step 2: Build Shared Public Data Layer
- [ ] Create typed API client functions for public read endpoints (Services, Projects, Team, Blogs, FAQs, Pricing, Clients, Testimonials, Settings, Media, Navigation/logo).
- [ ] Add global cache + invalidation strategy (refetch after CRUD, sensible TTL, request dedupe).

### Step 3: Implement Live Public Pages (no UI redesign)
- [ ] Home page: replace SERVICES/TEAM/PORTFOLIO/TESTIMONIALS/BLOG/FAQ/PRICING/hero/contact/footer/ticker stats with backend data.
- [ ] About, Services, Technologies, Portfolio, Case Studies, Products, Pricing, Clients, Testimonials, Team, Blogs, Blog Details, Careers, Career Details, FAQ, Contact, Footer, Navbar, Company Settings.

### Step 4: Forms + Uploads
- [ ] Contact form: POST → SQL via MessagesController, validation, success/error UI.
- [ ] Career applications: POST → DB (backend endpoint if exists; otherwise implement).
- [ ] Newsletter subscriptions: POST → DB (backend endpoint if exists; otherwise implement).
- [ ] Search: implement debounced global search hitting backend.
- [ ] File uploads: wire image/PDF/resume/portfolio uploads to Media upload APIs.

### Step 5: SEO + Meta/Structured Data
- [ ] Dynamic meta tags (title/description/keywords/OG/Twitter/canonical/robots/sitemap) driven by Settings/SEO backend.
- [ ] Structured Data (schema.org) from backend.

### Step 6: Loading/Error/Empty states
- [ ] Implement skeleton/loading/error/retry/empty components consistently across all refactored pages.

### Step 7: QA + Production Readiness
- [ ] Verify zero hardcoded static content remains for listed sections.
- [ ] Verify admin CRUD instantly reflected on public after refresh.
- [ ] Build passes with zero TS errors.

