# Context

Bun monorepo (Bac). I'm replacing the old server `apps/api` with a new one in `apps/server`, mirroring the code style and architecture of my other project: `C:\Users\Tigana\Desktop\PROJECTS\sanabor` (look at `apps/server` and `packages/contracts`). Setup and auth are finished. Now I add new logic one model at a time.

## Where things go

- New: `apps/server`, `packages/db2`, `packages/contracts2`, `packages/redis`, `packages/env`
- Old, don't touch: `apps/api`, `packages/db`, `packages/contracts`. Read them only for old business rules.
- Ignore `apps/admin` and its mismatch with the new server for now.

## Before coding

- If anything in my request is unclear or missing, ask me before you start writing code.
- Give me a heads-up if you notice a problem or something I may have overlooked.
