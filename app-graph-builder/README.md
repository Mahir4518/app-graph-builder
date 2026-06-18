# App Graph Builder

A small "App Graph Builder" UI built with React, Vite, TypeScript (strict),
ReactFlow (`@xyflow/react`), TanStack Query, Zustand, and a small set of
shadcn/ui-style primitives. Built for the Frontend Engineering Intern
take-home task.

## Setup

```bash
npm install
npm run dev        # http://localhost:5173
```

Other scripts:

```bash
npm run build       # tsc -b + vite build
npm run preview     # preview the production build
npm run lint         # eslint
npm run typecheck    # tsc --noEmit
```

No backend is required — every API call is mocked in-memory in
`src/api/mockApi.ts` with a simulated delay.

## How to use it

1. The right panel's **Apps** list loads first (mock `GET /apps`). The
   first app is auto-selected.
2. Selecting an app fetches `GET /apps/:appId/graph` and renders 3 nodes
   (API Gateway, Postgres, Redis) and 2 edges on the canvas.
3. Click a node to open the **Service Node** inspector: status pill,
   Config/Runtime tabs, a synced slider + numeric input, and editable
   name/description.
4. Drag nodes, zoom/pan, press **Delete/Backspace** on a selected node to
   remove it, or use **Fit** in the top bar to re-center the view.
5. **Errors: On/Off** in the top bar toggles a simulated API failure so
   you can see the loading/error states on demand instead of waiting for
   a random failure.
6. On a narrow viewport, the right panel becomes a slide-over drawer —
   open it with the panel icon in the top bar, or by selecting a node.

## Key decisions

- **Two Zustand stores.** `useAppStore` holds exactly the UI state the
  spec asks for (`selectedAppId`, `selectedNodeId`, `isMobilePanelOpen`,
  `activeInspectorTab`) plus a `simulateError` flag for demoing the query
  error state. `useGraphStore` holds the *editable* graph (nodes/edges)
  separately, because that data starts as server data (fetched via
  TanStack Query) but becomes locally mutable once loaded — dragging,
  editing fields, deleting nodes. Keeping it out of `useAppStore` avoids
  conflating "UI state" with "graph state" and keeps the required store
  minimal, per the spec.
- **Single source of truth for the graph.** `FlowCanvas` does not use
  `useNodesState`/`useEdgesState`; it reads `nodes`/`edges` directly from
  `useGraphStore` and writes back through `applyNodeChanges` /
  `applyEdgeChanges` on every ReactFlow change event. The Node Inspector
  reads/writes the same store via `updateNodeData`. This means a slider
  drag in the inspector and a node drag on the canvas both flow through
  one predictable path, with no prop drilling between the canvas and the
  inspector.
- **Slider/input sync.** Both controls call the same `updateNodeData(id,
  { value })`, so there's no intermediate local state that can drift —
  whichever control fires last just overwrites `data.value` on the node.
- **Mock API + TanStack Query.** `fetchApps`/`fetchAppGraph` just
  `setTimeout` then resolve or throw. Query keys are
  `['apps']` and `['apps', appId, 'graph']`, so TanStack Query caches
  each app's graph separately and refetches automatically when
  `selectedAppId` changes (`enabled: appId !== null`).
- **Responsive drawer.** The right panel is duplicated into one static
  `<aside>` (desktop, `lg:flex`) and one Radix `Dialog`-based `Sheet`
  (mobile, `lg:hidden`), both rendering the same `RightPanelContent` so
  they can't visually drift apart. The sheet's open state is the
  `isMobilePanelOpen` Zustand flag, not local component state.
- **shadcn/ui primitives were hand-written**, not pulled via the `shadcn`
  CLI (no network access in the build environment this was authored in).
  They follow the same API/structure as the generated components
  (`Button`, `Badge`, `Tabs`, `Slider`, `Sheet`, etc., built on
  `class-variance-authority` + Radix primitives), so they're drop-in
  compatible if you later want to run `npx shadcn add ...` for more
  components.

## Known limitations

- Only one custom node type (`AppNodeView`) is registered; "Service vs
  DB" styling is driven by a `kind` field on that single component
  rather than two separate ReactFlow node types.
- `onConnect` is wired up so you *can* draw new edges, but it isn't a
  required interaction in the spec and has no validation beyond
  ReactFlow's defaults.
- No persistence: reloading the page resets node edits (this wasn't
  required by the spec — data only needs to persist into the node's
  `data` object in memory).
- Error simulation is a manual toggle rather than true random failure,
  so it's actually reproducible for grading/demo purposes.
