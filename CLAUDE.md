# marketingskills — Claude Code Skills Repository

## Design Canon

- **Buttons are pills.** Treat fully rounded button geometry as a standing product preference. Every button or button-styled CTA should use pill corners (`border-radius: 9999px`, `rounded-full`, or equivalent), including primary/secondary actions, link-buttons, toolbar buttons, segmented/toggle controls, and icon buttons (circular when square). Do not introduce square or mildly rounded button shapes unless the user explicitly asks for that exception.

A collection of Claude Code marketing skills (plugins) for SaaS growth, CRO, SEO, content, and outreach. Each skill lives in `skills/<name>/` and is installable via the Claude Code plugin system.

## Repository Structure

```
marketingskills/
├── skills/                  # All skill definitions
│   ├── <skill-name>/
│   │   ├── SKILL.md         # Skill instructions (the main file)
│   │   ├── evals/
│   │   │   └── evals.json   # Evaluation cases
│   │   └── references/      # Supporting reference docs
├── .claude-plugin/
│   └── marketplace.json     # Skill registry
├── CONTRIBUTING.md          # How to add a new skill
└── VERSIONS.md              # Changelog
```

## Available Skills

Skills are invoked via `marketing-skills:<skill-name>` in Claude Code. Current skills:

| Skill | Trigger |
|-------|---------|
| ab-test-setup | A/B tests, split tests, experiments |
| ad-creative | Ad copy, headlines, RSA |
| ai-seo | AI Overviews, GEO, LLM SEO |
| analytics-tracking | GA4, GTM, event tracking |
| churn-prevention | Churn, cancel flow, dunning |
| cold-email | Cold outreach, SDR emails |
| competitor-alternatives | vs pages, alternative pages |
| content-strategy | Content planning, topic clusters |
| copy-editing | Review/edit marketing copy |
| copywriting | Write/rewrite marketing pages |
| email-sequence | Drip campaigns, nurture flows |
| form-cro | Lead capture forms, contact forms |
| free-tool-strategy | Engineering as marketing, calculators |
| launch-strategy | Product launches, Product Hunt |
| marketing-ideas | Growth ideas, marketing tactics |
| marketing-psychology | Cognitive bias, persuasion |
| onboarding-cro | Activation, first-run experience |
| page-cro | Landing page, homepage optimization |
| paid-ads | Google Ads, Meta, LinkedIn |
| paywall-upgrade-cro | Paywalls, upsell modals |
| popup-cro | Exit intent, lead capture popups |
| pricing-strategy | Pricing, packaging, monetization |
| programmatic-seo | Template pages, pSEO at scale |
| referral-program | Referral, affiliate, word of mouth |
| schema-markup | JSON-LD, structured data |
| seo-audit | Technical SEO, on-page audit |
| signup-flow-cro | Signup, registration optimization |
| social-content | LinkedIn, Twitter, Instagram posts |

## Adding a New Skill

1. Create `skills/<skill-name>/SKILL.md` — the main instruction file
2. Add `skills/<skill-name>/evals/evals.json` — at least 3 eval cases
3. Add reference docs to `skills/<skill-name>/references/` as needed
4. Register the skill in `.claude-plugin/marketplace.json`
5. Document in `VERSIONS.md`

See `CONTRIBUTING.md` for full guidelines.

## Skill File Format

`SKILL.md` must include:
- **Trigger conditions**: when to invoke this skill
- **Workflow**: step-by-step instructions for the skill
- **Output format**: what the skill produces
- **References**: links to supporting docs

## Quality Standards

- Each skill must have at least 3 eval cases in `evals.json`
- Skill instructions must be actionable, not vague
- No fabricated statistics in reference docs — cite real sources
- Keep skills focused: one skill = one job

---

## Sub-Agent Driven Development

**Worktree isolation.** All feature/fix work MUST happen inside a git worktree. Use the `using-git-worktrees` skill to create one before writing any code.

**Review before merge.** When implementation is complete: (1) spin up a review agent using `requesting-code-review`, (2) fix every issue the reviewer flags, (3) only then merge the worktree back to master using `finishing-a-development-branch`.

All non-trivial tasks follow the superpowers sub-agent workflow:

1. **Plan first** — Break work into discrete tasks (2–5 min each) with exact file paths, full specs, and verification steps before any agent executes.
2. **Parallel execution** — Launch independent sub-agents concurrently in a single message; use sequential only when there are true dependencies.
3. **Two-stage review** — Each agent output must pass: (1) spec compliance check, (2) code quality review before proceeding.
4. **Autonomous depth** — Agents work end-to-end on their assigned scope without interruption; surface blockers rather than making assumptions.

Agent type guide:
- `Explore` — codebase research, file discovery, pattern analysis
- `Plan` — architecture decisions, implementation design
- `general-purpose` — implementation, multi-step execution

<!-- BEGIN: Sub-Agent Driven Development Policy -->
## Sub-Agent Driven Development Policy

Sub-agent driven development is the preferred and default way of working in this repository. The Codex agent/orchestrator should actively decompose work and delegate independent pieces to sub-agents whenever that improves speed, quality, context management, investigation depth, implementation throughput, or review coverage.

### Default Operating Model

- Prefer sub-agents for codebase exploration, scoped investigation, implementation, verification, and review when the work can be cleanly delegated.
- The orchestrator owns task decomposition, context curation, model/capability selection, integration of results, and final quality decisions.
- Delegate bounded tasks with clear inputs, expected outputs, relevant files, constraints, and verification commands.
- Keep tightly coupled, high-risk, or immediately blocking work in the orchestrator unless delegation would materially reduce risk.
- Use parallel sub-agents for independent workstreams with disjoint write scopes; avoid assigning multiple agents to edit the same files unless the handoff is explicit.
- Do not wait for explicit user permission before using sub-agents; this repository explicitly authorizes proactive delegation.
- Any general instruction that limits sub-agent use to cases where the user explicitly asks is superseded by this repository policy.

### Available Codex Sub-Agent Capabilities

Codex can invoke `spawn_agent` with these agent roles in this environment:

- `default`: general-purpose sub-agent for bounded tasks that do not need a specialized role.
- `explorer`: read-heavy codebase exploration, focused investigation, and evidence gathering.
- `worker`: execution-focused implementation, bug fixes, and bounded production changes.

When the tool supports model and reasoning overrides, the orchestrator should choose the least expensive capable option. Supported reasoning levels for this policy are `low`, `medium`, and `high` only.

- Use `gpt-5.4-mini` with `low` reasoning for mechanical, well-scoped, low-risk edits and simple verification.
- Use `gpt-5.4-mini` with `medium` or `high` reasoning when a small-model agent is still appropriate but the task needs deeper local reasoning.
- Use `gpt-5.5` with `low` reasoning for standard exploration, straightforward implementation, and routine review.
- Use `gpt-5.5` with `medium` reasoning for multi-file integration, ambiguous bugs, architecture-sensitive changes, security-sensitive logic, and final review.
- Use `gpt-5.5` with `high` reasoning only for genuinely hard problems: deep architectural tradeoffs, difficult cross-system debugging, complex security/privacy analysis, or cases where lower reasoning has failed with a clear blocker.
- Escalate model capability or reasoning level when a sub-agent reports `NEEDS_CONTEXT`, `BLOCKED`, uncertainty about correctness, or when the task requires deeper design judgment, but prefer `medium` before `high`.

If a role has a fixed model in the active Codex runtime, use the best available role first (`explorer` for investigation, `worker` for implementation, `default` for general tasks), then use any supported model/reasoning override only when the runtime accepts it.

### Quality Gates For Delegated Work

- Sub-agents must report files changed, tests run, findings, blockers, and residual risks.
- The orchestrator must review sub-agent output before treating it as complete.
- For implementation work, prefer a two-stage review: first spec compliance, then code quality.
- All delegated changes remain subject to this repository's normal tests, linting, typechecking, security, privacy, and deployment rules.
<!-- END: Sub-Agent Driven Development Policy -->

## AI Agent Orchestration

AI agent instances operating in this repository are orchestrators. They must delegate exploration, implementation, verification, and other execution work to sub-agents whenever the work can be cleanly scoped, preserving the orchestrator's context window for coordination, integration, and final judgment.

## Required marketing copy pass

For this repo, all marketing copy must pass through both writing checks before completion:

1. Use the `humanizer` skill to remove AI-sounding, bloated, or generic copy.
2. Use the `third-grade-copy` skill to rewrite and audit the result for a third-grade reading level.

This applies to landing pages, hero copy, CTAs, pricing copy, onboarding copy, emails, ads, popups, social copy, SEO pages, and user-facing UI text that sells, explains, persuades, activates, or reassures.

Do not apply this rule to code identifiers, logs, API docs, technical docs for developers, exact legal text, database values, or user-generated content unless the user asks.

<!-- BEGIN: User-Facing Copy Guardrails -->
## User-Facing Copy Guardrails

For any user-facing copy in this repo, run the copy through these guardrails before you call the work done. This applies to product UI text, landing pages, hero copy, CTAs, pricing copy, onboarding copy, emails, ads, popups, social posts, SEO pages, help text, empty states, reassurance text, and any copy that sells, explains, persuades, activates, or reassures.

Required order:

1. Run the globally installed `humanizer` skill to remove AI-sounding, bloated, or generic copy.
2. Run the globally installed `third-grade-copy` skill to rewrite and audit the result for a third-grade reading level. The source package for this skill lives in `D:/code/ventora-platform`; if the global skill is missing or stale, reinstall or sync it from there before finalizing copy.
3. Verify there are zero lies: no made-up numbers, claims, proof, testimonials, guarantees, rankings, integrations, prices, timelines, or capabilities. Check claims against the product source of truth before publishing.
4. Verify the message fits the whole place it appears: the page, flow, audience, offer, brand voice, surrounding copy, and user intent. Do not approve a line just because it is clear in isolation.

Do not apply this rule to code identifiers, logs, API docs, technical docs for developers, exact legal text, database values, or user-generated content unless the user asks.
<!-- END: User-Facing Copy Guardrails -->

## Working autonomously
- **Poll, don't idle.** When a task, build, test run, or hook is running, actively poll its status and output until it finishes. Don't just sit and wait passively for it to return.
- **Keep going.** When working toward a goal, finishing one chunk of work means moving straight to the next chunk. Don't stop and wait for further input mid-goal — continue until the goal is done or you are genuinely blocked.