# Export prompt (.docx)

Copy the block into a new chat, attach the original exam paper (PDF or images), and fill in the folder.

```
Export a solved exam from my GitHub repo hiyabteklu/question-bank to a Word file.

SOLVED FOLDER: urgent-task/solved/<euee-test or pilot-test>/<year>/<natural or social>/<subject>/
The original exam paper is attached. Use it only to crop figures, except for the image-question rule below.

Do not read any other file, do not read or edit the solutions, do not summarise them. This is a mechanical job.

1. Get these files into the working folder unchanged: every part-NN.md in the solved folder (into md/) and urgent-task/export_docx.js. If the shell has internet and the repo is public, use curl on raw.githubusercontent.com. Otherwise fetch them with the GitHub tool and save them byte for byte (compare file sizes with the repo listing).
2. Find the figures without reading the text: grep -n "\[IMAGE:" md/*.md. Each placeholder names the question and the page of the paper, e.g. [IMAGE: Q9 p2] or, for an option, A. [IMAGE: Q9 p2].
3. Render only those pages (pdftoppm -r 200). Crop each figure tightly: the drawing and its own printed labels only, no question text, no ticks or marks, no watermark (whiten the pale watermark by thresholding the greyscale image). Save as img/q9.png, img/q9-2.png for a second figure in the same question, img/q9A.png for option A. Check all crops together in one contact sheet and fix any bad one once.
4. Run: node export_docx.js md img <Subject>_<Year>_<Stream>.docx (npm install docx only if it is missing). It prints MISSING IMAGE for any figure without a crop.
5. Check the final docx for escaped or awkward characters before giving it to me (see the rule below).
6. Give me the .docx file. Reply in one or two lines: the file name and any figure that could not be cropped.

Never push anything to the repo in this task unless I ask for it.
```

## Rule: questions that depend on an image

The solved files were sometimes written by an agent that could not see images. Those questions carry a `FLAG: image missing` line and a `Note:` line, with no `Answer:` line, and the `[IMAGE: Q# p#]` placeholder stays in the block.

When the exam paper is attached, the export job does this extra step before running the script:

1. Solve only the questions flagged `image missing`. Do not touch any other question.
2. Look at the attached paper itself, not only the placeholder. Read the values off the figure (grid labels, scale, contour numbers, table values) and solve each question properly, following RULES.md.
3. In the working copy of the part file, replace the FLAG and Note lines with `Answer: X` and an explanation in the standard voice. State in the explanation what was read from the figure. Keep the `[IMAGE: ...]` placeholder.
4. Crop the figure from the paper and insert it through the normal placeholder step. The same figure may serve several questions: save a copy for each question number, since the script looks for img/q<number>.png.
5. Fix a clear typing error in an option only when the paper shows the correct text (for example an option printed twice), and mention the fix in the reply.
6. If the figure is unreadable or the answer cannot be decided, leave the FLAG and Note as they are.

## Rule: check the final docx for stray characters

Do not trust the script alone. After building, unzip the docx, join the text of word/document.xml and check that none of these appear: backslash, `$`, `*`, `{`, `}`, `_`, `^`, `[IMAGE`, `FLAG`, `FIXED`, `UNCLEAR`. `&lt;` and `&amp;` are normal XML escapes for `<` and `&` and are fine. Also confirm that each figure appears (count `<w:drawing>`), that fractions such as the crude birth rate read as numbers, and that nothing printed `MISSING IMAGE`. Fix the cause in the markdown copy or in export_docx.js, then rebuild. Typical causes: `{,}` thousands commas inside `\frac`, and LaTeX words such as `\max` and `\min` that the symbol table does not know.

## What the script outputs

The exam as printed, followed by the solutions inline: exam header and directions, section directions and passages, questions numbered `1.`, `2.`, ..., choices, figures, `Answer: X`, the explanation, and `Note:` for flagged questions. It drops status lines, part titles, [UNCLEAR] notes, FIXED lines, FLAG lines and image descriptions. Figures have no captions. A repaired question appears in its repaired form with no mark in the Word file; the FIXED line stays in the repo for review.
