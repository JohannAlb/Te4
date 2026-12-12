# TE4 Software Engineering coursework

Coursework from my upper secondary engineering diploma (Gymnasieingenjör, TE4) in Software Engineering, with a partial focus on AI-driven development. The folders follow the course modules in order, so the numbers show roughly when each one was built.

**Live demos:** https://johannalb.github.io/Te4/

## Highlights

### CPU dispatcher visualizer · [`7_module-seven/dispatcher`](7_module-seven/dispatcher)

[![Dispatcher visualizer](docs/screenshots/dispatcher.png)](https://johannalb.github.io/Te4/dispatcher/)

A simulation of three CPU scheduling strategies (FIFO, LIFO and priority-balanced) that share a fixed work capacity per clock tick across 20 processes. The browser visualizer runs all three side by side so you can watch how each one treats short, long and low-priority work.

- `dispatcher.js` is my first console version; `visualizer/sim.js` is the corrected, testable rewrite with pure step functions.
- Plain ES modules, no framework or build step.
- Tests: `cd 7_module-seven/dispatcher && pnpm install && pnpm test` (Vitest).
- [Try it live](https://johannalb.github.io/Te4/dispatcher/)

### Kanban board · [`2_kanban/kanban-1`](2_kanban/kanban-1)

[![Kanban board](docs/screenshots/kanban.png)](https://johannalb.github.io/Te4/kanban/)

A five-column kanban board in TypeScript with Vite.

- All board changes are pure functions in `src/board.ts` that return a new board, with `readonly` types so the compiler rejects in-place mutation.
- Rendering (`render.ts`), persistence (`storage.ts`, localStorage) and event handling (`main.ts`, event delegation) are kept apart.
- Drag and drop between columns, inline editing and live filtering.
- Tests: `cd 2_kanban/kanban-1 && pnpm install && pnpm test` (Vitest).
- [Try it live](https://johannalb.github.io/Te4/kanban/)

### Todo REST API · [`4_Backend/BackendTemplate`](4_Backend/BackendTemplate)

An Express 5 + MariaDB backend with a small vanilla JS front end.

- `GET`, `POST`, `PATCH /:id` and `DELETE /:id` on `/api/todos`, with input validation and parameterized SQL.
- Security headers with helmet, a central error handler, and `app.js` kept separate from `server.js` so the app can be tested without starting a server.
- Setup: copy `.env.example` to `.env`, create the database as described in the project readme (Swedish), then `npm install && npm run dev`.

### Databases · [`3_database`](3_database)

Postgres in Docker Compose with Drizzle ORM schemas and migrations. `sellingspices` models a small shop (customers, products, sales and sale lines) with foreign keys between them.

## Everything else

| Folder | What it is |
| --- | --- |
| `0_Theory/binary_converter` | Number base converter in TypeScript |
| `1_Portfolio` | Early HTML/CSS exercises: semantic HTML and a first portfolio page |
| `3_database/*` | Drizzle + Postgres exercises (`test1`, `mig-import-1`, `zimon-db`, `sellingspices`) |
| `test/2026-11-30` | Timed test: doubly linked list and binary search tree over a simulated RAM array (pointers as indices) |

## Tools

TypeScript, JavaScript, HTML/CSS, Vite, Vitest, Node.js, Bun, pnpm, Express, MariaDB, PostgreSQL, Docker Compose, Drizzle ORM, GitHub Actions, and Claude Code as an AI pair programmer.

## Contact

[LinkedIn](https://www.linkedin.com/in/johalb/)
