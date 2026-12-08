# Export prompt (.docx)

Copy the block into a new chat, attach the original exam paper (PDF or images), and fill in the folder.

```
Export a solved exam from my GitHub repo hiyabteklu/question-bank to a Word file.

SOLVED FOLDER: urgent-task/solved/<euee-test or pilot-test>/<year>/<natural or social>/<subject>/
The original exam paper is attached. Use it only to crop figures.

Do not read any other file, do not read or edit the solutions, do not summarise them. This is a mechanical job.

1. Get these files into the working folder unchanged: every part-NN.md in the solved folder (into md/) and urgent-task/export_docx.js. If the shell has internet and the repo is public, use curl on raw.githubusercontent.com. Otherwise fetch them with the GitHub tool and save them byte for byte.
2. Find the figures without reading the text: grep -n "\[IMAGE:" md/*.md. Each placeholder names the question and the page of the paper, e.g. [IMAGE: Q9 p2] or, for an option, A. [IMAGE: Q9 p2].
3. Render only those pages (pdftoppm -r 200). Crop each figure tightly: the drawing and its own printed labels only, no question text, no ticks or marks, no watermark. Save as img/q9.png, img/q9-2.png for a second figure in the same question, img/q9A.png for option A. Check all crops together in one contact sheet and fix any bad one once.
4. Run: node export_docx.js md img <Subject>_<Year>_<Stream>.docx (npm install docx only if it is missing). It prints MISSING IMAGE for any figure without a crop.
5. Give me the .docx file. Reply in one or two lines: the file name and any figure that could not be cropped.

Never push anything to the repo in this task.
```

## What the script outputs

The exam as printed, followed by the solutions inline: exam header and directions, section directions and passages, questions numbered `1.`, `2.`, ..., choices, figures, `Answer: X`, the explanation, and `Note:` for flagged questions. It drops status lines, part titles, [UNCLEAR] notes, FIXED lines, FLAG lines and image descriptions. Figures have no captions. A repaired question appears in its repaired form with no mark in the Word file; the FIXED line stays in the repo for review.
