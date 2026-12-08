status: complete (Q1-Q33)

EDUCATIONAL ASSESSMENT AND EXAMINATIONS SERVICE (EAES)
ETHIOPIAN SECONDARY SCHOOL LEAVING CERTIFICATE EXAMINATION (ESSLCE)
MATHEMATICS FOR SOCIAL SCIENCE
Hamlie 2015 E.C / July 2023 G.C
SUBJECT CODE: 10 — BOOKLET CODE: 391
Number of Items: 65 — Time Allowed: 3 hours

## Q1

A student took 5 Model Exams and scored 85, 88, 90 and 92 in four subjects namely English, Geography, Economics and History exams respectively. She did not know her score in Mathematics exam but she knew that her mean score in all five exams is 90. What is her score in Mathematics?

A. 95

B. 89

C. 90

D. 93

Answer: A

The arithmetic mean (average) of a set of $n$ values is the sum of all the values divided by $n$:

$$\bar{x} = \frac{x_1 + x_2 + \cdots + x_n}{n}$$

Turning that relation around, the total sum of all $n$ values is always $n \cdot \bar{x}$. Here the student took $n = 5$ exams and had a mean score of $\bar{x} = 90$, so the sum of all five scores must be:

$$5 \times 90 = 450$$

Let $m$ be the missing score in Mathematics. Adding the four known scores to $m$ and setting the total equal to $450$ gives:

$$85 + 88 + 90 + 92 + m = 450$$

$$355 + m = 450 \implies m = 450 - 355 = 95$$

## Q2

For a parallelogram ABCD the length of side $\overline{AB}$ is equal to the length of the side of a square with area $64\ \text{cm}^{2}$. If the length of side $\overline{BC}$ of parallelogram ABCD is 3 cm and $\text{m}(\angle ABC)=120^{\circ}$, what is the area of ABCD?

A. $24\sqrt{3}\ \text{cm}^{2}$

B. $64\ \text{cm}^{2}$

C. $4\sqrt{3}\ \text{cm}^{2}$

D. $12\sqrt{3}\ \text{cm}^{2}$

Answer: D

When you know two adjacent sides $a$ and $b$ of a parallelogram and the angle $\theta$ between them, the height perpendicular to side $a$ is $h = b \sin\theta$, so the area of the parallelogram is:

$$\text{Area} = a b \sin\theta$$

First find the length of side $\overline{AB}$. A square with side $s$ has area $s^2 = 64\text{ cm}^2$, so $s = \sqrt{64} = 8\text{ cm}$, which gives $AB = 8\text{ cm}$. Since the adjacent side is $BC = 3\text{ cm}$ and the included angle is $\angle ABC = 120^\circ$, substitute these values into the area formula using $\sin 120^\circ = \sin(180^\circ - 60^\circ) = \sin 60^\circ = \frac{\sqrt{3}}{2}$:

$$\text{Area} = (8)(3)\sin 120^\circ = 24 \left(\frac{\sqrt{3}}{2}\right) = 12\sqrt{3}\text{ cm}^2$$

Option A ($24\sqrt{3}\text{ cm}^2$) is the trap you get if you forget to divide by $2$ in $\sin 120^\circ = \frac{\sqrt{3}}{2}$.

## Q3

If a regular polygon circumscribes a circle and the sides of the polygon touches the circle at exactly seven points, what is the maximum number of lines of symmetry of the polygon?

A. Eight

B. Seven

C. Six

D. Five

Answer: B

When a polygon circumscribes a circle, every side of the polygon is tangent to the circle, touching it at exactly one point of contact. Because the polygon touches the circle at seven points, it must have exactly $n = 7$ sides—so it is a regular heptagon.

Any regular $n$-sided polygon has exactly $n$ lines of symmetry. When $n$ is odd (as with $n = 7$), each line of symmetry passes through one of the $7$ vertices and the midpoint of the opposite side, giving $7$ lines of symmetry in all.

## Q4

Which one of the following is true about a function f defined by $f(x)=\sqrt{\frac{1}{5x-7}}$ ?

A. Domain of f is $\{x\in\mathbb R\mid x\geq7\}$.

B. Range of f is $\{f(x)\in\mathbb R\mid f(x)\geq1\}$.

C. Range of f is $\{f(x)\in\mathbb R\mid f(x)>0\}$.

D. Domain of f is $\{x\in\mathbb R\mid x\geq\frac75\}$.

Answer: C

To find the domain of a real function involving a square root and a fraction, we apply two rules: the expression under an even root must be greater than or equal to zero, and a denominator can never equal zero. For $f(x) = \sqrt{\frac{1}{5x - 7}}$, the fraction $\frac{1}{5x - 7}$ must be nonnegative and $5x - 7 \neq 0$. Because the numerator $1$ is strictly positive, the fraction is never zero and is positive only when the denominator is strictly positive:

$$5x - 7 > 0 \implies x > \frac{7}{5}$$

Notice why option D fails: it includes $x = \frac{7}{5}$ with a $\geq$ sign, which would cause division by zero.

Now look at the range. As $x$ varies over all numbers strictly greater than $\frac{7}{5}$, the denominator $5x - 7$ takes every positive real value from $0$ (not inclusive) to $\infty$. Its reciprocal $\frac{1}{5x - 7}$ and the principal square root $\sqrt{\frac{1}{5x - 7}}$ therefore also take every strictly positive real value, so the range is $\{f(x) \in \mathbb{R} \mid f(x) > 0\}$.

## Q5

Let $M=\left\{\phi,\left\{\frac12\right\}\right\}$. Which one of the following is the power set of $M$ ?

A. $\left\{\phi,\left\{\left\{\frac12\right\}\right\},\{\{\phi\}\},\left\{\frac12\right\}\right\}$

B. $\left\{\phi,\{\phi\},\left\{\frac12\right\},\left\{\phi,\left\{\frac12\right\}\right\}\right\}$

C. $\left\{\phi,\left\{\left\{\frac12\right\}\right\},\left\{\frac12\right\}\right\}$

D. $\left\{\phi,\{\phi\},\left\{\left\{\frac12\right\}\right\},\left\{\phi,\left\{\frac12\right\}\right\}\right\}$

Answer: D

The power set $\mathcal{P}(M)$ of a set $M$ is the set of all possible subsets of $M$. To avoid getting confused by nested braces, temporarily label the two elements inside $M$ as $a = \phi$ and $b = \left\{\frac{1}{2}\right\}$, so that $M = \{a, b\}$.

A two-element set $\{a, b\}$ has $2^2 = 4$ subsets: the empty set $\phi$, the two one-element subsets $\{a\}$ and $\{b\}$, and the full set $\{a, b\}$ itself:

$$\mathcal{P}(M) = \bigl\{\phi,\ \{a\},\ \{b\},\ \{a, b\}\bigr\}$$

Now replace $a$ with $\phi$ and $b$ with $\left\{\frac{1}{2}\right\}$, keeping the outer curly braces around each subset intact:

$$\mathcal{P}(M) = \left\{\phi,\ \{\phi\},\ \left\{\left\{\frac{1}{2}\right\}\right\},\ \left\{\phi, \left\{\frac{1}{2}\right\}\right\}\right\}$$

Look closely at the trap in option B: it wrote $\left\{\frac{1}{2}\right\}$ instead of $\left\{\left\{\frac{1}{2}\right\}\right\}$ for the singleton subset $\{b\}$, forgetting that $b$ already has one pair of braces of its own.

## Q6

Which one of the following is the solution set of the equation $\sqrt[4]{(343)^{3x-2}}=\left(\frac1{49}\right)^{x-1}$ ?

A. $\left\{\frac5{11}\right\}$

B. $\left\{\frac7{34}\right\}$

C. $\left\{\frac7{17}\right\}$

D. $\left\{\frac{14}{17}\right\}$

Answer: D

When an exponential equation contains powers and roots of related numbers, rewrite every term as a power of a single prime base. Here both $343$ and $49$ are powers of $7$, since $343 = 7^3$ and $\frac{1}{49} = 7^{-2}$.

Rewrite the left side using the fractional exponent rule $\sqrt[n]{a^m} = a^{m/n}$:

$$\sqrt[4]{(343)^{3x-2}} = \left((7^3)^{3x-2}\right)^{1/4} = 7^{\frac{3(3x-2)}{4}} = 7^{\frac{9x-6}{4}}$$

Rewrite the right side with base $7$:

$$\left(\frac{1}{49}\right)^{x-1} = \left(7^{-2}\right)^{x-1} = 7^{-2(x-1)} = 7^{-2x+2}$$

Because the exponential function with base $7$ is one-to-one, the two powers are equal if and only if their exponents are equal:

$$\frac{9x - 6}{4} = -2x + 2$$

Multiply both sides by $4$:

$$9x - 6 = -8x + 8 \implies 17x = 14 \implies x = \frac{14}{17}$$

## Q7

Which one of the following is the solution set of the equation $\left|9x-(1-x)\right|+4x=1$ ?

A. $\left\{\frac17,\frac16\right\}$

B. $\left\{0,\frac17\right\}$

C. $\left\{0,\frac16\right\}$

D. $\left\{-\frac17,0\right\}$

Answer: B

First simplify the expression inside the absolute-value bars and isolate the absolute value on one side of the equation:

$$9x - (1 - x) = 9x - 1 + x = 10x - 1$$

$$|10x - 1| = 1 - 4x$$

For an equation of the form $|A| = B$, any valid solution must make the right side nonnegative ($1 - 4x \geq 0$, or $x \leq \frac{1}{4}$) and satisfy either $A = B$ or $A = -B$:

From the first case, $10x - 1 = 1 - 4x$:

$$14x = 2 \implies x = \frac{2}{14} = \frac{1}{7}$$

From the second case, $10x - 1 = -(1 - 4x) = -1 + 4x$:

$$6x = 0 \implies x = 0$$

Both $x = 0$ and $x = \frac{1}{7}$ satisfy $x \leq \frac{1}{4}$ (and can be checked straight back in the original equation: at $x = 0$, $|-1| + 0 = 1$; at $x = \frac{1}{7}$, $\left|\frac{10}{7} - 1\right| + \frac{4}{7} = \frac{3}{7} + \frac{4}{7} = 1$), so the solution set is $\left\{0, \frac{1}{7}\right\}$.

## Q8

Which one of the following statements is true?

A. For every real number there is exactly one point corresponding to it on the number line.

B. It is not possible to find a point on a number line corresponding to an irrational number.

C. If a point on a number line is represented by a rational number, then we can use the same point to represent an irrational number.

D. The set of integers has a one-to-one correspondence with the set of all points on a number line.

Answer: A

The completeness property of the real numbers establishes a one-to-one correspondence between the set of all real numbers $\mathbb{R}$ (the union of all rational and irrational numbers) and the set of all points on a continuous number line: every real number corresponds to one and only one point on the line, and every point on the line corresponds to one and only one real number.

Why do the other three statements fail? Irrational numbers such as $\sqrt{2}$ or $\pi$ sit at exact points on the number line (for instance, $\sqrt{2}$ can be marked using the diagonal of a unit square with a compass), no single point can represent two different numbers (rational and irrational numbers are disjoint sets), and the integers leave infinitely many gaps between consecutive whole-number marks.

## Q9

Which one of the following defines a prime number?

A. It is a natural number where one of its factors is 3.

B. It is a natural number that has exactly two distinct factors.

C. It is an odd natural number that has only two factors.

D. It is a natural number that has an odd number of factors.

Answer: B

A prime number is a natural number that has exactly two distinct positive factors (divisors): $1$ and the number itself. This concise definition automatically excludes $1$ (which has only one positive factor, namely $1$) and excludes composite numbers (which have three or more distinct positive factors).

Watch out for the trap in option C: it restricts primes to *odd* natural numbers, which forgets that $2$ is a prime number—the smallest prime and the only even one. Option D actually describes perfect squares ($1, 4, 9, 16, \dots$), because non-square factors always come in pairs while a square root pairs with itself.

## Q10

Which one of the following is a vector quantity?

A. Temperature of a room.

B. Floor area of a classroom.

C. Speed of a motorbike.

D. Force to push a car.

Answer: D

Physical and mathematical quantities are divided into scalars and vectors. A scalar quantity is completely described by its magnitude (numerical size and unit) alone, whereas a vector quantity requires both a magnitude and a direction.

Temperature ($25^\circ\text{C}$), floor area ($48\text{ m}^2$) and speed ($60\text{ km/h}$) have magnitude only and no direction, so they are scalars. (Velocity is speed together with a direction, whereas speed by itself is a scalar.) Pushing a car with a force depends both on how hard you push (magnitude, in newtons) and which way you push (direction), making force a vector quantity.

## Q11

Which one of the following is the slope of a line passing through the points $P\left(\frac{\sqrt3}{5},-2\right)$ and $Q\left(-\frac25,\sqrt3\right)$ ?

A. $-5$

B. $-\frac15$

C. $\frac{\sqrt3}{2}$

D. $\frac2{\sqrt3}$

Answer: A

The slope $m$ of the line passing through two distinct points $P(x_1, y_1)$ and $Q(x_2, y_2)$ is the change in $y$ divided by the change in $x$:

$$m = \frac{y_2 - y_1}{x_2 - x_1}$$

Substitute $(x_1, y_1) = \left(\frac{\sqrt{3}}{5}, -2\right)$ and $(x_2, y_2) = \left(-\frac{2}{5}, \sqrt{3}\right)$:

$$m = \frac{\sqrt{3} - (-2)}{-\frac{2}{5} - \frac{\sqrt{3}}{5}} = \frac{\sqrt{3} + 2}{-\frac{2 + \sqrt{3}}{5}}$$

Notice that $\sqrt{3} + 2$ in the numerator and $2 + \sqrt{3}$ in the denominator are the exact same positive number. Factoring out $-\frac{1}{5}$ in the denominator cancels $2 + \sqrt{3}$ cleanly:

$$m = \frac{2 + \sqrt{3}}{-\frac{1}{5}(2 + \sqrt{3})} = \frac{1}{-\frac{1}{5}} = -5$$

## Q12

Let x and y be real numbers and $x>0$. If $y=\log_{\sqrt{10}}\left(\frac1x\right)$, which one of the following equations is true?

A. $x=10^{-2y}$

B. $x=10^{2y}$

C. $x=10^{-\frac12y}$

D. $x=10^{\frac12y}$

Answer: C

By the definition of a logarithm, the equation $y = \log_b(A)$ is equivalent to the exponential equation $b^y = A$. Applying this to $y = \log_{\sqrt{10}}\left(\frac{1}{x}\right)$ gives:

$$\left(\sqrt{10}\right)^y = \frac{1}{x}$$

Now rewrite both sides as powers of $10$ and $x$. Since $\sqrt{10} = 10^{1/2}$ and $\frac{1}{x} = x^{-1}$, we have:

$$\left(10^{1/2}\right)^y = x^{-1} \implies 10^{\frac{1}{2}y} = x^{-1}$$

Taking the reciprocal of both sides (raising both sides to the power $-1$) isolates $x$:

$$x = 10^{-\frac{1}{2}y}$$

## Q13

Which one of the following is true for the values of the trigonometric functions for the indicated angles?

A. $\sin\left(\frac{5\pi}{2}\right)=-1$

B. $\tan(-3\pi)=-1$

C. $\cos\left(-\frac{3\pi}{2}\right)=0$

D. $\tan(7\pi)=-1$

Answer: C

On the unit circle, an angle of $2\pi$ radians is one full turn, and for any integer $k$, $\tan(k\pi) = 0$ because $\sin(k\pi) = 0$ and $\cos(k\pi) = \pm 1$. That immediately shows why B and D are false: $\tan(-3\pi) = 0$ and $\tan(7\pi) = 0$, not $-1$.

For option A, subtract one full turn ($2\pi = \frac{4\pi}{2}$) from $\frac{5\pi}{2}$:

$$\sin\left(\frac{5\pi}{2}\right) = \sin\left(2\pi + \frac{\pi}{2}\right) = \sin\left(\frac{\pi}{2}\right) = 1 \neq -1$$

For option C, cosine is an even function ($\cos(-\theta) = \cos\theta$) and is zero at every odd multiple of $\frac{\pi}{2}$ (where the terminal ray lies along the vertical $y$-axis):

$$\cos\left(-\frac{3\pi}{2}\right) = \cos\left(\frac{3\pi}{2}\right) = 0$$

## Q14

Which one of the following is true about the function $f(x)=\cos x$ ?

A. Domain of f is $[-1,1]$.

B. It is periodic with period $2\pi$.

C. Range of f is $\{y\mid y\in\mathbb R\}$.

D. The difference between its maximum and minimum values is $2\pi$.

Answer: B

Let us recall the basic properties of the cosine function $f(x) = \cos x$:

Its domain is the set of all real numbers $\mathbb{R}$, because you can take the cosine of any real angle $x$. Its range is the closed interval $[-1, 1]$, because the horizontal coordinate on the unit circle oscillates between a minimum of $-1$ and a maximum of $+1$.Notice that options A and C swapped the domain and the range!

Because $\cos(x + 2\pi) = \cos x$ for all real $x$ and $2\pi$ is the smallest positive number with this property, $f(x) = \cos x$ is periodic with fundamental period $2\pi$, making B true. The difference between its maximum value ($1$) and minimum value ($-1$) is $1 - (-1) = 2$, not $2\pi$.

## Q15

If the polynomial $f(x)=x^4-9x^2+22$ is divided by $x-2$, which one of the following are the quotient and remainder respectively?

A. $x^3-2x^2-5x+10$ and 2

B. $x^3-2x^2-5x+10$ and $-2$

C. $x^3+2x^2-5x-10$ and $-2$

D. $x^3+2x^2-5x-10$ and 2

Answer: D

First use the Remainder Theorem as a quick check: when a polynomial $f(x)$ is divided by $x - c$, the remainder is $r = f(c)$. For $c = 2$:

$$r = f(2) = (2)^4 - 9(2)^2 + 22 = 16 - 36 + 22 = 2$$

That immediately eliminates B and C, which have remainder $-2$.

To find the quotient $q(x)$, divide $x^4 + 0x^3 - 9x^2 + 0x + 22$ by $x - 2$ (remembering to include $0$ for the missing $x^3$ and $x$ terms), or group terms to factor out $x - 2$:

$$x^4 - 9x^2 + 22 = (x^4 - 4x^2) - (5x^2 - 20) + 2$$

$$= x^2(x - 2)(x + 2) - 5(x - 2)(x + 2) + 2$$

$$= (x - 2)\bigl[x^2(x + 2) - 5(x + 2)\bigr] + 2$$

$$= (x - 2)\left(x^3 + 2x^2 - 5x - 10\right) + 2$$

Thus the quotient is $x^3 + 2x^2 - 5x - 10$ and the remainder is $2$.

## Q16

Consider the graph of $f(x)=\log_{5}(x+3)$ which is shown below.

[IMAGE: Q16 p4]

Which one of the following is NOT true about the function f?

A. The domain of f is the set of all real numbers greater than $-3$.

B. The x-intercept of the graph of f is $-2$.

C. The y-axis is a vertical asymptote of the graph of f.

D. The function increases as the value of x increases.

Answer: C

Every property of $f(x) = \log_5(x + 3)$ follows directly from its formula, which shifts the parent graph $y = \log_5 x$ three units to the left:

A logarithm is defined only when its argument is strictly positive: $x + 3 > 0 \implies x > -3$. That confirms A is true, and it also tells us where the vertical asymptote lies: as $x$ approaches $-3$ from the right ($x \to -3^+$), $x + 3 \to 0^+$ and $\log_5(x + 3) \to -\infty$. Therefore, the vertical asymptote is the vertical line $x = -3$, NOT the $y$-axis ($x = 0$). That makes C the false statement we are looking for.

To verify B and D: the $x$-intercept occurs where $f(x) = 0 \implies \log_5(x + 3) = 0 \implies x + 3 = 5^0 = 1 \implies x = -2$ (so B is true), and because the logarithmic base $b = 5 > 1$, the function is strictly increasing on its domain (so D is true).

## Q17

In $\triangle ABC$ shown below, the medians $\overline{BD}$ and $\overline{AE}$ of $\triangle ABC$ are concurrent at point O. If BD = 15 cm, OD = 5 cm and AO = BO, then which one of the following is NOT true?

[IMAGE: Q17 p4]

A. BO = 10cm

B. OE = 5cm

C. AO = 5cm

D. AE = 15cm

Answer: C

The point $O$ where the medians $\overline{BD}$ and $\overline{AE}$ of $\triangle ABC$ intersect is the centroid of the triangle. By the Centroid Theorem, the centroid divides every median in a $2 : 1$ ratio, where the segment from the vertex to the centroid is twice as long as the segment from the centroid to the midpoint of the opposite side.

On median $\overline{BD}$ (which has total length $BD = 15\text{ cm}$ and shorter part $OD = 5\text{ cm}$), the vertex-to-centroid segment is:

$$BO = BD - OD = 15 - 5 = 10\text{ cm}$$

which confirms A is true (and checks the $2 : 1$ ratio $BO : OD = 10 : 5 = 2 : 1$).

Now we are given that $AO = BO$. Since $BO = 10\text{ cm}$, it follows immediately that:

$$AO = 10\text{ cm}$$

Therefore, option C ($AO = 5\text{ cm}$) is false! And because $O$ also divides median $\overline{AE}$ in a $2 : 1$ ratio ($AO = 2 \cdot OE$), we have $OE = \frac{1}{2} AO = 5\text{ cm}$ (confirming B) and $AE = AO + OE = 10 + 5 = 15\text{ cm}$ (confirming D).

## Q18

Which one of the following interval(s) is the solution set of the quadratic inequality $10x^2-4x-6<8x^2+4x-12$ ?

A. $(1,3)$

B. $(3,\infty)$

C. $(-\infty,1)$

D. $(-\infty,1)\cup(3,\infty)$

Answer: A

To solve a quadratic inequality, first move all terms to the left side so that zero is on the right:

$$(10x^2 - 8x^2) + (-4x - 4x) + (-6 + 12) < 0$$

$$2x^2 - 8x + 6 < 0$$

Divide both sides by the positive number $2$ and factor the quadratic:

$$x^2 - 4x + 3 < 0 \implies (x - 1)(x - 3) < 0$$

The boundary roots where the product equals zero are $x = 1$ and $x = 3$. Because the upward-opening parabola $y = (x - 1)(x - 3)$ dips below the $x$-axis (is negative) strictly *between* its two roots and is positive outside them, the inequality $(x - 1)(x - 3) < 0$ holds for $1 < x < 3$, which is the open interval $(1, 3)$.

## Q19

Which of the following is the possible standard form of equation of an ellipse whose center is at $(-1,0)$, length of the major axis is 3 and that of the minor axis is 2?

A. $\frac{(x-2)^2}{9}+\frac{y^2}{4}=1$

B. $\frac{x^2}{9}+\frac{y^2}{4}=1$

C. $\frac{(x+1)^2}{9/4}+y^2=1$

D. $\frac{(x+1)^2}{9}+\frac{(y+2)^2}{4}=1$

Answer: C

An ellipse centered at $(h, k)$ with horizontal major axis has the standard equation:

$$\frac{(x - h)^2}{a^2} + \frac{(y - k)^2}{b^2} = 1$$

where $a$ is the semi-major axis (half the length of the major axis) and $b$ is the semi-minor axis (half the length of the minor axis).

First plug in the center $(h, k) = (-1, 0)$: the numerators must be $(x - (-1))^2 = (x + 1)^2$ and $(y - 0)^2 = y^2$. Looking at the four choices, only option C has the numerators $(x + 1)^2$ and $y^2$ corresponding to center $(-1, 0)$!

Next find $a^2$ and $b^2$: since the full length of the major axis is $2a = 3$ and the full length of the minor axis is $2b = 2$, the semi-axes are $a = \frac{3}{2}$ and $b = 1$, giving $a^2 = \frac{9}{4}$ and $b^2 = 1$. That yields the equation in C:

$$\frac{(x + 1)^2}{9/4} + y^2 = 1$$

FIXED: Option C was originally printed as $\frac{(x+1)^2}{9}+\frac{y^2}{4}=1$ (using $3^2=9$ and $2^2=4$ as if 3 and 2 were the semi-axes instead of the full axis lengths); changed denominators to $9/4$ and $1$.

## Q20

Which of the following is the solution set of the equation $\frac{3}{x+1}-\frac{1}{x-1}=\frac2x$ ?

A. $\left\{\frac12\right\}$

B. $\left\{-\frac12\right\}$

C. $\{1\}$

D. $\{-1\}$

Answer: A

Before clearing fractions in a rational equation, always note the domain restrictions where a denominator would become zero: here $x + 1 \neq 0$, $x - 1 \neq 0$ and $x \neq 0$, so $x \notin \{-1, 0, 1\}$. Notice that this restriction immediately rules out choices C ($\{1\}$) and D ($\{-1\}$) because substituting $x = 1$ or $x = -1$ produces division by zero!

Now combine the two fractions on the left over their common denominator $(x + 1)(x - 1) = x^2 - 1$:

$$\frac{3(x - 1) - 1(x + 1)}{x^2 - 1} = \frac{2}{x}$$

$$\frac{3x - 3 - x - 1}{x^2 - 1} = \frac{2}{x} \implies \frac{2x - 4}{x^2 - 1} = \frac{2}{x}$$

Cross-multiply by $x(x^2 - 1)$:

$$x(2x - 4) = 2(x^2 - 1)$$

$$2x^2 - 4x = 2x^2 - 2$$

Subtract $2x^2$ from both sides:

$$-4x = -2 \implies x = \frac{-2}{-4} = \frac{1}{2}$$

Since $x = \frac{1}{2}$ is not in the excluded set $\{-1, 0, 1\}$, the solution set is $\left\{\frac{1}{2}\right\}$.

## Q21

Which one of the following expressions is equal to $\frac{x-3}{x+1}\div\frac{x+1}{x-1}$ ?

A. $\frac{x-1}{x-3}$

B. $\frac{x^2-4x+3}{x^2+2x+1}$

C. $\frac{x^2+2x+1}{x^2-4x+3}$

D. $\frac{x-3}{x-1}$

Answer: B

To divide one rational expression by another, multiply the first fraction by the reciprocal (flipped version) of the second fraction:

$$\frac{x - 3}{x + 1} \div \frac{x + 1}{x - 1} = \frac{x - 3}{x + 1} \cdot \frac{x - 1}{x + 1}$$

Be careful not to cancel the two $(x + 1)$ factors—both of them are in the denominator! Multiplying the numerators together and multiplying the denominators together gives:

$$\frac{(x - 3)(x - 1)}{(x + 1)(x + 1)} = \frac{x^2 - 4x + 3}{x^2 + 2x + 1}$$

Choice D is the classic trap for students who accidentally cancel $(x + 1)$ before taking the reciprocal of the divisor.

## Q22

A frustum of a cone is formed from a right circular cone of height 15cm. If the base radii of the frustum are 2cm and 3cm, where the height from the smaller base to the vertex is 4cm, what is the volume of the frustum of the cone?

A. $\frac{209}{3}\pi\ \text{cm}^{3}$

B. $\frac{285}{3}\pi\ \text{cm}^{3}$

C. $\frac{119}{3}\pi\ \text{cm}^{3}$

D. $\frac{195}{3}\pi\ \text{cm}^{3}$

Answer: C

A frustum of a cone is obtained by slicing off a smaller top cone from an original larger cone with a plane parallel to the base. Therefore, when you are given the dimensions of the original full cone and the removed top cone, the volume of the frustum is simply the volume of the original large cone minus the volume of the smaller top cone:

$$V_{\text{frustum}} = V_{\text{large cone}} - V_{\text{small cone}} = \frac{1}{3}\pi R^2 H - \frac{1}{3}\pi r^2 h'$$

Here the original cone has base radius $R = 3\text{ cm}$ and full height $H = 15\text{ cm}$, while the small top cone above the cut has base radius $r = 2\text{ cm}$ and height $h' = 4\text{ cm}$. Substituting these values gives:

$$V_{\text{frustum}} = \frac{1}{3}\pi (3)^2(15) - \frac{1}{3}\pi (2)^2(4) = \frac{1}{3}\pi (135 - 16) = \frac{119}{3}\pi\text{ cm}^3$$

## Q23

Which one of the following statements defines frustum of a pyramid?

A. It is part of the pyramid included between the vertex and a cross-section made by a plane parallel to one of its lateral surfaces.

B. It is part of the pyramid included between the vertex and the cross-section made by a plane parallel to the base.

C. It is part of the pyramid included between the base and the cross-section made by a plane parallel to the base.

D. It is part of the pyramid included between the base and a cross-section made by a plane parallel to one of its lateral surfaces.

Answer: C

When a plane cuts through a pyramid *parallel to its base*, it divides the pyramid into two parts: the top part between the vertex and the cross-section is a smaller pyramid similar to the original one (which is what option B describes), while the bottom solid bounded between the original base and that parallel cross-section is defined as a frustum of the pyramid.

## Q24

Consider the functions $f$, $g$, $h$ and $m$ defined by $f(x)=\sqrt{x-7}$, $g(x)=\log_5x$, $h(x)=2^{x+1}$, and $m(x)=(x+1)^2$. Which one of the following is true?

A. The domain of the function $f\circ g$ is $\{x\in\mathbb R\mid x>\sqrt7\}$.

B. The range of the function $f\circ g$ is $\{y\in\mathbb R\mid y=(f\circ g)(x)>7\}$.

C. The domain of the function $h\circ m$ is $\{x\in\mathbb R\mid x>0\}$.

D. The range of $h\circ m$ is $\{y\in\mathbb R\mid y=(h\circ m)(x)>0\}$.

Answer: D

Let us form the two composite functions $(f \circ g)(x) = f(g(x))$ and $(h \circ m)(x) = h(m(x))$ and examine their domains and ranges:

For $(f \circ g)(x) = \sqrt{\log_5 x - 7}$, we need $x > 0$ and $\log_5 x - 7 \geq 0 \implies \log_5 x \geq 7 \implies x \geq 5^7$, and its output $(f \circ g)(x)$ is a square root that takes all values $\geq 0$. That shows both A and B are false.

Now look at $(h \circ m)(x) = h(m(x))$:

$$(h \circ m)(x) = 2^{(x+1)^2 + 1}$$

Because $(x + 1)^2 + 1$ is defined for every real number $x$ and $2^u$ is defined for every real exponent $u$, the domain of $h \circ m$ is all real numbers $\mathbb{R}$ (so C is false). Since any power of the positive base $2$ is strictly positive ($2^u > 0$), all output values $y = (h \circ m)(x)$ satisfy $y > 0$, making statement D true. (Note that because $(x+1)^2 + 1 \geq 1$, the outputs actually lie in $[2, \infty)$, which is a subset of $\{y \in \mathbb{R} \mid y > 0\}$.)

## Q25

If the foci of a hyperbola are $(-2,4)$ and $(8,4)$ and the transverse axis is 8 cm long, which one of the following is the standard form of equation of the hyperbola?

A. $\frac{(x-3)^2}{16}-\frac{(y-4)^2}{9}=1$

B. $\frac{(y-4)^2}{9}-\frac{(x-3)^2}{16}=1$

C. $\frac{(x-3)^2}{25}-\frac{(y-4)^2}{16}=1$

D. $\frac{(y-4)^2}{16}-\frac{(x-3)^2}{25}=1$

Answer: A

Walk through the parts of the hyperbola step by step:

First, find the center $(h, k)$ and the orientation. The center is the midpoint of the segment joining the two foci $F_1(-2, 4)$ and $F_2(8, 4)$:

$$(h, k) = \left(\frac{-2 + 8}{2},\ \frac{4 + 4}{2}\right) = (3, 4)$$

Because both foci share the same $y$-coordinate ($y = 4$), the foci lie on a horizontal line, so the transverse axis is horizontal and the positive term in the hyperbola equation must be the $(x - 3)^2$ term:

$$\frac{(x - 3)^2}{a^2} - \frac{(y - 4)^2}{b^2} = 1$$

That immediately eliminates B and D, which put $(y - 4)^2$ first.

Second, find $a^2$ and $b^2$. The distance from the center $(3, 4)$ to either focus $(8, 4)$ is $c = 8 - 3 = 5$. The length of the transverse axis is $2a = 8$, so $a = 4$ and $a^2 = 16$. For any hyperbola, $c^2 = a^2 + b^2$, which gives:

$$b^2 = c^2 - a^2 = 5^2 - 4^2 = 25 - 16 = 9$$

Plugging $a^2 = 16$ and $b^2 = 9$ into the horizontal hyperbola equation gives:

$$\frac{(x - 3)^2}{16} - \frac{(y - 4)^2}{9} = 1$$

## Q26

Which one of the following pairs of functions, f and g, are inverses of each other?

A. $f(x)=5^x$ and $g(x)=\log_x5$

B. $f(x)=\frac{2x-1}{x+3},\ x\neq-3$ and $g(x)=\frac{3x+1}{2-x},\ x\neq2$

C. $f(x)=\sqrt[5]{x+11}$ and $g(x)=x^5+11$

D. $f(x)=(x-13)^2$ and $g(x)=x+\sqrt{13}$

Answer: B

Two functions $f$ and $g$ are inverses of each other if solving $y = f(x)$ for $x$ in terms of $y$ (and then swapping $x$ and $y$) produces $g(x)$. Let us find the inverse of the rational function in B, $y = \frac{2x - 1}{x + 3}$:

Multiply both sides by $x + 3$:

$$y(x + 3) = 2x - 1 \implies xy + 3y = 2x - 1$$

Collect all terms containing $x$ on one side and all remaining terms on the other:

$$3y + 1 = 2x - xy = x(2 - y)$$

Divide by $2 - y$ (for $y \neq 2$):

$$x = \frac{3y + 1}{2 - y}$$

Swapping $x$ and $y$ gives $f^{-1}(x) = \frac{3x + 1}{2 - x}$ for $x \neq 2$, which is the exact function $g(x)$ in B.

Look at why the other pairs fail: the inverse of $5^x$ is $\log_5 x$ (with $5$ as the base, not $x$ as in A); the inverse of $\sqrt[5]{x + 11}$ is $x^5 - 11$ (with a minus sign, not $+11$ as in C); and $f(x) = (x - 13)^2$ is not even one-to-one on $\mathbb{R}$.

## Q27

Which one of the following is the equation of the tangent line to the circle $(x-2)^2+y^2=10$ at the point $(5,1)$ ?

A. $x+3y-16=0$

B. $3x+y-16=0$

C. $-3x+y-14=0$

D. $-x+3y+14=0$

Answer: B

First check that the point $P(5, 1)$ lies on the circle $(x - 2)^2 + y^2 = 10$: indeed, $(5 - 2)^2 + 1^2 = 9 + 1 = 10$.

A line tangent to a circle at a point $P$ on the circle is always perpendicular to the radius drawn from the center $C$ to $P$. From the equation $(x - 2)^2 + (y - 0)^2 = 10$, the center of the circle is $C(2, 0)$. The slope of the radius $\overline{CP}$ from $(2, 0)$ to $(5, 1)$ is:

$$m_{\text{radius}} = \frac{1 - 0}{5 - 2} = \frac{1}{3}$$

Because perpendicular lines have slopes that are negative reciprocals ($m_{\text{tangent}} \cdot m_{\text{radius}} = -1$), the slope of the tangent line is:

$$m_{\text{tangent}} = -\frac{1}{1/3} = -3$$

Using the point-slope formula $y - y_1 = m(x - x_1)$ through $(5, 1)$ with slope $-3$:

$$y - 1 = -3(x - 5) \implies y - 1 = -3x + 15 \implies 3x + y - 16 = 0$$

(You can also get this in one line using the circle tangent rule $(x_1 - h)(x - h) + (y_1 - k)(y - k) = r^2$, which gives $3(x - 2) + 1(y) = 10 \implies 3x + y - 16 = 0$.)

## Q28

Consider the system of equations $\left\{\begin{matrix}-x-y-z=10\\7x+y-2z=-1\\6x-2y+4z=7\end{matrix}\right.$. Which one of the following is the correct augmented matrix of the given system?

A. $\begin{pmatrix}-1&7&6\\-1&1&-2\\-1&-2&4\\10&-1&7\end{pmatrix}$

B. $\begin{pmatrix}10&-1&-1&-1\\-1&-2&1&7\\7&4&-2&6\end{pmatrix}$

C. $\begin{pmatrix}-1&-1&-1&10\\7&1&-2&-1\\6&-2&4&7\end{pmatrix}$

D. $\begin{pmatrix}-1&-1&-1\\7&1&-2\\6&-2&4\\10&-1&7\end{pmatrix}$

Answer: C

When a system of $m$ linear equations in $n$ variables is already aligned with the variables $x, y, z$ in the same order on the left and the constant terms on the right, its augmented matrix $[A \mid \mathbf{b}]$ has one row for each equation, one column for each variable ($x$, then $y$, then $z$), and a final column on the right for the constants:

Row 1 (from $-1x - 1y - 1z = 10$): $\begin{pmatrix}-1 & -1 & -1 & 10\end{pmatrix}$

Row 2 (from $7x + 1y - 2z = -1$): $\begin{pmatrix}7 & 1 & -2 & -1\end{pmatrix}$

Row 3 (from $6x - 2y + 4z = 7$): $\begin{pmatrix}6 & -2 & 4 & 7\end{pmatrix}$

Stacking these three rows gives the $3 \times 4$ matrix in option C. (Notice that option A took the transpose of the matrix, turning the three rows into columns.)

## Q29

Which one of the following is true about the determinant of a matrix?

A. The determinant of any two-by-two matrix is non-negative.

B. If $H=\begin{pmatrix}a&b\\c&d\end{pmatrix}$ and $T=\begin{pmatrix}d&c\\b&a\end{pmatrix}$ are any matrices, then $|H|=-|T|$.

C. If $P=\begin{pmatrix}x+1&\frac12\\-2&x-1\end{pmatrix}$ is a matrix, then $|P|\geq0$ for all x in $\mathbb R$.

D. If $Q=\begin{pmatrix}m&n\\r&p\end{pmatrix}$ is a matrix, then $|tQ|=t|Q|$ for all $t\in\mathbb R$ and $t\neq0$.

Answer: C

The determinant of a $2 \times 2$ matrix $\begin{pmatrix}a & b \\ c & d\end{pmatrix}$ is $ad - bc$. Let us compute the determinant of the matrix $P$ in option C:

$$|P| = (x + 1)(x - 1) - \left(\frac{1}{2}\right)(-2)$$

Using the difference of squares $(x + 1)(x - 1) = x^2 - 1$:

$$|P| = (x^2 - 1) - (-1) = x^2 - 1 + 1 = x^2$$

Since the square of any real number $x$ satisfies $x^2 \geq 0$, we have $|P| \geq 0$ for all $x \in \mathbb{R}$, so C is always true.

Let us see why the other three choices fail: a determinant can easily be negative (such as $\begin{vmatrix}0 & 1 \\ 1 & 0\end{vmatrix} = -1$, disproving A); in B, $|T| = da - cb = ad - bc = |H|$ rather than $-|H|$; and in D, multiplying a $2 \times 2$ matrix $Q$ by a scalar $t$ multiplies *both* rows by $t$, so $|tQ| = t^2|Q|$, not $t|Q|$.

## Q30

Let $M=\begin{pmatrix}\frac12&-\frac12\\-\frac12&\frac12\end{pmatrix}$ and $Q=\begin{pmatrix}1&-1\\-1&1\end{pmatrix}$ be given matrices. Which one of the following is true?

A. $2Q=M$

B. $3M=\frac32Q$

C. $2M=-Q$

D. $\frac12Q=2M$

Answer: B

Scalar multiplication of a matrix multiplies every entry inside the matrix by that scalar. Comparing $M$ and $Q$ entry by entry, we see that factoring $\frac{1}{2}$ out of every entry of $M$ produces $Q$:

$$M = \frac{1}{2}\begin{pmatrix}1 & -1 \\ -1 & 1\end{pmatrix} = \frac{1}{2}Q$$

Now multiply both sides of the true relation $M = \frac{1}{2}Q$ by $3$:

$$3M = 3\left(\frac{1}{2}Q\right) = \frac{3}{2}Q$$

which matches option B.

## Q31

If we toss a coin three times, what is the number of possible events of getting at least two heads?

A. 3

B. 4

C. 5

D. 6

Answer: B

When a coin is tossed $3$ times, each toss has $2$ possible outcomes ($H$ or $T$), giving $2^3 = 8$ sample points in all. The phrase "at least two heads" means the number of heads is greater than or equal to $2$—that is, either *exactly two heads* or *all three heads*:

The outcomes with exactly $2$ heads and $1$ tail are $HHT$, $HTH$ and $THH$ ($\binom{3}{2} = 3$ outcomes).

The outcome with all $3$ heads is $HHH$ ($\binom{3}{3} = 1$ outcome).

Adding them together gives $3 + 1 = 4$ favorable outcomes. (Watch the common trap of counting only "exactly two heads" and picking $3$.)

## Q32

A committee of five members was formed from 6 females and 4 males. How many different committees can be formed that consists of 3 females and 2 males?

A. 20

B. 40

C. 120

D. 240

Answer: C

Because the members of a committee hold no distinct ranks or titles, the order in which people are chosen does not matter—so this is a combinations problem.

We must choose $3$ females out of $6$ available females, which can be done in $\binom{6}{3}$ ways, and simultaneously choose $2$ males out of $4$ available males, which can be done in $\binom{4}{2}$ ways:

$$\binom{6}{3} = \frac{6 \times 5 \times 4}{3 \times 2 \times 1} = 20, \qquad \binom{4}{2} = \frac{4 \times 3}{2 \times 1} = 6$$

By the Fundamental Counting Principle, multiply the number of ways to choose the female members by the number of ways to choose the male members:

$$\binom{6}{3} \times \binom{4}{2} = 20 \times 6 = 120\text{ committees}$$

## Q33

The following table shows the frequency distribution of scores of students in Mathematics Mid-Exam which was marked out of 50.

| Marks | 26–30 | 31–35 | 36–40 | 41–45 |
| --- | ---: | ---: | ---: | ---: |
| Number of students | 7 | 10 | 16 | 4 |

Which one of the following is true about the distribution of scores?

A. The third decile of the distribution lies in the first class.

B. The fourth decile of the distribution is in the third class.

C. The fifth decile of the distribution lies in the third class.

D. The eighth decile of the distribution lies in the fourth class.

Answer: C

Deciles divide an ordered data set into $10$ equal parts, so the $k$-th decile $D_k$ (for $k = 1, 2, \dots, 9$) falls in the class interval where the cumulative frequency first reaches or exceeds the position $\frac{kN}{10}$.

First add the frequencies to find the total number of students $N$ and build the cumulative frequency ($cf$) row from left to right:

Class 1 ($26\text{--}30$): $f_1 = 7 \implies cf_1 = 7$ (positions $1$ through $7$)

Class 2 ($31\text{--}35$): $f_2 = 10 \implies cf_2 = 7 + 10 = 17$ (positions $8$ through $17$)

Class 3 ($36\text{--}40$): $f_3 = 16 \implies cf_3 = 17 + 16 = 33$ (positions $18$ through $33$)

Class 4 ($41\text{--}45$): $f_4 = 4 \implies cf_4 = 33 + 4 = 37$ (positions $34$ through $37$), so $N = 37$.

Now check the position $\frac{kN}{10} = \frac{37k}{10} = 3.7k$ for each decile mentioned in the choices:

For $D_3$ ($k = 3$): position is $3(3.7) = 11.1$, which falls between $7$ and $17$, so $D_3$ lies in the *second* class (A is false).

For $D_4$ ($k = 4$): position is $4(3.7) = 14.8$, which also falls between $7$ and $17$, so $D_4$ lies in the *second* class (B is false).

For $D_5$ ($k = 5$): position is $5(3.7) = 18.5$, which falls between $17$ and $33$, so $D_5$ lies in the *third* class ($36\text{--}40$), making C true!

For $D_8$ ($k = 8$): position is $8(3.7) = 29.6$, which is still $\leq 33$, so $D_8$ also lies in the *third* class rather than the fourth (D is false).
