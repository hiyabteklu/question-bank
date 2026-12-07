# 2015 natural mathematics, part 01

Source: ESSLCE_2015_Maths_Natural_Science_Questions.docx
Official answer key included: no
Solved: Q1-Q10 (see Answer / Explanation under each question)

## Q1

Which of the following functions is one to one?

A. $f = \{(x,y):y\text{ is the mother of }x\}$

B. $f:\mathbb{R} \rightarrow \mathbb{R},\ f(x) = x^{2} - 1$

C. $f:(0,\infty) \rightarrow \mathbb{R},\ f(x) = |x| - 1$

D. $f = \{(1,5),(2,3),(5,4),(6,5)\}$

Answer: C

Explanation: On $(0,\infty)$ we have $|x| = x$, so $f(x) = x - 1$, which is strictly increasing and therefore one to one. In A, siblings have the same mother. In B, $f(-1) = f(1) = 0$. In D, the pairs $(1,5)$ and $(6,5)$ give the same output for different inputs.

## Q2

If the truth value of p is T, then which of the following compound propositions has a truth value T for any proposition q?

A. $(p \Rightarrow q) \land \neg p$

B. $(p \land \neg p) \land q$

C. $(\neg p \land q) \Rightarrow q$

D. $\neg p \Leftrightarrow (p \vee \neg q)$

Answer: C

Explanation: With $p = T$, $\neg p = F$. A and B contain $\neg p$ or $p \land \neg p$ as a conjunct, so they are F. In C the hypothesis $\neg p \land q$ is F, so the implication is T for any q. In D, $\neg p$ is F while $p \vee \neg q$ is T, so the biconditional is F.

## Q3

The object shown in the figure below is made of wood. Its top cover is a solid hemisphere and its bottom is a cylinder of base diameter 6cm and height of 12cm. From the bottom of the cylindrical part a right circular cone of height 8cm is cut off.

[IMAGE: Q3 figure - solid with a hemisphere on top of a cylinder; a cone is cut out from the bottom of the cylinder]

Thus, what is the volume of the solid in cubic centimeters?

A. $126\pi$

B. $96\pi$

C. $72\pi$

D. $102\pi$

Answer: D

Explanation: The radius is $r = 3$ cm. Hemisphere: $\frac{2}{3}\pi r^{3} = 18\pi$. Cylinder: $\pi r^{2}h = \pi(9)(12) = 108\pi$. Cone removed (same base as the cylinder, height 8): $\frac{1}{3}\pi r^{2}h = \frac{1}{3}\pi(9)(8) = 24\pi$. Volume $= 18\pi + 108\pi - 24\pi = 102\pi$. (Solved from the text; the figure was not checked.)

## Q4

A regular pyramid has a hexagonal base whose side length is 12cm. What is the lateral surface area of the pyramid in square centimeters if the length of each lateral edge is 10cm?

A. 720

B. 288

C. 72

D. 360

Answer: B

Explanation: Each lateral face is an isosceles triangle with base 12 and equal sides 10. Its height (slant height) is $\sqrt{10^{2} - 6^{2}} = 8$. Area of one face $= \frac{1}{2}(12)(8) = 48$. Lateral area $= 6 \times 48 = 288$. (Note: a regular hexagon of side 12 has circumradius 12, which is larger than the lateral edge 10, so such a pyramid cannot physically exist; 288 is the intended answer.)

## Q5

If ABCD is a parallelogram with P a mid-point of $\overline{AB}$ and Q a mid-point of $\overline{CD}$. Then which of the following is **NOT** necessarily true?

A. APCQ is a rhombus.

B. APCD is a trapezium.

C. $\overline{AQ} \cong \overline{PC}$

D. $\bigtriangleup ADQ \cong \bigtriangleup CBP$

Answer: A

Explanation: $AP \parallel QC$ and $AP = QC$ (each is half of a side of the parallelogram), so APCQ is a parallelogram, but it is a rhombus only if $AP = PC$, which is not guaranteed. B is true since $AP \parallel CD$. C is true since opposite sides of parallelogram APCQ are equal. D is true by SAS: $AD = CB$, $DQ = BP$, $\angle D = \angle B$.

## Q6

If $\tan 31^{\circ} = 0.81$ then what is the value of $\tan 509^{\circ}$?

A. $- 0.91$

B. $0.81$

C. $- 0.81$

D. $0.19$

Answer: C

Explanation: $\tan 509^{\circ} = \tan(509^{\circ} - 360^{\circ}) = \tan 149^{\circ} = \tan(180^{\circ} - 31^{\circ}) = -\tan 31^{\circ} = -0.81$.

## Q7

If $\sin\theta = - \frac{3}{5}$ and $\theta$ is a 4th quadrant angle, then what is the value of $\sec\theta$?

A. $- \frac{5}{4}$

B. $\frac{5}{3}$

C. $\frac{5}{4}$

D. $- \frac{5}{3}$

Answer: C

Explanation: $\cos\theta = \sqrt{1 - \frac{9}{25}} = \frac{4}{5}$, positive in the 4th quadrant. So $\sec\theta = \frac{1}{\cos\theta} = \frac{5}{4}$.

## Q8

The slope of the line that makes an angle of $135^{\circ}$ with the positive x-axis is equal to

A. 3

B. 1

C. $- 1$

D. 2

Answer: C

Explanation: Slope $= \tan 135^{\circ} = \tan(180^{\circ} - 45^{\circ}) = -\tan 45^{\circ} = -1$.

## Q9

The domain of the function $f(x) = 2x^{2/3}$

A. $(0,2)$

B. $\mathbb{R}$

C. $\lbrack 0,\infty)$

D. $\mathbb{R}\backslash\{ 0\}$

Answer: B

Explanation: $x^{2/3} = \left(\sqrt[3]{x}\right)^{2}$, and the cube root is defined for every real number, so $f$ is defined for all real x. The domain is $\mathbb{R}$.

## Q10

If $\frac{x^{2} + 14}{(x + 2)(x - 1)^{2}} = \frac{A}{x + 2} + \frac{B}{x - 1} + \frac{C}{(x - 1)^{2}}$, then what are the values of A, B and C respectively?

A. $2, - 1,5$

B. $2, - 2, - 5$

C. $3, - 2,6$

D. $1, - 1,3$

Answer: A

Explanation: Clearing denominators gives $x^{2} + 14 = A(x-1)^{2} + B(x+2)(x-1) + C(x+2)$. At $x = 1$: $15 = 3C$, so $C = 5$. At $x = -2$: $18 = 9A$, so $A = 2$. Comparing $x^{2}$ coefficients: $1 = A + B$, so $B = -1$. Thus $A, B, C = 2, -1, 5$.
