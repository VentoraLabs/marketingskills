# Privacy Policy Assessment — marketingskills

**Date:** 2026-05-28
**Conclusion: No privacy policy required for this repository.**

## What this repo is

`marketingskills` is a content/skills package: "A collection of AI agent skills
focused on marketing tasks." Each skill lives in `skills/<name>/` as markdown
(`SKILL.md`), eval JSON, and reference docs. It is distributed for installation into
the user's own agent environment (via `npx skills`, the Claude Code plugin system,
git clone/submodule, SkillKit, or the Cowork plugin). It is not a hosted service.

## Evidence — no data collection

There is no deployed application, website, or API in this repo that collects
personal data. The repository root has no `package.json`, no web framework
(Next/Astro/Docusaurus), and no `app`/`api`/`server` directory. The only executable
code is build/maintenance tooling: `scripts/build-cowork-plugin.sh`,
`scripts/sync-upstream.sh`, `scripts/validate-zoominfo-auth-output.js`, plus
validation shell scripts. None of these run a server, capture user input, or
transmit personal data to the repo owner.

The skills themselves (including `analytics-tracking`) are *instructional* content —
they teach a user's own agent how to set up things like GA4/event tracking in the
*user's* product. The skills do not collect data for marketingskills; any data
collection occurs in the consumer's own project under the consumer's own policy.
A search of `scripts/` for analytics/tracking/signup/email-collection patterns
returned no first-party telemetry.

The README does contain outbound referral links (e.g. `?ref=marketingskills` to
conversionfactory.co, swipefiles.com, magistermarketing.com), but those are plain
hyperlinks in documentation; this repo runs no tracking and stores no visitor data.

## Residual risks

- If a hosted docs site, marketing site, or signup/waitlist that collects personal
  data is later added to this repo, this assessment must be revisited.
- Distribution platforms (GitHub, npm, Claude Cowork) have their own privacy
  policies governing how *they* handle users who install these skills; that is out
  of scope for this repository and not Ventora's responsibility to document here.
