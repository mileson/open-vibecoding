# Contributing

Thanks for considering a contribution to Open VibeCoding.

## Development Setup

```bash
npm install
npm test
```

## Core Principles

- Keep Open VibeCoding lightweight and avoid premature workflow complexity.
- Prefer clarification, review gates, and durable artifacts over hidden assumptions.
- Keep agent-facing behavior in `skills/` and repository-level guidance in `AGENTS.md`.
- Avoid inventing commands or expanding the workflow unless a real usage pattern justifies it.

## Before Opening a PR

Please make sure:

- tests pass with `npm test`
- new CLI behavior is covered by tests
- README or skill references are updated when user-facing behavior changes
- Changes to the public README follow the [README and visuals guide](./docs/readme-guide.md)
- sensitive values are not committed

## Reusable decision cases

Keep each case in the owning Skill’s `references/decision-cases.json`. Link it from
`SKILL.md` and add its stable ID and owner to the [practice index](skills/open-vibecoding-best-practices/references/practice-index.md).
Describe when the risk matters, how to address it, a counterexample, what to verify
and the limits of the evidence. Derive values from the project. Keep private inputs,
fixed product thresholds and keyword dispatch out of shared cases.

Run `node --test test/decision-cases.test.js` to verify the index, installation,
drift detection and repair. To evaluate behavior, try an unseen task and a similar
one outside the case's scope. Check what the agent actually read and the result
it verified. Installation alone cannot establish behavioral improvement.

## Scope Guidance

Open VibeCoding adds product, design, engineering, and testing capabilities to coding agents. Prefer changes that help users complete a concrete task with less setup or clearer evidence.
