# An unattended lead writes this product's `.claude/` source

Part of this product's own source sits under `layers/*/.claude/`. The tool's permission mode refuses an unattended lead
any write there ([headless lead](../knowledge/headless-claude-lead.md)), and the process states no way to do it. A
change to that source stops and waits for the owner.

The idea: a stated way for such a change to be written, agreed before the run starts. A lead does not work around a
refusal on its own.

[R48](../../ROADMAP.md#items) tells a launched lead about the limit; this idea is how the work then gets done.

To settle:

- Is the owner asked at each launch, or is there a standing rule?
- What keeps the route to source only, away from the installed team under `.claude/`?
