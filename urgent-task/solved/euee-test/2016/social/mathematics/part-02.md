status: complete (Q31-Q60)

## Q31

Let $f$ be a function whose graph is given below. Which one of the following is equal to $f(x)$?

[IMAGE: Q31 figure - graph of a curve on x-y axes]

A. $2x^2 - 8x + 8$

B. $-2x^2 + 4x - 8$

C. $8x - 2x^2 + 8$

D. $8x - 2x^2 - 8$

FLAG: image not visible

Note: The figure showing the parabolic graph of $f(x)$ is missing from the source file. Rewriting each quadratic option in vertex form distinguishes the four curves:
- Option A: $f(x) = 2x^2 - 8x + 8 = 2(x - 2)^2$, a parabola opening upward, tangent to the $x$-axis at its vertex $(2, 0)$ with $y$-intercept $(0, 8)$.
- Option B: $f(x) = -2x^2 + 4x - 8 = -2(x - 1)^2 - 6$, a parabola opening downward with vertex $(1, -6)$ and $y$-intercept $(0, -8)$.
- Option C: $f(x) = -2x^2 + 8x + 8 = -2(x - 2)^2 + 16$, a parabola opening downward with vertex $(2, 16)$ and $y$-intercept $(0, 8)$.
- Option D: $f(x) = -2x^2 + 8x - 8 = -2(x - 2)^2$, a parabola opening downward, tangent to the $x$-axis at its vertex $(2, 0)$ with $y$-intercept $(0, -8)$.

## Q32

What is the solution set of the equation $\log_4(x + 1) - 2\log_4 x = 0.5$?

A. $\left\{\frac{1}{2}, -1\right\}$

B. $\left\{1, -\frac{1}{2}\right\}$

C. $\left\{\frac{1}{2}\right\}$

D. $\{1\}$

Answer: D

For the logarithms to be defined, we must have $x + 1 > 0$ and $x > 0$, so the domain is $x > 0$. Applying the power and quotient laws of logarithms gives:
$$\log_4(x + 1) - \log_4(x^2) = \frac{1}{2} \implies \log_4\left(\frac{x + 1}{x^2}\right) = \frac{1}{2}$$
Converting to exponential form yields:
$$\frac{x + 1}{x^2} = 4^{1/2} = 2 \implies 2x^2 - x - 1 = 0 \implies (2x + 1)(x - 1) = 0$$
This gives $x = 1$ or $x = -\frac{1}{2}$. Because $x > 0$ is required by the domain of $\log_4 x$, $x = -\frac{1}{2}$ is extraneous, leaving the solution set $\{1\}$.

## Q33

Let $ABCD$ be a Rhombus and $E$ be the mid-point of the shortest diagonal $AC$. Then which of the following is NOT true?

A. $AC$ is perpendicular to $BD$.

B. $\triangle ABC$ is isosceles.

C. $\angle DAB$ is an acute angle.

D. $\triangle BEC$ is a right triangle.

Answer: C

In any rhombus $ABCD$, all four sides have equal length ($AB = BC = CD = DA$) and the diagonals $AC$ and $BD$ bisect each other perpendicularly at their common midpoint $E$. Therefore:
- $AC \perp BD$ (A is true),
- $\triangle ABC$ is isosceles because $AB = BC$ (B is true), and
- $\triangle BEC$ is a right triangle because $\angle BEC = 90^\circ$ (D is true).

However, because $AC$ is the **shortest** diagonal ($AC < BD$), we have $AE < BE$ in right triangle $AEB$. Hence $\tan\left(\frac{1}{2}\angle DAB\right) = \frac{BE}{AE} > 1 \implies \frac{1}{2}\angle DAB > 45^\circ \implies \angle DAB > 90^\circ$, meaning $\angle DAB$ is an **obtuse** angle, not an acute angle.

## Q34

Let $p$, $q$ and $r$ be propositions. Which one of the following argument forms is invalid?

A. $q \Rightarrow \neg p,\ p \models \neg q$

B. $\neg p \vee q,\ \neg q \models p$

C. $\neg(q \wedge r),\ p \vee q \models \neg p \Rightarrow \neg r$

D. $p \Rightarrow \neg q,\ r \Rightarrow q \models p \Rightarrow \neg r$

Answer: B

In Option B, the first premise $\neg p \vee q$ is logically equivalent to the conditional $p \Rightarrow q$. From the premises $p \Rightarrow q$ and $\neg q$, Modus Tollens validly concludes $\neg p$, not $p$. Specifically, when $p$ is False and $q$ is False, both premises $\neg p \vee q \equiv T$ and $\neg q \equiv T$ are True, while the conclusion $p \equiv F$ is False. Thus, argument form B is invalid.

## Q35

An enterprise found out its profit by the formula $f(t) = t^2 - t + 100$, $t$ in days. Which of the following is the average rate of change of its profit on $0 \leq t \leq 2$?

A. $\frac{f(2) - f(1)}{2}$

B. $\frac{f(0) - f(2)}{2}$

C. $\frac{1}{2}\left(f(2) - f(0)\right)$

D. $\frac{f(2) - f(t)}{t - 2}$

Answer: C

The average rate of change of a function $f(t)$ over the closed interval $[a, b]$ is defined as:
$$\frac{f(b) - f(a)}{b - a}$$
On the interval $[0, 2]$, substituting $a = 0$ and $b = 2$ gives:
$$\frac{f(2) - f(0)}{2 - 0} = \frac{1}{2}\left(f(2) - f(0)\right)$$

## Q36

A college graduate plans to deposit Birr 2000 each year starting from the first day of the year into a saving account that pays 8% interest compounded annually. How much will he/she have just after the first day of the third year?

A. Birr 6332.8

B. Birr 4492.2

C. Birr 7012.2

D. Birr 6492.8

Answer: D

Deposits of $\text{Birr } 2000$ are made on the first day of Year 1, the first day of Year 2, and the first day of Year 3. Just after the third deposit on the first day of Year 3:
- The first deposit has earned compound interest at $8\%$ for $2$ full years: $2000(1.08)^2 = 2000(1.1664) = \text{Birr } 2332.80$.
- The second deposit has earned interest at $8\%$ for $1$ full year: $2000(1.08)^1 = \text{Birr } 2160.00$.
- The third deposit has just been deposited: $\text{Birr } 2000.00$.

Summing the three amounts gives the total balance:
$$\text{Total} = 2332.80 + 2160.00 + 2000.00 = \text{Birr } 6492.8$$

## Q37

Which of the following is the mean deviation about the mean of the data given below?

15, 12, 10, 13, 9, 12, 11, 15, 14, 9

A. $1.5$

B. $1.4$

C. $2.0$

D. $1.8$

Answer: D

First calculate the arithmetic mean $\bar{x}$ of the $n = 10$ observations:
$$\bar{x} = \frac{15 + 12 + 10 + 13 + 9 + 12 + 11 + 15 + 14 + 9}{10} = \frac{120}{10} = 12$$
Next compute the absolute deviations $|x_i - 12|$ for each observation:
$$|15-12| = 3,\ |12-12| = 0,\ |10-12| = 2,\ |13-12| = 1,\ |9-12| = 3,$$
$$|12-12| = 0,\ |11-12| = 1,\ |15-12| = 3,\ |14-12| = 2,\ |9-12| = 3$$
The mean deviation about the mean is:
$$\text{MD}(\bar{x}) = \frac{\sum_{i=1}^{10} |x_i - \bar{x}|}{10} = \frac{3 + 0 + 2 + 1 + 3 + 0 + 1 + 3 + 2 + 3}{10} = \frac{18}{10} = 1.8$$

## Q38

Let identical balls labeled 1 to 10 be placed in a box. If a ball is drawn at random, what is the probability that the ball is labeled neither odd nor a multiple of 3?

A. $\frac{1}{2}$

B. $\frac{3}{10}$

C. $\frac{2}{5}$

D. $\frac{3}{5}$

Answer: C

Among the $10$ balls $\{1, 2, 3, 4, 5, 6, 7, 8, 9, 10\}$, a ball that is "neither odd nor a multiple of $3$" must be an **even** number that is **not divisible by $3$**. The even numbers from $1$ to $10$ are $\{2, 4, 6, 8, 10\}$; removing $6$ (which is a multiple of $3$) leaves the $4$ favorable outcomes $\{2, 4, 8, 10\}$. Therefore, the probability is:
$$P = \frac{4}{10} = \frac{2}{5}$$

## Q39

A spherical container of diameter 3 meters is filled with water. What is the amount of the water in the container in cubic meters?

A. $\frac{27}{2}\pi$

B. $\frac{27}{4}\pi$

C. $\frac{9}{4}\pi$

D. $\frac{9}{2}\pi$

Answer: D

A sphere of diameter $d = 3\ \text{m}$ has radius $r = \frac{3}{2}\ \text{m}$. The volume of the sphere is:
$$V = \frac{4}{3}\pi r^3 = \frac{4}{3}\pi \left(\frac{3}{2}\right)^3 = \frac{4}{3}\pi \left(\frac{27}{8}\right) = \frac{9}{2}\pi\ \text{m}^3$$

## Q40

Given the set $A = \{x \in \mathbb{R} : x \notin (\pi, \infty)\}$, which of the following sets is equal to $A$?

A. $(-\pi, \pi]$

B. $(-\infty, \pi]$

C. $[\pi, \infty)$

D. $(-\infty, \pi)$

Answer: B

The interval $(\pi, \infty)$ consists of all real numbers strictly greater than $\pi$ ($x > \pi$). Therefore, a real number $x$ satisfies $x \notin (\pi, \infty)$ if and only if $x \leq \pi$, which corresponds to the interval $(-\infty, \pi]$.

## Q41

Given a circle of diameter 16 cm, a chord of the circle is 6 cm far from the center of the circle. Which of the following is the length of the chord?

A. 8 cm

B. $2\sqrt{7}$ cm

C. 16 cm

D. $4\sqrt{7}$ cm

Answer: D

A circle of diameter $16\ \text{cm}$ has radius $r = 8\ \text{cm}$. The perpendicular from the center of the circle to the chord bisects the chord and has length $d = 6\ \text{cm}$. By the Pythagorean theorem, half the length of the chord is:
$$\frac{L}{2} = \sqrt{r^2 - d^2} = \sqrt{8^2 - 6^2} = \sqrt{64 - 36} = \sqrt{28} = 2\sqrt{7}\ \text{cm}$$
Therefore, the full length of the chord is:
$$L = 2 \times 2\sqrt{7} = 4\sqrt{7}\ \text{cm}$$

## Q42

Which of the following is true about rationalizing the denominator?

A. Only numerators can be rationalized when there is a radical.

B. Only denominators can be multiplied by an irrational number.

C. It is a technique of multiplying a given number by an irrational expression.

D. It is a method of changing the denominator into a rational number.

Answer: D

Rationalizing the denominator is the algebraic process of multiplying both the numerator and denominator of a fraction by a suitable rationalizing factor so as to eliminate radicals from the denominator and convert the denominator into a rational number.

## Q43

Which of the following shaded regions represents the graph of the system of inequalities $2y + x \geq 0$, $x - y \leq 3$, $y \leq 0$?

A. [IMAGE: Q43 option A - graph with shaded region]

B. [IMAGE: Q43 option B - graph with shaded region]

C. [IMAGE: Q43 option C - graph with shaded region]

D. [IMAGE: Q43 option D - graph with shaded region]

FLAG: image not visible

Note: The four shaded-region graphs in options A–D are missing from the source file. The system of inequalities can be rewritten as:
$$y \geq -\frac{1}{2}x, \quad y \geq x - 3, \quad y \leq 0$$
Its solution region is the closed triangle in the fourth quadrant (bounded above by the $x$-axis $y = 0$, below-left by the line $2y + x = 0$, and below-right by the line $x - y = 3$) with vertices at $(0, 0)$, $(3, 0)$, and $(2, -1)$ using solid boundary lines.

## Q44

Few terms of a sequence are given as follows: $-2, 0, 4, 10, \ldots$ . Which of the following can be a fifth term?

A. 16

B. 14

C. 20

D. 18

Answer: D

Taking the differences between consecutive terms gives:
$$0 - (-2) = 2, \quad 4 - 0 = 4, \quad 10 - 4 = 6$$
The first differences form the arithmetic progression $2, 4, 6, 8, \ldots$, so the next difference is $8$. Adding $8$ to the fourth term gives the fifth term:
$$a_5 = 10 + 8 = 18$$

## Q45

Given the equation of a line $l$: $5x - 2y = 4$, which of the following is true about the line?

A. Its $y$-intercept is $-2$.

B. Its $x$-intercept is $-\frac{4}{5}$.

C. The slope of the line is $\frac{2}{5}$.

D. The line is negatively inclined.

Answer: A

Solving $5x - 2y = 4$ for $y$ puts the equation in slope-intercept form:
$$2y = 5x - 4 \implies y = \frac{5}{2}x - 2$$
From this form, the slope is $m = \frac{5}{2} > 0$ (positively inclined), the $y$-intercept (at $x = 0$) is $-2$, and the $x$-intercept (at $y = 0$) is $\frac{4}{5}$. Thus, Statement A is true.

## Q46

Which of the following is true about a trigonometric value of angles?

A. $\cos(-180^\circ) = -1$

B. $\sin(270^\circ) = 0$

C. $\tan(540^\circ) = -1$

D. $\tan(-90^\circ) = 0$

Answer: A

Because cosine is an even function, $\cos(-180^\circ) = \cos(180^\circ) = -1$, so A is true. By contrast, $\sin(270^\circ) = -1$, $\tan(540^\circ) = \tan(180^\circ) = 0$, and $\tan(-90^\circ)$ is undefined.

## Q47

Given vectors $u$ having initial point $(-1, 0)$ and terminal point $(2, 3)$ and $v$ with initial point $(5, -2)$ and terminal point $(2, 3)$, then $v - u$ is equal to:

A. $(2, -6)$

B. $(-6, 3)$

C. $(-6, 2)$

D. $(0, -2)$

Answer: C

Find the component form of each vector by subtracting its initial point from its terminal point:
$$u = (2 - (-1),\ 3 - 0) = (3, 3)$$
$$v = (2 - 5,\ 3 - (-2)) = (-3, 5)$$
Subtracting $u$ from $v$ component-wise gives:
$$v - u = (-3 - 3,\ 5 - 3) = (-6, 2)$$

## Q48

Which of the following can better be regarded as a universal set to apply set operations on the sets $A = \{-1, 1, 2, 3, \ldots, 20\}$ and $B = \left\{0, 3, \frac{10}{3}, 15\right\}$?

A. The set of integer numbers.

B. The set of natural numbers.

C. The set of rational numbers.

D. The set of irrational numbers.

Answer: C

A universal set must contain all elements of both $A$ and $B$. Set $A$ includes the negative integer $-1$ (not in $\mathbb{N}$), and set $B$ includes the non-integer fraction $\frac{10}{3}$ (not in $\mathbb{Z}$ or the set of irrational numbers). Since every element of $A$ and $B$ can be written as a ratio of two integers, the set of rational numbers $\mathbb{Q}$ is the appropriate universal set.

## Q49

An agent planned to transport fertilizers in barrels and sacks from a port using two types of cars designated by A and B. Each car A can transport 30 barrels and 50 sacks charging Birr 8,000 for a trip, and each car B can transport 45 barrels and 80 sacks charging Birr 12,000. If there are at least 400 barrels and at most 1500 sacks to be transported from the port, which of the following is a constraint of the linear programming problem to minimize the cost of transportation given by $z = 8{,}000x + 12{,}000y$?

A. $\begin{cases} 6x + 9y \leq 80 \\ 5x + 8y \geq 150 \\ x \geq 0,\ y \geq 0 \end{cases}$

B. $\begin{cases} 6x + 9y \geq 80 \\ 5x + 8y \leq 150 \\ x \geq 0,\ y \geq 0 \end{cases}$

C. $\begin{cases} 3x + 5y \geq 40 \\ 9x + 16y \leq 30 \\ x \geq 0,\ y \geq 0 \end{cases}$

D. $\begin{cases} 3x + 5y \leq 40 \\ 9x + 16y \geq 30 \\ x \geq 0,\ y \geq 0 \end{cases}$

Answer: B

Let $x \geq 0$ and $y \geq 0$ denote the number of trips made by car A and car B, respectively:
- Barrels constraint ("at least $400$ barrels"):
  $$30x + 45y \geq 400 \stackrel{\div 5}{\iff} 6x + 9y \geq 80$$
- Sacks constraint ("at most $1500$ sacks"):
  $$50x + 80y \leq 1500 \stackrel{\div 10}{\iff} 5x + 8y \leq 150$$
Together with the non-negativity conditions $x \geq 0, y \geq 0$, this gives the constraint system in Option B.

## Q50

Suppose $a$ and $b$ are real numbers such that $a \neq 0$ and $b > 0$. If $\sum_{n=1}^{\infty} b\left(\frac{a}{b}\right)^n$ converges, which of the following is true?

A. $|a| > b$

B. $|a| = b$

C. $|a| < b$

D. $a \geq b$

Answer: C

The series $\sum_{n=1}^{\infty} b\left(\frac{a}{b}\right)^n$ is a geometric series with non-zero first term $a$ and common ratio $r = \frac{a}{b}$. An infinite geometric series converges if and only if $|r| < 1$:
$$\left|\frac{a}{b}\right| < 1 \iff \frac{|a|}{b} < 1 \iff |a| < b \quad (\text{since } b > 0)$$

## Q51

Which one of the following compound propositions is equivalent to $p \wedge \neg q$?

A. $\neg p \Rightarrow q$

B. $p \Rightarrow \neg q$

C. $\neg(q \wedge \neg p)$

D. $\neg(q \vee \neg p)$

Answer: D

Applying De Morgan's law and the double negation law to $\neg(q \vee \neg p)$ gives:
$$\neg(q \vee \neg p) \equiv \neg q \wedge \neg(\neg p) \equiv \neg q \wedge p \equiv p \wedge \neg q$$

## Q52

For $0^\circ \leq \theta \leq 90^\circ$, which of the following identities is correct?

A. $\cot^2(90^\circ - \theta) = 1 + \csc^2\theta$

B. $\csc^2(90^\circ - \theta) = 1 + \tan^2\theta$

C. $\cot^2\theta + \csc^2\theta = 1$

D. $\sec^2\theta + \tan^2\theta = 1$

Answer: B

By the co-function identity for complementary angles, $\csc(90^\circ - \theta) = \sec\theta$. Squaring both sides and applying the Pythagorean identity $\sec^2\theta = 1 + \tan^2\theta$ yields:
$$\csc^2(90^\circ - \theta) = \sec^2\theta = 1 + \tan^2\theta$$

## Q53

When $f(x) = 4x^3 + kx - 1$ is divided by $x - \frac{1}{2}$, the remainder is 3, what is the value of $k$?

A. $7$

B. $14$

C. $9$

D. $\frac{7}{2}$

Answer: A

By the Remainder Theorem, when a polynomial $f(x)$ is divided by $x - c$, the remainder is $f(c)$. Setting $f\left(\frac{1}{2}\right) = 3$:
$$4\left(\frac{1}{2}\right)^3 + k\left(\frac{1}{2}\right) - 1 = 3 \implies 4\left(\frac{1}{8}\right) + \frac{k}{2} - 1 = 3$$
$$\frac{1}{2} + \frac{k}{2} - 1 = 3 \implies \frac{k}{2} = \frac{7}{2} \implies k = 7$$

## Q54

Let $A = \{-2, -1, 0, 1\}$, $B = \{1, 5\}$ and $R = \{(-1, 5), (0, 5), (1, 0)\}$. Then, which of the following is true?

A. Range of $R$ is $\{1, 0, 5\}$.

B. Domain of $R$ is $\{-1, 0, 1, -2\}$.

C. $R$ is a relation of 3 elements.

D. $R$ is a relation from $A$ into $B$.

Answer: C

Analyzing the set of ordered pairs $R = \{(-1, 5), (0, 5), (1, 0)\}$:
- The domain of $R$ is the set of first coordinates $\{-1, 0, 1\}$, so B is false.
- The range of $R$ is the set of second coordinates $\{5, 0\}$, so A is false.
- Because the second coordinate $0$ in $(1, 0)$ does not belong to $B = \{1, 5\}$, $R$ is not a subset of $A \times B$ and therefore is not a relation from $A$ into $B$, so D is false.
- $R$ is a set of $3$ ordered pairs, so it is a relation of $3$ elements (C is true).

## Q55

Which one of the following is the minimum value of the following linear programming problem?

Minimize: $Z = 3x + y$

Subject to: $y \geq -x + 4$, $y \geq 5x - 20$, $x \geq 1$, $y \leq 5$

A. 8

B. 12

C. 6

D. 4

Answer: C

Find the corner points (vertices) of the feasible region bounded by $y \geq -x + 4$, $y \geq 5x - 20$, $x \geq 1$, and $y \leq 5$:
1. Intersection of $x = 1$ and $y = -x + 4$: $(1, 3)$, which satisfies $3 \geq 5(1) - 20 = -15$ and $3 \leq 5$.
2. Intersection of $x = 1$ and $y = 5$: $(1, 5)$.
3. Intersection of $y = -x + 4$ and $y = 5x - 20$: $-x + 4 = 5x - 20 \implies 6x = 24 \implies x = 4, y = 0$, giving $(4, 0)$.
4. Intersection of $y = 5x - 20$ and $y = 5$: $5x - 20 = 5 \implies x = 5, y = 5$, giving $(5, 5)$.

Evaluating $Z = 3x + y$ at each vertex:
- At $(1, 3)$: $Z = 3(1) + 3 = 6$
- At $(1, 5)$: $Z = 3(1) + 5 = 8$
- At $(4, 0)$: $Z = 3(4) + 0 = 12$
- At $(5, 5)$: $Z = 3(5) + 5 = 20$

Thus, the minimum value of $Z$ is $6$.

## Q56

For the arithmetic sequence with $A_3 = 5$ and $A_5 = 10$, which of the following is the sum of the first 20 terms?

A. 495

B. 475

C. 950

D. 570

Answer: B

In an arithmetic sequence with first term $A_1$ and common difference $d$, the $n$-th term is $A_n = A_1 + (n - 1)d$. Using $A_3 = 5$ and $A_5 = 10$:
$$A_5 - A_3 = 2d = 10 - 5 = 5 \implies d = \frac{5}{2} = 2.5$$
$$A_1 = A_3 - 2d = 5 - 5 = 0$$
The sum of the first $20$ terms is:
$$S_{20} = \frac{20}{2}\bigl(2A_1 + (20 - 1)d\bigr) = 10\left(2(0) + 19 \cdot \frac{5}{2}\right) = 5 \times 95 = 475$$

## Q57

If the length of the transverse axis of a hyperbola is 7 units long and its foci are $F(-3, 2)$ and $F'(7, 2)$, then which one of the following is the equation of the hyperbola?

A. $\frac{(x - 2)^2}{49} - \frac{(y - 2)^2}{51} = 1$

B. $\frac{(x - 2)^2}{49} - \frac{(y + 2)^2}{51} = \frac{1}{4}$

C. $\frac{4(x - 2)^2}{49} - \frac{4(y - 2)^2}{51} = 1$

D. $\frac{4(x + 2)^2}{49} - \frac{4(y + 2)^2}{51} = 1$

Answer: C

Since the foci $F(-3, 2)$ and $F'(7, 2)$ share the same $y$-coordinate $y = 2$, the transverse axis is horizontal. The center $(h, k)$ is the midpoint of the segment $FF'$:
$$(h, k) = \left(\frac{-3 + 7}{2}, \frac{2 + 2}{2}\right) = (2, 2)$$
The focal distance from the center is $c = 7 - 2 = 5$, so $c^2 = 25$. Given that the length of the transverse axis is $2a = 7$, we have $a = \frac{7}{2}$ and $a^2 = \frac{49}{4}$. Using the hyperbola relation $c^2 = a^2 + b^2$:
$$b^2 = c^2 - a^2 = 25 - \frac{49}{4} = \frac{51}{4}$$
Substituting $(h, k) = (2, 2)$, $a^2 = \frac{49}{4}$, and $b^2 = \frac{51}{4}$ into the standard form $\frac{(x - h)^2}{a^2} - \frac{(y - k)^2}{b^2} = 1$ gives:
$$\frac{(x - 2)^2}{49/4} - \frac{(y - 2)^2}{51/4} = 1 \iff \frac{4(x - 2)^2}{49} - \frac{4(y - 2)^2}{51} = 1$$

## Q58

For $0^\circ \leq \theta \leq 90^\circ$, which of the following relationships describes the co-function of angle $\theta$?

A. $\csc\theta$ is equal to sine of its supplementary angle.

B. $\cos\theta$ is equal to secant of its complementary angle.

C. $\sec\theta$ is equal to sine of its supplementary angle.

D. $\cot\theta$ is equal to tangent of its complementary angle.

Answer: D

By the co-function theorem for complementary angles (two angles whose sum is $90^\circ$), any trigonometric function of an acute angle $\theta$ is equal to the co-function of its complementary angle $90^\circ - \theta$:
$$\sin\theta = \cos(90^\circ - \theta), \quad \sec\theta = \csc(90^\circ - \theta), \quad \cot\theta = \tan(90^\circ - \theta)$$
Hence, $\cot\theta$ is equal to the tangent of its complementary angle.

## Q59

Which one of the following is the definition of a polynomial function?

A. A function $f$ defined by $f(x) = a_nx^n + a_{n+1}x^{n+1} + a_{n+2}x^{n+2} + \ldots$ where $n$ is a positive integer, $a_n \neq 0$ and $a_n, a_{n+1}, \ldots \in \mathbb{R}$.

B. A function $f$ defined by $f(x) = a_nx^n + a_{n-1}x^{n-1} + \ldots + a_1x^1 + a_0$ where $n$ is a non-negative integer, $a_n \neq 0$ and $a_n, a_{n-1}, \ldots, a_0 \in \mathbb{R}$.

C. A function $f$ defined by $f(x) = a_nx^n + a_{n-1}x^{n-1} + \ldots + a_1x^1 + a_0$ where $n$ is a rational number, $a_n \neq 0$ and $a_n, a_{n-1}, \ldots, a_0 \in \mathbb{R}$.

D. A function $f$ defined by $f(x) = a_nx^n + a_{n-1}x^{n-1} + \ldots + a_1x^1 + a_0$ where $n$ is an integer, $a_n \neq 0$ and $a_n, a_{n-1}, \ldots, a_0 \in \mathbb{R}$.

Answer: B

A polynomial function of degree $n$ over the real numbers is a finite sum of the form:
$$f(x) = a_n x^n + a_{n-1} x^{n-1} + \ldots + a_1 x^1 + a_0$$
where the degree $n$ is a non-negative integer ($n \in \{0, 1, 2, \ldots\}$), the leading coefficient satisfies $a_n \neq 0$, and the coefficients $a_n, a_{n-1}, \ldots, a_0$ are real numbers.

## Q60

Given sets $A = \{-1, \{0\}, \{-1, 0\}\}$ and $B = \{\{-1\}, -1, 0\}$, which of the following is the relative complement of $A$ with respect to $B$?

A. $\{\{0\}, \{-1, 0\}\}$

B. $\{\{-1\}, 0\}$

C. $\{\{-1, 0\}\}$

D. $\{\{0\}, \{-1\}\}$

Answer: B

In the Ethiopian secondary school mathematics curriculum, the relative complement of set $A$ with respect to set $B$ (also called the complement of $A$ in $B$) is the set difference $B \setminus A$, consisting of all elements that belong to $B$ but do not belong to $A$. Comparing the three elements of $B = \{\{-1\}, -1, 0\}$ against $A = \{-1, \{0\}, \{-1, 0\}\}$:
- $\{-1\} \in B$ and $\{-1\} \notin A$,
- $-1 \in B$ and $-1 \in A$,
- $0 \in B$ and $0 \notin A$ (note that $\{0\} \in A$, not the number $0$ itself).

Therefore, $B \setminus A = \{\{-1\}, 0\}$ (Option B). (Note: Under the reverse convention where $A \setminus B$ is called the relative complement of $B$ in $A$, removing the common element $-1$ from $A$ leaves $A \setminus B = \{\{0\}, \{-1, 0\}\}$, which is Option A.)
