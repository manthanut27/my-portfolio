# Graph Report - my-portfolio  (2026-11-29)

## Corpus Check
- 51 files · ~40,309 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: .css 2, .example 1, (none) 1)

## Summary
- 352 nodes · 560 edges · 26 communities (15 shown, 11 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `de8a6cfd`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- App.tsx
- package.json
- About.tsx
- Application TypeScript Config
- prd.md
- Node TypeScript Config
- Manthan Utekar Resume PDF
- Development Linters & Styling
- quiz-image.png (Project Eva Bloom Quiz)
- dependencies
- PerformanceTier.tsx
- User Story Requirements
- Vercel Edge Contact API
- Vercel Email Transporter
- Information Architecture Model
- Root TypeScript Configuration
- Project General Documentation
- SYSTEM ARCHITECTURE.md
- Vercel Deployment Rewrites
- react-animation.png (Project BMW M4 Showcase)
- MarqueeStrip.tsx
- useKonami.ts
- LiquidEngine
- components.json
- Terminal.tsx

## God Nodes (most connected - your core abstractions)
1. `react` - 33 edges
2. `LiquidEngine` - 25 edges
3. `SculptureHero()` - 20 edges
4. `compilerOptions` - 19 edges
5. `compilerOptions` - 16 edges
6. `MainPortfolio()` - 13 edges
7. `lucide-react` - 12 edges
8. `Magnetic()` - 11 edges
9. `SpotlightCard()` - 10 edges
10. `useSEO()` - 10 edges

## Surprising Connections (you probably didn't know these)
- `FR-09: Global Features Requirement` --conceptually_related_to--> `MainPortfolio()`  [INFERRED]
  docs/prd.md → src/App.tsx
- `Audio & Sound System Architecture` --conceptually_related_to--> `MainPortfolio()`  [INFERRED]
  docs/SYSTEM ARCHITECTURE.md → src/App.tsx
- `MainPortfolio()` --calls--> `About()`  [EXTRACTED]
  src/App.tsx → src/sections/About.tsx
- `MainPortfolio()` --calls--> `Skills()`  [EXTRACTED]
  src/App.tsx → src/sections/Skills.tsx
- `render()` --calls--> `AppRoutes()`  [EXTRACTED]
  src/entry-server.tsx → src/App.tsx

## Import Cycles
- None detected.

## Communities (26 total, 11 thin omitted)

### Community 0 - "App.tsx"
Cohesion: 0.10
Nodes (33): lucide-react, react, react-router-dom, App(), AppRoutes(), MainPortfolio(), EmptyState(), EmptyStateProps (+25 more)

### Community 1 - "package.json"
Cohesion: 0.05
Nodes (31): name, private, scripts, build, dev, lint, preview, type (+23 more)

### Community 2 - "About.tsx"
Cohesion: 0.11
Nodes (20): clsx, framer-motion, tailwind-merge, KanjiOverlayProps, KonamiOverlayProps, LoadingScreenProps, NumberTicker(), NumberTickerProps (+12 more)

### Community 3 - "Application TypeScript Config"
Cohesion: 0.10
Nodes (20): compilerOptions, allowImportingTsExtensions, baseUrl, erasableSyntaxOnly, jsx, lib, module, moduleDetection (+12 more)

### Community 4 - "prd.md"
Cohesion: 0.14
Nodes (13): FR-01: Loading Screen Requirement, FR-02: Navbar Requirement, FR-03: Hero Section Requirement, FR-04: About Section Requirement, FR-05: Skills Section Requirement, FR-06: Projects Section Requirement, FR-07: Terminal Section Requirement, FR-08: Contact Section Requirement (+5 more)

### Community 5 - "Node TypeScript Config"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, moduleResolution, noEmit (+9 more)

### Community 7 - "Development Linters & Styling"
Cohesion: 0.14
Nodes (14): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, eslint-plugin-react-refresh, tailwindcss, @tailwindcss/vite, @types/node (+6 more)

### Community 9 - "dependencies"
Cohesion: 0.17
Nodes (12): dependencies, clsx, detect-gpu, framer-motion, gsap, lucide-react, motion, react (+4 more)

### Community 10 - "PerformanceTier.tsx"
Cohesion: 0.18
Nodes (7): detect-gpu, react-dom, PerformanceContext, PerformanceContextProps, PerformanceTier, PerformanceTierProvider(), render()

### Community 11 - "User Story Requirements"
Cohesion: 0.50
Nodes (3): Developer User Persona Requirements, Hiring Manager User Persona Requirements, Recruiter User Persona Requirements

### Community 17 - "Project General Documentation"
Cohesion: 0.08
Nodes (23): 1. Clone & Install Dependencies, 🎨 1. Neo-Brutalist Design System, 1. System Architecture, 2. Frontend Component Hierarchy, 👔 2. Recruiter / Hiring Manager Mode, 2. Start the Local Development Server, 🎮 3. Interactive CLI Terminal, 3. Run Linter (+15 more)

### Community 18 - "SYSTEM ARCHITECTURE.md"
Cohesion: 0.25
Nodes (7): Frontend Component Hierarchy Tree, GitHub API Rate Caching & Storage, High-Level Architecture & Component Map, GPU & Hardware Capability Detection, Audio & Sound System Architecture, Supabase Availability Status Integration, Inter-section Transition System

### Community 23 - "LiquidEngine"
Cohesion: 0.11
Nodes (18): Demo(), Arrow(), clamp(), compile(), computeRect(), DEFAULTS, EngineOptions, hexToRgb() (+10 more)

### Community 24 - "components.json"
Cohesion: 0.12
Nodes (16): aliases, components, hooks, lib, ui, utils, rsc, $schema (+8 more)

### Community 25 - "Terminal.tsx"
Cohesion: 0.25
Nodes (8): useCommandHistory(), ContributionDay, fallbackStats, GitHubStats, useGitHubStats(), CommandOutput, Terminal(), TerminalProps

## Knowledge Gaps
- **34 isolated node(s):** `gsap`, `motion`, `three`, `@types/node`, `@types/react` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 204 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `App.tsx` to `package.json`, `About.tsx`, `PerformanceTier.tsx`, `MarqueeStrip.tsx`, `useKonami.ts`, `LiquidEngine`, `Terminal.tsx`?**
  _High betweenness centrality (0.260) - this node is a cross-community bridge._
- **What connects `gsap`, `motion`, `three` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `App.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0988235294117647 - nodes in this community are weakly interconnected._
- **Why does `MainPortfolio()` connect `App.tsx` to `SYSTEM ARCHITECTURE.md`, `About.tsx`, `prd.md`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.0507399577167019 - nodes in this community are weakly interconnected._
- **Should `About.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10685483870967742 - nodes in this community are weakly interconnected._
- **Should `Application TypeScript Config` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._