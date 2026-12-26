# Fix template

A fix is documented when it corrects wrong behavior that is already in `main`. A trivial
error (typo, message) needs no document: the commit is enough. If the correction changes
the design of a feature, update its document in `docs/features/` too.

**How to use it:** copy to `docs/fixes/BNNNN-short-name.md` (`B` + four digits, the next
number in the index in `docs/README.md`) and add the row to the index in the same PR. A
section that does not apply says "N/A" and why.

---

# BNNNN — Fix title

| field | value |
|---|---|
| **Status** | `open` · `in progress` · `fixed` · `won't fix` |
| **Severity** | high (data loss, crash, privacy) · medium · low |
| **Author** | GitHub user |
| **Detected** | YYYY-MM-DD, by whom or how (test, real use, audit AXXXX) |
| **Fixed** | YYYY-MM-DD, version |
| **Module** | folder in `src/` |
| **Affected feature** | FNNNN |
| **Issue / PR** | links |

## 1. Symptom

What the user sees. Copy the real output or error message.

## 2. How to reproduce it

Minimal steps, screen by screen. Do not include personal data.

- **Expected:** …
- **Actual:** …
- **Environment:** app version, phone, system version, online or offline.

## 3. Root cause

Why it happens, not only where. If a design assumption was wrong, say so explicitly.

## 4. Solution

What changed and why that option. Discarded alternatives.

## 5. Regression test

| test | file | fails before the fix | passes after |
|---|---|---|---|

## 6. Impact

- Is there data saved by the faulty version that must be repaired or migrated?
- Do users need a new store build, or is an update over the air enough?
- Does the feature's documentation need an update?

## 7. History

| date | author | change |
|---|---|---|
| YYYY-MM-DD | … | created |
