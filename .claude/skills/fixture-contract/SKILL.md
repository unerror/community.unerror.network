---
name: fixture-contract
description: Background knowledge on Unerror's data layer — the mock fixtures in app/_lib/data.js (and app/admin/_data/fixtures.js) ARE the working API contract. Apply whenever reading, shaping, or wiring data in views, or when introducing the real Go/Matrix backend, so field names stay stable across fixture, view, and API.
user-invocable: false
---

# fixture-contract

How data flows in Unerror today, and the rule for keeping it stable.

## The contract

The app currently has **no backend** — views render from mock fixtures:
- `app/_lib/data.js` — public app fixtures (boards, threads, posts, users…)
- `app/admin/_data/fixtures.js` — admin app fixtures

**These fixture shapes are the working API contract.** The eventual Go backend
(`apps/api`) and its JSON responses are expected to match these field names so
the views don't churn when real data lands.

## Rules to apply

1. **Match fixture field names.** When wiring real data, the API response shape
   should mirror the fixture object shape. Don't rename fields on the way in.

2. **Change all three together, deliberately.** If the real shape genuinely
   can't fit the fixture, change the **fixture + the view + the Go API** in the
   same pass — never let them drift apart. (CLAUDE.md: "If the real shape
   genuinely doesn't fit, change fixture + view + Go API together.")

3. **No `fetch` sprinkled into views.** Mock data lives in the fixture modules;
   views import from there. When swapping in real data, replace the fixture
   imports at the seam — don't scatter `fetch` calls through view components.
   (Per the open "Frontend data layer" decision, the lean is a thin custom store
   over the single WebSocket subscription, with `fetch`+`useState` for the rare
   one-shot REST call — not a per-view polling pattern.)

4. **Preserve the forum semantics.** Field names should keep carrying the
   old-school forum model: board/thread/post hierarchy, signatures, post counts,
   rep. Rep and post counts are **projections** (computed server-side), not
   fields authored anywhere in Matrix events.

## When introducing the backend

Map fixture fields → projection tables (boards, threads, posts, memberships,
read positions) described in `docs/`. The API layer's job is to hand the
frontend objects shaped like the fixtures it already consumes.
