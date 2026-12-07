# HANDOFF: Running Log

Read this before starting. Add a short entry at the bottom when you finish a session. Keep entries to a few lines. Do not rewrite older entries.

## Current status

- Repo is set up with rules and structure.
- Question files are **not uploaded yet**. `TASKS.md` is empty until they are.
- Deadline for the full job: 2026-12-08 (tomorrow as of setup on 2026-12-07).

## Decisions so far

- Output format: markdown blocks as defined in `RULES.md` section 6, math in LaTeX. The app's required format (for example JSON fields) is not confirmed yet. If it is confirmed, convert with a script later instead of changing the rules mid-job.
- Questions with images stay in the same chunk files, with image references. Agents that cannot see the images must flag, not guess.
- Progress is tracked by the presence of solution files, not by editing a shared list.

## Open items

- Upload the converted question files and images (`questions/`, `media/`).
- Generate `TASKS.md` from the uploaded files.
- Confirm the app's required output format.
- Test whether the GitHub connector in a free-tier chat can read images from the repo. If it cannot, image chunks must be solved by attaching the image files directly in the chat. Record the result here.

## Mismatches to review

(none yet)

## Session log

- 2026-12-07: Repo created, README, RULES, TASKS, HANDOFF and folder structure added. No questions solved yet.
