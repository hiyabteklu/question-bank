status: complete (Q1-Q33)

EDUCATIONAL ASSESSMENT AND EXAMINATIONS SERVICE (EAES)
ETHIOPIAN SECONDARY SCHOOL LEAVING CERTIFICATE EXAMINATION (ESSLCE)
MATHEMATICS FOR NATURAL SCIENCE
Hamlie 2015 E.C / July 2023 G.C
SUBJECT CODE: 02 — BOOKLET CODE: 341
Number of Items: 65 — Time Allowed: 3 hours

## Q1

Which of the following functions is one to one?

A. $f = \{(x, y) : y \text{ is the mother of } x\}$

B. $f : \mathbb{R} \rightarrow \mathbb{R}$, $f(x) = x^2 - 1$

C. $f : (0, \infty) \rightarrow \mathbb{R}$, $f(x) = |x| - 1$

D. $f = \{(1, 5), (2, 3), (5, 4), (6, 5)\}$

Answer: C

A function is one to one when different inputs never share an output, so a single repeated output is enough to rule it out.

On $(0, \infty)$ we have $|x| = x$, which makes $f(x) = x - 1$ a straight line with slope 1, and a line like that never repeats a value. The domain matters: the same kind of rule on a wider domain fails, as $x^2 - 1$ on $\mathbb{R}$ gives 3 for both $x = 2$ and $x = -2$. In D the pairs $(1, 5)$ and $(6, 5)$ share the output 5, and in A two children of the same mother share an output.

## Q2

If the truth value of p is T, then which of the following compound propositions has a truth value T for any proposition q?

A. $(p \Rightarrow q) \land \neg p$

B. $(p \land \neg p) \land q$

C. $(\neg p \land q) \Rightarrow q$

D. $\neg p \Leftrightarrow (p \lor \neg q)$

Answer: C

With p true, $\neg p$ is false, and that settles most of the work. An implication whose hypothesis is false is true no matter what follows it. In C the hypothesis $\neg p \land q$ contains the false piece $\neg p$, so it is false and the whole implication is true for every q.

The other three break for different reasons. A and B each contain a conjunct that is false when p is true ($\neg p$, and $p \land \neg p$), so a conjunction with it can never be true. D compares the false statement $\neg p$ with $p \lor \neg q$, which is true because p is, so the biconditional is false.

## Q3

The object shown in the figure below is made of wood. Its top cover is a solid hemisphere and its bottom is a cylinder of base diameter 6cm and height of 12cm. From the bottom of the cylindrical part a right circular cone of height 8cm is cut off.

[IMAGE: Q3 p1]

Thus, what is the volume of the solid in cubic centimeters?

A. $126\pi$

B. $96\pi$

C. $72\pi$

D. $102\pi$

Answer: D

Volumes of joined pieces add, and the volume of a piece that is cut out is subtracted. The diameter is 6 cm, so the hemisphere, the cylinder and the cone all have radius $r = 3$ cm. The cone shares the cylinder's bottom face, which is why it has that same radius.

The hemisphere is half a sphere:

$$V_{\text{hemi}} = \frac{2}{3}\pi r^3 = \frac{2}{3}\pi(27) = 18\pi$$

The cylinder:

$$V_{\text{cyl}} = \pi r^2 h = \pi(9)(12) = 108\pi$$

The cone that is removed:

$$V_{\text{cone}} = \frac{1}{3}\pi r^2 h = \frac{1}{3}\pi(9)(8) = 24\pi$$

So the solid has volume

$$18\pi + 108\pi - 24\pi = 102\pi\ \text{cm}^3$$

## Q4

A regular pyramid has a hexagonal base whose side length is 12cm. What is the lateral surface area of the pyramid in square centimeters if the length of each lateral edge is 10cm?

A. 720

B. 288

C. 72

D. 360

Answer: B

The lateral surface of a regular pyramid is a ring of identical triangular faces, one on each side of the base. So find the area of one face and multiply by 6.

Each face is an isosceles triangle with base 12 cm and two equal sides of 10 cm, the lateral edges. The height of that triangle, called the slant height, splits the base into two halves of 6 cm, so

$$\ell = \sqrt{10^2 - 6^2} = \sqrt{64} = 8\ \text{cm}$$

One face has area $\frac{1}{2}(12)(8) = 48\ \text{cm}^2$, and six faces give $6 \times 48 = 288\ \text{cm}^2$.

The slant height is not the height of the pyramid itself, which runs from the apex straight down to the centre of the base and has no place in a lateral-area calculation.

## Q5

If ABCD is a parallelogram with P a mid-point of $\overline{AB}$ and Q a mid-point of $\overline{CD}$. Then which of the following is NOT necessarily true?

A. APCQ is a rhombus.

B. APCD is a trapezium.

C. $\overline{AQ} \cong \overline{PC}$

D. $\triangle ADQ \cong \triangle CBP$

Answer: A

Opposite sides of a parallelogram are parallel and equal, so $AB \parallel CD$ and $AB = CD$. Then $AP$ and $QC$ are both half of that length and lie on parallel lines, which makes APCQ a parallelogram: one pair of opposite sides equal and parallel is enough. Its opposite sides $AQ$ and $PC$ are therefore equal, which settles C.

Triangles ADQ and CBP match by SAS: $AD = CB$, $DQ = BP$ (halves of equal sides), and the angles at D and B are equal because opposite angles of a parallelogram are equal. APCD has $AP \parallel DC$, so it is a trapezium.

A rhombus needs all four sides equal, and APCQ is only guaranteed opposite sides equal. In a rectangle with $AB = 10$ and $AD = 1$, we get $AP = 5$ but $PC = \sqrt{26}$, so APCQ is not a rhombus.

## Q6

If $\tan 31^\circ = 0.81$ then what is the value of $\tan 509^\circ$?

A. $-0.91$

B. $0.81$

C. $-0.81$

D. $0.19$

Answer: C

The tangent repeats every $180^\circ$, so adding or subtracting multiples of $180^\circ$ does not change it. The nearest multiple of $180^\circ$ to $509^\circ$ is $540^\circ$, and $509^\circ = 540^\circ - 31^\circ$, so

$$\tan 509^\circ = \tan(-31^\circ) = -\tan 31^\circ = -0.81$$

Tangent is an odd function, which is where the minus sign comes from.

## Q7

If $\sin \theta = -\frac{3}{5}$ and $\theta$ is a 4th quadrant angle, then what is the value of $\sec \theta$?

A. $-\frac{5}{4}$

B. $\frac{5}{3}$

C. $\frac{5}{4}$

D. $-\frac{5}{3}$

Answer: C

Secant is the reciprocal of cosine, so the job is to find $\cos\theta$, and the identity $\sin^2\theta + \cos^2\theta = 1$ links it to the sine we are given:

$$\cos^2\theta = 1 - \frac{9}{25} = \frac{16}{25}$$

The square root gives $\cos\theta = \pm\frac{4}{5}$, and the quadrant picks the sign. In the 4th quadrant x is positive, so cosine is positive and $\cos\theta = \frac{4}{5}$. Then $\sec\theta = \frac{5}{4}$.

A 3-4-5 right triangle with its vertical side pointing below the axis gives the same result: sine negative, cosine and secant positive.

## Q8

The slope of the line that makes an angle of $135^\circ$ with the positive x-axis is equal to

A. 3

B. 1

C. $-1$

D. 2

Answer: C

The slope of a line is the tangent of its angle of inclination, the angle it makes with the positive x-axis. So $m = \tan 135^\circ = \tan(180^\circ - 45^\circ) = -\tan 45^\circ = -1$.

Any inclination between $90^\circ$ and $180^\circ$ gives a negative slope, meaning the line falls as you move to the right.

## Q9

The domain of the function $f(x) = 2x^{2/3}$

A. $(0, 2)$

B. $\mathbb{R}$

C. $[0, \infty)$

D. $\mathbb{R}\setminus\{0\}$

Answer: B

A fractional power $x^{m/n}$ means the n-th root of x, raised to the power m. Here $x^{2/3} = \left(\sqrt[3]{x}\right)^2$.

Domain restrictions come from even roots, which need a non-negative input, and from division by zero. A cube root is an odd root and exists for every real number, negative or zero, and the exponent is positive so nothing is divided. So every real x is allowed, and $f(0) = 0$ is perfectly well defined. A restriction like $x \ge 0$ would arrive with something like $x^{1/2}$, not with this function.

## Q10

If $\frac{x^2+14}{(x+2)(x-1)^2} = \frac{A}{x+2} + \frac{B}{x-1} + \frac{C}{(x-1)^2}$, then what are the values of A, B and C respectively?

A. $2, -1, 5$

B. $2, -2, -5$

C. $3, -2, 6$

D. $1, -1, 3$

Answer: A

Clear the denominators by multiplying both sides by $(x+2)(x-1)^2$:

$$x^2 + 14 = A(x-1)^2 + B(x+2)(x-1) + C(x+2)$$

This holds for every x, so choose values that make most terms vanish. At $x = -2$ the B and C terms disappear and $18 = 9A$, so $A = 2$. At $x = 1$ the A and B terms disappear and $15 = 3C$, so $C = 5$.

For B, compare the coefficients of $x^2$ on both sides. The left side has 1, and the right side has $A + B$, so $B = 1 - 2 = -1$.

A check at $x = 0$: the right side is $2(1) + (-1)(2)(-1) + 5(2) = 2 + 2 + 10 = 14$, which matches the left side.

## Q11

What is the area of a regular hexagon inscribed in a circle of radius 6cm?

A. $36\sqrt{3}\text{ cm}^2$

B. $48\text{ cm}^2$

C. $54\sqrt{3}\text{ cm}^2$

D. $48\sqrt{3}\text{ cm}^2$

Answer: C

Join the centre of the circle to the six vertices of a regular hexagon and the hexagon falls into six triangles. Each has a $60^\circ$ angle at the centre and two equal sides (radii), so each is equilateral, and the side of the hexagon equals the radius: 6 cm.

An equilateral triangle of side $s$ has area $\frac{\sqrt{3}}{4}s^2$, which here is $\frac{\sqrt{3}}{4}(36) = 9\sqrt{3}$. Six of them give

$$6 \times 9\sqrt{3} = 54\sqrt{3}\ \text{cm}^2$$

## Q12

Consider the lines $\ell_1 : y = 2x + 3$ and $\ell_2 : y = 1 - 3x$. Then the angle between $\ell_1$ and $\ell_2$ is

A. $\frac{\pi}{6}$

B. $\frac{\pi}{2}$

C. $\frac{3\pi}{2}$

D. $\frac{\pi}{4}$

Answer: D

The angle $\theta$ between two lines with slopes $m_1$ and $m_2$ comes from the subtraction formula for tangent, applied to their two angles of inclination:

$$\tan\theta = \left|\frac{m_1 - m_2}{1 + m_1 m_2}\right|$$

The slopes are $2$ and $-3$, so

$$\tan\theta = \left|\frac{2 - (-3)}{1 + (2)(-3)}\right| = \left|\frac{5}{-5}\right| = 1$$

and $\theta = \frac{\pi}{4}$. The lines are not perpendicular, because perpendicular lines would need $m_1 m_2 = -1$ and here the product is $-6$.

## Q13

Which of the following defines a prime number?

A. It is a number whose only factor is itself.

B. It is a number that has only two positive factors.

C. It is a number whose only factor is 1.

D. It is a number that has more than two positive factors.

Answer: B

A prime has exactly two positive factors: 1 and the number itself. Counting the factors is what makes the definition work, because 1 is a factor of every number.

That is also why the near-miss wordings fail. "Only factor is itself" fits no number at all, as 1 always divides it, and "only factor is 1" fits only the number 1, which is not prime. The number 1 has just one positive factor, so it falls outside the definition.

## Q14

Which of the following rational numbers is written in its standard form?

A. $5 \times 10^5$

B. $0.09 \times 10^5$

C. $0.\overline{8} \times 10^2$

D. $10.1 \times 10^{-2}$

Answer: A

Standard form (scientific notation) writes a number as $a \times 10^n$ with $1 \le a < 10$ and n an integer. Only the first factor needs checking.

In $5 \times 10^5$ the factor 5 sits in that range. The others miss it: $0.09$ and $0.\overline{8}$ are below 1, and $10.1$ is above 10.

## Q15

Which of the following is true about the intercept and symmetry of the graph of $f(x) = \frac{x^3-3x}{x^2-6}$?

A. The graph is symmetrical with respect to the origin.

B. Its x-intercepts are $\pm\sqrt{6}$.

C. Its y-intercept is 3.

D. The graph is symmetrical with respect to the y-axis.

Answer: A

A graph is symmetric about the origin when $f(-x) = -f(x)$, and symmetric about the y-axis when $f(-x) = f(x)$. Replace x with $-x$:

$$f(-x) = \frac{-x^3 + 3x}{x^2 - 6} = -\frac{x^3 - 3x}{x^2 - 6} = -f(x)$$

An odd numerator over an even denominator gives an odd function, so the graph is symmetric about the origin.

The intercepts do not match the other options. At $x = 0$ the value is $f(0) = 0$, so the y-intercept is 0, and $x^3 - 3x = x(x^2 - 3) = 0$ gives x-intercepts $0$ and $\pm\sqrt{3}$. The values $\pm\sqrt{6}$ are where the denominator vanishes, which are vertical asymptotes and not intercepts.

## Q16

The equation of the parabola with vertex $V(2, -1)$ and focus $F(-1, -1)$ is

A. $(x - 2)^2 = -12(y + 1)$

B. $(y + 1)^2 = 12(x - 2)$

C. $(y + 1)^2 = -12(x - 2)$

D. $(x + 1)^2 = -12(y + 1)$

Answer: C

A parabola wraps around its focus, and the focus sits a distance $|p|$ from the vertex along the axis. Here the vertex and focus have the same y-coordinate, so the axis is horizontal and the equation takes the form $(y - k)^2 = 4p(x - h)$.

The vertex gives $h = 2$, $k = -1$. The focus is 3 units to the left of the vertex, so the parabola opens left and $p = -3$. Then

$$(y + 1)^2 = 4(-3)(x - 2) = -12(x - 2)$$

## Q17

What is the value of x in the equation $\sqrt{125^x \cdot 5^{2x-1}} = 25^{3x+1}$?

A. $\frac{5}{7}$

B. 5

C. $-\frac{5}{7}$

D. $-5$

Answer: C

An exponential equation is easiest when every term is a power of the same base, so that the exponents can be compared. Here the base is 5, with $125 = 5^3$ and $25 = 5^2$.

Inside the root, $125^x \cdot 5^{2x-1} = 5^{3x} \cdot 5^{2x-1} = 5^{5x-1}$, and a square root halves the exponent, so the left side is $5^{(5x-1)/2}$. The right side is $(5^2)^{3x+1} = 5^{6x+2}$. Equal bases mean equal exponents:

$$\frac{5x - 1}{2} = 6x + 2$$

$$5x - 1 = 12x + 4 \quad\Rightarrow\quad -7x = 5 \quad\Rightarrow\quad x = -\frac{5}{7}$$

Check: the left exponent is $\frac{5(-5/7) - 1}{2} = -\frac{16}{7}$, and the right exponent is $6(-5/7) + 2 = -\frac{16}{7}$.

## Q18

What is the equation of the hyperbola with foci $F_1 = (-2, 1)$, $F_2 = (8, 1)$ and the length of the conjugate axis is 8 units?

A. $\frac{(x-3)^2}{25} - \frac{(y-1)^2}{15} = 1$

B. $\frac{(x-3)^2}{9} - \frac{(y-1)^2}{16} = 1$

C. $\frac{(x-3)^2}{16} - \frac{(y-1)^2}{25} = 1$

D. $\frac{(y+1)^2}{16} - \frac{(x-3)^2}{9} = 1$

Answer: B

A hyperbola has a centre, a transverse axis that the two foci lie on, and a conjugate axis at right angles to it. With $a$ the semi-axis along the transverse axis, $b$ the semi-axis along the conjugate axis and $c$ the distance from the centre to a focus, the three are tied by $c^2 = a^2 + b^2$. For an ellipse the relation is $a^2 = b^2 + c^2$, and mixing the two up is the usual error.

Both foci have y-coordinate 1, so the transverse axis is horizontal and the equation has the form $\frac{(x-h)^2}{a^2} - \frac{(y-k)^2}{b^2} = 1$. The centre is the midpoint of the foci, $\left(\frac{-2 + 8}{2}, 1\right) = (3, 1)$, and $c$ is half the distance between them: $c = \frac{10}{2} = 5$. The conjugate axis has length $2b = 8$, so $b = 4$. Then

$$a^2 = c^2 - b^2 = 25 - 16 = 9$$

and the equation is $\frac{(x-3)^2}{9} - \frac{(y-1)^2}{16} = 1$.

FIXED: No printed option was correct, because option B had the centre at $x = 5$ ($\frac{(x-5)^2}{9} - \frac{(y-1)^2}{16} = 1$). The centre in B was changed to $x = 3$.

## Q19

When the polynomial $p(x) = 3x^6 + 5x^4 - 7x^3 + 2kx^2 + 3$ is divided by $x + 1$ the remainder is 4. What is the value of k?

A. 6

B. 3

C. $-7$

D. $-5$

Answer: C

The remainder theorem says that dividing $p(x)$ by $x - a$ leaves the remainder $p(a)$. Dividing by $x + 1 = x - (-1)$ therefore leaves $p(-1)$, and the problem says this equals 4.

Even powers of $-1$ give $+1$ and odd powers give $-1$, so the term $-7x^3$ becomes $+7$:

$$p(-1) = 3 + 5 + 7 + 2k + 3 = 18 + 2k$$

Setting $18 + 2k = 4$ gives $k = -7$.

## Q20

A 20m high building casts a shadow of 4m, at the same time a 35m tree casts a shadow of x m. What is the value of x?

A. 15m

B. 7m

C. 11m

D. 8m

Answer: B

At the same moment the sun's rays strike at the same angle everywhere, so each object and its shadow form a right triangle of the same shape. Similar triangles have equal ratios of height to shadow:

$$\frac{20}{4} = \frac{35}{x}$$

The left side is 5, so $x = \frac{35}{5} = 7$ m.

## Q21

Which of the following statement is true about $f(x) = x^2 - 6x + 10$?

A. The vertex of the graph of f is (3, 1).

B. The graph of f opens downward.

C. The line x = 1 is the axis of symmetry of the graph of f.

D. $f(x) \ge 2$ for all x in the domain of f.

Answer: A

Completing the square puts the quadratic in vertex form, which shows everything at once:

$$x^2 - 6x + 10 = (x - 3)^2 + 1$$

The vertex is $(3, 1)$, the axis of symmetry is $x = 3$, and the parabola opens upward because the coefficient of $x^2$ is positive. Since $(x-3)^2 \ge 0$, the smallest value is 1 and not 2: $f(3) = 1$, so the claim $f(x) \ge 2$ fails at the vertex.

## Q22

Given $A = \{x \in \mathbb{N} : x < 3\}$ and B is the set of all possible factors of 13. Then which one of the following is equal to $B \times A$?

A. $\{(1, 2), (13, 1), (13, 2)\}$

B. $\{(1, 1), (13, 2)\}$

C. $\{(1, 1), (1, 2), (13, 1), (13, 2)\}$

D. $\{(1, 1), (2, 1), (1, 13), (2, 13)\}$

Answer: C

The natural numbers below 3 are 1 and 2, so $A = \{1, 2\}$. The number 13 is prime, so its factors are 1 and 13 and $B = \{1, 13\}$.

The Cartesian product $B \times A$ is the set of all ordered pairs with the first entry from B and the second from A, so it has $2 \times 2 = 4$ pairs: $(1,1), (1,2), (13,1), (13,2)$. Order matters here. Option D lists the pairs of $A \times B$, with A's elements first.

## Q23

The solution set of the equation $3|2x - 4| = 6 - 2|1 - 5x|$ is

A. $\{-1, \frac{1}{2}\}$

B. $\{ \}$

C. $\{-1, \frac{1}{2}, \frac{5}{4}\}$

D. $\{\frac{1}{2}, \frac{5}{4}\}$

Answer: B

An absolute value changes its form where the expression inside it is zero: at $x = 2$ for $|2x - 4|$ and at $x = \frac{1}{5}$ for $|1 - 5x|$. These two points split the number line into three stretches, and on each stretch the bars can be removed with the right signs. A solution counts only if it lies in the stretch where it was found.

Write the equation as $3|2x-4| + 2|1-5x| = 6$.

For $x \ge 2$ both insides are non-negative: $3(2x - 4) + 2(5x - 1) = 16x - 14 = 6$, so $x = \frac{5}{4}$. That is less than 2, so it is rejected.

For $\frac{1}{5} \le x < 2$: $3(4 - 2x) + 2(5x - 1) = 4x + 10 = 6$, so $x = -1$, which is outside the stretch.

For $x < \frac{1}{5}$: $3(4 - 2x) + 2(1 - 5x) = 14 - 16x = 6$, so $x = \frac{1}{2}$, again outside.

Every candidate falls in the wrong region, so the equation has no solution. The values $-1$, $\frac12$ and $\frac54$ in the other options are exactly these rejected candidates. Testing $x = \frac12$ shows it: the left side is 9 and the right side is 3.

## Q24

The solution set of the inequality $(2x - 3)(x + 5) \le 0$ is

A. $[-5, \frac{3}{2}]$

B. $(-\infty, -\frac{3}{2}] \cup [5, \infty)$

C. $(-5, \frac{3}{2})$

D. $(-\infty, -5] \cup [\frac{3}{2}, \infty)$

Answer: A

The graph of $y = (2x-3)(x+5)$ is a parabola that opens upward, because the product of the leading terms $2x \cdot x$ is positive. It crosses the x-axis at the roots $x = \frac{3}{2}$ and $x = -5$.

An upward parabola lies below the axis between its roots and above it outside them. We want values that are negative or zero, so we take the part between the roots, including both roots because of the $\le$:

$$-5 \le x \le \frac{3}{2}$$

which is $\left[-5, \frac{3}{2}\right]$.

## Q25

The solution set of the equation $5 \log_9 x - 2 \log_9 (x^2) - \log_4 8 = -1$ is

A. $\{\frac{3}{2}\}$

B. $\{9\}$

C. $\{3\}$

D. $\{4\}$

Answer: C

Gather the logarithms of the same base first. By the power rule, $\log_9(x^2) = 2\log_9 x$, so

$$5\log_9 x - 2\left(2\log_9 x\right) = \log_9 x$$

The last term has a different base, so rewrite it with powers of 2: $\log_4 8 = \frac{\log_2 8}{\log_2 4} = \frac{3}{2}$.

The equation is now $\log_9 x - \frac{3}{2} = -1$, so $\log_9 x = \frac{1}{2}$ and

$$x = 9^{1/2} = 3$$

Since $x > 0$ is required for the logarithms to exist, 3 is valid.

## Q26

The histogram below shows the recorded temperature (in $^\circ\text{C}$) of a certain town in Ethiopia for the first 15 days of March 2023.

[IMAGE: Q26 p5]

Then which one of the following statement is true about the data represented by the histogram?

A. For 45% of the days, the temperature was more than $19^\circ\text{C}$.

B. The highest frequency is 3.

C. The mode of the data is $22^\circ\text{C}$.

D. The temperature was $24^\circ\text{C}$ for two days.

Answer: C

The mode is the value that occurs most often, which on a histogram is the tallest bar. Reading the figure, the bars are centred on 15, 17, 19, 21, 22 and 24 with heights 1, 2, 2, 1, 5 and 3. The tallest bar has height 5 and sits at 22 °C, so the mode is 22 °C.

The other statements misread the heights. The highest frequency is 5, not 3, and 24 °C occurs on 3 days, not 2. The days above 19 °C are $1 + 5 + 3 = 9$ days, which is 60% of 15 days and not 45%.

## Q27

A car started moving 9km to the East then moved 4 km to the North and then 12km towards West to reach its destination. How far the car travelled from its starting point?

A. 5km

B. 4km

C. 12km

D. 25km

Answer: A

The question asks how far the car ends up from where it began, which depends only on the net movement, not on the road it took. Treat east as positive x and north as positive y. East and west cancel partly: $9 - 12 = -3$, so the car finishes 3 km west of the start, and 4 km north.

The start, the point 3 km west and the destination form a right triangle with legs 3 and 4, so the distance from the start is

$$\sqrt{3^2 + 4^2} = 5\ \text{km}$$

The 25 km in option D is the length of the whole route, $9 + 4 + 12$. That is the distance driven along the path, a different quantity from the distance from the starting point.

## Q28

A group of students, 5 from grade 10, 8 from grade 11 and 2 from grade 12 is to be formed. If a student is chosen randomly from this group, what is the probability that the chosen student is either from grade 10 or grade 12?

A. $\frac{1}{7}$

B. $\frac{12}{15}$

C. $\frac{5}{15}$

D. $\frac{7}{15}$

Answer: D

The group has $5 + 8 + 2 = 15$ students, each equally likely to be picked. A student cannot be in grade 10 and grade 12 at once, so the two events are mutually exclusive and their probabilities simply add:

$$P = \frac{5}{15} + \frac{2}{15} = \frac{7}{15}$$

Counting favourable students directly gives the same: $5 + 2 = 7$ out of 15.

## Q29

What is the value of $\lim_{x \to 1} \frac{x^2-1}{x^2+1}$ ?

A. 0

B. 2

C. 1

D. 3

Answer: A

For a function that is continuous at the point in question, the limit is just the value there. This is a rational function, and its denominator at $x = 1$ is $1 + 1 = 2$, which is not zero, so it is continuous at 1 and substitution works:

$$\frac{1^2 - 1}{1^2 + 1} = \frac{0}{2} = 0$$

A zero in the numerator is only a problem when the denominator is also zero, and then factoring would be needed. Here it is not.

## Q30

If $\begin{pmatrix} 2 & -1 \\ a & 4 \end{pmatrix} \begin{pmatrix} 1 & b \\ -1 & 3 \end{pmatrix} = \begin{pmatrix} 3 & 1 \\ -1 & 18 \end{pmatrix}$
Then what are the values of $a$ and $b$ respectively?

A. $0, -1$

B. $-1, 2$

C. $2, -2$

D. $3, 2$

Answer: D

An entry of a matrix product is a row of the first matrix multiplied term by term with a column of the second, and the results are added. Matching entries with the right side gives equations for a and b.

Row 1 with column 2 gives the top-right entry: $2b + (-1)(3) = 2b - 3 = 1$, so $b = 2$.

Row 2 with column 1 gives the bottom-left entry: $a(1) + 4(-1) = a - 4 = -1$, so $a = 3$.

The two remaining entries check the result. Row 1 with column 1 is $2 + 1 = 3$, and row 2 with column 2 is $ab + 12 = 6 + 12 = 18$. Both agree.

## Q31

A fair die is going to be rolled once, and let;
$E_1$ be the event that an even number occurs;
$E_2$ be the event that a prime number occurs;
$E_3$ be the event that a multiple of 3 occurs;
$E_4$ be the event that a multiple of 5 occur
Then which of the following pairs of events are mutually exclusive?

A. $E_2$ and $E_4$

B. $E_1$ and $E_2$

C. $E_3$ and $E_4$

D. $E_1$ and $E_3$

Answer: C

Two events are mutually exclusive when they cannot happen on the same roll, which means they have no outcome in common. Write each as a set of faces: $E_1 = \{2, 4, 6\}$, $E_2 = \{2, 3, 5\}$, $E_3 = \{3, 6\}$, $E_4 = \{5\}$.

Only $E_3$ and $E_4$ have nothing in common. The other pairs overlap: $E_1$ and $E_2$ both contain 2, $E_1$ and $E_3$ both contain 6. The pair that catches people is $E_2$ and $E_4$, because 5 is both prime and a multiple of 5.

## Q32

The following is the distribution of the weight of 40 students in a certain class.

| Weight (in Kg) | 40 – 48 | 49 – 57 | 58 – 66 | 67 – 75 | 76 – 84 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| $f$ | 8 | 18 | 7 | 5 | 2 |

Then for data given above, what is the median weight in kg?

A. 53.8

B. 53

C. 55

D. 54.5

Answer: D

For grouped data, the median lies in the class where the running total of frequencies first reaches half of the data. Half of 40 is 20. The running totals are 8 after the first class and $8 + 18 = 26$ after the second, so the median class is 49 – 57.

The classes are printed with gaps between them (48, then 49), but weight is continuous, so the real class boundaries sit halfway across each gap. The median class therefore runs from 48.5 to 57.5, with width $w = 9$. The median is

$$\text{median} = L + \frac{\frac{n}{2} - F}{f}\cdot w = 48.5 + \frac{20 - 8}{18}\cdot 9 = 48.5 + 6 = 54.5$$

where $L = 48.5$ is the lower boundary of the median class, $F = 8$ is the total frequency before it and $f = 18$ is its own frequency. Using the printed lower limit 49 instead of 48.5 gives 55, which is the slip option C is built on.

## Q33

In a certain month of the year, the temperature of a city was recorded and presented as follows.

| Temperature (in $^\circ\text{C}$) | 10 – 14 | 15 – 19 | 20 – 24 | 25 – 29 | 30 – 34 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Frequency (number of days) | 2 | 9 | 11 | 5 | 3 |

Which one of the following is the cumulative frequency of the fourth class?

A. 20

B. 18

C. 27

D. 22

Answer: C

The cumulative frequency of a class is the running total of the frequencies up to and including that class. The fourth class is 25 – 29, so

$$2 + 9 + 11 + 5 = 27$$

The value 22 is the total through the third class, one class too early.
