# Responsive App Graph Builder Platform

A production-quality developer workspace interface for visualizing and modifying microservice and database graph topologies. Built using React, TypeScript, Tailwind CSS, ReactFlow, and TanStack Query.

---

## 🚀 Key Features & Requirements Met

- **Interactive ReactFlow Topology Canvas**:
  - Preloaded with at least 3 nodes and 2 edges, fully dynamic, supporting drag and drop, deletion, connecting, zooming, and automated centering bounds (`fitView`).
  - Supports keyboard shortcut **F** to trigger fitView.
- **Two Visually Distinct Node Kinds**:
  - Differentiates between **Compute Services** and **Database Stores** with distinct color palettes, unique dashboard indicators, resource tags, live health signals, and hourly billing summaries.
- **Synced Dual-Input Telemetry Controllers**:
  - High-precision gradient range slider (0–100) synchronized two-way with a numeric code input box. Edits sync back to the node state dynamically, making discrepancies mathematically impossible.
- **Mock Asynchronous API Registries via TanStack Query**:
  - Integrates simulated service endpoint responses with artificial latency delays to test platform loading configurations.
  - A dashboard toggle button lets reviewers simulate API errors (Http 503/500 exceptions) to demonstrate custom visual fallback overlays and connection retry triggers.
- **Fully Responsive Drawer Interface**:
  - Smooth side-panel transitions on desktop displays.
  - Transforms into a slide-over mobile drawer on narrower viewports, backed by central Zustand state selectors so it can be controlled globally.

---

## 🏗️ Architectural Core: Key Decisions

### 1. The Two-Store Split Strategy (Coupling Decoupled Concerns)
To keep clean microstate footprints and prevent excessive component re-renders, the application maintains **two explicitly separate Zustand state stores**:
- **UI State Store (`uiStore.ts`)**:
  - Houses lightweight interface flags: `selectedAppId`, `selectedNodeId`, `isMobilePanelOpen`, `activeInspectorTab`, and `shouldFail`.
  - Stored data is kept strictly minimal. No full-node objects are repeated or cached here; components look up target structures from the Graph Store dynamically using selectors based only on primitive identifiers (`selectedNodeId`).
- **Graph State Store (`graphStore.ts`)**:
  - Contains the canvas state representation (`nodes` and `edges`).
  - By separating interactive layout data from standard display frames, we achieve complete architectural insulation and easy inspection.

### 2. Single Source of Truth for Canvas Modifications
- Local React component duplicate states for node layouts are strictly avoided. All manipulations (node drag events, connection addition, visual inputs, name/description edits, deletion, etc.) are routed through the exact same predictable core actions: `onNodesChange` and `onEdgesChange` inside `graphStore.ts`.
- This ensures that canvas actions and the inspector edit fields never go out of sync and flow through a single, traceable data direction.

---

## 🛠️ Setup & Local Operations

### Installation
Installs base Node packages:
```bash
npm install
```

### NPM Development Commands
The project is configured with the following command triggers:
* **`npm run dev`**: Initiates local development server on host `0.0.0.0` port `3000`.
* **`npm run build`**: Builds and compiles production bundle to `/dist`.
* **`npm run preview`**: Boots production-ready built client locally.
* **`npm run lint`**: Checks codebase for rules conformance via ESLint.
* **`npm run typecheck`**: Verifies strict TS compliance using `tsc`.

---

## ⚠️ Known Limitations
- **Mock Back-End Lifespan**: To satisfy full server-less offline flexibility, data persistence utilizes in-memory caching. Edits will default back to their initial template settings upon manual browser page refreshes.
- **Edge Routing Density**: Connections utilize auto-routing ports. For highly complex manual nodes clustered closely together, connecting edges may occasionally overlap. Panning/spreading nodes resolves this instantly.
