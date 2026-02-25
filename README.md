# Keyphoria

**3D Keyboard Sculpting Engine** — design custom mechanical keyboard layouts, generate switch-socket geometry via signed distance functions, and export print-ready STL files for the keyfield plate and surrounding case shell.

---

## What it does

- **Import layouts** from [keyboard-layout-editor.com](https://keyboard-layout-editor.com) (KLE Raw Data JSON) or pick from 22 bundled presets
- **Edit the layout** — add/remove keys, tweak row stagger and split-mode gap live in the viewport
- **Preview geometry** in real time with a two-pass SDF + marching cubes pipeline: a synchronous low-res pass renders immediately; a debounced off-main-thread worker replaces it with a high-res mesh ~300 ms later
- **Generate a printable case** — configurable wall/floor thickness, shell height, corner radius, alignment-pin bosses/sockets, USB-C and TRRS port cutouts, optional M2 controller standoffs
- **Export STL** — binary STL for the keyfield plate, top shell, or bottom shell (each a watertight manifold)

---

## Stack

| Layer | Choice |
|---|---|
| Framework | React 19 + TypeScript 5.9 |
| Build | Vite 7 |
| 3D | Three.js 0.183 + TrackballControls |
| State | Zustand 5 |
| Styles | Tailwind CSS v4 (CSS-first `@theme`) |
| Tests | Vitest 4 |

---

## Getting started

```bash
npm install
npm run dev        # dev server at http://localhost:5173
npm run build      # tsc + vite build → dist/
npm test           # vitest run (58 tests)
npm run typecheck  # tsc --noEmit
```

---

## Architecture

```
src/
├── core/
│   ├── sdf/                 # Pure SDF math — no Three.js, no UI
│   │   ├── types.ts         # SdfFn = (Vec3) => number
│   │   ├── primitives.ts    # sphere, box, roundedBox, cylinder{,X,Z}, halfSpace
│   │   ├── operations.ts    # union, subtract, intersect, smooth variants
│   │   ├── transforms.ts    # translate, rotateX/Y/Z, scale, placeOnSphere
│   │   ├── case.ts          # buildBottomShell, buildTopShell, buildCaseCutout
│   │   └── scene.ts         # buildSdfScene, buildCasePart → SdfScene
│   └── mesh/
│       ├── marchingCubes.ts # Adaptive marching cubes (McResolution)
│       └── tables.ts        # Edge/triangle lookup tables
│
├── features/
│   ├── geometry/            # Engine interface + SDF implementation
│   │   ├── GeometryEngine.ts
│   │   ├── SdfEngine.ts     # generatePreview (sync) + generatePrintMesh (worker)
│   │   └── PlaceholderEngine.ts
│   ├── kle/                 # KLE parser, converter, 22 presets
│   └── export/
│       └── stl.ts           # Binary STL writer
│
├── workers/
│   ├── geometry.worker.ts   # Handles 'keyfield' and 'case' WorkerRequests
│   └── WorkerClient.ts      # Promise wrapper — requestMesh / requestCaseMesh
│
├── store/
│   ├── project.slice.ts     # Surface, layout, case settings, export settings
│   └── layout.slice.ts      # Selected instance, add/update/remove
│
├── types/
│   ├── geometry.ts          # Vec3, Quaternion, Transform
│   └── models.ts            # Project, KeyModule, KeyInstance, CaseSettings, …
│
├── components/
│   ├── 3d/KeyboardScene.tsx # Three.js init, two-pass render loop, raycasting
│   ├── layout/AppShell.tsx  # Three-column grid
│   ├── modals/
│   │   ├── Modal.tsx        # Shared shell (portal, Escape, focus, animations)
│   │   ├── LayoutModal.tsx  # Import KLE
│   │   └── TransformModal.tsx
│   └── panels/
│       ├── ProjectPanel.tsx # Name, surface selector, layout stats
│       ├── ImportPanel.tsx  # KLE preset picker + paste textarea
│       ├── TransformPanel.tsx # Row stagger, split mode, tenting
│       ├── InstancePanel.tsx  # Per-key editor, add/delete
│       └── ExportPanel.tsx    # Keyfield + case STL export
│
└── app/App.tsx              # Root — modal state, sidebar buttons
```

---

## SDF pipeline

All geometry is represented as signed distance functions.  
`f(p) < 0` → inside · `f(p) = 0` → surface · `f(p) > 0` → outside

**Keyfield** (`buildSdfScene`)
1. A slab (box) or spherical shell is built from primitives
2. Per-key socket cutouts (`sdfBox`) are placed via `tfTranslate` / `tfPlaceOnSphere`
3. `opSubtractAll(slab, sockets)` produces the holey plate
4. Marching cubes samples the SDF on an adaptive grid → `Float32Array` of triangles

**Case** (`buildCasePart`)
```
outerBody  = sdfRoundedBox(hx + wallThickness, hy, hz + wallThickness)
innerCavity= sdfBox(hx, hy, hz)  ← extends 1 mm above rim → open top
shell      = opSubtract(outerBody, innerCavity)   ← watertight U-tray
```
Wall thickness is applied by SDF offset arithmetic: shrinking the inner cavity by `wallThickness` in X/Z and `floorThickness` in Y is equivalent to `f_outer(p) = f_inner(p) − wallThickness`.

**Two-pass rendering**
- Pass 1 — synchronous on the main thread at preview resolution (~5 cells/socket)
- Pass 2 — 300 ms debounce then off to `geometry.worker.ts` at export resolution (~12 cells/socket); a "Rendering…" badge appears in the viewport lower-right while in flight

---

## Case settings

| Setting | Default | Notes |
|---|---|---|
| `wallThickness` | 4 mm | Must be ≥ 2 × pinRadius + 1 mm |
| `floorThickness` | 2 mm | |
| `shellHeight` | 12 mm | Total exterior height of bottom shell |
| `cornerRadius` | 3 mm | Rounds exterior edges |
| `lidSeparationY` | −4 mm | Shell rim flush with plate bottom face |
| `pinRadius` | 1.5 mm | Alignment-pin cylinder radius |
| `pinHeight` | 3 mm | Boss height (socket = pinHeight + 0.5 mm) |
| `cutouts` | `[]` | USB-C (9×3.5 mm slot) or TRRS (6 mm hole) per wall side |
| `exportPart` | `'both'` | `'top'` / `'bottom'` / `'both'` |

Alignment pins are corner-mounted in the wall material. Bosses on the bottom shell rim insert into matching sockets in the top plate for press-fit alignment.

---

## Design system

Gulf Edition — dark teal waters + warm amber accent.

```css
--color-bg:       gulf-950   /* #121c21 — viewport background (now warm-100 in canvas) */
--color-surface:  gulf-900   /* sidebar / modal panels */
--color-accent:   gulf-orange-500  /* #f26a21 — buttons, active states */
--font-heading:   Rajdhani
--font-body:      Satoshi
```

Canvas uses `warm-100` (`#f3f2ee`) as background with a dark grid for contrast.

---

## Scripts

```bash
npm run dev        # Vite dev server with HMR
npm run build      # Type-check then production build
npm run preview    # Serve dist/ locally
npm run typecheck  # tsc --noEmit only
npm run lint       # ESLint
npm test           # Vitest (single run)
npm run test:watch # Vitest in watch mode
```
