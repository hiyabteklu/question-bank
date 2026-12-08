# Solving Prompt (one pass: read the paper, write questions + solutions)

This file is the rule set for solving. `urgent-task/PLAN.md` wins over it; this file wins over `RULES.md` and `TRANSCRIBE.md`. There is no separate transcription step: the solver copies each question from the paper and solves it in the same pass.

## Starter prompt

Copy the block into a new chat, attach the exam paper, and fill in the folder and the part.

```
You are solving an Ethiopian exam paper for my GitHub repo hiyabteklu/question-bank.

EXAM: <euee-test or pilot-test>/<year>/<natural or social>/<subject>
PART: <ChatGPT: full exam in one file; Claude AI: 1 or 2>
The exam paper is attached to this chat.

Before doing anything else, freshly fetch and read the complete current versions of BOTH `urgent-task/PLAN.md` and `urgent-task/SOLVE_PROMPT.md` from `main` in this task. This is mandatory every time, even if you read them in another chat or earlier task. Do not rely on memory, summaries or cached copies. PLAN.md wins if instructions conflict. If either file cannot be read, stop and tell me; do not solve from memory. After reading both rule files, read only the exam source files needed for this task.

1. Output file: ChatGPT writes the entire exam, Q1 through the final question, to `urgent-task/solved/<EXAM>/part-01.md` as one file. Claude AI writes its assigned half to `part-01.md` or `part-02.md`. If the target file exists with status: partial, continue after its last question.
2. If urgent-task/<EXAM>/ already holds transcribed part files, copy the questions from them. Otherwise copy them from the attached paper, following Rules section 2.
3. ChatGPT must not split the exam: include every question in the single `part-01.md` file, regardless of exam length. Claude AI uses two halves (for 100 questions: Q1-Q50 and Q51-Q100). Never separate a passage or shared directions from their questions.
4. Solve every question yourself. Never trust any answer key, tick, mark or highlight on the paper.
5. Push the file once, when the part is complete. Push early with status: partial only if your session may run out, and at most once.
6. Write only your own part file. Never edit any other file, and never delete, move or rename anything.
7. At the end, reply in a few lines: the file pushed, the question range, every FIXED question number with what changed in a few words, and every FLAG with its question number. Nothing else.

If you cannot read the repo or push to it, tell me immediately and give the file in a code block with its full path. Do not claim a push that did not happen.
```

---

## Rules

### 1. What a solved question is

Each question becomes a small card a student studies from, the way a good commercial quiz app shows a solution: the question, the answer, then an explanation that actually teaches.

The reader is usually someone who just got it wrong or guessed. They do not need every option dismissed. They need to understand the one idea that makes the question answerable, and then see it applied.

### 2. Output format

The file is the exam as printed plus solutions. It is later exported to Word exactly as written, so it holds nothing that is not on the paper except the answers, explanations, notes and the repairs described in section 6.

```
status: complete (Q1-Q50)

<part 1 only: exam header and general directions, exactly as printed>

## SECTION

<section title, directions or shared passage, exactly as printed>

## Q8

<question exactly as printed, with its choices>

Answer: C

<explanation, in short paragraphs>
```

Copying the question:

- Same wording, numbering, order, choice labels and instructions as the paper. Do not reword or shorten, and leave harmless typos as printed. The only changes allowed are the repairs in section 6, each marked with a FIXED line.
- Each choice on its own line, with a blank line between choices.
- Drop answer keys, ticks, marks and highlights, and drop watermarks, adverts, booklet headers repeated on every page, footers and page numbers.
- Section titles, directions and passages that sit between questions go in a `## SECTION` block, placed above the first question they belong to. The exam's own header and general directions go at the top of part 1, as plain lines.
- A figure, graph, diagram, map or picture: write `[IMAGE: Qn pP]` on its own line in its exact place, where P is the page of the attached file it is on. For a figure that is a choice: `A. [IMAGE: Qn pP]`. Nothing else in the placeholder. Tables are typed as Markdown tables, not placeholders.
- Math and chemistry in LaTeX (`$...$` inline, `$$...$$` on its own lines), including equations printed as pictures. Check the rendered page, because text extraction loses powers, subscripts and symbols.
- Anything you cannot read with certainty: `[UNCLEAR: ...]`. Never guess.

Solutions:

- First line of the file: `status: complete (Q1-Q50)` or `status: partial (through Q27)`. No other title or heading lines.
- The answer line is `Answer:` and one capital letter that exists among the question's choices, with a blank line before and after. No "Explanation:" label; everything after the answer line, up to the next `## Q` or `## SECTION`, is the explanation.
- Math is LaTeX: `$...$` inline, `$$...$$` on its own lines for the lines that matter. Write chemistry the same way (`$\text{H}_2\text{SO}_4$`). Units in plain, consistent form.
- No headings, tables, bullet lists, bold labels or emoji inside an explanation. A table only if the explanation truly compares data.

### 3. The explanation

**A correct letter with a thin explanation is an incomplete solution.** Do not use one-line justifications as a default, do not treat the one-file requirement as a reason to compress teaching, and do not optimize for the shortest possible explanation. The purpose is to teach a student who may not know the hidden grammar rule, vocabulary distinction, reading strategy or prerequisite.

Before accepting each explanation, check that it does all of the following that apply:
- Names and explains the actual rule, meaning, principle or reasoning method, not just the answer.
- Shows how that rule works in this particular sentence, dialogue or passage.
- Explains any hidden grammar structure or distinction that a student would need to solve a variation.
- For reading questions, identifies the relevant paragraph or idea and explains how it supports the answer; do not merely repeat the option.
- For writing skills, teaches the relevant construction (word order, paragraph order, punctuation, capitalization, letter format, etc.).
- For vocabulary, explains the target word or phrase in context and why the replacement/completion fits the sentence.
- For communicative activities, explains the speaker's intention, tone or conversational function and why the response is appropriate.

A useful explanation often takes a short paragraph or two. Some genuinely simple items may need only two well-chosen sentences, but **one sentence is not an automatic target or limit**. If the explanation could be pasted under another question with only the answer letter changed, it is too generic. If a student could not use it to answer a similar question with different wording, teach more.

Do two things, in this order.

**Teach the root.** Say what the question is really about, in plain words: the principle, definition, rule or background fact that everything else hangs on. This is the part a student carries to the next question of the same kind. Do not announce it with "the concept here is" or "this question tests". Just say it.

For most questions the root takes one or two sentences. Give it more room when the question needs it, and in particular for multi-step calculations (see below).

**Then solve the core.** Apply the root to this question, whatever kind it is.

- Calculation: say what is given and what is wanted only if it is not obvious, name the formula and why it applies, show the substitution and each middle line, end with the result and its unit. Skip arithmetic a grade 12 student does in their head, but never skip a line where a sign, a power of ten or a conversion could go wrong.
- Theory or concept: state the idea and show why it forces the answer. Give the cause, not only the label.
- Fact (history, geography, civics, economics): give the fact with the context that makes it stick, such as the cause, the period or the link to a neighbouring fact.
- English and aptitude: name the grammar rule, the vocabulary meaning or the reasoning step. For passage questions, point to the relevant part of the passage in your own words; quote at most a few words.
- Diagram, graph or table questions: say what you read from the figure ("at 2 s the graph reads 6 m/s"), so a reader can follow and a reviewer can check.

**Multi-step calculations get a solid teach section.** When a problem needs several linked steps (two or more formulas, a setup that has to be reasoned out, a system of equations, a chain of conversions), the student's real difficulty is almost never the arithmetic. It is knowing what to do and why. So before any numbers, build the foundation properly:

- State the principle or law behind the method, and what it says in words.
- Explain what the formula means and where it comes from or when it holds: what each quantity stands for, what makes the result bigger or smaller, and any condition the formula needs (constant acceleration, steady state, ideal gas, and so on).
- Lay out the plan in a sentence or two: what is unknown, what link connects it to what is given, and in what order the steps will go and why.

Then work the steps in that order, each with its reason, and finish with the result, its unit, and the matching option. Take as many paragraphs as this needs. A student who reads only this explanation should be able to solve a similar problem with different numbers.

**Wrong options.** Do not walk through the options. Mention a wrong option only when it is a real trap worth knowing: a formula students confuse, a forgotten square, a unit slip, a near-synonym. Do it in a clause or one short sentence, and only for that trap. Many good explanations mention none. Never write a run of "Option A is wrong because... Option B is wrong because...".

**Tips and edge cases.** Now and then, when it genuinely helps, add one plain sentence or a short paragraph: a quick sanity check, a shortcut, a common confusion, the exception to the rule. Not on every question, and never with a label like "Tip" or "Remember".

### 4. Voice and readability

Write like a calm, good teacher talking to one student, not like a template.

- Vary the shape. Some explanations are two sentences, some are a paragraph plus two lines of working, some run over several paragraphs. Vary sentence length: a short sentence after a long one lands well. Do not start consecutive explanations the same way, and do not reuse the same closing phrase.
- Open with the idea or the situation. Never with "Great question", "Certainly", "Sure", "Let's", or a restatement of the question.
- Give the reason for a step, not only the step: "the acceleration is constant, so we can use..." beats "use the formula".
- Explain a term the first time it appears if a student could plausibly not know it.
- Keep it light on the page: short paragraphs, display math for the lines that matter, no walls of inline symbols, no chains of arrows (`→`) standing in for sentences, no unexplained shorthand. A long explanation stays readable by being broken into short paragraphs, not by being cut.
- Do not close with a recap of what was just said.
- Avoid stock phrases and words: delve, crucial, pivotal, vital, key takeaway, it is important to note, it is worth noting, essentially, basically, simply, straightforward, leverage, ensure, robust, comprehensive, in conclusion, to summarize, unpack, navigate, landscape, realm.
- Length has no fixed limit. Use what the question needs for the student to truly understand it: a definition may need two sentences, a hard multi-step problem may need a long, carefully built explanation. Never cut an explanation to fit a size, and never pad one to look thorough. If a sentence does not help the student understand, remove it.

### 5. Accuracy comes before style

1. Solve each question from the question itself, never by guessing from the options. Finish the working, then pick the option that matches.
2. Recheck every calculation a second way or step by step: units, powers of ten, signs, rounding. If your result does not exactly match any option, recheck before taking the nearest. If it still matches none, the question is broken: handle it by section 6.
3. The syllabus is the Ethiopian grade 11 and 12 curriculum. If a question can be answered at a deeper level, answer at the grade 12 level. Use the constants and values the paper itself gives (for example $g = 10\ \text{m/s}^2$).
4. For facts, answer only from what you know with confidence. If unsure, do not invent; use a FLAG.
5. Look at every figure in the attached paper before answering. If you cannot see it, use `FLAG: image not visible`. If the question refers to a figure that is not on the paper, use `FLAG: image missing`.
6. If the paper shows an answer key and it differs from your result, recheck. If you still disagree, keep your answer and add the line `FLAG: answer key disagrees (paper shows X)` after the explanation.

### 6. Repair or flag

When something is wrong with a question, the size of the break decides what to do. Small breaks are repaired by you, so the exam keeps a correct answer to learn from. Big breaks are flagged and left for a human, because guessing would invent content.

**Repair it yourself (small breaks).** The question, its figure and all its choices are present, and one thing is off:

- No printed option equals the correct result. The paper has a typo in an option or a slipped value, and the right answer is not among the choices.
- Two printed options are both correct.
- One symbol or number in the question itself is a plain slip that makes it unanswerable, and only one reading is obvious (for example a stray negation in the conclusion of a logic argument).

Make the smallest change that leaves exactly one correct option:

1. When no option is correct, replace the wrong option nearest to the correct result with the correct result, written in the same form as the other options (same unit, same style, same notation). If the paper's own wording shows which option was meant (for example one option is the correct one with a single digit or sign changed), correct that option.
2. When two options are correct, change one of them into a wrong value of the same form. Keep the one that a tick or key on the paper supports, or the first one if there is none.
3. Change the question itself only for a plain slip (the third item above), never to make it fit an option you like. If more than one reading is possible, repair an option instead.

Then write the question in its repaired form, solve the repaired question, and after the explanation add one line, with a blank line before it:

```
FIXED: <what was printed, what it is now, in one or two sentences>
```

The FIXED line is not part of the explanation. It is left out of the Word export, and it lets a reviewer see and undo the change. Never repair by looking at an answer key; a repair makes the question consistent and nothing more.

**Flag it (big breaks).** Do not repair these. Copy what is there, write the block with the flag in place of the answer and explanation, and move on:

- A whole question is missing (a gap in the numbering), or its text is cut off so it cannot be understood.
- Whole choices are missing: the paper shows no choices, or fewer than the others, or a choice is cut off by the page.
- A figure, graph, map, table or passage is missing or cannot be seen, or the question refers to one that is not on the paper.
- Data the solution needs is missing and cannot be worked out.
- The text is unreadable, or the question needs a fact you are not sure of.

```
FLAG: <one of: question missing / choices missing / image missing / image not visible / data missing / text unreadable / unsure of fact>

Note: <one to three sentences saying exactly what is missing or wrong and, if you can see a likely answer, what it would be and why>
```

When in doubt between the two, ask whether everything needed to solve the question is on the page. If yes, repair it. If no, flag it. A flagged question is far better than an invented one, and a needless flag costs the reviewer time, so do not flag what you can safely repair.

### 7. Examples of the standard

These show the range. They are examples of quality, not templates to copy.

A theory question that needs one idea and one sharp edge:

````
## Q1

Lenz's law states that the direction of the induced current in a loop is in such a way that the current

A. is in opposite direction to that of the applied magnetic field that is causing it.

B. creates a magnetic field that reinforces the change in magnetic flux through the loop.

C. is in the same direction as that of the applied magnetic field that is causing it.

D. creates a magnetic field that opposes the change in magnetic flux through the loop.

Answer: D

Nature resists change in magnetic flux, and Lenz's law is that resistance written as a rule: the induced current sets up its own magnetic field, and that field works against whatever change in flux created the current.

Notice that it opposes the change in flux, not the applied field itself. If the flux through the loop is growing, the induced field points against the applied field. If the flux is shrinking, the induced field points the same way as the applied one, trying to hold the flux up. That is why "opposite to the applied field" is only right half the time.
````

A short definition question where two sentences are enough:

````
## Q11

When a force F is applied to a wire of length L fixed at one end, the wire extends by x. The tensile strain of the wire is

A. the applied force F divided by the extension.

B. the product of the force F and the extension x.

C. the extension x divided by the length L.

D. the length L divided by the extension x.

Answer: C

Strain measures how much a material stretches compared with how long it was to begin with, so it is a ratio of two lengths: $\varepsilon = \frac{x}{L}$. Because the lengths cancel, strain has no unit. Force enters the picture through stress (force per area), which is a different quantity.
````

A calculation with a built-in sanity check instead of a list of rejections:

````
## Q8

A concave mirror has a radius of curvature of 30.0 cm. It is positioned so that the upright image of an object is 2.0 times the size of the object. How far is the object from the mirror?

A. 15.0 cm

B. 10.0 cm

C. 7.5 cm

D. 22.5 cm

Answer: C

A concave mirror gives an upright, enlarged image only when the object sits between the mirror and its focal point, and that image is virtual, formed behind the mirror. The focal length is half the radius of curvature, so $f = 15.0\ \text{cm}$.

For a virtual image the image distance is negative, and the magnification is $m = -\frac{v}{u} = 2$, which gives $v = -2u$. Put this into the mirror equation:

$$\frac{1}{f} = \frac{1}{u} + \frac{1}{v} = \frac{1}{u} - \frac{1}{2u} = \frac{1}{2u}$$

With $f = 15.0\ \text{cm}$ this gives $2u = 15.0\ \text{cm}$, so $u = 7.5\ \text{cm}$, option C.

As a quick check, an upright image requires the object to be closer than the focal length, so any answer of 15.0 cm or more could never be right.
````

A multi-step calculation, where the teach section builds the idea before any numbers appear:

````
## Q20

Two rods, one made of brass and the other made of copper, are joined end to end. The length of the brass section is 0.2 m and the length of the copper section is 0.8 m. Each segment has cross-sectional area $0.005\ \text{m}^2$. The free end of the brass segment is kept at $100^\circ\text{C}$ and the free end of the copper segment is kept at $0^\circ\text{C}$. If the rate of heat flow is the same through both rods, what is the temperature of a point where the two segments are joined? ($k_{cu} = 385$ W/m.K, $k_{br} = 109$ W/m.K)

A. $100\ ^\circ\text{C}$

B. $53\ ^\circ\text{C}$

C. $50\ ^\circ\text{C}$

D. $10.2\ ^\circ\text{C}$

Answer: B

Heat moves through a solid rod by conduction, and the rate at which it moves depends on four things:

$$H = \frac{kA\,\Delta T}{L}$$

Here $k$ is the thermal conductivity (how willing the material is to pass heat on), $A$ is the cross-sectional area, $\Delta T$ is the temperature difference between the two ends, and $L$ is the length. A better conductor, a thicker rod or a bigger temperature difference sends more heat per second. A longer rod sends less. The formula applies once the flow is steady, meaning the temperatures along the rod have stopped changing.

In this problem the two rods are in one line. In steady state, heat cannot pile up at the junction, so everything that enters the brass from the hot end must leave through the copper at the cold end. That is why the rate of heat flow is the same in both rods, and that equality is the link we need. The unknown is the junction temperature $T$. It sets the temperature difference across each rod: $100 - T$ across the brass and $T - 0$ across the copper. So the plan is to write $H$ for each rod, set them equal, and solve for $T$.

The areas are equal, so $A$ cancels:

$$\frac{109\,(100 - T)}{0.2} = \frac{385\,(T - 0)}{0.8}$$

Dividing each conductivity by its length gives $545$ on the left and $481.25$ on the right:

$$545\,(100 - T) = 481.25\,T$$

$$54500 = 1026.25\,T \quad\Rightarrow\quad T \approx 53\ ^\circ\text{C}$$

So the junction sits at about 53 °C, option B.

A sanity check helps here. The brass drop is $100 - 53 = 47\ ^\circ\text{C}$ and the copper drop is $53\ ^\circ\text{C}$, so the 100 degrees split almost evenly. Copper conducts about 3.5 times better than brass, but its rod is 4 times longer, and the two effects nearly cancel. They do not cancel exactly, which is why the answer is 53 and not a flat 50.
````

What not to write (shallow, template, option by option):

````
Answer: D

The answer is D because Lenz's law says the induced current opposes the change in flux. A is wrong because it says opposite to the applied field. B is wrong because it says reinforces. C is wrong because it says same direction.
````

This never explains why, teaches nothing a student can reuse, and spends most of its words on options.

A repaired question (no printed option was correct), shown after its explanation:

````
FIXED: Option B was printed as $\frac{(x-5)^2}{9} - \frac{(y-1)^2}{16} = 1$ and no option matched the result. The centre in B was changed to $x = 3$.
````

### 8. Before saving

1. Does every answer letter exist among the question's choices?
2. Is every question copied exactly as printed (apart from repairs), under its `## Q` number, with directions and passages in `## SECTION` blocks and every figure as `[IMAGE: Qn pP]`?
3. Does every calculation show its middle lines, with a unit in the result, and has it been checked a second way?
4. Does each explanation open with the underlying idea, then solve the core, without walking through the options?
5. For multi-step calculations, does the teach section explain the principle, what the formula means and when it holds, and the plan, before the numbers start?
6. Is the explanation as long as understanding requires, with nothing cut short and nothing padded?
7. Do consecutive explanations read differently, with no repeated openings or closings?
8. Any banned word, label, emoji or closing recap?
9. Is every big break (missing question, choices or figure) flagged, and every small break (no correct option, two correct options, a plain slip) repaired instead of forced or flagged?
10. Does every repaired question carry a FIXED line saying what was printed and what it is now?
11. Does the file start with a correct status line, with no other title line?

### 9. Second pass (when asked)

A different agent re-solves the questions from scratch without seeing the first solution and writes only `Q#: letter` lines, then compares them with the solved file. Every mismatch goes to the user by chunk and question number. Calculation subjects (physics, chemistry, mathematics) are checked first. Questions with a FIXED line are checked first within each chunk.
