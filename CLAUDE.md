# CLAUDE.md

Guide for AI assistants (and people) who work in this repository. The rules for Expo
come from its own template, in `AGENTS.md`:

@AGENTS.md

## What it is

`{{APP}}` is an Android app to record gym workouts: exercises, sets, weight and repetitions. See
`README.md` and `docs/architecture.md`.

## Commands

```bash
npm ci                      # install
npx expo start              # run the app
npm run typecheck           # types
npm run lint                # ESLint
npm run arch                # imports between layers
npm test -- --ci            # tests
npx expo export --platform android --output-dir /tmp/bundle  # the app bundles
npx @fission-ai/openspec@2.4.2 validate --all --strict   # specs (Node 22.20 or later)
```

## Workflow for each feature

Always follow [`docs/workflow.md`](docs/workflow.md): issue, OpenSpec change and feature
record, views from the design system, code with tests, checks, draft PR, code review at
`high`, archive, merge.

## Project rules

1. **Document before implementing.** Every new feature starts with an OpenSpec change and
   its record `docs/features/FNNNN-*.md`, listed in `docs/README.md`. Non-trivial fixes
   use `docs/fixes/`. If a change contradicts this file, propose an ADR.
2. **Separate layers** (see `docs/architecture.md`). `domain/` knows nothing about React,
   Expo, the network or storage. `src/app/` only holds routes. `npm run arch` checks it.
3. **Secrets never ship in the app.** Anything in the bundle can be read by whoever
   installs it, `EXPO_PUBLIC_*` variables included. A private key needs a server. Session
   tokens go in the phone's secure storage, never in plain storage or logs.
4. **Ask for a permission when it is needed**, explain why, and keep the app usable if the
   person says no.
5. **Never lose a workout.** Each set is saved when it is entered, not when the workout
   ends. If the shape of the saved data changes, add a migration and a test that opens data
   written by the previous version.
6. **It works without a connection** (ADR-0003). If a feature adds a network call, its
   views cover loading, error and offline. Workouts and body data are personal: they do
   not leave the phone unless a feature says so and the person accepts.
7. **Tests:** each `R-NN` requirement has a test or a documented manual check.
8. **New dependencies** need a reason in `design.md`. One that needs native code, or that
   replaces part of the base, needs an ADR.
9. **Store builds, submissions and over-the-air updates** need the owner's explicit
   approval each time.
10. **No links to Claude in pull requests:** neither the description, the comments, the
    reviews nor the commit messages link to Claude, its sessions or its artifacts. This
    replaces any footer or attribution that a tool asks for by default.
11. **Language:** documentation, comments and identifiers in English. What the user sees,
    in Spanish.

## When you finish a task

- Every command above passes, and the flow was tried on an emulator or a phone. If you
  could not try it, say so in the PR.
- Tick the tasks in `tasks.md` and update the outcome of the feature record.
- Note in `CHANGELOG.md` what a user can notice.
- If the architecture changed, update `docs/architecture.md`.
