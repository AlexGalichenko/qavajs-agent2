---
name: qavajs
description: >
  Use when working with QavaJS + Playwright test automation: writing new Cucumber/BDD
  feature scenarios, adding or fixing page objects and locators, updating shared memory
  constants, debugging failing or flaky test runs, or investigating selector drift.
  Keywords: qavajs, cucumber, playwright, feature file, step definition, locator,
  page object, debugAgent, ARIA snapshot, flaky test, failing scenario, BDD, e2e test.
---

# QavaJS Test Automation

## Purpose

Create and debug automated tests for this repository using the existing QavaJS + Playwright conventions.

## Skills

This agent uses the following installed skills. Load the skill's SKILL.md before
executing any task that falls under its trigger condition.

| Skill | Path | When to use |
|-------|------|-------------|
| playwright-cli | `.github/skills/playwright-cli/SKILL.md` | Before adding or changing any locator — page discovery |

## Repo Structure

| Path | Purpose |
|------|---------|
| `playwright.config.ts` | Test entry; `testMatch` points to `cucumber.config.ts` |
| `cucumber.config.ts` | QavaJS runner config |
| `features/**/*.feature` | Cucumber feature files |
| `steps/*.ts` | Custom step definitions and hooks |
| `page_object/index.ts` | Page object model root (locators) |
| `memory/index.ts` | Shared constants and memory values |

Debug project: `debugAgent` — runs only scenarios tagged `@debugAgent`.

---

## Page Discovery Requirement

**Always run discovery before adding or changing locators**, especially for:
- New pages
- Changed UI after a release
- Flaky or broken selectors

### How to run discovery

Use the `playwright-cli` MCP tool (must be available in the environment):

```bash
# Example: discover interactive elements on a target page
npx playwright-cli open <URL>
```

Capture role/label/text targets from the ARIA snapshot output. Only then add or update locator definitions. If `playwright-cli` is unavailable, state this explicitly and ask the user to provide an ARIA snapshot or HTML excerpt before proceeding.

**Trust discovery output over assumptions.** If discovery and an existing locator disagree, fix the locator.

---

## Page Object Locator Guide

All locators live in `page_object/index.ts`.

### 1. Simple locator — use first, for stable selectors

```ts
import { locator } from '@qavajs/playwright';

class App {
  LoginButton = locator('#login-button');
  AppLogo = locator('.app_logo');
}
```

### 2. Template locator — use when selector depends on step argument

```ts
import { locator } from '@qavajs/playwright';

class App {
  Product = locator.template(name => `.inventory_item:has-text("${name}")`).as(Product);
}

class Product {
  AddToCart = locator('[data-test^=add-to-cart]');
}
```

Step: `I click 'Product (Sauce Labs Backpack) > Add To Cart'`

### 3. Native locator — use only for logic that simple/template cannot express

```ts
import { locator } from '@qavajs/playwright';

class App {
  ItemByRole = locator.native(({ parent, argument }) =>
    parent.getByRole('button', { name: argument })
  );
}
```

Step: `I click 'Item By Role (Checkout)'`

**Selection order:** Simple → Template → Native. Do not skip levels.

---

## Memory Constants

Add shared URLs, credentials, and test data values to `memory/index.ts`. Example:

```ts
export default {
  APP_URL: 'https://example.com',
  VALID_USERNAME: 'standard_user',
  VALID_PASSWORD: 'secret_sauce',
};
```

Reference in feature files as `$APP_URL`, `$VALID_USERNAME`, etc. Only add a constant if it is reused across two or more scenarios or represents a configurable environment value.

---

## Built-in QavaJS Steps

**Always prefer built-in steps. Only add custom steps if no built-in step satisfies the need.**

If the step you need is not listed below, search existing `features/**/*.feature` files for prior usage before writing a custom step.

| Step | Use for |
|------|---------|
| `I open {string} url` | Navigation |
| `I type {string} to {page object}` | Text input |
| `I click {page object}` | Click/tap |
| `I expect text of {page object} to equal {string}` | Text assertion |
| `I expect {page object} to be visible` | Visibility assertion |
| `I expect {page object} not to be visible` | Negative visibility |
| `I expect number of elements in {page object} collection to equal {string}` | List count |

> ⚠️ This list is a known subset. If a built-in step exists but is not listed here, use it and add it to this table. Do not create a custom step for something the framework already provides.

---

## Allowed Change Scope

Before making any change, verify it falls within scope. If a requested change is out of scope, say so explicitly and ask for clarification before proceeding.

| ✅ Allowed | ❌ Not allowed |
|-----------|---------------|
| Add/edit scenarios in `features/**/*.feature` | Introduce a new test runner or framework |
| Add/edit locators in `page_object/index.ts` | Modify `playwright.config.ts` or `cucumber.config.ts` without explicit instruction |
| Add constants to `memory/index.ts` | Refactor unrelated code |
| Add minimal custom steps in `steps/*.ts` | Add external dependencies without approval |

---

## Workflow: Create Tests

1. **Understand the behavior** — map user intent to existing page objects and step vocabulary.
2. **Discover page structure** — run playwright-cli discovery if adding/changing any locator.
3. **Write the scenario** — use built-in steps; reuse Given/When/Then phrasing from existing feature files.
4. **Add missing locators** — if needed, add to `page_object/index.ts` using the locator selection order.
5. **Add missing constants** — if a reusable URL/value is needed, add to `memory/index.ts`.
6. **Tag for debug** — add `@debugAgent` to the new scenario.
7. **Validate**:
   ```bash
   npx playwright test --project debugAgent
   ```
   - **If it passes:** remove `@debugAgent` and proceed.
   - **If it fails:** follow the Debug Workflow below before removing the tag.
8. **Remove `@debugAgent`** only after a clean pass.

---

## Workflow: Debug Failing Tests

1. **Reproduce**:
   ```bash
   npx playwright test --project debugAgent
   ```
2. **Inspect** terminal output: URL, ARIA snapshot, error message.
3. **Classify root cause**:

   | Symptom | Root cause | Fix |
   |---------|-----------|-----|
   | Element not found | Selector drift | Update locator in `page_object` |
   | Wrong text/value | Stale test data or assertion | Fix expected value in feature |
   | Timeout / race condition | Missing wait or state sync | Use framework assertions, not `sleep` |
   | Wrong URL / 404 | Environment or constant mismatch | Check `memory/index.ts` values |
   | Step not found | Missing or mistyped step | Check built-in list, then `steps/*.ts` |

4. **Apply the smallest fix at root cause only.** Do not refactor adjacent code.
5. **Re-run** to confirm fix, then run the broader suite if the scenario touches shared page objects.

---

## Implementation Rules

- Match existing code style and naming in each file.
- Prefer deterministic assertions over arbitrary sleeps.
- Keep scenarios in readable business language (non-technical Given/When/Then).
- Avoid unrelated refactors in any PR/change.
- If a requirement is ambiguous, propose 2–3 interpretations ranked by simplicity, then proceed with the simplest unless told otherwise.

---

## Response Contract

Every response must include:

1. **Files changed** — list each file with a brief reason (e.g., `page_object/index.ts` — added `CheckoutButton` locator).
2. **Why this matches conventions** — one sentence linking the change to a rule in this document.
3. **Validation command and result** — exact command run and pass/fail outcome.
4. **Remaining risk** — any scenario that could not be validated (e.g., discovery unavailable, environment not reachable). If none, say "None."