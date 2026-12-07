# Transcription Rules (current phase)

The job right now is **transcribing exam questions only**. No solving, no answers, no explanations. If any other file in this repo says otherwise, this file wins.

## 1. How a session works

1. The user uploads one exam paper (docx or PDF) in the chat and gives the target folder.
2. The agent lists that folder first. If part files already exist, it continues after the last transcribed question and does not redo finished work.
3. The agent transcribes the paper faithfully, in order, and pushes each part file to GitHub as soon as it is finished.
4. The agent checks its work against the paper and reports.

If the user has not given a folder, ask for it. Never guess the exam type, year, stream or subject.

## 2. Folders and files

```
urgent-task/<euee-test | pilot-test>/<2015 | 2016 | 2017 | 2018>/<natural | social>/<subject>/part-NN.md
```

Subjects: natural = biology, chemistry, english, mathematics, physics, sat. Social = economics, english, geography, history, mathematics, sat. `sat` is the scholastic aptitude test.

- About 20 questions per file: `part-01.md`, `part-02.md`, and so on.
- Never split a passage, dialogue or shared figure from its questions. A file may be longer or shorter for this reason.
- Write only inside the folder the user named. Never delete, move or rename existing files or folders.
- Do not upload the source docx/PDF or any image to GitHub.

## 3. File layout

Every choice is on its own line, with a **blank line between choices** (without it GitHub joins them into one line).

```
status: complete (Q1-Q20)

# EUEE 2016 natural physics, part 01

Source: <uploaded file name>
End of paper: no
Notes: none

<exam or section instructions, copied exactly>

## Q1

Question text exactly as in the paper.

A. first choice

B. second choice

C. third choice

D. fourth choice

## Q2

...
```

- First line: `status: complete (Q1-Q20)`, or `status: partial (through Q7)` if the session is ending early.
- `End of paper: yes` only in the file that holds the last question of the paper.
- `Notes:` lists problems: missing or duplicated numbers, cut-off text, unreadable pages.

## 4. Faithfulness

- Copy wording, numbering, choice labels, order, punctuation and instructions exactly.
- Do not reword, correct, shorten, summarise or complete anything. Keep the paper's own typos and mistakes.
- Do not renumber. If a number is missing or repeated, keep it as the paper has it and say so in `Notes`.
- If a question has fewer or more than four choices, keep what is there. Never invent a choice.
- Text you cannot read with certainty: `[UNCLEAR: what you can see]`. Never guess.
- Keep emphasis that is part of the question, for example an underlined word in English: `<u>word</u>`. Keep blanks as `______`.

## 5. Drop everything that is not the question

Source papers are not reliable. Leave out completely:

- answers, answer keys, solutions, explanations, hints
- any mark showing a choice as correct: bold, highlight, colour, underline, asterisk, tick, circle, handwriting
- headers, footers, page numbers, watermarks, adverts, channel or school promotions added by whoever shared the file

Keep exam instructions, section headings, passages and source citations of passages.

## 6. Math and science

- Use LaTeX: `$...$` inline, `$$...$$` on its own lines.
- Chemistry too: `$\text{H}_2\text{SO}_4$`, `$\text{Ca}^{2+}$`, `$\rightarrow$`.
- Write a real dollar amount as `\$50`.
- An equation or symbol that appears as a picture is still text: type it in LaTeX. It is not an image placeholder.
- Text extraction from docx/PDF often loses equations, powers and subscripts. Look at the rendered pages when you can, and mark `[UNCLEAR: ...]` when you cannot confirm.

## 7. Images

Figures, graphs, diagrams, maps, structures and pictures get an explicit placeholder in the exact place they appear:

```
[IMAGE: Q3 figure - hemisphere on top of a cylinder and a cone]

A. [IMAGE: Q3 option A - velocity-time graph, straight line rising]
```

For a figure shared by several questions: `[IMAGE: figure for Q5 to Q7 - circuit with three resistors]`, written once above the first of them.

The short description only identifies which figure is meant. Do not interpret it or put anything that gives away the answer. A later agent reads the real figure from the source paper.

A table made of text and numbers is typed as a Markdown table, not as a placeholder.

## 8. Passages

Write a shared passage or dialogue once, in full, above its first question, under a line such as `Passage for Q5 to Q10:`.

## 9. Check before finishing

1. Compare every question and choice with the paper again, especially numbers, signs, exponents, subscripts and words like NOT and EXCEPT.
2. Count the questions. The count and numbering must match the paper.
3. Every figure in the paper has a placeholder.
4. No answer or explanation slipped in.
5. Every file is in the folder the user gave and starts with a status line.

Then report: files pushed, question range, number of image placeholders, and every `[UNCLEAR]` or note.

## 10. If you cannot push to GitHub

Say so at once. Give each file in a code block with its full path above it, so the user can add it by hand. Never claim a push that did not happen.

## Later phases (not now)

1. **Solving:** the user uploads the same source paper to the solving agent, which reads figures from it and adds `Answer:` and `Explanation:` under each question. Quality standard: `RULES.md`.
2. **Word document:** Claude downloads the solved exam from GitHub and builds a .docx with real equations and the figures taken from the source paper.
