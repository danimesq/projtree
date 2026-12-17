# ProjTree Roadmap

This roadmap tracks the evolution of ProjTree from the initial ecosystem map into a richer project-discovery portal.

Status key: **Done** = implemented in the repository; **Planned** = not implemented yet.

## 1. Foundation

- [x] Bootstrap React, Vite and TypeScript.
- [x] Integrate React Arborist as the tree engine.
- [x] Enable strict TypeScript checks.
- [x] Separate project entities from their tree placements.
- [x] Use stable canonical entity IDs and unique placement IDs.

## 2. Ecosystem map

- [x] Add the independent top-level forest: Perla.ink, danimesq.com, Partido Velho and Perla.pink.
- [x] Represent ecosystems, projects, products, technologies and tokens.
- [x] Nest PLA token under Plasmium and represent its PLAS gastoken as one canonical child entity.
- [ ] Review and enrich the hierarchy as project relationships evolve.
- [ ] Add verified URLs for projects that have public destinations.

## 3. Navigation and discovery

- [x] Expand and collapse individual branches.
- [x] Add global expand/collapse controls to the interface.
- [x] Search project names.
- [x] Filter by entity category.
- [x] Keep matching descendants discoverable through their ancestor branches.
- [ ] Add richer project detail panels or popovers.
- [ ] Add breadcrumbs and direct links to selected tree entries.

## 4. Project presentation

- [x] Render category-specific icons.
- [x] Render category badges.
- [x] Support optional descriptions.
- [x] Support optional external links.
- [x] Add optional image and tag fields to the entity model.
- [x] Render optional project images and tags in tree rows.
- [ ] Add status badges (active, paused, archived, experimental).
- [ ] Add project-specific colors and visual identities.

## 5. Responsive experience

- [x] Build a responsive desktop layout.
- [x] Adapt the tree and controls for mobile screens.
- [x] Measure the tree viewport to fit its available container.
- [ ] Add touch-specific interaction refinements after device testing.
- [ ] Run accessibility and keyboard-navigation review.

## 6. Quality and delivery

- [x] Add npm development and production scripts.
- [x] Add typecheck and production build commands.
- [x] Document local development and data editing.
- [x] Add automated tests for entity references, placement IDs, shared entities, category filtering and search matching.
- [x] Add GitHub Actions CI for typecheck and production build.
- [ ] Configure and verify production hosting.
- [ ] Add screenshots and a public demo link.

## Working principles

1. **Data first:** project metadata belongs in the canonical registry, not in rendering components.
2. **One entity, many placements:** repeated appearances share one `entityId`; each tree placement has its own unique `id`.
3. **No invented links:** only add external URLs after they are verified.
4. **Roadmap honesty:** mark a feature complete only after its implementation is committed and checked.
5. **Small, traceable commits:** keep changes understandable and easy to review.
