# PLAN CHANGE (supersedes any earlier image/media plan)

Read this file FIRST. If it conflicts with HANDOFF.md or TASKS.md, this file wins.

## What changed
- NO images are stored in GitHub. Do not upload, link, or reference image files. The `media/` folder is obsolete and unused.
- GitHub holds TEXT ONLY: transcribed question chunks, solved answers, status.
- Wherever a question stem, option, passage, or table contains a figure/image/graph/diagram, write an explicit placeholder in its exact place, e.g.:
  `[IMAGE: Q3 figure - hemisphere, cylinder and cone; short factual description]`
  For an image inside an option: `A. [IMAGE: option A - description]`
  The description only identifies the figure; it never replaces it. If the figure is needed to solve, the solver may read it from the exam the user uploads in that agent session.

## Solving workflow (agents)
1. The user uploads the exam questions in the agent chat.
2. The agent opens the chunk files in GitHub and checks what is done and what is not yet (status/TASKS).
3. The agent solves the not-yet-done questions and writes the answers back into GitHub, then updates status.
4. Each solved item is stored as: question exactly as transcribed, then `Answer: [letter]`, then a new line `Explanation: [text]`.

## Final deliverable: DOCX (made later in a Claude chat, not by agents)
- When an exam is finished, the user uploads the source exam in a Claude chat and asks for the docx.
- Claude reads the solved exam from GitHub, builds the docx, and crops/inserts the real images from the uploaded source at each `[IMAGE: ...]` placeholder.
- Docx layout per question: question as it is, then the answer letter, then a new line with the explanation.
- Math must be real equations (LaTeX/OMML) rendering exactly like official textbook notation. No broken or fake math characters.

## Transcription rules (strict, all subjects)
- Exam instructions: copy exactly, unaltered.
- Questions, options, numbering: verbatim and faithful. No rewording, no fixing, no summarising.
- Keep the source's structure per subject. English: passages, dialogues, etc. are kept whole and in order. Reading passages keep their source citation.
- Math and science: write with LaTeX so symbols and equations are exact.
- Unreadable or uncertain text: mark `[UNCLEAR: ...]` instead of guessing.

## Cleanup needed on existing chunks
- Any chunk line that links to an image path (for example Q3 and Q26 of questions/2015/natural/mathematics) must be replaced by an `[IMAGE: ...]` placeholder.
- `media/2015-natural-mathematics/.gitkeep` is obsolete and can be deleted.
