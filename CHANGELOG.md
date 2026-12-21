# Decision log — Character Catalog (Task 2)

## 2026-12-19 — Router choice & routing mode

- **Did:** Chose the routing library and routing mode for the Character Catalog. No implementation code written yet.
- **Options considered:** React Router vs TanStack Router — criteria: route config style, nested layout/`Outlet`, params & search params, data-loading model, type safety, navigation API, learning cost, future stack pairing, testing; reading `docs/router.md` → _Getting Started_ / _API Reference_, plus the TanStack Router official docs. Within React Router: data mode (`loader`/`action` + `RouterProvider`) vs declarative mode (`BrowserRouter` + `Routes`/`Route`, component-driven fetching) — criteria: app size, where loading/error states live, testability; reading `docs/router.md` → _Getting Started_ and the data-router API links.
- **Decision & justification:** React Router in declarative mode — student's reasoning: it relies on simpler concepts, routes only map URLs to components, and data fetching plus error handling stay in React hooks.
- **Concepts explained:** The neutral comparison axes for the two routers (route config style, nested layouts, data loading, params/search params, type safety, navigation, API surface, ecosystem pairing, testing) and the difference between route-level data loading and component-driven fetching.
- **TODO:** Decide the URL schema (pagination + selected detail + search), then sketch the route tree and component plan; install React Router; unit-test and E2E strategy decisions still open.

## 2026-12-19 — URL schema

- **Did:** Chose the URL schema for pagination, selected detail, and search. No implementation code written yet.
- **Options considered:** Query-string only (`/?page=2&search=rick&id=42`), path params (`/:page/:id?search=rick`), and hybrid shapes — criteria: shareability/bookmarkability, back/forward behavior, visible state always matching the URL (page param present even at 1 per TASK.md FAQ, search resetting page to 1, no detail selected on first load), natural nesting for detail-beside-list via `Outlet`, 404 catchability, and how easy each is to read/validate in code; reading `docs/router.md` → _Basic Routing_ → URL values and _Hooks_ → `useSearchParams`, `useParams`.
- **Decision & justification:** Query-string-only schema (`?page=…&details=…&search=…` style) — student's reasoning: it keeps the URL readable, avoids route conflicts from dynamic segments like `/:page/:id`, and makes the values easy to read, validate, and update independently in one place.
- **Concepts explained:** URL as source of truth and why state that can't be expressed in the URL breaks shareable links; `useSearchParams` vs `useParams` for reading values.
- **TODO:** Sketch the route tree + component/data plan before coding; install React Router; decide unit-testing strategy and E2E scope/structure; build the router slice.

## 2026-12-20 — URL schema — revision (hybrid)

- **Did:** Revised the 2026-12-19 URL-schema decision (query-only) before any code was written; that earlier entry is superseded. New direction: hybrid — the selected detail is a path param, while page and search stay query params (exact URL shapes still to be pinned).
- **Options considered:** The same three shapes as the 2026-12-19 entry, re-weighed against shareability, back/forward behavior, visible state matching the URL, detail-beside-list nesting via `Outlet`, 404 catchability, and parsing/validation cost; reading `docs/router.md` → _Basic Routing_ → URL values and _Hooks_ → `useSearchParams`, `useParams`.
- **Decision & justification:** Hybrid — student's reasoning: Feature 4 explicitly calls for a route with a param rendered via `Outlet`, and in React Router a route param is a path segment (`:id`), not a query parameter like `details=1`.
- **Concepts explained:** Route params vs search params — path segment vs query string — and the corresponding hooks (`useParams` vs `useSearchParams`).
- **TODO:** Pin the exact URL shapes (which values are path vs query; first load, page change, search change, detail open/close, unknown route), then the route tree + component/data plan; unit-testing strategy and E2E scope decisions deferred by student (see below).

## 2026-12-20 — Unit-testing strategy — deferred

- **Did:** Presented the unit-testing (Vitest + RTL) decision point; student consciously postponed it. No tests written yet (starter `src/App.test.tsx` untouched).
- **Options considered:** Which behaviors deserve unit/RTL tests (route rendering, pagination logic, detail loading and close) vs E2E-only, and how to mock the network for unit tests — criteria: what each layer proves best, mockability/determinism, and the coverage thresholds (statements ≥80%); reading `docs/README.md` → Vitest and React Testing Library links.
- **Decision & justification:** Deferred by student — revisit before building the first data-fetching feature (list/detail/search), so fetching structure stays mockable, and before Feature 8 tests.
- **Concepts explained:** Which questions block code now vs which can wait; the difference between test-strategy decisions and pre-code planning.
- **TODO:** Revisit alongside the list/detail data work.

## 2026-12-20 — E2E scope & structure — deferred

- **Did:** Presented the Playwright E2E scope/structure decision point; student consciously postponed it. Starter `e2e/example.spec.ts` smoke test remains as-is.
- **Options considered:** Which user journeys to cover (paginate list, open and close a detail view, search, hit a 404) and how to organize specs (page-object helper vs inline locators) — criteria: covering the graded journeys without redundant overlap with unit tests, readability as specs grow, assertions on user-visible behavior against the built app (`pnpm build && pnpm preview`, headless); reading `docs/README.md` → Playwright and `docs/TASK.md` Feature 9.
- **Decision & justification:** Deferred by student — revisit once the list, detail, search and 404 pages exist, before Feature 9.
- **Concepts explained:** How E2E scope depends on the journeys existing; why it can safely wait past the router shell.
- **TODO:** Revisit before writing Playwright specs.
