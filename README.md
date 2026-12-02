# Meal Prep Helper

A phone-first web app for a Mon–Fri lean-bulk meal plan (2,500 kcal / 150 g protein) cooked in a single 3-hour Sunday session.

- **Today**: the day's 6 meals; tap to mark eaten; kcal / protein / fiber progress
- **Groceries**: checklist by store section, quantities scaled to your targets and swaps
- **Cook**: the Sunday plan one step at a time, with quantities per step and built-in timers
- **Recipes**: full 5-day batch recipes
- **More**: storage and reheating, daily targets, swaps, reset week

The full plan (portions, nutrition table, cook schedule) is in [brief.md](brief.md).

## Stack

| Layer | Choice |
|---|---|
| UI | React 18 browser build + [htm](https://github.com/developit/htm) (JSX-like templates, no build step) |
| Hosting | Published as a private claude.ai Artifact |
| Sync | The artifact's `db` capability (Firestore-style doc store with live `onSnapshot`), under the viewer's private `data/users/<uid>/` path |
| Fallback | `localStorage` when the doc store isn't available (e.g. opened outside claude.ai) |

Everything is one file: `meal-prep.html`.

## Architecture

```
CATALOG (foods per 100 g, base meals, swaps, cook steps)
   │
   ▼
PLAN ENGINE  derive(prefs) → meals + macros, groceries, recipes, cook steps   (pure functions)
   │
   ▼
REACT VIEWS ──dispatch──▶ STORE {prefs, week} ──debounced update()──▶ SyncAdapter
                              ▲                                        ├─ db (claude.ai)
                              └──────────── onSnapshot ────────────────┘─ localStorage
```

- **Two docs**: `mealprep-prefs` (targets, swaps) and `mealprep-week` (meals eaten, grocery ticks, cook step). Ticks are stored as boolean maps, so `update()` deep-merges them and edits from two devices don't overwrite each other.
- **Writes**: local-first, debounced 300 ms, at most one write in flight per doc. Last writer wins per field.
- **Target scaling**: kcal and protein are linear in two factors, α (chicken, eggs, yogurt) and β (rice/quinoa). The engine solves the 2×2 system exactly, clamps the factors, and rounds portions to 5 g. It scales by the change from 2,500 / 150, so the plan's ~17 g protein buffer stays.
- **Timers** are per device. Each stores its end time, so it survives the screen locking.

## Run locally

Open `meal-prep.html` in a browser. Sync is off outside claude.ai, so state stays in `localStorage`.

## Test

```sh
node test/engine.test.js
```

This checks the baseline plan (≈ 2,498 kcal / 167 g protein / 43 g fiber), target scaling, swaps, grocery quantities, and the merge helper.
