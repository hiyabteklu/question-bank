# Question Bank: EUEE Solutions

## What this project is

We are writing correct, step-by-step solutions for past EUEE (Ethiopian University Entrance Exam) questions. The solutions go into a commercial quiz app that students use to study, so two things matter above everything else:

1. **Every answer must be correct.** A wrong answer in a paid study app does real harm to students.
2. **Every explanation must teach.** A student who got the question wrong should understand why after reading it, in the voice of a good teacher sitting next to them.

Scope: exam years 2015 to 2018, both streams (Natural Science and Social Science), about 5 to 6 subjects per stream, every year. Each exam paper was converted from docx. Some questions contain images in the question or in the choices (chemistry, biology, geography, physics and others).

The work is split across many short sessions and many people (the owner and friends, each using a free-tier AI account with a small quota). That is why this repo exists: it holds the questions, the rules, the task order, and the progress, so any agent can pick up exactly where the last one stopped.

## If you are an agent: do this, in this order

Do **not** list or read the whole repo. It will waste your quota. Read only:

1. `RULES.md` (read all of it, it is the quality standard)
2. `HANDOFF.md` (what is done, what is next, known problems)
3. `TASKS.md` (the ordered list of chunks)
4. Then only the one chunk you are about to solve (`questions/...`) and the images it references.

Then:

1. Find the next chunk with no solution file yet (see "How progress is tracked").
2. Solve it following `RULES.md`.
3. Save the result to `solutions/` immediately, before starting another chunk.
4. Add a short entry at the bottom of `HANDOFF.md`.
5. Continue with the next chunk until your quota ends.

If the person who started you names a subject, year or range (for example "take chunks from the bottom of the list"), follow that instead of the default order. Several people may be working at the same time, so this avoids two agents solving the same chunk.

## How progress is tracked

- `questions/<year>/<stream>/<subject>/part-NN.md` holds a chunk of about 10 questions.
- `solutions/<year>/<stream>/<subject>/part-NN.md` holds its solutions, same path.
- A chunk is **done** when its solution file exists and its first line says `status: complete`.
- A first line of `status: partial (through Q7)` means the agent ran out of quota. The next agent continues from Q8 in the same file.
- `verification/` holds optional second-pass answer checks (see `RULES.md`, section 9).

## Repo map

- `README.md`: this file
- `RULES.md`: writing and accuracy standard (must read)
- `TASKS.md`: ordered chunk list and how it is generated
- `HANDOFF.md`: running log of done work and open problems
- `questions/`: input questions, plus `questions/README.md` for the file format
- `media/`: images used by the questions
- `solutions/`: finished solutions
- `verification/`: second-pass answer checks

## Prompt to give any agent

> Use the GitHub connector on the repo `hiyabteklu/question-bank`. Read README.md first and follow it. Continue the work.
