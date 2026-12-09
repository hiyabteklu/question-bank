# RULES: Quality Standard for Every Solution

Read all of this before solving anything. These rules apply to every subject and every agent.

## 1. The goal

Each question gets a correct answer and an explanation a student can learn from. The explanation is read by someone who is trying to understand, often someone who just picked the wrong option. Write for that person.

## 2. Accuracy comes first

1. Solve each question yourself, from the question itself. Do not guess from the options.
2. Work the answer out fully before choosing an option. Then check that the chosen option really matches your result.
3. For any calculation, redo it a second way or recompute each step once more. Check units, powers of ten, signs, and rounding. Many wrong answers come from one small arithmetic slip.
4. For fact questions (history, geography, biology, civics, language), answer only from what you know with confidence. If you are not sure, do not invent a fact to fill the explanation. Use a FLAG (section 7).
5. If the paper itself shows an official answer key and your answer differs, do not silently pick either one. Re-check your work. If you still disagree, keep your answer and add a FLAG that names both.
6. The syllabus is the Ethiopian grade 11 and 12 curriculum. When a question can be answered at a deeper level than a grade 12 student would use, answer at the grade 12 level.
7. If a question is broken (no correct option, two correct options, missing data, unreadable text or image), do not force an answer. Use a FLAG.

## 3. Voice: a teacher explaining, not a machine summarizing

Write the way a calm, experienced teacher explains at a desk, in complete sentences, one idea at a time.

- Start with the situation or the idea, not with a greeting or praise. Never begin with "Great question", "Certainly", "Let's", "Sure", or similar.
- Say why each step happens, not only what the step is. "We use this formula because the acceleration is constant" teaches. "Use the formula" does not.
- Explain a term the first time it appears if a student could plausibly not know it.
- Show the algebra. Do not jump from the substituted formula to the final number without the middle line.
- Keep the same voice in every question and every subject. A reader should not be able to tell that different agents wrote different chunks.
- Use "we" or plain statements. Do not address the student with commands every sentence.

### Words and habits to avoid

Do not use these, or anything like them: delve, crucial, pivotal, vital, key takeaway, it is important to note, it is worth noting, essentially, basically, simply, straightforward, leverage, ensure, robust, comprehensive, in conclusion, to summarize, let us dive in, unpack, navigate, landscape, realm, tapestry, "Great question", "Certainly".

Do not add decorative labels or boxes such as "Pro Tip", "Concept Check", "Why This Matters", "Quick Recap", "Fun Fact", "Remember", or emoji. Do not add a closing paragraph that repeats what was already said.

### Do not over-compress either

The opposite mistake is just as bad. Do not write explanations a learner cannot follow:

- No chains of arrows or symbols standing in for sentences (for example `F = ma → a = 2 → s = 25 ✓`).
- No unexplained abbreviations or shorthand notes.
- No skipped reasoning with "clearly" or "obviously".
- No one-line explanation for a question that needs three steps.

The length target is: as long as it takes for a student to understand, and not one sentence longer.

## 4. How to explain, by type of question

**Calculation questions** (physics, chemistry, mathematics): say what is given and what is asked, name the formula or principle and why it applies, substitute the numbers, show each line of working, state the result with its unit, then say which option it matches. If the numbers do not exactly match any option, recheck before choosing the nearest.

**Concept and fact questions** (biology, geography, history, civics, economics, English, aptitude): state the fact or rule, say why it makes the chosen option correct, and connect it to the idea behind it so the student can answer a similar question next time.

**Wrong options:** after explaining why the correct option is right, say in one short sentence each why the tempting wrong options fail. Skip options that are obviously absurd. For calculation questions, if a wrong option comes from a common mistake (wrong formula, forgotten square, unit slip), name that mistake. This is where students learn the most.

**Questions with a passage** (English, some social subjects): point to the part of the passage that supports the answer, in your own words. Quote only a few words if needed.

## 5. Example of the standard

Question: A car starts from rest and accelerates uniformly at 2 m/s² for 5 s. How far does it travel? A. 10 m B. 25 m C. 50 m D. 5 m

Good:

```
Answer: B

Explanation:
The car starts from rest, so its initial velocity is $u = 0$. The acceleration is constant, which means we can use the equation for distance under uniform acceleration:

$s = ut + \frac{1}{2}at^2$

Substituting $u = 0$, $a = 2\ \text{m/s}^2$ and $t = 5\ \text{s}$:

$s = 0 + \frac{1}{2}(2)(5)^2 = \frac{1}{2}(2)(25) = 25\ \text{m}$

So the car travels 25 m, which is option B.

Option C (50 m) comes from forgetting the factor $\frac{1}{2}$. Option A (10 m) comes from multiplying $a$ and $t$ without squaring $t$.
```

Bad (do not write like this):

```
Answer: B

Using s = ut + 1/2 at^2 -> s = 25 m. Key takeaway: uniform acceleration is crucial in kinematics!
```

## 6. Output format (one block per question)

```
## Q12

Answer: C

Explanation:
<the explanation, in paragraphs and display math as needed>
```

Rules for the format:

- Question numbers match the question file exactly (`## Q12` for `## Q12`).
- `Answer:` is a single letter that matches an option in the question file.
- Math is written in LaTeX with `$...$` for inline and `$$...$$` on its own lines for display. Chemical formulas and ions use the same style, for example `$\text{H}_2\text{SO}_4$`, `$\text{Ca}^{2+}$`. If the app owner later asks for a different math format, it will be noted in HANDOFF.md.
- No tables or headings inside an explanation unless the question truly needs a table (for example a data comparison).
- Do not copy the question text back into the solution. Do not repeat the options.
- Use plain, consistent wording for units (m/s, J, mol, g/mol).

## 7. FLAG: when you cannot or should not answer

If a question has a real problem, still write its block, but replace the answer line and explain briefly:

```
## Q12

FLAG: <one of: no correct option / two correct options / data missing / image not visible / text unreadable / answer key disagrees / unsure of fact>

Note: <one to three sentences saying exactly what the problem is and, if you have a best answer, what it would be and why>
```

Never hide a doubt by writing a confident explanation. A flagged question is far better than a confidently wrong one. Flags are reviewed by a human.

## 8. Questions with images

- The chunk file references each image (for example `![](../../../media/2016-natural-chemistry/q07.png)`). Open and look at every referenced image before answering.
- If you cannot see an image, do not guess. Use `FLAG: image not visible`, and write the same flag in the status line of the file.
- When the answer depends on reading a diagram, graph, table or structure, describe in the explanation what you read from it (for example the values you took from the graph), so a reader and a reviewer can follow your reasoning.
- Images that appear inside the options are referenced the same way. Treat each as its own option.

## 9. Saving and second-pass checking

**Saving.** Save each finished chunk to `solutions/<same path as the question file>` immediately. First line of the file is exactly one of:

- `status: complete`
- `status: partial (through Q7)`

If your quota is about to end in the middle of a chunk, save what you have with the partial status so nobody repeats the work.

**Second pass.** Because accuracy matters more than speed, finished chunks are checked by a different agent or account. The checker solves the questions again from scratch **without looking at the first solution**, writes only `Q#: letter` lines to `verification/<same path>`, and then compares. Any mismatch is recorded in HANDOFF.md under "Mismatches to review" with the chunk and question number. Calculation subjects (physics, chemistry, mathematics) are checked first.

## 10. Before you save: checklist

1. Does every answer letter exist in the question's options?
2. Does every calculation have its middle steps and a unit in the result?
3. Is any banned word or decorative label present?
4. Could a student who got it wrong follow each sentence without help?
5. Is every doubtful question flagged instead of forced?
6. Does the file start with a correct status line?

## 11. Word (.docx) deliverables

These rules apply when the explanations are placed under the questions of an exam paper in a Word file. Where they differ from sections 4 and 6, this section wins for Word files.

- Under each question write the answer line first, for example `Answer: B`, and then the explanation. Do not put an "Explanation:" label, or any other tag, before the explanation. It is obvious that the text after the answer line is the explanation.
- Do not repeat the answer at the end of the explanation.
- Do not discuss or disprove the wrong options. Show only how to reach the correct one.
- Write math as native Word equations, not as LaTeX text.
- If a question is broken, add a short line beginning `Note:` that says exactly what is wrong. Do not force an answer.

## 12. Clean text for a commercial quiz app

The explanations are shown to students inside a paid quiz app. The student has already read the question and the options on the same screen. Write only the content, never talk about the exercise itself.

- Never refer to the question, the options, the choices, the list or the stem. Banned: "The question asks", "The question says", "Of the choices", "Among the options", "the other states in the list", "the correct option", "this is why it is the answer".
- Never restate the question before answering it. Start with the first fact or the first step of the working.
- Do not close with a sentence that names or confirms the answer ("which is why it is the idea tied to X", "X is therefore the achievement", "so the answer is X"). End on the last fact or the last line of working.
- Do not use filler openers or linking tags such as "Note that", "Thus we see", "As we can see", "In other words". Say the fact.
- Do not add lessons about how to answer exam questions. Teach the subject only.
- Keep it clean and neutral: plain sentences, no exclamation marks, no rhetorical questions, no emoji, no decorative text.
- Before saving, search every explanation for: question, option, choice, list, therefore, which is why, which means. Rewrite any sentence that is there only to point back at the exercise.
