# Questions: File Format

Questions are stored in chunks of about 10, one file per chunk.

## Path

`questions/<year>/<stream>/<subject>/part-NN.md`

Examples: `questions/2016/natural/chemistry/part-01.md`, `questions/2017/social/geography/part-02.md`

- `<year>`: exam year as in the original paper.
- `<stream>`: `natural` or `social`.
- `<subject>`: lowercase, hyphen for spaces (for example `general-business`).

## File layout

```
# 2016 natural chemistry, part 01

Source: <original paper name or file>
Official answer key included: yes / no

## Q1

Question text here.

![](../../../../media/2016-natural-chemistry/q01.png)   <- only if the question has an image

A. option text
B. option text
C. option text
D. option text

Key: B    <- only if the paper provides an official answer

## Q2
...
```

Rules:

- Question numbers are the numbers from the original paper, so they can be traced back. A chunk may start at any number.
- Passages shared by several questions (reading passages, a shared data table) are written once, above the first question that uses them, under a line `Passage for Q5 to Q8:`.
- Image files live in `media/<year>-<stream>-<subject>/`, named `qNN.png` for a question image and `qNN-a.png`, `qNN-b.png` and so on for images in options.
- Never change the wording of a question when converting. If the conversion damaged something, leave it and note it as `[conversion problem: ...]` so it is flagged during solving.
