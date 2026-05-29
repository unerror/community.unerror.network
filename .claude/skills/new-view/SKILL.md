---
name: new-view
description: Scaffold a new Next.js App Router route in Unerror the canonical way — a route folder with a thin page.jsx that imports a matching <NameView /> from app/_components/views/. Use when adding a new top-level page/route.
disable-model-invocation: true
---

# new-view

Scaffold a new route following Unerror's locked routing convention.

## The convention (from CLAUDE.md)

> New route = folder with a `page.jsx` that imports `<NameView />` from
> `app/_components/views/`. Don't put substantial JSX in `page.jsx`.

So every route is two files:
1. `app/<route>/page.jsx` — a thin wrapper, nothing but the import + render.
2. `app/_components/views/<Name>View.jsx` — the actual page body.

Folders starting with `_` are private/colocated and are NOT routes.

## Steps

1. **Get the route name.** From the user's argument (e.g. `/new-view settings`
   → route `settings`, view `SettingsView`). Convert:
   - route folder = kebab/lowercase of the name
   - view component = PascalCase + `View` suffix

2. **Check for collisions.** Confirm `app/<route>/` and
   `app/_components/views/<Name>View.jsx` don't already exist. If they do, stop
   and tell the user.

3. **Create the view** at `app/_components/views/<Name>View.jsx`. Look at an
   existing sibling (e.g. `HomeView.jsx`, `FeedView.jsx`) first and match its
   structure: shared primitives from `app/_components/` (Btn, Badge, Avatar,
   Icon…), data from `app/_lib/data.js` fixtures, **CSS tokens only — never
   hardcoded colors**. Keep it minimal but real, not a `TODO` stub.

4. **Create the thin page** at `app/<route>/page.jsx`:
   ```jsx
   import { <Name>View } from "@/app/_components/views/<Name>View";

   export default function Page() {
     return <<Name>View />;
   }
   ```
   (Match the export style — named vs default — used by existing views.)

5. **Report** the two files created and remind the user the route is now live at
   `/<route>` under the public Shell (unless it should opt out, like `admin/`).

## Guardrails

- Don't put substantial JSX in `page.jsx`.
- Don't sprinkle `fetch` into the view — use `app/_lib/data.js` fixtures; that
  shape is the working API contract.
- Use `var(--…)` tokens, never literal colors (a PreToolUse hook enforces this).
