# ProjTree

An interactive, expandable map of independent projects and their sub-projects.

ProjTree presents projects, products, technologies, tokens and sub-projects as a searchable tree. Its data model separates canonical entities from their positions in the hierarchy, so the same project can appear in multiple branches without duplicating its metadata.

## Features

- Expandable and collapsible hierarchy powered by [React Arborist](https://github.com/brimdata/react-arborist).
- Search by project name, with matching branches kept visible.
- Category filters for ecosystems, projects, products, technologies and tokens.
- Expand/collapse controls exposed in the interface.
- Optional external links, descriptions and images on project entities.
- Canonical entity registry separated from the tree and UI components.
- The top level is a forest of independent initiatives: **Perla.ink**, **danimesq.com**, **Partido Velho** and **Perla.pink**. **PLA token** is nested under **Plasmium**, with its single **PLAS gastoken** child.
- Responsive layout for desktop and mobile.
- TypeScript strict mode, data-model tests and Vite production build.

## Requirements

- Node.js 22.12 or newer (recommended by the current React Arborist release).
- npm.

## Development

```bash
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

## Tests

Run the unit tests for entity references, placement IDs, shared entities, category filtering and name matching:

\`\`\`bash
npm test
\`\`\`

## Production build

```bash
npm run typecheck
npm test
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Project data

The hierarchy and entity metadata live in `src/data/projects.ts`. UI components should not contain project-specific records. The root is intentionally a forest, not a synthetic umbrella project.

There are two separate concepts:

1. **Entity**: the canonical project record, keyed by `entityId`. It stores the display name, category and optional metadata such as URL, description, image and tags.
2. **Placement**: one appearance of an entity in the hierarchy. Each placement has its own unique `id`, an `entityId` pointing to the canonical record, and optional child placements.

To add a project:

1. Add its canonical record to the `entities` registry.
2. Add a placement to the appropriate parent's `children` array in `projectTree`.
3. Set `url`, `description` or `image` on the entity when those details are available.

To show one entity in multiple branches, create multiple placements with different placement IDs and the same `entityId`. Do not duplicate the entity record.

### Entity categories

| Category | Purpose |
| --- | --- |
| `ecosystem` | A larger ecosystem or umbrella initiative |
| `project` | A project or initiative |
| `product` | A product, application or deliverable |
| `technology` | A framework, language or technical foundation |
| `token` | A token or gas token |

## Customizing project cards

Project rows are rendered by `ProjectNodeRow` in `src/components/ProjectTree.tsx`. The component currently renders the category icon, name, optional description, category badge and optional external link.

Entity metadata already has optional `image` and `tags` fields, making it possible to add richer cards without changing the underlying hierarchy format.

## Deployment

ProjTree is a static Vite application and can be deployed to any static hosting provider that supports an SPA fallback. Build with `npm run build` and publish `dist/`.

## Roadmap

See [ROADMAP.md](./ROADMAP.md) for planned milestones and completion status.
