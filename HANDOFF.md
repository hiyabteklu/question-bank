# HANDOFF: Running Log

Read this before starting. Add a short entry at the bottom when you finish a session. Keep entries to a few lines. Do not rewrite older entries.

## Current status

- Repo is set up with rules and structure.
- The exam map is done: see `EXAM_MAP.md` and the `INFO.md` file in every exam folder under `questions/`. It was built from file names only (Collection.zip, 54 files: 49 docx and 5 PDF).
- Question content is **not converted or uploaded yet**. `TASKS.md` is empty until chunk files exist.
- Deadline for the full job: 2026-12-08 (tomorrow as of setup on 2026-12-07).

## Decisions so far

- Output format: markdown blocks as defined in `RULES.md` section 6, math in LaTeX. The app's required format (for example JSON fields) is not confirmed yet. If it is confirmed, convert with a script later instead of changing the rules mid-job.
- Questions with images stay in the same chunk files, with image references. Agents that cannot see the images must flag, not guess.
- Progress is tracked by the presence of solution files, not by editing a shared list.
- Folder layout is `questions/<year>/<stream>/<subject>/` for regular exams and `questions/pilot/<year>/<subject>/` for pilot exams.

## Open items

- Convert the papers and add chunk files (`part-NN.md`) and images (`media/`).
- Audit each paper for missing questions (see "To check" in `EXAM_MAP.md`) and record the real question count in its INFO.md.
- Generate `TASKS.md` from the chunk files.
- Confirm the app's required output format.
- Test whether the GitHub connector in a free-tier chat can read images from the repo. If it cannot, image chunks must be solved by attaching the image files directly in the chat. Record the result here.

## Mismatches to review

(none yet)

## Session log

- 2026-12-07: Repo created, README, RULES, TASKS, HANDOFF and folder structure added. No questions solved yet.
- 2026-12-07: Exam map added from the names in Collection.zip (folders, INFO.md per exam, EXAM_MAP.md). No file contents read.
