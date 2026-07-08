# AGENTS.md

Repository for the "Understanding TypeScript" Udemy course. Educational codebase containing standalone TypeScript example files organized by topic under `projects/`.

## Environment

- **Node.js** `24.16.0` and **npm** `11.13.0` are installed.
- **TypeScript** `6.0.3` is installed globally (`npx tsc` / `tsc`); there is **no `package.json`**, no local dependencies, and no lockfile.
- **React 19** is referenced in the README for later sections but no React code is present yet.

## Build / Lint / Test Commands

There is no package.json, so there are **no npm scripts**, **no test runner**, and **no linter/formatter** configured. Do not assume `npm run lint`, `npm test`, `eslint`, or `prettier` exist.

### Type-check / compile a project

The only `tsconfig.json` lives at `projects/compiler-configuration/tsconfig.json`.

```bash
# Type-check the compiler-configuration project (emit to dist/)
tsc -p projects/compiler-configuration/tsconfig.json

# Type-check WITHOUT emitting output
tsc -p projects/compiler-configuration/tsconfig.json --noEmit

# Run the compiled output
node projects/compiler-configuration/dist/app.js
```

### Type-check a single file

```bash
tsc --noEmit --strict --target esnext --module nodenext --moduleDetection force projects/basics/functions.ts
```

### Run a single file directly (no test framework exists)

This repo does **not** have a test framework. Files are standalone example scripts run via Node:

```bash
tsc <path-to-file>.ts && node <path-to-file>.js
# or use ts-node / node --experimental-strip-types if available:
node --experimental-strip-types projects/basics/functions.ts
```

If a file relies on DOM APIs (e.g. `document.getElementById` in `form.ts`, `basics.ts`), it is browser-only and cannot be executed in Node — type-check it with `--lib dom` instead.

## Project Layout

```
TypeScript/
├── README.md
├── AGENTS.md
└── projects/
    ├── compiler-configuration/
    │   ├── tsconfig.json          # the single canonical tsconfig
    │   └── src/app.ts
    └── basics/
        ├── basics.ts
        ├── functions.ts
        ├── array-objects.ts
        ├── optional.ts
        ├── unknown.ts
        ├── sepcial-types.ts        # note: filename typo "sepcial" — keep as-is
        ├── choices.ts
        └── form.ts
```

New topic folders should follow the same pattern: a sub-directory under `projects/` containing one or more standalone `.ts` example files.

## TypeScript / tsconfig Conventions

`projects/compiler-configuration/tsconfig.json` is the canonical config. Key settings (respect these when adding files that should be compiled under it):

- `module: nodenext`, `target: esnext`, `isolatedModules: true`, `moduleDetection: "force"`
- `strict: true` — all strict flags on (noImplicitAny, strictNullChecks, strictFunctionTypes, etc.)
- `noUncheckedIndexedAccess: true` — indexing `arr[i]` returns `T | undefined`
- `exactOptionalPropertyTypes: true` — optional `{ x?: T }` requires *omitting* the key, not passing `undefined`
- `verbatimModuleSyntax: true` — type-only imports **must** use `import type { T }` (or inline `import { type T }`)
- `noUncheckedSideEffectImports: true` — side-effect imports must resolve to a real module
- `sourceMap`, `declaration`, `declarationMap` enabled; `skipLibCheck: true`
- `types: []` — no ambient `@types/*` are auto-included; add `@types/node` explicitly if needed
- `rootDir: ./src`, `outDir: ./dist`

Prefer `unknown` over `any`. Narrow with `typeof`, `in`, and type guards rather than casting. Use `as` casts sparingly and only after narrowing (see `form.ts`).

## Code Style

### Naming
- **camelCase** for variables and functions: `userName`, `generateError`, `didProvideInput`
- **PascalCase** for types, interfaces, and enums: `User`, `Users`, `Role`, `RoleType`
- File names are **kebab-case**: `array-objects.ts`, `sepcial-types.ts` (do not "fix" existing filenames)

### Types
- Annotate function parameters and return types explicitly (`function add(a: number, b: number): number`).
- Prefer `type` aliases for object shapes (`type User = { ... }`) — the examples use `type`, not `interface`.
- Use union types liberally (`string | number`, `'admin' | 'user' | 'guest'`).
- Tuples for fixed-shape arrays: `[number, string]`.
- `Record<K, V>` for keyed maps.
- Prefer `unknown` over `any`; narrow before use (see `unknown.ts`).
- Use `void` for no return, `never` for functions that always throw or loop forever.

### Imports
- Use `import type` for type-only imports (required by `verbatimModuleSyntax`).
- With `module: nodenext`, use `.js` extensions in relative import specifiers when emitting.
- Keep imports minimal — most files in this repo have no imports.

### Formatting
- 2-space indentation.
- Semicolons required (tsconfig `alwaysStrict` + project style).
- Double quotes for strings (`"Max"`, `"Sports"`).
- Trailing commas in multi-line object/array literals.
- Single blank line between logical sections.

### Comments
- This is an **educational repository** — comments explaining *why* a feature works are part of the learning material and **welcome**. Each example file opens with a short explanatory comment and inline comments annotate non-obvious behavior.
- Keep comments concise and accurate; avoid restating what the code already shows.
- Uncommented "error" examples (e.g. `//add("10", 5); // Error: ...`) demonstrate compile-time errors — preserve them.

### Error handling
- Throw `new Error(message)` for failures (see `form.ts`, `optional.ts`).
- Narrow nullables with `if (!x) throw ...` or `?.` / `!` as appropriate — examples show both patterns.
- Avoid catching and swallowing errors in examples.

## Git Conventions

Recent commit messages are short, imperative descriptions of the change (e.g. "Add TypeScript examples for enums, functions, and types"). Follow that style. Do not commit unless explicitly asked.

## Important Notes for Agents

- **No test or lint commands exist.** If asked to run tests/lint, type-check with `tsc --noEmit` instead.
- Files like `form.ts` and `basics.ts` reference the DOM (`document.getElementById`) and cannot run in Node. When type-checking these standalone, pass `--lib dom`.
- Do not rename `sepcial-types.ts` — the typo is intentional/ignorable.
- When adding a new example, create a new `.ts` file under the appropriate `projects/<topic>/` folder and keep it self-contained.