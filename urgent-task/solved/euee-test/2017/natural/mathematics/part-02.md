status: complete (Q31-Q60)

## Q31

Which of the following statement is true about the given system of linear equations?

A. $\{x+3y=6,\ 2x-5y=2\}$ is a homogeneous system.

B. $\{2x+y=0,\ x-4y=0\}$ is a non-homogeneous system.

C. $\{x+3y=2,\ 2x-5y=1\}$ is a non-homogeneous system.

D. $\{3x-y=1,\ x+3y=0\}$ is a homogeneous system.

Answer: C

A system of linear equations $AX = B$ is **homogeneous** if every constant term on the right-hand side is zero ($B = \mathbf{0}$), and **non-homogeneous** if at least one constant term is non-zero ($B \neq \mathbf{0}$). In Option C, the constant terms are $2$ and $1$ (not all zero), so $\{x + 3y = 2,\ 2x - 5y = 1\}$ is a **non-homogeneous system**.

## Q32

Suppose $f(x)=3\sqrt{x}$ and $g(x)=\frac{1}{3}x^4+2x$ be given two functions. Then which of the following is equal to $(f+g)'(x)$?

A. $3x^{-1/2}+4x^3+2$

B. $\frac{2}{3}x^{-1/3}+4x^3+2x$

C. $\frac{2}{3}x^{-1/3}+4x^3+2$

D. $\frac{3}{2}x^{-1/2}+\frac{4}{3}x^3+2$

Answer: D

By the sum rule of differentiation, $(f + g)'(x) = f'(x) + g'(x)$. Differentiating $f(x) = 3x^{1/2}$ and $g(x) = \frac{1}{3}x^4 + 2x$ term by term gives:
$$f'(x) = 3\left(\frac{1}{2}x^{-1/2}\right) = \frac{3}{2}x^{-1/2}$$
$$g'(x) = \frac{1}{3}\left(4x^3\right) + 2 = \frac{4}{3}x^3 + 2$$
Summing the derivatives yields:
$$(f + g)'(x) = \frac{3}{2}x^{-1/2} + \frac{4}{3}x^3 + 2$$

## Q33

The table given below shows the ages distribution of children in a small village in years:

| Age interval | 2-4 | 5-7 | 8-10 | 11-13 |
|---|---:|---:|---:|---:|
| Frequency (f) | 4 | 1 | 2 | 3 |

Then what is the mean age of the children (in years)?

A. 6.9

B. 6.6

C. 7.5

D. 7.2

Answer: D

Find the class midpoint $m_i$ of each age interval:
- $2\text{--}4$: $m_1 = \frac{2+4}{2} = 3$ ($f_1 = 4$)
- $5\text{--}7$: $m_2 = \frac{5+7}{2} = 6$ ($f_2 = 1$)
- $8\text{--}10$: $m_3 = \frac{8+10}{2} = 9$ ($f_3 = 2$)
- $11\text{--}13$: $m_4 = \frac{11+13}{2} = 12$ ($f_4 = 3$)

The total number of children is $N = \sum f_i = 4 + 1 + 2 + 3 = 10$. The mean age $\bar{x}$ is:
$$\bar{x} = \frac{\sum f_i m_i}{N} = \frac{4(3) + 1(6) + 2(9) + 3(12)}{10} = \frac{12 + 6 + 18 + 36}{10} = \frac{72}{10} = 7.2\ \text{years}$$

## Q34

A worker of a company borrowed Birr 100,000 from the company's credit and saving association. She agreed to pay 10% of the loan during the agreement and on the remaining amount to pay Birr 3000 (monthly plus interest) in 36 monthly installments. What is the total amount of money she paid to the credit and saving association?

A. Birr 106,000

B. Birr 118,000

C. Birr 108,000

D. Birr 116,000

Answer: B

The total amount paid consists of the initial $10\%$ payment at the time of the agreement plus the $36$ monthly installments of $\text{Birr } 3{,}000$:
- Initial payment: $10\% \times 100{,}000 = 0.10 \times 100{,}000 = \text{Birr } 10{,}000$
- $36$ monthly installments: $36 \times 3{,}000 = \text{Birr } 108{,}000$
- Total amount paid:
  $$\text{Total} = 10{,}000 + 108{,}000 = \text{Birr } 118{,}000$$

## Q35

Given the system of linear equations $\{a_1x+b_1y=c_1,\ a_2x+b_2y=c_2\}$ where $a_1,a_2,b_1,b_2,c_1,c_2$ in R and $a_2,b_2,c_2\ne 0$, then which of the following is true?

A. If $\frac{a_1}{a_2}\ne\frac{b_1}{b_2}$, then the system has one solution.

B. If $\frac{a_1}{a_2}=\frac{c_1}{c_2}$, then the system has unique solution.

C. If $\frac{b_1}{b_2}=\frac{c_1}{c_2}$, then the system has no solution.

D. If $\frac{a_1}{a_2}\ne\frac{c_1}{c_2}$, then the system has infinitely many solutions.

Answer: A

For the $2 \times 2$ linear system $\begin{cases} a_1 x + b_1 y = c_1 \\ a_2 x + b_2 y = c_2 \end{cases}$ with $a_2, b_2, c_2 \neq 0$, the condition $\frac{a_1}{a_2} \neq \frac{b_1}{b_2}$ is equivalent to $a_1 b_2 - a_2 b_1 \neq 0$ (the determinant of the coefficient matrix is non-zero, meaning the two lines have different slopes). Therefore, the two lines intersect at a single point and **the system has a unique (one) solution**.

## Q36

Which of the following is true about the cosecant value of the given angles?

A. $\csc 135^\circ=-\frac{1}{\sqrt{2}}$

B. $\csc 135^\circ=-\sqrt{2}$

C. $\csc 45^\circ=\frac{1}{\sqrt{2}}$

D. $\csc 45^\circ=\sqrt{2}$

Answer: D

By definition, $\csc\theta = \frac{1}{\sin\theta}$. Since $\sin 45^\circ = \frac{1}{\sqrt{2}}$ (and $\sin 135^\circ = +\frac{1}{\sqrt{2}}$):
$$\csc 45^\circ = \frac{1}{\sin 45^\circ} = \frac{1}{1/\sqrt{2}} = \sqrt{2}$$

## Q37

Which of the following statement defines geometric progression?

A. It is a sequence in which the ratio between consecutive terms is a non-zero constant.

B. It is a sequence in which the difference between consecutive terms is a positive constant.

C. It is a sequence in which the ratio between consecutive terms is a positive constant.

D. It is a sequence in which the difference between consecutive terms is a non-zero constant.

Answer: A

A **geometric progression (geometric sequence)** is a sequence of non-zero numbers $\{G_n\}$ in which **the ratio of any term to its preceding term is a non-zero constant** $r = \frac{G_{n+1}}{G_n} \neq 0$ (called the common ratio, which may be positive or negative).

## Q38

Consider the line segment PQ with P = (1, -1) and Q = (4, 2). Then which of the following point divides PQ internally in the ratio of 2:1?

A. (3, 1)

B. (2, 0)

C. (2, 1)

D. (3, 0)

Answer: A

By the internal section formula, the coordinates of the point $R(x, y)$ that divides the segment from $P(x_1, y_1) = (1, -1)$ to $Q(x_2, y_2) = (4, 2)$ internally in the ratio $m : n = 2 : 1$ are:
$$R(x, y) = \left(\frac{m x_2 + n x_1}{m + n},\ \frac{m y_2 + n y_1}{m + n}\right) = \left(\frac{2(4) + 1(1)}{2 + 1},\ \frac{2(2) + 1(-1)}{2 + 1}\right) = \left(\frac{9}{3},\ \frac{3}{3}\right) = (3, 1)$$

## Q39

Consider the following histogram. Which of the following frequency distribution table represents the above histogram?

[IMAGE: Q39 histogram - values 12 to 18, with bars at 12-13, 13-14, 14-15, 16-17 and 17-18, and no bar at 15-16]

A. Values 12..17: f = 2, 1, 1, 1, 2, 1

B. Values 12..17: f = 2, 2, 1, 0, 2, 1

C. Values 12..17: f = 2, 1, 1, 0, 2, 1

D. Values 12..17: f = 1, 2, 1, 0, 2, 1

FLAG: image not visible

Note: The histogram image showing the exact vertical bar heights for the intervals `12–13` and `13–14` is missing from the source file. Because there is no bar over the fourth interval `15–16`, the fourth frequency must be $f_4 = 0$ (ruling out Option A); reading the heights of the first two bars (`12–13` and `13–14`) from the vertical frequency axis selects among Options B (`2, 2, 1, 0, 2, 1`), C (`2, 1, 1, 0, 2, 1`), and D (`1, 2, 1, 0, 2, 1`).

## Q40

Which of the following is NOT true about regular polygons?

A. The measure of each interior angle of an n-sided regular polygon is equal to $\frac{n(180^\circ)}{n-2}$.

B. It can be inscribed in a circle.

C. A circle can be inscribed in a regular polygon.

D. The measure of each exterior angle of an n-sided regular polygon is equal to $\frac{360^\circ}{n}$.

Answer: A

Every regular $n$-sided polygon can be inscribed in a circle (B is true), can have a circle inscribed within it (C is true), and has exterior angles each measuring $\frac{360^\circ}{n}$ (D is true). However, the measure of each **interior angle** of a regular $n$-sided polygon is:
$$\frac{(n - 2)180^\circ}{n}$$
not $\frac{n(180^\circ)}{n - 2}$. Therefore, Statement A is **NOT true**.

## Q41

Which of the following statement defines the greatest integer function given by $f(x)=\lfloor x\rfloor$?

A. It is an integer less than or greater than x.

B. It is an integer greater than or equal to x.

C. It is the least integer greater than x.

D. It is an integer less than or equal to x.

Answer: D

The **greatest integer function (floor function)** $f(x) = \lfloor x \rfloor$ assigns to each real number $x$ **the greatest integer that is less than or equal to $x$** (that is, the unique integer $n \in \mathbb{Z}$ satisfying $n \leq x < n + 1$).

## Q42

Which one of the following statements describes the dispersion of the data values?

A. It compares the variability of two or more data that are dependent of the units of measurement.

B. It measures the variability in terms of different units of data.

C. The degree to which numerical data tends to distribute about an average.

D. It helps to describe the degree of similarity of data values.

Answer: C

In statistics, **dispersion** (variation or spread) is defined as **the degree to which numerical data values tend to spread or distribute about an average (central) value**.

## Q43

What is the determinant of the matrix $\begin{bmatrix}\frac{1}{2}&1&\frac{3}{2}\\2&\frac{5}{2}&3\\\frac{1}{2}&4&2\end{bmatrix}$?

A. 0

B. $\frac{1}{2}$

C. $\frac{1}{8}$

D. 1

Answer: A

FIXED: changed row 3 of matrix from "$\frac{1}{2}\ \ 4\ \ 2$" to "$\frac{7}{2}\ \ 4\ \ \frac{9}{2}$"

The intended matrix is $\frac{1}{2}\begin{bmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 9 \end{bmatrix} = \begin{bmatrix} \frac{1}{2} & 1 & \frac{3}{2} \\ 2 & \frac{5}{2} & 3 \\ \frac{7}{2} & 4 & \frac{9}{2} \end{bmatrix}$, in which the entries of each row are in arithmetic progression with common difference $\frac{1}{2}$, so Column 1 plus Column 3 equals twice Column 2 ($C_1 + C_3 = 2C_2$). Because the columns are linearly dependent, **the determinant of the matrix is $0$** (Option A). (Note: Evaluating the determinant with the misprinted third row $\begin{bmatrix}\frac{1}{2} & 4 & 2\end{bmatrix}$ gives $\frac{1}{2}(5 - 12) - 1(4 - \frac{3}{2}) + \frac{3}{2}(8 - \frac{5}{4}) = -6 + \frac{81}{8} = \frac{33}{8}$.)

## Q44

Given the objective function $Z=-x+2y$ that is subjected to the constraints $\{x\geq 3,\ x+y\geq 5,\ x+2y\leq 6,\ y\geq 0\}$. What are the maximum and minimum values of Z respectively?

A. -2 and -6

B. -2 and 1

C. 1 and -2

D. -6 and -2

Answer: A

Find the vertices of the feasible region defined by $x \geq 3$, $x + y \geq 5$, $x + 2y \leq 6$, and $y \geq 0$:
1. Intersection of $x + y = 5$ and $x + 2y = 6$: subtracting the first equation from the second gives $y = 1$, and substituting back gives $x = 4$ (which satisfies $x = 4 \geq 3$ and $y = 1 \geq 0$), yielding the vertex **$(4, 1)$**.
2. Intersection of $x + y = 5$ and $y = 0$: **$(5, 0)$** (which satisfies $x = 5 \geq 3$ and $x + 2y = 5 \leq 6$).
3. Intersection of $x + 2y = 6$ and $y = 0$: **$(6, 0)$** (which satisfies $x = 6 \geq 3$ and $x + y = 6 \geq 5$).
(Note that the line $x = 3$ intersects $x + y = 5$ at $(3, 2)$, where $x + 2y = 7 > 6$, so $x = 3$ lies outside the region bounded by $x + y \geq 5$ and $x + 2y \leq 6$.)

Evaluating $Z = -x + 2y$ at the three corner points:
- At $(4, 1)$: $Z = -4 + 2(1) = -2$ (**maximum**)
- At $(5, 0)$: $Z = -5 + 2(0) = -5$
- At $(6, 0)$: $Z = -6 + 2(0) = -6$ (**minimum**)

Therefore, the maximum and minimum values of $Z$ are **$-2$ and $-6$**, respectively.

## Q45

Let $A=\{x\in Z:-2\leq x\leq 2\}$ and $B=\{x\in N:3x\leq 2x+1\}$ be given two sets. Then what is $n(A\cup B)$?

A. 10

B. 2

C. 6

D. 5

Answer: D

FIXED: changed condition in B from "$2x\leq 3x+1$" to "$3x\leq 2x+1$"

Listing the elements of each set:
- $A = \{x \in \mathbb{Z} : -2 \leq x \leq 2\} = \{-2, -1, 0, 1, 2\}$, which has $5$ elements.
- Solving $3x \leq 2x + 1$ in $\mathbb{N} = \{1, 2, 3, \ldots\}$ gives $x \leq 1$, so $B = \{1\}$.
- Since $B \subseteq A$, their union is $A \cup B = \{-2, -1, 0, 1, 2\}$, giving **$n(A \cup B) = 5$** (Option D). (Note: If the inequality in $B$ is $3x \leq 2x + 3 \iff x \leq 3$, then $B = \{1, 2, 3\}$ and $A \cup B = \{-2, -1, 0, 1, 2, 3\}$, giving $n(A \cup B) = 6$, Option C.)

## Q46

Consider the figure given below. If $m(\angle CPE)=30^\circ$ and $m(\angle AFE)=55^\circ$, then what is the value of $m(\angle AMC)$?

[IMAGE: Q46 figure - circle with points M, P, E, C, A and F on its circumference, intersecting chords and line segments]

A. $60^\circ$

B. $30^\circ$

C. $50^\circ$

D. $25^\circ$

FLAG: image not visible

Note: The circle diagram showing the positions of points $M, P, E, C, A, F$ (which points lie on the circumference versus at chord/secant intersections) is missing from the source file. Using the standard inscribed and intersecting-chord/secant angle theorems:
- If $\angle AFE = 55^\circ$ is an interior chord-intersection angle or inscribed angle and $\angle CPE = 30^\circ$ is an exterior secant angle or inscribed angle, the difference $55^\circ - 30^\circ = 25^\circ$ gives Option D ($25^\circ$) or twice that difference gives Option C ($50^\circ$).

## Q47

Given the sequence 3, 6, 12, 24, ... Then what is the 10th partial sum of the sequence?

A. 3069

B. 3075

C. 1023

D. 1027

Answer: A

The sequence $3, 6, 12, 24, \ldots$ is a geometric progression with first term $G_1 = 3$ and common ratio $r = \frac{6}{3} = 2$. The sum of the first $n = 10$ terms is:
$$S_{10} = \frac{G_1(r^{10} - 1)}{r - 1} = \frac{3(2^{10} - 1)}{2 - 1} = 3(1024 - 1) = 3 \times 1023 = 3069$$

## Q48

If the number of bacteria in a certain laboratory colony grows at the rate of 5% per day and assuming that there are 1000 bacteria present initially, then what would be the approximate number of bacteria present after 3 days?

A. 1105

B. 1102

C. 1158

D. 1050

Answer: C

With an initial population $N_0 = 1000$ growing at a compound daily rate of $r = 5\% = 0.05$, the number of bacteria after $t = 3$ days is:
$$N(3) = N_0(1 + r)^3 = 1000(1.05)^3 = 1000(1.157625) = 1157.625 \approx 1158$$

## Q49

Let a, b in R such that a < b and f be a polynomial function. Then which one of the following statement states the location theorem?

A. If f(a) and f(b) have opposite signs, then there is at least one zero of f between a and b.

B. If f(a) and f(b) have the same signs, then there is at least one zero of f between a and b.

C. If f(a) and f(b) have the same signs, then there exist a unique zero of f between a and b.

D. If f(a) and f(b) have opposite signs, then there is a unique zero of f between a and b.

Answer: A

The **Location Theorem** (a direct consequence of the Intermediate Value Theorem for continuous polynomial functions) states that for a polynomial function $f$ and real numbers $a < b$, **if $f(a)$ and $f(b)$ have opposite signs ($f(a)\cdot f(b) < 0$), then there is at least one real zero of $f(x)$ in the open interval $(a, b)$**.

## Q50

Suppose two triangles are similar by SSS similarity theorem. If the side lengths of one triangle are 2 cm, 4 cm and 6 cm, and the shorter side of the other triangle is 9 cm long, then what are the lengths (in cm) of the other two sides of the triangle?

A. 9 and 21

B. 18 and 27

C. 9 and 27

D. 18 and 21

Answer: B

In similar triangles, the lengths of corresponding sides are proportional. Since the shortest side of the first triangle is $2\ \text{cm}$ and the shortest side of the second triangle is $9\ \text{cm}$, the scale factor from the first triangle to the second is $k = \frac{9}{2} = 4.5$. Multiplying the other two sides ($4\ \text{cm}$ and $6\ \text{cm}$) by $k = \frac{9}{2}$ gives:
$$4 \times \frac{9}{2} = 18\ \text{cm} \quad \text{and} \quad 6 \times \frac{9}{2} = 27\ \text{cm}$$

## Q51

If $\begin{bmatrix}x+y&2\\5&3\end{bmatrix}=\begin{bmatrix}7&2\\5&x-y\end{bmatrix}$, then what is the value of x?

A. -2

B. -5

C. 5

D. 2

Answer: C

Two matrices of the same size are equal if and only if their corresponding entries are equal. Equating the $(1, 1)$ and $(2, 2)$ entries gives the system:
$$\begin{cases} x + y = 7 \\ x - y = 3 \end{cases}$$
Adding the two equations eliminates $y$:
$$2x = 10 \implies x = 5$$

## Q52

Consider the following data: 13, 16, 19, 19, 19, 19, 24, 27. What is the mean deviation about the mode?

A. 4

B. 2.75

C. 3

D. 3.75

Answer: B

For the $n = 8$ observations $13, 16, 19, 19, 19, 19, 24, 27$, the most frequently occurring value (mode) is $M_0 = 19$ (appearing $4$ times).
Computing the absolute deviations $|x_i - 19|$:
$$|13-19| = 6,\ |16-19| = 3,\ |19-19| = 0,\ 0,\ 0,\ 0,\ |24-19| = 5,\ |27-19| = 8$$
The mean deviation about the mode is:
$$\text{MD}(M_0) = \frac{\sum |x_i - M_0|}{n} = \frac{6 + 3 + 0 + 0 + 0 + 0 + 5 + 8}{8} = \frac{22}{8} = 2.75$$

## Q53

Which of the following statement is true about types of data?

A. The age of students in a class is a quantitative data.

B. The height of students in a class is a qualitative data.

C. The weight of students in a class is a qualitative data.

D. The gender of students in a class is a quantitative data.

Answer: A

**Quantitative data** consists of numerical measurements or counts (such as age, height, and weight), whereas **qualitative (categorical) data** describes non-numerical attributes or categories (such as gender). Therefore, **the age of students in a class is quantitative data**.

## Q54

A company offers a discount of 25% on one of its product for promotion. What is a regular price of the product if it is purchased for Birr 99?

A. 110

B. 198

C. 132

D. 125

Answer: C

Let $P$ be the regular price of the product. After a $25\%$ discount, the sale price is $(100\% - 25\%)P = 0.75P = \frac{3}{4}P$. Setting this equal to $\text{Birr } 99$:
$$\frac{3}{4}P = 99 \implies P = \frac{4 \times 99}{3} = 4 \times 33 = \text{Birr } 132$$

## Q55

If one of the roots of the equation $2x^2-8x+k=0$ exceeds the other by 2, then what is the value of k?

A. 1

B. 6

C. 3

D. 2

Answer: B

Let the two roots of $2x^2 - 8x + k = 0$ be $r_1$ and $r_2 = r_1 + 2$. By Vieta's formulas:
- Sum of the roots:
  $$r_1 + (r_1 + 2) = -\frac{-8}{2} = 4 \implies 2r_1 + 2 = 4 \implies r_1 = 1 \implies r_2 = 3$$
- Product of the roots:
  $$r_1 r_2 = \frac{k}{2} \implies (1)(3) = \frac{k}{2} \implies k = 6$$

## Q56

What is the total surface area (in cm$^2$) of the cylinder whose radius is 2 cm and height is 7 cm?

A. $49\pi$

B. $28\pi$

C. $36\pi$

D. $98\pi$

Answer: C

For a right circular cylinder with radius $r = 2\ \text{cm}$ and height $h = 7\ \text{cm}$, the total surface area is:
$$A_T = 2\pi r^2 + 2\pi r h = 2\pi r(r + h) = 2\pi(2)(2 + 7) = 4\pi(9) = 36\pi\ \text{cm}^2$$

## Q57

Which of the following statement is true about the given infinite series?

A. $\sum_{n=1}^{\infty}(-1)^n2^n$ is convergent.

B. $\sum_{n=1}^{\infty}\left(\frac{4}{3}\right)^n$ is convergent.

C. $\sum_{n=1}^{\infty}2^n$ is divergent.

D. $\sum_{n=1}^{\infty}(-1)^n\left(\frac{2}{5}\right)^n$ is divergent.

Answer: C

An infinite geometric series $\sum_{n=1}^{\infty} r^n$ converges if and only if $|r| < 1$, and diverges if $|r| \geq 1$:
- In A, $r = -2$ with $|r| = 2 \geq 1$, so it diverges (A is false).
- In B, $r = \frac{4}{3}$ with $|r| = \frac{4}{3} \geq 1$, so it diverges (B is false).
- In C, $r = 2$ with $|r| = 2 \geq 1$, so **$\sum_{n=1}^{\infty} 2^n$ is divergent** (C is true).
- In D, $r = -\frac{2}{5}$ with $|r| = \frac{2}{5} < 1$, so it converges (D is false).

## Q58

Let (x, y) be a point on the terminal side of theta, which is different from the origin. Let r be the distance from (x, y) to the origin. Then which of the following defines cos theta?

A. $\frac{r}{y}$

B. $\frac{y}{r}$

C. $\frac{r}{x}$

D. $\frac{x}{r}$

Answer: D

For any angle $\theta$ in standard position with a point $P(x, y) \neq (0, 0)$ on its terminal side at distance $r = \sqrt{x^2 + y^2} > 0$ from the origin, the cosine of $\theta$ is defined as the ratio of the abscissa ($x$-coordinate) to the radius $r$:
$$\cos\theta = \frac{x}{r}$$

## Q59

Which one of the following is the solution set of $5^x=11.2$? [Use log 5 = 0.6990 and log 1.12 = 0.0485]

A. 1.12

B. 1.5

C. 1.2

D. 1.69

Answer: B

FIXED: changed equation in stem from "$5^x=112$" to "$5^x=11.2$"

Take the common (base-$10$) logarithm of both sides of $5^x = 11.2$:
$$x\log 5 = \log(11.2) = \log(1.12 \times 10) = \log 1.12 + \log 10 = 0.0485 + 1 = 1.0485$$
Dividing by $\log 5 = 0.6990$ yields:
$$x = \frac{1.0485}{0.6990} = 1.5$$

## Q60

A boy and girl are both standing on a sunny day. The boy's height is 1.6 m and casts a shadow of 2 m. If the girl's height casts a shadow of 1.8 m, then what is the height (in meter) of the girl?

A. 1.5

B. 1.54

C. 1.44

D. 1.68

Answer: C

At the same time on a sunny day, the sun's rays form similar right triangles for the boy and the girl, so the ratio of height to shadow length is equal for both:
$$\frac{h_{\text{girl}}}{1.8\ \text{m}} = \frac{1.6\ \text{m}}{2\ \text{m}} \implies h_{\text{girl}} = \frac{1.6 \times 1.8}{2} = 0.8 \times 1.8 = 1.44\ \text{m}$$
