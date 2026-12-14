<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project rules

Read `folder-structure.md` before adding, moving or removing files.

Read `DESIGN.md` before changing any colour, type size or spacing. Colours and the type scale live in `src/lib/design/tokens.ts`; do not hard-code hex values elsewhere.

The email HTML is produced only by `src/lib/email/render-email.ts`. The editor canvas shows that same output in an iframe, so any change to how an email looks belongs there, not in a separate canvas component. Keep it email-safe: tables, inline styles, hex colours, no flex, grid or CSS variables. Run `npm test` after touching it.
