# AGENTS.md

React hooks, provider and component for copying with the Clipboard API. Public API only through `src/index.ts`.

## Layout

- Types: `src/types/<name>.ts`, re-exported from `src/types/index.ts`
- Tests: `src/<name>.test.{ts,tsx}`, next to the file they test
- React 18 is the floor. No React 19 only APIs (`use`, `<Context value>`)
- Build: tsup to `dist/` (ESM `.mjs`, CJS `.js`, `.d.mts` + `.d.ts`)

## Tests

- `renderHook` for hooks, `render` + `userEvent` for components
- `userEvent.setup()` replaces `navigator.clipboard`. Call it before stubbing
- `build.test.ts` runs the tsup CLI in a child process. The shared jsdom setup breaks the node environment
- Stub browser globals with `vi.stubGlobal`. Restore with `vi.unstubAllGlobals()` in `afterEach`

## Lint

- Existing violations live in `eslint-suppressions.json`. Fix them, then run `npm run lint -- --prune-suppressions`

## Dependencies

- Run `npm audit fix` after bumps
- Blocked: TypeScript 7 (typescript-eslint needs <6.1)
- tsdown installs on npm 11. Moving the build off tsup is a separate change, since output names change
- `engines` is the consumer floor, not the dev Node version

## Verify

`npm run test:ci`, `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm run build`

Packaging changes: also run `npm run check:package` (publint + attw)

## Git

- A shipped change adds an entry under `## [Unreleased]` in `CHANGELOG.md`: `npm run release -- draft`, then edit. Dev-only changes add none
- A push to main with entries under `[Unreleased]` releases: `Removed` cuts a major, `Added`, `Changed`, `Deprecated` a minor, `Fixed`, `Security` a patch. `**Breaking:**` in an entry also cuts a major
- Never edit `version` or released `CHANGELOG.md` sections by hand
- npm publishes through trusted publishing (GitHub OIDC). No `NPM_TOKEN` secret
- Run `git pull --rebase origin main` before pushing

## Docs

- README stays lean: why, install, quick start, API, requirements. Depth goes in `docs/*.md`
- Long examples go in `<details>`
- Prose: lead with the point, paragraphs under 240 characters, no em dashes, no filler
