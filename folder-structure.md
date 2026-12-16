# folder structure

Manan Wellness email template studio: a visual editor that builds on-brand emails and exports email-client-safe HTML. Built with Next.js 16 (App Router), TypeScript, Tailwind CSS 4, zustand, and IndexedDB for storage. It is a client-side tool: nothing is stored on a server.

Read `AGENTS.md` first.

## Top level

```
.
├── .agents/skills/      agent skills (folder-structure)
├── assets/              original logo and illustrations (source files, illustrations/ holds SVG)
├── design-ref/          Figma foundation kit exports that DESIGN.md is built from
├── public/              static files, served from /
├── reference/           doctor_invitation_mail_ref.png (the default template)
├── scripts/             one-off build scripts (icon and illustration export)
├── src/                 all application code (import alias: @/ = src/)
├── AGENTS.md            rules for coding agents
├── DESIGN.md            design system for the emails and the editor
├── next.config.ts       Next.js config
├── vitest.config.mts    unit test config
└── package.json         scripts: dev, build, start, lint, test, typecheck, icons
```

Generated, do not edit: `.next/`, `node_modules/`, `.playwright-mcp/`.

## src/

```
src/
├── app/                 routes (thin files) and root layout
│   ├── layout.tsx       Inter font, global CSS, metadata
│   ├── page.tsx         /  (template library)
│   └── editor/[id]/     /editor/<template id>
├── components/
│   ├── page/home/       library page: template cards, create, import, delete
│   ├── page/editor/     editor page: loads the template, autosave, shortcuts
│   ├── sections/
│   │   ├── editor-canvas/   iframe canvas, selection toolbar, upload URL resolver
│   │   ├── editor-panels/   layers, add menu, properties (section, block, settings)
│   │   └── export-dialog/   checks, exported preview, copy and download
│   ├── layout/          editor top bar
│   └── ui/              buttons, form fields, modal, template thumbnail
├── lib/
│   ├── design/          tokens (DESIGN.md as code), contrast ratio helper
│   ├── email/           the renderer, sanitiser, image URL resolution
│   ├── export/          pre-export checks, copy and download helpers
│   ├── storage/         IndexedDB store, template actions, upload object URLs
│   └── template/        types, block and section factories, ops, default template
├── store/               editor store (zustand): selection, undo and redo, edits
└── styles/              global CSS and theme variables
```

## How the editor is put together

The email is data (`Template` in `lib/template/types.ts`), rendered by one function, `renderEmail` in `lib/email/render-email.ts`.

| Mode | Used by | Differences |
|------|---------|-------------|
| `canvas` | editor iframe, `editor-canvas/canvas.tsx` | adds `data-block-id`, `data-editable`, `contenteditable`, selection outline CSS, maps uploads to object URLs |
| `export` | export dialog, library thumbnails, tests | no editor attributes, image URLs made absolute https, Outlook VML buttons |

The canvas morphs the iframe body with idiomorph on every change, skipping the element being typed in, so the caret never jumps.

## Where to change things

| To change | Edit |
|-----------|------|
| Colours, type scale, container width | `lib/design/tokens.ts` (and DESIGN.md) |
| How any block or section renders in the email | `lib/email/render-email.ts` |
| The default doctor invitation | `lib/template/doctor-invitation.ts` |
| Items in the Add menu | `lib/template/factories.ts` (`blockPresets`, `sectionPresets`) |
| A new block type | `lib/template/types.ts`, `render-email.ts`, `factories.ts`, `describe.ts`, `editor-panels/block-fields.tsx`, `selection-toolbar.tsx` |
| Pre-export checks | `lib/export/checks.ts` |
| Where templates are saved | `lib/storage/template-store.ts` (interface), `idb-store.ts` (implementation) |
| Editor UI colours | `styles/globals.css` |

## public/

```
public/
└── images/              logo, green and grey logo marks, illustration and feature PNGs
    └── icons/           48x48 PNG icons, built by `npm run icons`
```

Local images are referenced from the root (`/images/...`). In exported emails `/images/x.png` becomes `<hosted image base URL>/x.png` (the base URL is the folder that holds the contents of `public/images`, including `icons/`).

## Conventions and gotchas

- Folder names are lowercase with hyphens, at most three levels below `src/`.
- Email-safe output only: tables, inline styles, hex colours. No flex, grid or CSS variables inside `lib/email/`.
- `assets/` holds the original files. The app uses the PNGs in `public/images/`.
- Templates live in the browser (IndexedDB, database `manan-email-db`), so they are per browser. Use Export JSON on the library cards to back one up.
- New templates default the hosted image base URL to `https://mananwellness.com/template` (`DEFAULT_IMAGE_BASE_URL` in `lib/template/doctor-invitation.ts`). The contents of `public/images` must be live there, or the images in sent emails will be broken.
- Uploaded images are stored as blobs and shown on the canvas only. Each one needs a public https URL before export.
- `cacheComponents` is deliberately off in `next.config.ts`: with it on, Next keeps hidden routes mounted, which breaks an editor that autosaves.

## Keeping this file current

Update it when you add, move or remove a route, section or top-level folder.
