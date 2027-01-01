# Vision

Status: approved by the owner, 2026-11-14. The vision lines are the owner's words, shaped; the strategy points are approved.

## Why and who for

SpecDoneWright is a small team of Claude Code roles for OpenSpec projects. It is for a team or pod with a product and
engineering core that builds with AI and wants production-grade results, not vibe coding; it also works for a solo owner
doing the same. Version 0 is experimental: a planning layer (Product and the Architect) and a
delivery layer (the roles that run a change from proposal to archive), installed into a project as a pinned copy.

## Vision

- Spec-driven development turns vibe coding into production-grade code, and good product development follows high-level
  planning (vision, strategy, roadmap) that drives spec-driven delivery.
- OpenSpec was missing a layer above proposals: planning that drives them, so that proposals drafted by AI can be trusted.
- Innovation comes from a strong connection between product and engineering: Product and the Architect plan together, and
  engineers can read the higher-level docs, so they can answer product questions themselves.
- Agents are scoped to specific docs and hand off to other roles, so they do not burn tokens or drown in context.
- Small, iterative changes with reviews catch drift from expectations and validate what the AI produced; OpenSpec had no
  validation phase, so reviews, a test plan and testing are enforced here.
- The roadmap changes as the project learns, so findings from archived changes flow back up, and gaps found in OpenSpec
  become guardrails here.
- Both SpecDoneWright and what it builds lean heavily on AI, so how AI is used is tuned, not fixed: SpecDoneWright watches AI
  developments (new models, recommendations, tooling) and ships updated defaults; each project tunes its own profile and
  takes the new releases.

## Strategy

- **S1** Every change is delivered through OpenSpec proposals, so that AI output is production grade, not vibe coded.
- **S2** A planning layer (vision, strategy, roadmap) sits above proposals and drives them, so that a proposal can be trusted
  because it traces to a decision made at the level above.
- **S3** Product and engineering share the higher-level docs and plan together, so that each sees the other's side and
  engineers answer product questions themselves.
- **S4** Each role reads only its own docs and hands off, so that agents spend few tokens and work with little noise.
- **S5** Changes stay small, and every one is reviewed, test-planned and tested, so that drift from expectations and wrong AI
  output are caught early.
- **S6** Findings from each archived change go back to the roadmap, and OpenSpec gaps become team guardrails, so that the plan
  follows what is learned.
- **S7** SpecDoneWright runs a standing research track on AI developments and ships updated defaults, and each project
  tunes its own profile and takes new releases, so that both keep up as AI changes.
- **S8** Domain knowledge and architecture are gathered as they are learned, kept short and linked to the specs that hold
  the detail, so that each agent role starts with well scoped and relevant information, neither cold nor handed
  everything. Added by the owner, 2026-12-18; reworded by the owner, 2027-01-01.
- **S9** The owner steers many changes from one place, and teams run on their own, stopping the owner only where evidence
  says to, so that cost goes down while quality and output hold. Added by the owner, 2026-12-22.
- **S10** New ideas come from a role built to challenge the status quo, and Product and the Architect judge them, so that
  the project does not only extend what exists. Added by the owner, 2026-12-22.
