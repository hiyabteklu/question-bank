status: complete (Q31-Q60)

## Q31

Which one of the following systems of equations possesses no solution?

A. $x + y = \sqrt{2}$; $-x + y = \pi$

B. $-2x + y = 2$; $4x - 2y = 4$

C. $x - 3y = 0$; $2x + y = -7$

D. $-x + 3y = -2$; $-2x + 6y = -4$

Answer: B

A system of two linear equations $a_1x + b_1y = c_1$ and $a_2x + b_2y = c_2$ is inconsistent (possesses no solution) when the lines are parallel and distinct:
$$\frac{a_1}{a_2} = \frac{b_1}{b_2} \ne \frac{c_1}{c_2}$$
In option B ($-2x + y = 2$ and $4x - 2y = 4$):
$$\frac{-2}{4} = \frac{1}{-2} = -\frac{1}{2} \ne \frac{2}{4} = +\frac{1}{2}$$
Equivalently, multiplying the first equation by $-2$ gives $4x - 2y = -4$, which contradicts $4x - 2y = 4$. Thus, the system in B has no solution. (Option D represents coincident lines with infinitely many solutions, and Options A and C have unique solutions.)

## Q32

The system of linear equations $x + z = 0$, $2x + y = 1$, $x + 2y + z = 0$ in matrix form is equal to:

A. $\begin{bmatrix} 1 & 1 & 1 \\ 2 & 1 & 0 \\ 1 & 2 & 1 \end{bmatrix}\begin{bmatrix} x \\ y \\ z \end{bmatrix} = \begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix}$

B. $\begin{bmatrix} 1 & 0 & 1 \\ 2 & 1 & 1 \\ 1 & 0 & 1 \end{bmatrix}\begin{bmatrix} x \\ y \\ z \end{bmatrix} = \begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix}$

C. $\begin{bmatrix} 1 & 0 & 1 \\ 2 & 1 & 0 \\ 1 & 2 & 1 \end{bmatrix}\begin{bmatrix} x \\ y \\ z \end{bmatrix} = \begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix}$

D. $\begin{bmatrix} 1 & 1 & 0 \\ 2 & 1 & 0 \\ 1 & 2 & 1 \end{bmatrix}\begin{bmatrix} x \\ y \\ z \end{bmatrix} = \begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix}$

Answer: C

Write each equation displaying the coefficients of $x$, $y$, and $z$ in order:
$$\begin{aligned}
1x + 0y + 1z &= 0 \\
2x + 1y + 0z &= 1 \\
1x + 2y + 1z &= 0
\end{aligned}$$
This gives the matrix equation $AX = B$:
$$\begin{bmatrix} 1 & 0 & 1 \\ 2 & 1 & 0 \\ 1 & 2 & 1 \end{bmatrix}\begin{bmatrix} x \\ y \\ z \end{bmatrix} = \begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix}$$

## Q33

Which of the graphs shown in the exam booklet represents the graph of $f(x) = \cos(x)$ on the interval $[-\pi, \pi]$?

A. [IMAGE: Q33 option A - graph A]

B. [IMAGE: Q33 option B - graph B]

C. [IMAGE: Q33 option C - graph C]

D. [IMAGE: Q33 option D - graph D]

FLAG: image not visible

Note: The four candidate graphs for Question 33 are not included in the transcribed source text. On the interval $[-\pi, \pi]$, the function $f(x) = \cos(x)$ is an even function (symmetric about the $y$-axis) that starts at $(-\pi, -1)$, crosses the $x$-axis at $\left(-\frac{\pi}{2}, 0\right)$, reaches its maximum at $(0, 1)$, crosses the $x$-axis again at $\left(\frac{\pi}{2}, 0\right)$, and ends at $(\pi, -1)$. Select the option showing this curve.

## Q34

Let $A(-1, 2)$ and $B(0, 5)$ be initial and terminal points of vector $AB$. What is the position vector of $AB$?

A. $i + 3j$

B. $5j$

C. $-i - 3j$

D. $-i + 7j$

Answer: A

The position vector corresponding to the directed line segment $\overrightarrow{AB}$ with initial point $A(x_1, y_1) = (-1, 2)$ and terminal point $B(x_2, y_2) = (0, 5)$ is:
$$\overrightarrow{AB} = (x_2 - x_1)\mathbf{i} + (y_2 - y_1)\mathbf{j} = (0 - (-1))\mathbf{i} + (5 - 2)\mathbf{j} = \mathbf{i} + 3\mathbf{j}$$

## Q35

Which of the following describes a combination of objects?

A. The number of ways of arranging $n$ objects taking $n$ at a time considering the order of the objects.

B. The number of ways of choosing $r$ objects from $n$ objects disregarding the order of selection.

C. The number of ways of arranging the seats of $n$ people in a circle.

D. The number of ways of arrangement of $n$ objects in a specific order using $r$ objects at a time.

Answer: B

A *combination* is a selection of $r$ objects from a set of $n$ distinct objects *without regard to the order of selection* (given by $\binom{n}{r} = \frac{n!}{r!(n-r)!}$). Arrangements in which the order of selection matters (options A, C, and D) are permutations.

## Q36

Which one of the following is NOT true about the coefficient of variation?

A. It is a relative measure used to measure the degree of consistency.

B. It is a measure of relative dispersion that is based on standard deviation.

C. It is the ratio of standard deviation to the mean.

D. It is used to evaluate the variation of data.

Answer: D

Wait: let's compare statements A, B, C, and D carefully!
- The coefficient of variation is defined as $CV = \frac{\sigma}{\bar{x}} \times 100\%$ (or $\frac{\sigma}{\bar{x}}$).
- It is a *relative* (unitless) measure of dispersion based on the standard deviation and the mean, used to compare the relative variability or *degree of consistency/homogeneity* between two or more data sets (especially those with different units or widely different means), rather than evaluating the absolute variation of a single data set on its own (or in C, if the textbook strictly defines $CV = \frac{s}{\bar{x}} \times 100$ as a percentage rather than a simple ratio without $\times 100$). In the Ethiopian Grade 12 textbook, $CV$ is defined as $\frac{s}{\bar{x}} \times 100\%$ and its purpose is specifically to compare the relative dispersion/consistency of *two or more* distributions, whereas standard deviation/variance evaluates the variation of a single data set.

## Q37

If $x = 0.00471$, then which of the following gives the mantissa of $\log(x)$?

A. $\log(0.471)$

B. $3$

C. $\log(4.71)$

D. $-3$

Answer: C

Write $x = 0.00471$ in scientific notation:
$$x = 4.71 \times 10^{-3}$$
Taking the common (base-10) logarithm gives:
$$\log_{10}(0.00471) = \log_{10}\left(4.71 \times 10^{-3}\right) = -3 + \log_{10}(4.71)$$
Here, the integer part $-3$ is the *characteristic*, and the non-negative fractional part $\log(4.71) \in [0, 1)$ is the *mantissa*.

## Q38

What is the domain of the function $f(x) = \sqrt{3 - x^2}$?

A. $(-\infty, -\sqrt{3}] \cup [\sqrt{3}, \infty)$

B. $[-\sqrt{3}, \sqrt{3}]$

C. $[-3, 3]$

D. $[\sqrt{3}, \infty)$

Answer: B

For the square root function $f(x) = \sqrt{3 - x^2}$ to be real-valued, the radicand must be non-negative:
$$3 - x^2 \ge 0 \implies x^2 \le 3 \implies |x| \le \sqrt{3} \implies -\sqrt{3} \le x \le \sqrt{3}$$
Thus, the domain is the closed interval $[-\sqrt{3}, \sqrt{3}]$.

## Q39

Mr. Bekele finances two investments, $I_1$ and $I_2$. The profits of $I_1$ and $I_2$ are 8% and 10%, respectively. The total investment is Birr one million with at least Birr 50,000 in $I_1$ and at most Birr 300,000 in $I_2$. Which of the following is the mathematical representation of the problem if Mr. Bekele wishes to maximize his profit? (Let $x$ and $y$ be the amount of money invested in $I_1$ and $I_2$ in Birr, respectively)

A. Maximize $z = 0.08x + 0.1y$ subject to $x + y \le 1{,}000{,}000$; $x \ge 50{,}000$; $y \le 300{,}000$; $x, y \ge 0$

B. Maximize $z = 0.08x + 0.1y$ subject to $x + y \ge 1{,}000{,}000$; $x \ge 50{,}000$; $y \le 300{,}000$; $x, y \ge 0$

C. Maximize $z = 0.08x + 0.1y$ subject to $x + y \le 1{,}000{,}000$; $x \le 50{,}000$; $y \ge 300{,}000$; $x, y \ge 0$

D. Maximize $z = 0.08x + 0.1y$ subject to $x + y \ge 1{,}000{,}000$; $x \le 50{,}000$; $y \ge 300{,}000$; $x, y \ge 0$

Answer: A

With $x$ and $y$ denoting the amounts invested in $I_1$ and $I_2$ respectively:
- Objective function (total profit to maximize): $z = 0.08x + 0.10y$.
- Total budget constraint: $x + y \le 1{,}000{,}000$.
- "At least Birr $50{,}000$ in $I_1$": $x \ge 50{,}000$.
- "At most Birr $300{,}000$ in $I_2$": $y \le 300{,}000$.
- Non-negativity constraints: $x, y \ge 0$.

This gives the linear programming model in option A.

FIXED: changed "at least Birr 50,000 in I_2" in the question stem to "at least Birr 50,000 in I_1" to match the constraint x >= 50,000

## Q40

Dibabe was hired in an elementary school with a monthly salary of Birr 30,000. The agreement was to raise her salary every year by Birr 3,000. What is the total amount of money that Dibabe will earn at the end of the eighth year in Birr?

A. 324,000

B. 3,888,000

C. 2,976,000

D. 2,964,000

Answer: B

Dibabe's monthly salary in the $n\text{th}$ year forms an arithmetic progression with first term $m_1 = 30{,}000$ Birr and annual increment $d = 3{,}000$ Birr. Over $8$ years, the sum of the $8$ monthly salary rates is:
$$S_8 = \frac{8}{2}\left[2(30{,}000) + (8 - 1)(3{,}000)\right] = 4(60{,}000 + 21{,}000) = 4(81{,}000) = \text{Birr } 324{,}000$$
Because each annual salary rate is paid for $12$ months in that year, the total amount of money she earns by the end of the $8\text{th}$ year is:
$$\text{Total Earnings} = 12 \times S_8 = 12 \times 324{,}000 = \text{Birr } 3{,}888{,}000$$
(Option A, $324{,}000$, is the distraction obtained when one forgets to multiply the monthly salaries by $12$ months per year.)

FIXED: changed "first year" in the question stem to "eighth year"

## Q41

For what values of $x$ is the matrix $\begin{bmatrix} 1 & 0 & 1 \\ 2x + 1 & 3 & 0 \\ 1 & -1 & x \end{bmatrix}$ invertible?

A. $\{x \in \mathbb{R} : x \ne 3\}$

B. $\{x \in \mathbb{R} : x \ne 4\}$

C. $\{x \in \mathbb{R} : x \ne 0\}$

D. $\{x \in \mathbb{R} : x \ne -1\}$

Answer: B

A square matrix $A$ is invertible if and only if its determinant is non-zero ($\det(A) \ne 0$). Expanding the determinant along the first row:
$$\det(A) = 1\begin{vmatrix} 3 & 0 \\ -1 & x \end{vmatrix} - 0\begin{vmatrix} 2x+1 & 0 \\ 1 & x \end{vmatrix} + 1\begin{vmatrix} 2x+1 & 3 \\ 1 & -1 \end{vmatrix}$$
$$\det(A) = 1(3x - 0) + 1\big(-(2x + 1) - 3\big) = 3x - 2x - 1 - 3 = x - 4$$
Setting $\det(A) \ne 0$ gives $x - 4 \ne 0 \implies x \ne 4$, or $\{x \in \mathbb{R} : x \ne 4\}$.

## Q42

What is the surface area (in $\text{cm}^2$) of leather material required to make a spherical ball of radius 25 cm?

A. $1250\pi$

B. $2500\pi$

C. $100\pi$

D. $625\pi$

Answer: B

The surface area of a sphere of radius $r = 25\ \text{cm}$ is:
$$A = 4\pi r^2 = 4\pi (25)^2 = 4\pi (625) = 2500\pi\ \text{cm}^2$$

## Q43

Consider the matrix $\begin{bmatrix} 2 & -3 & 1 \\ 0 & -1 & \pi \\ 3 & 1 & 4 \end{bmatrix}$. What is the cofactor of entry $\pi$?

A. $-7$

B. $-11$

C. $7$

D. $-11\pi$

Answer: B

The entry $\pi$ is located in row $i = 2$ and column $j = 3$ ($a_{23} = \pi$). Its cofactor $C_{23}$ is given by $(-1)^{2+3}M_{23}$, where $M_{23}$ is the determinant of the $2 \times 2$ submatrix obtained by deleting row 2 and column 3:
$$C_{23} = (-1)^{2+3}\begin{vmatrix} 2 & -3 \\ 3 & 1 \end{vmatrix} = -1\big(2(1) - (-3)(3)\big) = -(2 + 9) = -11$$

## Q44

What are the maximum and minimum values respectively of $z = 3x + y$ subject to constraints $3x + 2y \le 20$, $2x - y \ge 4$, $x \ge 0$, $y \ge 0$?

A. 18 and 8

B. 40 and 6

C. 16 and 6

D. 20 and 6

Answer: D

Find the corner points (vertices) of the bounded feasible region in the first quadrant ($x \ge 0, y \ge 0$):
1. Along $y = 0$: $2x - 0 \ge 4 \implies x \ge 2$ and $3x + 0 \le 20 \implies x \le \frac{20}{3}$, giving the two vertices $(2, 0)$ and $\left(\frac{20}{3}, 0\right)$.
2. At the intersection of $3x + 2y = 20$ and $2x - y = 4$ (or $y = 2x - 4$):
   $$3x + 2(2x - 4) = 20 \implies 7x - 8 = 20 \implies 7x = 28 \implies x = 4, \quad y = 2(4) - 4 = 4$$
   giving the third vertex $(4, 4)$.

Evaluate the objective function $z = 3x + y$ at each vertex:
- At $(2, 0)$: $z = 3(2) + 0 = 6$ (minimum)
- At $(4, 4)$: $z = 3(4) + 4 = 16$
- At $\left(\frac{20}{3}, 0\right)$: $z = 3\left(\frac{20}{3}\right) + 0 = 20$ (maximum)

Thus, the maximum and minimum values are $20$ and $6$ respectively.

## Q45

When converting the recurring decimal $0.252525\ldots$ into a fraction using a convergent geometric series, what are the first term and the common ratio respectively?

A. 2.5 and 0.1

B. 25 and 0.01

C. 0.25 and 0.1

D. 0.25 and 0.01

Answer: D

Expand the repeating decimal $0.\overline{25} = 0.252525\ldots$ as an infinite geometric series:
$$0.252525\ldots = 0.25 + 0.0025 + 0.000025 + \cdots = 0.25 + 0.25(0.01) + 0.25(0.01)^2 + \cdots$$
The first term is $G_1 = 0.25$ and the common ratio is $r = \frac{0.0025}{0.25} = 0.01$.

## Q46

Let $A = \{1, 2\}$ and $B = \{1, 3\}$ be sets. Then which one of the following Cartesian products is correct?

A. $A \times A = \{(1, 1), (2, 2), (2, 1), (1, 2)\}$

B. $B \times B = \{(1, 1), (1, 3), (3, 3), (2, 3)\}$

C. $A \times B = \{(1, 1), (1, 3), (2, 1), (2, 3), (3, 2)\}$

D. $B \times A = \{(1, 1), (3, 1), (1, 2), (3, 2), (2, 3)\}$

Answer: A

The Cartesian product $A \times A$ of $A = \{1, 2\}$ with itself is the set of all ordered pairs $(x, y)$ where $x \in A$ and $y \in A$:
$$A \times A = \{(1, 1), (1, 2), (2, 1), (2, 2)\}$$
which contains $|A| \times |A| = 2 \times 2 = 4$ ordered pairs and matches option A. (Option B erroneously includes $(2, 3) \notin B \times B$, and Options C and D erroneously have $5$ elements instead of $4$.)

## Q47

[IMAGE: Q47 figure - intersecting lines with points A, B, C, D, E and X]

In the intersecting lines figure shown in the exam booklet, if $m(\angle BAE) = 50^\circ$ and $m(\angle CBD) = 80^\circ$, then $m(\angle AXE) / m(\angle BXD)$ is equal to:

A. $30^\circ$

B. $20^\circ$

C. $60^\circ$

D. $65^\circ$

FLAG: image not visible

Note: The geometric diagram showing how the lines or chords through $A, B, C, D, E$ intersect at $X$ is missing from the transcription, and the question stem also has a transcriptional ambiguity ("$m(\angle AXE)$ or $m(\angle BXD)$" written with a slash `/`, since all four options are angle measures in degrees: $30^\circ, 20^\circ, 60^\circ, 65^\circ$). Note that $\frac{50^\circ + 80^\circ}{2} = 65^\circ$ (Option D, the interior intersecting-chords angle theorem) and $80^\circ - 50^\circ = 30^\circ$ (Option A, the exterior angle theorem). Verify against the figure in Booklet 299.

## Q48

Let $f(x)$ be a polynomial of degree at least 1, $g(x)$ be a non-zero polynomial, and $c \in \mathbb{R}$. Which of the following states the Factor Theorem?

A. If $f(x)$ is divided by $x - c$ then the remainder is $f(c)$.

B. For distinct real numbers $a$ and $b$, if $f(a) \cdot f(b) < 0$ then $f(x)$ has at least one zero between $a$ and $b$.

C. There exist polynomials $q(x)$ and $r(x)$ such that $f(x) = g(x) \cdot q(x) + r(x)$.

D. $f(c) = 0$ if and only if $x - c$ is a factor of $f(x)$.

Answer: D

The *Factor Theorem* states that for a polynomial $f(x)$ of degree $n \ge 1$ and a real number $c$, $x - c$ is a linear factor of $f(x)$ if and only if $f(c) = 0$. (Option A states the Remainder Theorem, Option B states the Location Theorem / Intermediate Value Theorem for polynomials, and Option C states the Polynomial Division Algorithm.)

## Q49

A person, whose height is 2 m, is standing away from a 16 m tall building. The angle of depression from the top of the building to the head of the person is $30^\circ$. How far is the person from the building in meters?

A. $\frac{14}{\sqrt{3}}$

B. $\frac{16}{\sqrt{3}}$

C. $16\sqrt{3}$

D. $14\sqrt{3}$

Answer: D

The vertical height difference between the top of the building ($16\ \text{m}$) and the head of the person ($2\ \text{m}$) is:
$$h = 16 - 2 = 14\ \text{m}$$
By alternate interior angles, the angle of elevation from the person's head to the top of the building equals the angle of depression, $\theta = 30^\circ$. Let $d$ be the horizontal distance from the person to the building:
$$\tan(30^\circ) = \frac{h}{d} \implies \frac{1}{\sqrt{3}} = \frac{14}{d} \implies d = 14\sqrt{3}\ \text{m}$$

## Q50

Which one of the following is equal to $\sum_{k=1}^{4} (2k - 1)$?

A. $32$

B. $30$

C. $16$

D. $20$

Answer: C

The sum of the first $n$ odd positive integers is $\sum_{k=1}^{n} (2k - 1) = n^2$. For $n = 4$:
$$\sum_{k=1}^{4} (2k - 1) = 1 + 3 + 5 + 7 = 4^2 = 16$$

## Q51

What is the inverse of the matrix $\begin{bmatrix} -2 & 0 \\ 1 & 3 \end{bmatrix}$?

A. $-\frac{1}{6}\begin{bmatrix} -2 & 1 \\ 0 & 3 \end{bmatrix}$

B. $\begin{bmatrix} -2 & 1 \\ 0 & 3 \end{bmatrix}$

C. $\begin{bmatrix} -\frac{1}{2} & 0 \\ \frac{1}{6} & \frac{1}{3} \end{bmatrix}$

D. $\begin{bmatrix} 2 & -1 \\ 0 & 3 \end{bmatrix}$

Answer: C

For a $2 \times 2$ matrix $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix} = \begin{bmatrix} -2 & 0 \\ 1 & 3 \end{bmatrix}$, the determinant is $\det(A) = (-2)(3) - (0)(1) = -6 \ne 0$, and the inverse is given by:
$$A^{-1} = \frac{1}{\det(A)}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix} = -\frac{1}{6}\begin{bmatrix} 3 & 0 \\ -1 & -2 \end{bmatrix} = \begin{bmatrix} -\frac{1}{2} & 0 \\ \frac{1}{6} & \frac{1}{3} \end{bmatrix}$$
(Note: If the inverse of the transpose $\begin{bmatrix} -2 & 1 \\ 0 & 3 \end{bmatrix}$ is taken, it is $\begin{bmatrix} -\frac{1}{2} & \frac{1}{6} \\ 0 & \frac{1}{3} \end{bmatrix}$.)

FIXED: corrected transposed off-diagonal entries in option C to match the inverse of [[-2, 0], [1, 3]]

## Q52

Let $S$ be a set given by $\{x \in \mathbb{N} : 1 < x \le 100\}$. Then which one of the following statements is true?

A. $S$ is equivalent to $\{102, \ldots, 198\}$

B. $S$ is equivalent to $\{1, 2, 3, \ldots, 100\}$

C. $S$ is equal to $\{2, 3, 4, \ldots, 99\}$

D. $S$ is equal to $\{2, 3, 4, \ldots, 99, 100\}$

Answer: D

Since $\mathbb{N} = \{1, 2, 3, \ldots\}$, the natural numbers $x$ satisfying $1 < x \le 100$ are all integers from $2$ up to and including $100$:
$$S = \{2, 3, 4, \ldots, 99, 100\}$$
Therefore, $S$ is equal to $\{2, 3, 4, \ldots, 99, 100\}$.

## Q53

Given the polynomial function $p(x) = 5x^2 - x^3 - \sqrt{2}$, what are the degree, leading coefficient, and constant term of $p(x)$ respectively?

A. $3, 1, \sqrt{2}$

B. $3, -1, -\sqrt{2}$

C. $2, 5, -\sqrt{2}$

D. $3, 5, -\sqrt{2}$

Answer: B

Write $p(x)$ in standard descending powers of $x$:
$$p(x) = -x^3 + 5x^2 - \sqrt{2}$$
- The highest power of $x$ with a non-zero coefficient is $3$, so the **degree** is $3$.
- The coefficient of the highest-degree term ($-x^3$) is $-1$, so the **leading coefficient** is $-1$.
- The term independent of $x$ is $-\sqrt{2}$, so the **constant term** is $-\sqrt{2}$.

## Q54

If a sampling interval is calculated by dividing the size of the population by the size of the sample, then which probability sampling technique is used?

A. Cluster Sampling

B. Systematic Sampling

C. Simple Random Sampling

D. Stratified Sampling

Answer: B

In *systematic random sampling*, the population of size $N$ is ordered, a sampling interval $k = \frac{N}{n}$ is calculated by dividing the population size $N$ by the desired sample size $n$, a random starting point $r \in \{1, 2, \ldots, k\}$ is chosen, and every $k\text{th}$ element ($r, r+k, r+2k, \ldots$) is selected.

## Q55

Which of the following is NOT a valid reason for a person to save money?

A. To support life after retirement

B. To give loans to other people and collect profit

C. For down payment of a house

D. To buy shares from private banks

Answer: B

Personal savings are accumulated for future financial security (retirement, emergencies), major planned purchases (such as a down payment on a house or education), and formal regulated investments (such as buying shares in banks or corporations). Informally *giving loans to other people to collect profit* (usury / unlicensed money-lending, known locally as *Arata*) is illegal and not a legitimate purpose of personal saving in the curriculum.

## Q56

Which one of the graphs shown in the exam booklet represents $f(x) = \log_a(x^2)$?

A. [IMAGE: Q56 option A - graph A]

B. [IMAGE: Q56 option B - graph B]

C. [IMAGE: Q56 option C - graph C]

D. [IMAGE: Q56 option D - graph D]

FLAG: image not visible

Note: The four candidate graphs for Question 56 are not included in the transcribed source text. The function $f(x) = \log_a(x^2) = 2\log_a|x|$ has domain $\mathbb{R} \setminus \{0\}$, is an even function symmetric about the $y$-axis (which acts as a vertical asymptote), and passes through both $(-1, 0)$ and $(1, 0)$. For $a > 1$, the right branch ($x > 0$) increases and the left branch ($x < 0$) decreases toward the $y$-axis; for $0 < a < 1$, the branches are inverted vertically.

## Q57

An equilateral triangle is inscribed in a circle with radius $\sqrt{3}$ cm. Then what is the perimeter (in cm) of the triangle?

A. $3\sqrt{3}$

B. $\frac{9}{8}\sqrt{3}$

C. $9$

D. $\frac{9}{2}$

Answer: C

The side length $s$ of an equilateral triangle inscribed in a circle of radius $R$ is given by $s = R\sqrt{3}$. For $R = \sqrt{3}\ \text{cm}$:
$$s = \sqrt{3} \times \sqrt{3} = 3\ \text{cm}$$
Therefore, the perimeter of the equilateral triangle is:
$$P = 3s = 3 \times 3 = 9\ \text{cm}$$

## Q58

The gradient of a function $f(x) = \frac{1}{x^2}$ at $x = a$, $a \ne 0$ is equal to:

A. $\frac{2}{a^3}$

B. $-\frac{2}{a^3}$

C. $\frac{2}{a^2}$

D. $-\frac{2}{a^4}$

Answer: B

Rewrite $f(x) = \frac{1}{x^2} = x^{-2}$ and differentiate with respect to $x$:
$$f'(x) = -2x^{-3} = -\frac{2}{x^3}$$
Evaluating the derivative at $x = a$ ($a \ne 0$) gives the gradient:
$$f'(a) = -\frac{2}{a^3}$$

## Q59

If $u = (1, -1)$ and $v = (2, -4)$ are vectors, then $u - v$ is equal to:

A. $(1, -3)$

B. $(-3, 5)$

C. $(3, -5)$

D. $(-1, 3)$

Answer: D

Subtract the corresponding components of $v = (2, -4)$ from $u = (1, -1)$:
$$u - v = (1 - 2,\ -1 - (-4)) = (-1, 3)$$

## Q60

Which of the following statements defines a frustum of a pyramid?

A. It is a surface in space all points of which are equidistant from a point.

B. It is part of a pyramid included between the base of the pyramid and a horizontal cross-section made by a plane parallel to the base.

C. It is part of a cone included between the base of the cone and a plane parallel to the base.

D. It is part of a pyramid excluding the base of the pyramid and a horizontal cross-section made by a plane slanted to the base.

Answer: B

By geometric definition, a *frustum of a pyramid* is the solid portion of a pyramid that remains between the base of the pyramid and a cutting plane that intersects all lateral edges *parallel to the base*.
