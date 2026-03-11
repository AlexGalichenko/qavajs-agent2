# qavajs-agent2
qavajs-agent

## Copilot Skill + Agent for Test Automation

This repository now includes a Skill and custom Agent for creating and debugging automated tests with the existing QavaJS + Playwright setup.

- Skill: `.github/skills/qavajs-test-automation/SKILL.md`
- Agent: `.github/agents/qavajs-test-debug.agent.md`

### What it does

- Creates/updates BDD scenarios using existing feature-step style.
- Adds missing selectors in `page_object/index.ts` when needed.
- Uses existing debug flow with `debugAgent` project and debug hooks.
- Applies minimal root-cause fixes for failing tests.
- Includes page object authoring guidance for simple, template, and native locators in `.github/skills/qavajs-test-automation/SKILL.md`.

### Suggested prompts

- `Use qavajs-test-automation to add a scenario for invalid checkout postal code.`
- `Use qavajs-test-automation to debug the failing login scenario and fix root cause.`
- `Use qavajs-test-debug agent to investigate flaky cart badge assertions.`

### Validation commands

- `npx playwright test`
- `npx playwright test --project debugAgent`
