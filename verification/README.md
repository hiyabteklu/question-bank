# Verification

Second-pass answer checks, same path as the question chunk.

A checker solves the chunk again without opening the solution file, and writes only lines like:

```
Q1: B
Q2: D
Q3: FLAG
```

Then compare with the solution file. Record any mismatch in `HANDOFF.md` under "Mismatches to review". See `RULES.md`, section 9.
