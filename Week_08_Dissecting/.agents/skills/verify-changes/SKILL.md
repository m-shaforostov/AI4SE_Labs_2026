---
name: verify-changes
description: Verify pending code changes against the task before committing. Use when explicitly invoked.
---

Review staged and unstaged changes and identify relevant untracked files.

- Check the changes against the task and the applicable AGENTS.md instructions.
- Flag unrelated edits, unnecessary abstractions, and dependencies that lack justification.
- Run the smallest set of existing tests or checks that exercises the changed behavior.
- Report actionable findings first, with file and line references where possible.
- List the checks that ran and their results. Say what remains unverified.

Keep this workflow read-only. Report findings without editing files or creating commits.
