---
name: qavajs
description: "Use when creating new QavaJS + Playwright tests, updating page objects/memory constants, or debugging failing scenarios and flaky runs in this repository. Keywords: qavajs, cucumber, playwright, feature file, step, locator, debugAgent, ARIA snapshot, failing test."
---

# QavaJS Test Automation

## Purpose

Create and debug automated tests for this repository using the existing QavaJS + Playwright conventions.

## Repo Conventions

- Test entry is `playwright.config.ts` with `testMatch: 'cucumber.config.ts'`.
- QavaJS config is in `cucumber.config.ts`.
- Feature files are in `features/**/qavajs.feature`.
- Step hooks are in `steps/*.ts`.
- Page object model is in `page_object` folder.
- Shared constants/memory live in `memory/index.ts`.
- Debug project is `debugAgent` and runs scenarios tagged with `@debugAgent`.

## Page Discovery Requirement

Before creating or updating locators/page objects, use the **playwright-cli** skill to discover page structure and interactive elements.

- Run discovery first for new pages, changed UIs, or flaky selectors.
- Capture stable role/label/text targets and only then add locator definitions.
- Prefer discovered robust selectors over brittle CSS chains.
- If discovery and implementation disagree, trust discovery output and adjust page objects/steps.

## Page Object Locator Guide

Create page objects in `page_object/index.ts` using one of these locator types.

### 1) Simple locator

Use for stable selectors without dynamic arguments.

```ts
import { locator } from '@qavajs/playwright';

class App {
   LoginButton = locator('#login-button');
   AppLogo = locator('.app_logo');
}
```

### 2) Template locator

Use when selector depends on an argument from feature text.

```ts
import { locator } from '@qavajs/playwright';

class App {
   Product = locator.template(name => `.inventory_item:has-text("${name}")`).as(Product);
}

class Product {
   AddToCart = locator('[data-test^=add-to-cart]');
}
```

Example step path: `I click 'Product (Sauce Labs Backpack) > Add To Cart'`

### 3) Native locator

Use for advanced Playwright-native logic that cannot be expressed with simple/template selectors.

```ts
import { locator } from '@qavajs/playwright';

class App {
   ItemByRole = locator.native(({ parent, argument }) =>
      parent.getByRole('button', { name: argument })
   );
}
```

Example step path: `I click 'Item By Role (Checkout)'`

### Locator selection order

1. Prefer **simple** locators first.
2. Use **template** locators for argument-driven elements.
3. Use **native** locators only for complex Playwright logic.

## Allowed Change Scope

When implementing tests:

1. Add/modify scenarios in `features/qavajs.feature` (or another feature file under `features/`).
2. Update `page_object` only when selectors/components are missing.
3. Update `memory/index.ts` only when new app constants are needed.
4. Update `steps/*.ts` only when custom hooks/steps are required.
5. Do not introduce a new framework or alternate runner.

## Built-in QavaJS Steps Policy

- Always prefer built-in QavaJS steps before creating custom steps.
- Reuse existing step phrasing from feature files whenever possible.
- Add or modify files in `steps/*.ts` only if no built-in step can satisfy the need.
- If a custom step is unavoidable, keep it minimal and aligned with existing style.

### Approved Built-in Steps (to be extended)

Use this list first when authoring scenarios. The user will add to this list later.

- `I open {string} url`
- `I type {string} to {page object}`
- `I click {page object}`
- `I expect text of {page object} to equal {string}`
- `I expect {page object} to be visible`
- `I expect {page object} not to be visible`
- `I expect number of elements in {page object} collection to equal {string}`

## Workflow: Create Tests

1. Analyze requested user behavior and map it to existing page object fields.
2. Use the **playwright-cli** skill to discover page structure when adding/changing locators.
3. Prefer steps from the "Approved Built-in Steps" list and other known built-in QavaJS steps.
4. Reuse existing Given/When/Then phrasing already used in `features/qavajs.feature`.
5. Add the minimal scenario steps needed (no redundant actions/assertions).
6. If a locator is missing, add it to `page_object` folder in existing naming style.
7. If a new configurable URL/constant is needed, add it in `memory/index.ts`.
8. Run targeted validation:
   - Debug tagged run: `npx playwright test --project debugAgent`

## Workflow: Debug Failing Tests

1. Reproduce failure first with:
   - `npx playwright test --project debugAgent`
2. Inspect outputs from:
   - Terminal (URL + ARIA snapshot)
3. Classify root cause:
   - Selector drift (fix page object in `page_object` folder)
   - Incorrect expected value in feature
   - Missing wait/state sync (prefer framework assertions over arbitrary sleeps)
   - Environment/test data issue
4. Apply the smallest fix at root cause.
5. Re-run the smallest relevant scope, then run broader suite if needed.

## Implementation Rules

- Keep current coding style and naming.
- Prefer deterministic assertions and stable selectors.
- Avoid adding unrelated refactors.
- Keep scenarios readable in business language.
- If uncertainty exists, propose 2-3 plausible interpretations and proceed with the simplest one aligned to current patterns.

## Response Contract

When this skill is used, return:

1. What was changed.
2. Why this fix/test design matches framework conventions.
3. Which command was used to validate.
4. Any remaining risk (if validation could not be fully executed).
