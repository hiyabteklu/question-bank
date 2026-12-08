# Plan (wins over every other file in urgent-task/)

Goal: 5,000+ questions solved and exported fast, with the least quota and the fewest GitHub writes.

## Mandatory rule reload before every solving task

At the start of **every new exam-solving task**, each agent must freshly fetch and read both `urgent-task/PLAN.md` and `urgent-task/SOLVE_PROMPT.md` from the current `main` branch in that same task. Do not rely on memory, a previous chat, a cached copy, a summary, or instructions copied into an earlier task. Read the complete current files before opening the exam sources or writing any solution. The solver must follow the current versions even if they differ from earlier tasks. If either file cannot be read, stop and tell the user; do not proceed from memory.

This reload is mandatory even when the same agent solved another subject or another part moments earlier.

## Two steps per exam, not three

1. **Solve** (`SOLVE_PROMPT.md`). One session reads the attached exam paper and writes question + answer + explanation in one pass. There is no separate transcription step anymore. If an older transcription already exists for the exam, it is used instead of the paper text.
2. **Export** (`EXPORT_PROMPT.md`). One short session turns the solved files into a .docx, inserting figures cropped from the paper uploaded in that chat. It runs the ready script `export_docx.js` and never reads or rewrites the solutions.

## Output size by agent

- **ChatGPT:** solve the full exam in one pass and save it as one file, `part-01.md`, covering Q1 through the final question. Do not split an exam into multiple files for ChatGPT, even when it is long. The one-file rule applies to every subject and exam folder.
- **Claude AI:** use two parts (`part-01.md` and `part-02.md`) because of its smaller writing quota. Part 1 is the first half and part 2 is the second half (for a 100-question exam: Q1-Q50 and Q51-Q100). Never split a passage or shared directions from their questions; move the boundary a few questions instead.
- Existing exams already solved in multiple parts stay as they are unless the user explicitly asks to consolidate them. The export script reads any number of parts.

## Repair or flag

- Small breaks are repaired by the solver, so every saved question has a correct answer: no printed option is correct, two options are correct, or a plain one-symbol slip in the question. The repaired question is solved, and a `FIXED:` line after the explanation records what was printed and what it became. The Word export leaves FIXED lines out.
- Big breaks are flagged for a human and never repaired: a missing question, missing choices, a missing or unseen figure, or a question that refers to a figure or passage that is not there.
- The full rules are in `SOLVE_PROMPT.md`, section 6.

## GitHub safety

- Commit straight to `main`. No branches, no pull requests.
- One commit per part when it is complete. At most one extra mid-part push (status: partial) if the session may run out. That is 2-4 commits per exam, about 100-200 for 50 exams, far below GitHub's limits (secondary rate limits start around 80 write requests per minute and 500 per hour).
- Text only in the repo. Never upload exam papers, PDFs or images. Figures go straight from the chat into the .docx.
- Several agents (Claude, ChatGPT, AI Studio) may run at once. Each session works only in its own exam folder and writes only its own part files. Nobody edits shared files (`PLAN.md`, prompts, `TASKS.md`, `EXAM_MAP.md`, `HANDOFF.md`) during a run, so pushes never collide.
- If a push fails because the file changed (sha mismatch), fetch the new sha once and retry once. Never loop.
- Never delete, move or rename anything.

## Explanation quality is not a quota target

Never shorten explanations merely to save tokens or fit more questions into one response. The output may be one file, but each question still needs the teaching depth required by SOLVE_PROMPT.md. A short explanation is acceptable only when the underlying idea genuinely needs little explanation. A bare answer justification, synonym substitution, or restatement of the passage is not a solution.

## Quota rules for every agent

- Read only the files the prompt names. No repo tours, no rereading what was just written.
- No summaries of the work in chat beyond the short report the prompt asks for.
- Tip: if the repo is public and the chat's shell has internet access, the export step can download files with `curl` instead of passing them through the chat, which costs almost nothing.

## The exported .docx is the exam, clean

Only what is printed on the exam paper (header, general directions, section directions, passages, questions, choices, figures) plus each answer and explanation. Questions are numbered `1.`, `2.`, ... as on the paper. No part titles, no status lines, no image captions or descriptions, no [UNCLEAR] notes, no labels we invented.
