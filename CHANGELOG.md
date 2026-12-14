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
