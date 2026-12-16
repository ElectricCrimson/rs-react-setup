# Decision log — Weather Dashboard (Task 1)

## 2026-12-14 — Plan sketch: component tree & state ownership

- **Did:** Sketched the component tree and decided where state lives. No implementation code yet.
  Tree: `App → Main → [SearchBar (SearchInput, UnitToggle, SearchButton), ErrorBoundary(WeatherCard), SavedLocations]`;
  `WeatherCard` contains `WeatherHeader`, `SaveLocationButton`, `WeatherInfo`; `Loader` and `ErrorMessage` are
  alternatives to `WeatherCard` inside Main. Build order: static layout first (hardcoded mock result), then state, then fetching.
- **Options considered:** `units` as lifted `useState` vs `useContext`; result state in `App` vs `Main` vs elsewhere
  (criteria: cohesion, re-render scope, `App`'s responsibilities, saved-list hand-off path, testability of `Main` in
  isolation, the four-way `idle/loading/success/error` render); saved collection owned by `Main` vs `SavedLocations`;
  `ErrorBoundary` scope (whole app vs `Main` vs `WeatherCard` only); fetch failures handled by the boundary vs an
  inline `ErrorMessage`. Reading: React docs on `useContext`, sharing state between components, and the Error Boundary
  reference in `docs/README.md`.
- **Decision & justification:** Units in lifted `useState`, owned by `Main`, not context (only a shallow sibling-level
  consumer needs it). Units are read only when the user submits the search — changing the selector alone triggers no
  request. Result state owned
  by `Main` so the save action can call `add(result)` on the collection locally instead of lifting either the result
  or the collection into `App`. The current result is never passed to `SavedLocations` as a prop — it reaches the
  collection as the argument to `add()`, and `SavedLocations` renders whatever the collection holds.
  Saved collection owned by `Main` in state, with its logic extracted into a `useSavedLocations()` hook that itself uses
  `useLocalStorage` for persistence and `SavedLocations` rendering the list; the add path runs
  `SaveLocationButton → WeatherCard → Main → useSavedLocations → SavedLocations`. Reason for the extraction: it keeps
  `Main`'s body readable and treats the collection as a self-contained concern. Error Boundary
  wraps **only** `WeatherCard`: a crash there leaves `SearchBar` and the saved list usable, and the test-trigger button
  lives inside the wrapped subtree so the boundary can catch the throw. Fetch failures render `ErrorMessage` inside
  `Main` as the mutually exclusive alternative to `Loader`/`WeatherCard` — a normal async outcome; the boundary only
  sees errors thrown while rendering, in lifecycle methods, or in constructors of its children, not in event handlers,
  async code, or its own rendering.
- **Concepts explained:** `useContext` is a distribution mechanism, not a state tool — a provider still needs
  `useState`/`useReducer` underneath, and it adds a provider layer plus test-wrapping cost. Lifting state up to the
  closest common owner. Error Boundary scope as a blast-radius trade-off. Render/lifecycle errors vs async failures and
  event-handler errors (the boundary catches only the former). Elements passed as `children` are already-created
  elements, so the boundary does not relay data — `Main` passes the save callback directly where it builds the card.
- **TODO:** Confirm at the collection stage that the saved collection's state genuinely lives in `Main` (the hooks
  hide localStorage mechanics and update logic, but the state itself is still returned into `Main`) and fix the hook's
  API: what it exposes (`locations`, `add`, `remove`, and later `refetch`) and where each item's
  `idle → loading → success/error` transition is set.
  `units` are read at submit time only, so the fetch effect should depend on the captured request (city + units at
  submit), not on the live selector; validate abort/cleanup and "no request when city is empty" when the fetch layer
  exists. `SavedLocations` does not obviously read the current result; check the
  justification's second half when wiring the add action.
- **Deferred by student:** `useState` vs `useReducer` for the collection + per-item lifecycle (revisit once the
  collection exists) · full Error Boundary design: fallback content, recovery/retry, what is logged (revisit at that
  stage) · whether the fetch layer also earns a custom hook (revisit at the fetch stage) · testing strategy
  (revisit before writing tests).

## 2026-12-15 — Card boundary: current result vs saved item

- **Did:** Settled how the weather card is split, before wiring the saved list. Static frame exists
  (`App → Layout → [SearchBar, WeatherCard, FavoriteLocation]`, mock data in `utils/MockData.ts`, global `styles.css`);
  `pnpm lint`, `pnpm format` and `pnpm build` are green.
- **Options considered:** (A) one card with `mode`/`isSaved` props and a heart that toggles add/remove;
  (B) two components — result card (add only) and a saved-location item (remove + refetch + its own status), with a
  shared presentational child if the duplicated markup earns it; (C) one card with a `variant` prop. Criteria: how much
  markup is genuinely shared, how many props/branches the card would need, whether a filled heart silently deleting
  saved data is acceptable, and which is easier to render and test in isolation.
- **Decision & justification:** **(B) two components** — the student's reason: it simplifies rendering, testing, and
  further refinement. Identity/dedupe rule: saved locations are matched **by coordinates**, with the stored `id`
  derived from `latitude`/`longitude` so the same place cannot be saved twice. Id = coordinates **rounded to 4
  decimals** and joined (chosen because Open-Meteo returns coordinates at that precision). Same place saved again with
  different units → **update the stored `units`** rather than ignore. When the current result is already saved, the
  result card shows the **filled icon and a disabled save button**.
- **Concepts explained:** types and values live in separate TypeScript namespaces, so an interface named
  `SavedLocation` does not collide with a component of that name (the clash was same-name imports/interfaces in one
  scope); the task fixes the interface name `SavedLocation`, component names are free. Identity/dedupe as the rule
  behind "already saved". Derived id vs opaque id (one rule vs two checks). `aria-pressed` for toggle semantics; a
  distinct filled/outline icon is required if the heart ever toggles. Because `tempC` is the canonical stored value and
  conversion happens at display, changing `units` does not invalidate the cached weather — provided the fetch layer
  normalises the API response back to Celsius when imperial was requested.
- **TODO:** Implement the identity check as `upsert` in `add` (replace `units` on match, otherwise insert); keep the
  fetch layer normalising API output to `tempC` so `units` stays display-only; add the extra icons (remove/refetch)
  and the saved item's per-item `status`/`error` rendering; give the disabled save button a meaningful accessible name
  ("Saved"); extract a shared `WeatherInfo` only if the duplicated markup proves real.

## 2026-12-16 — Note: saved collection held in placeholder state

- The saved collection now exists as `useState` in `Layout` with a working per-item remove, used to preview props and
  rendering before the state-tool decision. The `useState` vs `useReducer` decision is now **due**: add, per-item
  refetch, and persistence stay paused until it is logged. `src/api/WeatherApi.ts` is an untracked draft, to be
  committed with the fetch step rather than with UI work.

## 2026-12-16 — Collection state tool: `useReducer`

- **Did:** Chose the state tool for the saved-locations collection and its per-item fetch lifecycle. The collection
  currently sits in `Layout` as `useState` only as a preview; this entry supersedes that placeholder.
- **Options considered:** `useState<SavedLocation[]>` with setter-based updates vs `useReducer` with an action per
  transition. Criteria: how add/remove/refetch stay consistent as the collection changes, how many places can set an
  item's `status`, how naturally per-item loading/error falls out, which one can be unit-tested with no React or DOM,
  what each means for `useLocalStorage`, and whether the boilerplate earns its keep for ~6 actions. Reading:
  `docs/hooks.md` → _Basic Hooks_ (`useState`) and _Advanced Hooks_ (`useReducer`).
- **Decision & justification:** **`useReducer`** — the student's reason: it is easier to manage the different kinds of
  state transitions in one place. `city` and `units` stay in `useState`; only the collection moves.
- **Concepts explained:** a reducer is a pure `(state, action) => state` function, so ids/timestamps must be generated
  in the caller and passed in the action payload; a discriminated union of action types gives exhaustive switch
  checking; a pure reducer is testable without rendering; the hook (`useSavedLocations`) becomes the only place that
  knows how to update the collection, so `Layout` keeps only handlers/coordination.
- **TODO:** Define the action list and the reducer's state shape (array of `SavedLocation`); decide hydration with
  `useLocalStorage` (lazy initial state vs a `HYDRATE` action); implement `add` as upsert by the coordinate id and
  `remove`; add `REFETCH_START`/`REFETCH_SUCCESS`/`REFETCH_ERROR` for the per-item lifecycle; then move `handleRemove`
  and friends out of `Layout` into the hook.

## 2026-12-16 — Testing strategy deferred; fetch feature brought forward

- **Did:** Committed the pure `savedLocations` reducer and moved on to Feature 3 (fetch, loading, error) instead of
  writing reducer unit tests.
- **Options considered:** testing strategy — pure-logic unit tests only; layer by layer (reducer + hook + components +
  boundary); behaviour-first through the rendered UI; hybrid. Criteria: what fails silently if untested, the task's
  coverage bar (≥80% statements, ≥50% branch/function/line), how the network is mocked so no real request runs, where
  the Error Boundary fallback is tested, and whether a test asserts behaviour or restates implementation. Reading:
  `docs/README.md` → Vitest / RTL links, and the coverage section of `docs/TASK.md`.
- **Decision & justification:** Deferred by student — out of session time; revisit before the coverage bar and the PR.
- **Concepts explained:** reducer purity and per-action payloads; `makeId` as the single exported coordinate-derived id
  (4-decimal rounding + delimiter) shared by `add` and the future `isSaved`; exhaustiveness via
  `const never: never = action` instead of a `default` case.
- **TODO:** Reducer unit tests (add to empty, duplicate add updates `units`, remove, refetch start/success/error,
  unknown id); extract `updateItem` to clear the `max-lines-per-function` warning; then Feature 3.

## 2026-12-17 — Fetch layer: error handling and effect cleanup

- **Did:** Built `getCurrentWeather` (geocoding → forecast) returning `CurrentWeather` with
  `weather: { tempC, code, fetchedAt }`; moved the shared `WeatherData` type into `utils/types.ts`; corrected the
  Open-Meteo endpoints; made failure messages user-facing; threaded `signal` through both requests.
- **Options considered:** how the api reports failure — throw + `try/catch` in the effect vs returning a
  discriminated `{ ok: true; data } | { ok: false; error }`; effect cleanup — `AbortController` passed to `fetch`
  vs ignoring stale responses with a flag. Criteria: whether TS forces the failure path to be handled, where the
  human-readable message is built, cancellation vs ignoring, state updates after unmount, StrictMode double-invoke,
  and how much bookkeeping each adds. Reading: `docs/hooks.md` → _Basic Hooks_ (`useEffect`).
- **Decision & justification:** student chose **throw + `try/catch`** — "less code: no need to declare separate
  wrapper types for each step or to check `if (!result.ok)` after every call"; and **`AbortController`** — "cancels
  the operation as soon as the user enters a new city".
- **Concepts explained:** `URLSearchParams` handles encoding; user-facing error strings must not expose status
  codes; `TypeError` for an unexpected response shape; `AbortError` must be ignored in the catch; the api stays
  units-agnostic (always canonical Celsius) and the caller adds `units` when composing `ResultData`.
- **TODO:** wire `Layout`: submitted `{ city, units }` request state, `useEffect` with abort cleanup, loading
  indicator and error rendering; then save-to-collection via reducer; then tests.

## 2026-12-17 — Location label includes country

- **Did:** Appended the geocoding result's `country` to the displayed location name (`"Hi, Timor-Leste"`,
  `"Prague, Czechia"`) in `getCurrentLocation`; falls back to the bare name when `country` is absent or identical.
- **Options considered:** leave the geocoder's result as-is (`"Hi"` and `"Hello"` are real populated places in
  Timor-Leste and Burkina Faso); label with country; filter weak matches by `feature_code`/`population`; show
  multiple matches (`count=5`). Criteria: whether the user can tell the place is not theirs, whether the fixed
  single-string `SavedLocation.name` shape is preserved, false negatives for small real hometowns, and scope of the
  search flow. Reading: live geocoding responses for `Hi`, `Hello`, `London`, `Springfld`.
- **Decision & justification:** **Label with country** — the student's reason: with the country visible a user
  instantly sees "Hello" (or "Hi" or "Bomba") is a real place in a specific country, e.g. "Hello, Burkina Faso",
  and not an irrelevant query.
- **Concepts explained:** the geocoding endpoint is a gazetteer of populated places (villages included), exact-name
  matching with no fuzzy fallback; `feature_code` (`PPLC` capital vs `PPL` village) and `population` are available
  if filtering is wanted later.
- **TODO:** wire save-to-collection via the reducer; then per-item refetch; then hooks/persistence and tests.
