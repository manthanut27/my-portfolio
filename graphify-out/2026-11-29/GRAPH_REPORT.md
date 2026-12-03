# Graph Report - my-portfolio  (2026-11-29)

## Corpus Check
- 42 files · ~37,901 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: .example 1, (none) 1, .ico 1)

## Summary
- 333 nodes · 537 edges · 24 communities (15 shown, 9 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7e92b60f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- App.tsx
- package.json
- react
- Application TypeScript Config
- prd.md
- Node TypeScript Config
- Manthan Utekar Resume PDF
- dependencies
- quiz-image.png (Project Eva Bloom Quiz)
- prerender.mjs
- SYSTEM ARCHITECTURE.md
- User Story Requirements
- Vercel Edge Contact API
- Vercel Email Transporter
- Information Architecture Model
- Root TypeScript Configuration
- Project General Documentation
- SkillsCanvas.tsx
- Vercel Deployment Rewrites
- react-animation.png (Project BMW M4 Showcase)
- devDependencies
- LiquidEngine
- components.json

## God Nodes (most connected - your core abstractions)
1. `react` - 25 edges
2. `LiquidEngine` - 25 edges
3. `compilerOptions` - 19 edges
4. `SculptureHero()` - 18 edges
5. `compilerOptions` - 16 edges
6. `MainPortfolio()` - 13 edges
7. `lucide-react` - 11 edges
8. `Magnetic()` - 11 edges
9. `useSEO()` - 10 edges
10. `About()` - 10 edges

## Surprising Connections (you probably didn't know these)
- `FR-09: Global Features Requirement` --conceptually_related_to--> `MainPortfolio()`  [INFERRED]
  docs/prd.md → src/App.tsx
- `Audio & Sound System Architecture` --conceptually_related_to--> `MainPortfolio()`  [INFERRED]
  docs/SYSTEM ARCHITECTURE.md → src/App.tsx
- `MainPortfolio()` --calls--> `useIntersectionObserver()`  [EXTRACTED]
  src/App.tsx → src/hooks/useIntersectionObserver.ts
- `MainPortfolio()` --calls--> `useSEO()`  [EXTRACTED]
  src/App.tsx → src/hooks/useSEO.ts
- `MainPortfolio()` --calls--> `Skills()`  [EXTRACTED]
  src/App.tsx → src/sections/Skills.tsx

## Import Cycles
- None detected.

## Communities (24 total, 9 thin omitted)

### Community 0 - "App.tsx"
Cohesion: 0.13
Nodes (20): react-dom, react-router-dom, App(), AppRoutes(), PerformanceContext, PerformanceContextProps, PerformanceTier, PerformanceTierProvider() (+12 more)

### Community 1 - "package.json"
Cohesion: 0.07
Nodes (27): name, private, scripts, build, dev, lint, preview, type (+19 more)

### Community 2 - "react"
Cohesion: 0.11
Nodes (34): framer-motion, lucide-react, react, MainPortfolio(), EmptyState(), EmptyStateProps, Navbar(), NavbarProps (+26 more)

### Community 3 - "Application TypeScript Config"
Cohesion: 0.10
Nodes (20): compilerOptions, allowImportingTsExtensions, baseUrl, erasableSyntaxOnly, jsx, lib, module, moduleDetection (+12 more)

### Community 4 - "prd.md"
Cohesion: 0.14
Nodes (13): FR-01: Loading Screen Requirement, FR-02: Navbar Requirement, FR-03: Hero Section Requirement, FR-04: About Section Requirement, FR-05: Skills Section Requirement, FR-06: Projects Section Requirement, FR-07: Terminal Section Requirement, FR-08: Contact Section Requirement (+5 more)

### Community 5 - "Node TypeScript Config"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, moduleResolution, noEmit (+9 more)

### Community 7 - "dependencies"
Cohesion: 0.20
Nodes (10): dependencies, clsx, detect-gpu, framer-motion, lucide-react, motion, react, react-dom (+2 more)

### Community 9 - "prerender.mjs"
Cohesion: 0.22
Nodes (4): __dirname, distDir, rootDir, ssrOutDir

### Community 10 - "SYSTEM ARCHITECTURE.md"
Cohesion: 0.25
Nodes (7): Frontend Component Hierarchy Tree, GitHub API Rate Caching & Storage, High-Level Architecture & Component Map, GPU & Hardware Capability Detection, Audio & Sound System Architecture, Supabase Availability Status Integration, Inter-section Transition System

### Community 11 - "User Story Requirements"
Cohesion: 0.50
Nodes (3): Developer User Persona Requirements, Hiring Manager User Persona Requirements, Recruiter User Persona Requirements

### Community 17 - "Project General Documentation"
Cohesion: 0.08
Nodes (23): 1. Clone & Install Dependencies, 🎨 1. Neo-Brutalist Design System, 1. System Architecture, 2. Frontend Component Hierarchy, 👔 2. Recruiter / Hiring Manager Mode, 2. Start the Local Development Server, 🎮 3. Interactive CLI Terminal, 3. Run Linter (+15 more)

### Community 18 - "SkillsCanvas.tsx"
Cohesion: 0.16
Nodes (17): CanvasSkillNode, COLORS, computePolylineLength(), drawRoundedElbowPath(), drawRoundedRect(), LaneLayout, LANES, NodeLayout (+9 more)

### Community 21 - "devDependencies"
Cohesion: 0.15
Nodes (13): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, eslint-plugin-react-refresh, tailwindcss, @tailwindcss/vite, @types/node (+5 more)

### Community 23 - "LiquidEngine"
Cohesion: 0.11
Nodes (17): Arrow(), clamp(), compile(), computeRect(), DEFAULTS, EngineOptions, hexToRgb(), injectFonts() (+9 more)

### Community 24 - "components.json"
Cohesion: 0.12
Nodes (16): aliases, components, hooks, lib, ui, utils, rsc, $schema (+8 more)

## Knowledge Gaps
- **31 isolated node(s):** `motion`, `@types/node`, `@types/react`, `@types/react-dom`, `tailwindcss` (+26 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 189 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `App.tsx`, `package.json`, `SkillsCanvas.tsx`, `LiquidEngine`?**
  _High betweenness centrality (0.225) - this node is a cross-community bridge._
- **What connects `motion`, `@types/node`, `@types/react` to the rest of the system?**
  _31 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `App.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12903225806451613 - nodes in this community are weakly interconnected._
- **Why does `MainPortfolio()` connect `react` to `App.tsx`, `SYSTEM ARCHITECTURE.md`, `SkillsCanvas.tsx`, `prd.md`?**
  _High betweenness centrality (0.062) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06507936507936508 - nodes in this community are weakly interconnected._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.10638297872340426 - nodes in this community are weakly interconnected._
- **Should `Application TypeScript Config` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._