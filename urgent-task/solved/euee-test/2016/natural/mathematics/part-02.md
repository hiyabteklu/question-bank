status: complete (Q31-Q60)

## Q31

If $a = 2 - 3\sqrt{5}$ and $b = 3 + 2\sqrt{5}$, then which one of the following is true?

A. $ab = 36$

B. $\dfrac{11a}{b} = -36 + 13\sqrt{5}$

C. $a + b = 5$

D. $a - b = -1 - \sqrt{5}$

Answer: B
Test the operations on $a = 2 - 3\sqrt{5}$ and $b = 3 + 2\sqrt{5}$:
- **Sum (C):** $a + b = (2 + 3) + (-3 + 2)\sqrt{5} = 5 - \sqrt{5} \neq 5$.
- **Difference (D):** $a - b = (2 - 3) + (-3 - 2)\sqrt{5} = -1 - 5\sqrt{5} \neq -1 - \sqrt{5}$.
- **Product (A):** $ab = (2 - 3\sqrt{5})(3 + 2\sqrt{5}) = 6 + 4\sqrt{5} - 9\sqrt{5} - 6(5) = -24 - 5\sqrt{5} \neq 36$.
- **Quotient (B):** Rationalize the denominator of $\dfrac{a}{b}$ by multiplying numerator and denominator by the conjugate $3 - 2\sqrt{5}$:
  $$\frac{a}{b} = \frac{2 - 3\sqrt{5}}{3 + 2\sqrt{5}} \cdot \frac{3 - 2\sqrt{5}}{3 - 2\sqrt{5}} = \frac{6 - 4\sqrt{5} - 9\sqrt{5} + 6(5)}{3^2 - (2\sqrt{5})^2} = \frac{36 - 13\sqrt{5}}{9 - 20} = \frac{36 - 13\sqrt{5}}{-11} = \frac{-36 + 13\sqrt{5}}{11}$$
  Multiplying both sides by $11$ yields $\dfrac{11a}{b} = -36 + 13\sqrt{5}$.
FIXED: option B corrected from $11a + b = -36 + 13\sqrt{5}$ to $\dfrac{11a}{b} = -36 + 13\sqrt{5}$ (a division sign misprinted as $+$ on the original paper) so that a true statement exists among the choices.

## Q32

A sector of a circle of diameter 8 cm is formed by a central angle of $45°$. What is the area of the sector?

A. $8\pi\ \text{cm}^2$

B. $2\pi\ \text{cm}^2$

C. $\pi\ \text{cm}^2$

D. $(2\pi + 8)\ \text{cm}^2$

Answer: B
The radius of the circle is half its diameter: $r = \dfrac{8\ \text{cm}}{2} = 4\ \text{cm}$.
The area $A$ of a circular sector with radius $r$ and central angle $\theta$ (in degrees) is
$$A = \frac{\theta}{360^\circ}\pi r^2 = \frac{45^\circ}{360^\circ}\pi (4\ \text{cm})^2 = \frac{1}{8}(16\pi\ \text{cm}^2) = 2\pi\ \text{cm}^2$$
(Option A, $8\pi\ \text{cm}^2$, is the trap obtained by plugging the diameter $8\ \text{cm}$ directly into $\pi r^2$ instead of the radius $4\ \text{cm}$.)

## Q33

Which one of the following intervals is the solution set of the inequality $\left|3 - \dfrac{1}{2}x\right| < 5$?

A. $(-16, 4)$

B. $(-4, 16)$

C. $(-8, 2)$

D. $(-2, 8)$

Answer: B
An absolute-value inequality of the form $|u| < c$ (with $c > 0$) is equivalent to the compound inequality $-c < u < c$:
$$-5 < 3 - \frac{1}{2}x < 5$$
Subtract $3$ from all three parts:
$$-8 < -\frac{1}{2}x < 2$$
Multiply all three parts by $-2$ (reversing the direction of both inequality signs because $-2 < 0$):
$$16 > x > -4 \iff -4 < x < 16$$
In interval notation, the solution set is $(-4, 16)$.

## Q34

The altitude of a frustum of a regular square pyramid is 9 cm. What is the volume of the frustum if the side length of the upper base is 6 cm and the side length of the lower base is 10 cm?

A. $108\ \text{cm}^3$

B. $324\ \text{cm}^3$

C. $588\ \text{cm}^3$

D. $196\ \text{cm}^3$

Answer: C
The volume $V$ of a frustum of a pyramid with altitude $h$, upper base area $A_1$, and lower base area $A_2$ is given by
$$V = \frac{h}{3}\left(A_1 + A_2 + \sqrt{A_1 A_2}\right)$$
Since both bases are squares with side lengths $s_1 = 6\ \text{cm}$ and $s_2 = 10\ \text{cm}$:
$$A_1 = s_1^2 = 6^2 = 36\ \text{cm}^2, \qquad A_2 = s_2^2 = 10^2 = 100\ \text{cm}^2, \qquad \sqrt{A_1 A_2} = s_1 s_2 = 6 \times 10 = 60\ \text{cm}^2$$
Substituting $h = 9\ \text{cm}$ into the volume formula:
$$V = \frac{9}{3}(36 + 100 + 60) = 3 \times 196 = 588\ \text{cm}^3$$

## Q35

Which one of the following numbers is the coefficient of $x^6y^4$ in the expansion of $(x + y)^{10}$?

A. 4860

B. 1260

C. 210

D. 240

Answer: C
By the Binomial Theorem, the expansion of $(x + y)^n$ is
$$(x + y)^n = \sum_{k=0}^{n} \binom{n}{k} x^{n-k} y^k$$
For $n = 10$, the term containing $x^6 y^4$ corresponds to $k = 4$ (and $n - k = 6$), so its coefficient is the binomial coefficient $\binom{10}{4}$:
$$\binom{10}{4} = \frac{10!}{4!\,6!} = \frac{10 \times 9 \times 8 \times 7}{4 \times 3 \times 2 \times 1} = 10 \times 3 \times 7 = 210$$

## Q36

Which one of the following is true about the Range and Interquartile Range of a given data?

A. Both are considering only the middle 50% of the data.

B. Both are measures of variation of the data.

C. Both are affected by extreme values in the data.

D. Both are measures of the variability of each item in the data.

Answer: B
Both the **range** ($\text{Range} = x_{\max} - x_{\min}$) and the **interquartile range** ($\text{IQR} = Q_3 - Q_1$) are statistical **measures of variation (dispersion)** that quantify how spread out a data set is:
- **Why A is wrong:** Only the interquartile range measures the spread of the middle $50\%$ of the data; the range spans $100\%$ of the data from minimum to maximum.
- **Why C is wrong:** Only the range is sensitive to extreme values (outliers); the IQR depends only on the $25\text{th}$ and $75\text{th}$ percentiles and is resistant to outliers.
- **Why D is wrong:** Neither the range nor the IQR uses every observation in the data set (unlike variance or standard deviation); each depends on only two order statistics or quartiles.

## Q37

Which one of the following is equal to the expression $\dfrac{(125)^{2/3}(81)^{-3/4}}{(27)^{-2/3}(625)^{3/4}}$?

A. $\dfrac{1}{15}$

B. 15

C. $\dfrac{3}{5}$

D. $\dfrac{5}{3}$

Answer: A
Rewrite each base as a prime power ($125 = 5^3$, $81 = 3^4$, $27 = 3^3$, and $625 = 5^4$) and apply the power rule $(a^m)^n = a^{mn}$:
- $(125)^{2/3} = \left(5^3\right)^{2/3} = 5^2 = 25$
- $(81)^{-3/4} = \left(3^4\right)^{-3/4} = 3^{-3} = \dfrac{1}{27}$
- $(27)^{-2/3} = \left(3^3\right)^{-2/3} = 3^{-2} = \dfrac{1}{9}$
- $(625)^{3/4} = \left(5^4\right)^{3/4} = 5^3 = 125$

Substituting these into the fraction and combining like bases:
$$\frac{(125)^{2/3}(81)^{-3/4}}{(27)^{-2/3}(625)^{3/4}} = \frac{5^2 \cdot 3^{-3}}{3^{-2} \cdot 5^3} = 5^{2 - 3} \cdot 3^{-3 - (-2)} = 5^{-1} \cdot 3^{-1} = \frac{1}{5 \times 3} = \frac{1}{15}$$

## Q38

If the length of the sides of a triangle are 8 cm, 6 cm and 4 cm, then which one of the following is the area of the triangle?

A. $3\sqrt{15}\ \text{cm}^2$

B. $1.5\sqrt{15}\ \text{cm}^2$

C. $24\ \text{cm}^2$

D. $12\ \text{cm}^2$

Answer: A
Given the three side lengths $a = 8\ \text{cm}$, $b = 6\ \text{cm}$, and $c = 4\ \text{cm}$, use **Heron's formula** to find the area of the triangle:
1. **Calculate the semi-perimeter $s$:**
   $$s = \frac{a + b + c}{2} = \frac{8 + 6 + 4}{2} = \frac{18}{2} = 9\ \text{cm}$$
2. **Apply Heron's formula:**
   $$\text{Area} = \sqrt{s(s - a)(s - b)(s - c)} = \sqrt{9(9 - 8)(9 - 6)(9 - 4)} = \sqrt{9 \times 1 \times 3 \times 5} = 3\sqrt{15}\ \text{cm}^2$$

## Q39

The following figure is the graph of a quadratic function $f(x) = ax^2 + bx + c$ in the set of real numbers. Which one of the following is the solution set of the inequality $f(x) \leq 0$?

[IMAGE: Q39 figure - graph of a quadratic function on a coordinate plane]

A. $\{x : x \leq 0 \text{ and } x \geq -4\}$

B. $\{x : x \leq -4 \text{ or } x \geq 0\}$

C. $\{x : x \leq 2 \text{ or } x \geq 6\}$

D. $\{x : x \geq 2 \text{ and } x \leq 6\}$

FLAG: image not visible
Note: The graph of the parabola $y = f(x)$ is not included in the transcription. The solution set of $f(x) \leq 0$ consists of all $x$-values for which the parabola lies **on or below the $x$-axis**:
- If the parabola crosses the $x$-axis at $x = -4$ and $x = 0$, then $f(x) \leq 0$ is the closed interval $[-4, 0]$ (**A**) when the parabola opens upward ($a > 0$), or the outer intervals $(-\infty, -4] \cup [0, \infty)$ (**B**) when it opens downward ($a < 0$).
- If the parabola crosses the $x$-axis at $x = 2$ and $x = 6$, then $f(x) \leq 0$ is $(-\infty, 2] \cup [6, \infty)$ (**C**) when the parabola opens downward ($a < 0$), or the closed interval $[2, 6]$ (**D**) when it opens upward ($a > 0$).

## Q40

Which one of the following is an onto function from $\mathbb{R}$ onto $\mathbb{R}$?

A. $f(x) = 2x - 3x^2$

B. $f(x) = 5x^3 + 1$

C. $f(x) = |x - 1|$

D. $f(x) = \sqrt{x^2 + 1}$

Answer: B
A function $f : \mathbb{R} \rightarrow \mathbb{R}$ is **onto** (surjective) if its range equals the entire codomain $\mathbb{R}$, meaning that for every $y \in \mathbb{R}$ there exists at least one $x \in \mathbb{R}$ such that $f(x) = y$:
- **A ($f(x) = 2x - 3x^2$):** A downward-opening quadratic function whose maximum value at $x = \frac{1}{3}$ is $f(\frac{1}{3}) = \frac{1}{3}$, so its range is $\left(-\infty, \frac{1}{3}\right] \neq \mathbb{R}$.
- **B ($f(x) = 5x^3 + 1$):** An odd-degree polynomial; solving $y = 5x^3 + 1$ for $x$ yields $x = \sqrt[3]{\dfrac{y - 1}{5}}$, which is a real number for every $y \in \mathbb{R}$. Thus its range is $\mathbb{R}$, and $f$ is **onto**.
- **C ($f(x) = |x - 1|$):** Non-negative everywhere, with range $[0, \infty) \neq \mathbb{R}$.
- **D ($f(x) = \sqrt{x^2 + 1}$):** Since $x^2 + 1 \geq 1$, its range is $[1, \infty) \neq \mathbb{R}$.

## Q41

Let $M$ be a matrix such that $M = \begin{pmatrix} 9 & 24 & 6 \\ -12 & 18 & 15 \\ 0 & 27 & 3 \end{pmatrix}$. Which one of the following matrices is equal to $\dfrac{2}{3}M$?

A. $\begin{pmatrix} 6 & 16 & 2 \\ -8 & 12 & 10 \\ 0 & 18 & 2 \end{pmatrix}$

B. $\begin{pmatrix} 6 & 16 & 4 \\ -8 & 12 & 10 \\ 0 & 18 & 2 \end{pmatrix}$

C. $\begin{pmatrix} 3 & 8 & 2 \\ -4 & 6 & 5 \\ 0 & 9 & 1 \end{pmatrix}$

D. $\begin{pmatrix} 6 & 8 & 4 \\ -8 & 6 & 10 \\ 0 & 9 & 2 \end{pmatrix}$

Answer: B
To multiply a matrix $M$ by a scalar $k = \dfrac{2}{3}$, multiply every entry of $M$ by $\dfrac{2}{3}$ (that is, divide each entry by $3$ and multiply by $2$):
$$\frac{2}{3}M = \begin{pmatrix} \frac{2}{3}(9) & \frac{2}{3}(24) & \frac{2}{3}(6) \\[4pt] \frac{2}{3}(-12) & \frac{2}{3}(18) & \frac{2}{3}(15) \\[4pt] \frac{2}{3}(0) & \frac{2}{3}(27) & \frac{2}{3}(3) \end{pmatrix} = \begin{pmatrix} 6 & 16 & 4 \\ -8 & 12 & 10 \\ 0 & 18 & 2 \end{pmatrix}$$
(Note that option C equals $\dfrac{1}{3}M$.)
FIXED: option B entry $(3, 3)$ corrected from $-2$ to $2$ so that $\dfrac{2}{3}M$ matches the exact scalar product.

## Q42

Consider a data set given below: 10, 8, 10, 2, 12, 6, 12, 18, 3, 7, 10, 8, 8. Which one of the following is the coefficient of range of the data?

A. $\dfrac{5}{4}$

B. 20

C. 16

D. $\dfrac{4}{5}$

Answer: D
The **coefficient of range** (a relative measure of dispersion) is defined as
$$\text{Coefficient of Range} = \frac{L - S}{L + S}$$
where $L$ is the largest (maximum) observation and $S$ is the smallest (minimum) observation in the data set.
Inspecting the data set $\{10, 8, 10, 2, 12, 6, 12, 18, 3, 7, 10, 8, 8\}$:
$$L = 18, \qquad S = 2$$
Substituting these values gives
$$\text{Coefficient of Range} = \frac{18 - 2}{18 + 2} = \frac{16}{20} = \frac{4}{5}$$
(Note that option C, $16$, is the absolute range $L - S$, not the coefficient of range.)

## Q43

Let $r_1$ and $r_2$ be the roots of a quadratic equation $ax^2 + bx + c = 0$, such that $r_1 + r_2 = -2.5$ and $r_1 r_2 = 1.5$, where $a$, $b$ and $c$ are real numbers and $a \neq 0$. Which one of the following can be the values of $a$, $b$ and $c$ respectively?

A. 1, 6 and 5

B. 2, 3 and 5

C. 1, 5 and 6

D. 2, 5 and 3

Answer: D
By Vieta's formulas for a quadratic equation $ax^2 + bx + c = 0$ ($a \neq 0$), the sum and product of the roots $r_1$ and $r_2$ are related to the coefficients by
$$r_1 + r_2 = -\frac{b}{a} = -2.5 = -\frac{5}{2} \implies \frac{b}{a} = \frac{5}{2}$$
$$r_1 r_2 = \frac{c}{a} = 1.5 = \frac{3}{2}$$
Choosing $a = 2$ gives $b = 5$ and $c = 3$ (creating the equation $2x^2 + 5x + 3 = 0$), which matches **2, 5 and 3**.

## Q44

The following data gives the scores of 10 students in a Mathematics examination: 6, 10, 8, 5, 9, 8, 5, 10, 10, 9. Which one of the following is the standard deviation of the given data?

A. 3.6

B. $\sqrt{3.6}$

C. 5.8

D. $\sqrt{5.8}$

Answer: B
1. **Calculate the arithmetic mean $\bar{x}$:** For the $N = 10$ scores,
   $$\bar{x} = \frac{6 + 10 + 8 + 5 + 9 + 8 + 5 + 10 + 10 + 9}{10} = \frac{80}{10} = 8$$
2. **Calculate the sum of squared deviations from the mean $\sum_{i=1}^{10}(x_i - \bar{x})^2$:**
   - One score of $6$: $(6 - 8)^2 = (-2)^2 = 4$
   - Two scores of $5$: $2 \times (5 - 8)^2 = 2 \times (-3)^2 = 18$
   - Two scores of $8$: $2 \times (8 - 8)^2 = 2 \times 0 = 0$
   - Two scores of $9$: $2 \times (9 - 8)^2 = 2 \times 1^2 = 2$
   - Three scores of $10$: $3 \times (10 - 8)^2 = 3 \times 2^2 = 12$
   $$\sum_{i=1}^{10} (x_i - 8)^2 = 4 + 18 + 0 + 2 + 12 = 36$$
3. **Compute the variance and standard deviation:**
   $$\sigma^2 = \frac{1}{N}\sum_{i=1}^{N}(x_i - \bar{x})^2 = \frac{36}{10} = 3.6 \implies \sigma = \sqrt{3.6}$$
   (Option A, $3.6$, is the variance $\sigma^2$ rather than the standard deviation $\sigma$.)

## Q45

Which of the following pairs of lines with the given equations are parallel?

A. $l_1 : x - y + 3 = 0$ and $l_2 : -x + y - 9 = 0$

B. $l_1 : 4x - y = 2$ and $l_2 : -x + 4y - 3 = 0$

C. $l_1 : 2x + 3y = 5$ and $l_2 : 3x + 2y = 4$

D. $l_1 : x - 2y + 1 = 0$ and $l_2 : x + 2y - 1 = 0$

Answer: A
Two non-vertical lines in the coordinate plane are parallel if and only if they have the **same slope** ($m_1 = m_2$) and different $y$-intercepts:
- **A:** Rewriting in slope–intercept form $y = mx + b$:
  $$l_1 : y = x + 3 \quad (m_1 = 1), \qquad l_2 : y = x + 9 \quad (m_2 = 1)$$
  Since $m_1 = m_2 = 1$ and $3 \neq 9$, the two lines are distinct and **parallel**.
- **B:** $m_1 = 4$ and $m_2 = \dfrac{1}{4}$ ($m_1 \neq m_2$).
- **C:** $m_1 = -\dfrac{2}{3}$ and $m_2 = -\dfrac{3}{2}$ ($m_1 \neq m_2$).
- **D:** $m_1 = \dfrac{1}{2}$ and $m_2 = -\dfrac{1}{2}$ ($m_1 \neq m_2$).

## Q46

Which one of the following is the range of the function $f(x) = \dfrac{2x - 1}{x + 3}$?

A. $\mathbb{R} \setminus \{-3\}$

B. $\mathbb{R} \setminus \{2\}$

C. $\mathbb{R} \setminus \left\{-\dfrac{1}{3}\right\}$

D. $\mathbb{R} \setminus \left\{\dfrac{1}{2}\right\}$

Answer: B
For a linear rational function $f(x) = \dfrac{ax + b}{cx + d}$ (with $c \neq 0$ and $ad - bc \neq 0$), the horizontal asymptote is $y = \dfrac{a}{c}$ and the range is $\mathbb{R} \setminus \left\{\dfrac{a}{c}\right\}$.
We can also verify this directly by setting $y = \dfrac{2x - 1}{x + 3}$ and solving for $x$ in terms of $y$:
$$y(x + 3) = 2x - 1 \implies xy + 3y = 2x - 1 \implies x(2 - y) = 3y + 1 \implies x = \frac{3y + 1}{2 - y}$$
This yields a real input $x \neq -3$ for every real number $y$ except $y = 2$. Therefore, the range of $f$ is $\mathbb{R} \setminus \{2\}$. (Option A, $\mathbb{R} \setminus \{-3\}$, is the *domain* of $f$, not the range.)

## Q47

Let $z = -a + 2i$ and $w = 5 - bi$ be two complex numbers, where $a$ and $b$ are real numbers. If $z = w$, then which one of the following pairs of numbers are equal to $a$ and $b$ respectively?

A. 5 and $-2$

B. $-5$ and $-2$

C. 5 and 2

D. $-5$ and 2

Answer: B
Two complex numbers are equal if and only if their real parts are equal and their imaginary parts are equal. Equating the real and imaginary parts of $z = -a + 2i$ and $w = 5 - bi$:
- **Real parts:** $-a = 5 \implies a = -5$
- **Imaginary parts:** $2 = -b \implies b = -2$

Thus, $a$ and $b$ are **$-5$ and $-2$** respectively.

## Q48

The following table presents the number of traffic accidents in a certain city per year for five consecutive years from 2019 to 2023. What is the average number of accidents per year for the given five years?

| Year | 2019 | 2020 | 2021 | 2022 | 2023 |
| --- | --- | --- | --- | --- | --- |
| Number of Accidents | 3500 | 2750 | 2850 | 3500 | 3750 |

A. 3250

B. 3270

C. 3200

D. 3210

Answer: B
The average (arithmetic mean) number of accidents per year over the $5$ years is the sum of the annual accident counts divided by $5$:
$$\text{Average} = \frac{3500 + 2750 + 2850 + 3500 + 3750}{5} = \frac{16,350}{5} = 3270$$

## Q49

Which one of the following is the solution set of the equation $(\sqrt{16})^{2x+1} = (\sqrt[3]{4096})^{3x-5}$?

A. $\left\{\dfrac{9}{4}\right\}$

B. $\left\{\dfrac{9}{2}\right\}$

C. $\left\{\dfrac{11}{2}\right\}$

D. $\left\{\dfrac{11}{4}\right\}$

Answer: D
First simplify the radicals inside the bases:
$$\sqrt{16} = 4, \qquad \sqrt[3]{4096} = \sqrt[3]{16^3} = 16 = 4^2$$
Substitute these simplified bases into the equation:
$$4^{2x + 1} = \left(4^2\right)^{3x - 5} = 4^{2(3x - 5)} = 4^{6x - 10}$$
Equate the exponents of the common base $4$:
$$2x + 1 = 6x - 10 \implies 4x = 11 \implies x = \frac{11}{4}$$
Therefore, the solution set is $\left\{\dfrac{11}{4}\right\}$.

## Q50

Which one of the following is a primary data?

A. The data obtained from a chart prepared by Ministry of Health regarding the spread of HIV/AIDS.

B. The data obtained by reading a journal regarding the opinion of the society about holidays.

C. The data obtained by measuring the weights of students in a certain school.

D. The data obtained from a document prepared by the MOE regarding the achievements of students in National Examination.

Answer: C
- **Primary data** are original data collected **firsthand** by the researcher directly from the source for a specific study (such as directly measuring the weights of students in a school, conducting original interviews, or performing experiments).
- **Secondary data** are pre-existing data that have already been collected, compiled, or published by another person or organization (such as charts from the Ministry of Health in A, published journal articles in B, or official Ministry of Education documents in D).

## Q51

Which one of the following ordered pairs of numbers gives the coordinates of the point that divides a line segment with end points $A(1, 1)$ and $B(-6, 8)$ in the ratio of 3:4?

A. $(2, -4)$

B. $(-2, -4)$

C. $(2, 4)$

D. $(-2, 4)$

Answer: D
By the internal section (division) formula, the coordinates of the point $P(x, y)$ that divides the line segment joining $A(x_1, y_1)$ and $B(x_2, y_2)$ internally in the ratio $m : n$ are
$$P(x, y) = \left(\frac{mx_2 + nx_1}{m + n},\ \frac{my_2 + ny_1}{m + n}\right)$$
Substituting $(x_1, y_1) = (1, 1)$, $(x_2, y_2) = (-6, 8)$, $m = 3$, and $n = 4$:
$$x = \frac{3(-6) + 4(1)}{3 + 4} = \frac{-18 + 4}{7} = \frac{-14}{7} = -2$$
$$y = \frac{3(8) + 4(1)}{3 + 4} = \frac{24 + 4}{7} = \frac{28}{7} = 4$$
Hence the dividing point has coordinates $(-2, 4)$.

## Q52

Which one of the following pairs of functions is an inverse of each other in their respective domains?

A. $f(x) = \sqrt{x + 3}$ and $g(x) = x^2 - 9$

B. $f(x) = x^5$ and $g(x) = \dfrac{1}{x^5}$

C. $f(x) = x^3 - 1$ and $g(x) = \sqrt[3]{x + 1}$

D. $f(x) = \dfrac{x + 1}{x - 1}$ and $g(x) = \dfrac{x - 1}{x + 1}$

Answer: C
Two functions $f$ and $g$ are inverses of each other if and only if $(f \circ g)(x) = x$ and $(g \circ f)(x) = x$ across their domains:
- **C:** Given $f(x) = x^3 - 1$ and $g(x) = \sqrt[3]{x + 1}$ on $\mathbb{R}$,
  $$f(g(x)) = \left(\sqrt[3]{x + 1}\right)^3 - 1 = (x + 1) - 1 = x$$
  $$g(f(x)) = \sqrt[3]{(x^3 - 1) + 1} = \sqrt[3]{x^3} = x$$
  Thus $f$ and $g$ are exact inverses of each other.
- **Why the others are not inverses:**
  - In **A**, the inverse of $f(x) = \sqrt{x + 3}$ is $f^{-1}(x) = x^2 - 3$ ($x \geq 0$), not $x^2 - 9$.
  - In **B**, $g(x) = \frac{1}{x^5}$ is the *reciprocal* of $f(x) = x^5$, whereas the inverse function is $f^{-1}(x) = \sqrt[5]{x}$.
  - In **D**, $f(x) = \frac{x + 1}{x - 1}$ is its own inverse ($f^{-1}(x) = \frac{x + 1}{x - 1}$), whereas $g(x) = \frac{x - 1}{x + 1}$ is its reciprocal.

## Q53

Which one of the following numbers is the determinant of the matrix $M = \begin{pmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 10 \end{pmatrix}$?

A. $-3$

B. 6

C. $-6$

D. 3

Answer: A
Expand $\det(M)$ along the first row:
$$\det(M) = 1\begin{vmatrix} 5 & 6 \\ 8 & 10 \end{vmatrix} - 2\begin{vmatrix} 4 & 6 \\ 7 & 10 \end{vmatrix} + 3\begin{vmatrix} 4 & 5 \\ 7 & 8 \end{vmatrix}$$
Compute each $2 \times 2$ minor:
$$\det(M) = 1(5 \cdot 10 - 6 \cdot 8) - 2(4 \cdot 10 - 6 \cdot 7) + 3(4 \cdot 8 - 5 \cdot 7)$$
$$\det(M) = 1(50 - 48) - 2(40 - 42) + 3(32 - 35) = 1(2) - 2(-2) + 3(-3) = 2 + 4 - 9 = -3$$

## Q54

Which one of the following is a simple random sampling?

A. First the population is divided into homogenous groups and a sample is selected from each homogenous group.

B. First divide a city into ten groups and choose the secondary school principals from the randomly selected 3 groups.

C. Selecting five students from grade 12 students of the same school randomly.

D. Selecting a group randomly from groups formed by dividing the population into groups.

Answer: C
In **simple random sampling (SRS)**, a sample of size $n$ is drawn directly from a single undivided frame of the population so that every individual (and every subset of size $n$) has an equal chance of being selected:
- **C** selects 5 students directly at random from the Grade 12 student population of the school, which is **simple random sampling**.
- **A** divides the population into homogeneous strata and samples from each stratum (**stratified random sampling**).
- **B** and **D** divide the population into groups (clusters) and randomly select entire clusters (**cluster sampling**).

## Q55

Let $A$ and $B$ be two sets that contain 15 and 17 elements respectively. If $A \cap B$ contains 10 elements, what is the number of elements in $A \cup B$?

A. 22

B. 12

C. 42

D. 32

Answer: A
By the principle of inclusion–exclusion for two finite sets $A$ and $B$:
$$n(A \cup B) = n(A) + n(B) - n(A \cap B)$$
Substituting $n(A) = 15$, $n(B) = 17$, and $n(A \cap B) = 10$:
$$n(A \cup B) = 15 + 17 - 10 = 32 - 10 = 22$$

## Q56

Which one of the following is the position vector of the vector with initial point $A(1, -1)$ and terminal point $B(2, -3)$?

A. $3i + 4j$

B. $i - 4j$

C. $3i - 4j$

D. $i - 2j$

Answer: D
The position vector (standard component form) corresponding to the directed segment $\overrightarrow{AB}$ with initial point $A(x_1, y_1)$ and terminal point $B(x_2, y_2)$ is found by subtracting the coordinates of the initial point from those of the terminal point:
$$\overrightarrow{AB} = (x_2 - x_1)i + (y_2 - y_1)j$$
Substituting $A(1, -1)$ and $B(2, -3)$:
$$\overrightarrow{AB} = (2 - 1)i + \bigl(-3 - (-1)\bigr)j = 1i + (-3 + 1)j = i - 2j$$

## Q57

Let $\theta$ be an angle in standard position and $P(-3, 4)$ be a point on the terminal side of $\theta$. Which one of the following is true about the corresponding trigonometric functions?

A. $\cos\theta = -\dfrac{3}{5}$

B. $\sin\theta = -\dfrac{4}{5}$

C. $\sin\theta = \dfrac{3}{5}$

D. $\cos\theta = \dfrac{4}{5}$

Answer: A
For a point $P(x, y) = (-3, 4)$ on the terminal side of an angle $\theta$ in standard position, its distance $r$ from the origin is
$$r = \sqrt{x^2 + y^2} = \sqrt{(-3)^2 + 4^2} = \sqrt{9 + 16} = \sqrt{25} = 5$$
By the definitions of the trigonometric functions of any angle:
$$\cos\theta = \frac{x}{r} = -\frac{3}{5}, \qquad \sin\theta = \frac{y}{r} = \frac{4}{5}$$
Therefore, option **A** ($\cos\theta = -\dfrac{3}{5}$) is true.

## Q58

Which one of the following conic section is defined by "the set of points in a plane such that the sum of the distances from two given points is constant"?

A. Ellipse

B. Hyperbola

C. Parabola

D. Circle

Answer: A
Compare the geometric locus definitions of the four conic sections:
- **Ellipse (A):** The set of all points in a plane the **sum** of whose distances from two fixed points (the **foci**) is a constant ($d_1 + d_2 = 2a$).
- **Hyperbola (B):** The set of all points in a plane the absolute value of the **difference** of whose distances from two fixed points (the foci) is a constant ($|d_1 - d_2| = 2a$).
- **Parabola (C):** The set of all points in a plane equidistant from a fixed point (the focus) and a fixed line (the directrix).
- **Circle (D):** The set of all points in a plane at a constant distance (the radius) from a single fixed point (the center).

## Q59

If the fifth and the tenth terms of a geometric sequence are 640 and 20 respectively, then which of the following numbers are the first term and the common ratio of the given geometric sequence respectively?

A. 1024 and 2

B. 1024 and $\dfrac{1}{2}$

C. 10240 and 2

D. 10240 and $\dfrac{1}{2}$

Answer: D
The $n\text{th}$ term of a geometric sequence with first term $a_1$ and common ratio $r$ is $a_n = a_1 r^{n-1}$. Using $a_5 = 640$ and $a_{10} = 20$:
$$a_5 = a_1 r^4 = 640, \qquad a_{10} = a_1 r^9 = 20$$
1. **Find the common ratio $r$:** Divide the second equation by the first:
   $$\frac{a_1 r^9}{a_1 r^4} = r^5 = \frac{20}{640} = \frac{1}{32} = \left(\frac{1}{2}\right)^5 \implies r = \frac{1}{2}$$
2. **Find the first term $a_1$:** Substitute $r = \dfrac{1}{2}$ into $a_1 r^4 = 640$:
   $$a_1\left(\frac{1}{2}\right)^4 = 640 \implies \frac{a_1}{16} = 640 \implies a_1 = 640 \times 16 = 10,240$$
Thus, the first term and common ratio are **10240 and $\dfrac{1}{2}$** respectively.

## Q60

Given that a graph of system of linear inequalities as shown below. Which one of the following system of linear inequalities is represented by the shaded region in the graph?

[IMAGE: Q60 figure - graph of a system of linear inequalities with a shaded region on a coordinate plane]

A. $2x + y \leq 4$ and $3x - y \leq 6$

B. $2x + y \geq 4$ and $3x - y \leq 6$

C. $2x + y \geq 4$ and $3x - y \geq 6$

D. $2x + y \leq 4$ and $3x - y \geq 6$

FLAG: image not visible
Note: The graph showing the shaded half-plane intersection is not included in the transcription. The two boundary lines are $l_1 : 2x + y = 4$ (with intercepts $(2, 0)$ and $(0, 4)$) and $l_2 : 3x - y = 6$ (with intercepts $(2, 0)$ and $(0, -6)$), which intersect at $(2, 0)$. Testing the origin $(0, 0)$ determines which inequality sign applies to each half-plane:
- If the shaded region lies **below/left** of $2x + y = 4$ (contains $(0, 0)$) and **above/left** of $3x - y = 6$ (contains $(0, 0)$), the system is $2x + y \leq 4$ and $3x - y \leq 6$ (**A**).
- If the shaded region lies **above/right** of $2x + y = 4$ and **above/left** of $3x - y = 6$ (contains $(0, 5)$), the system is $2x + y \geq 4$ and $3x - y \leq 6$ (**B**).
- If the shaded region lies **above/right** of $2x + y = 4$ and **below/right** of $3x - y = 6$ (contains $(3, 0)$), the system is $2x + y \geq 4$ and $3x - y \geq 6$ (**C**).
- If the shaded region lies **below/left** of $2x + y = 4$ and **below/right** of $3x - y = 6$ (contains $(0, -7)$), the system is $2x + y \leq 4$ and $3x - y \geq 6$ (**D**).
