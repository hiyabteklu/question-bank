status: complete (Q31-Q60)

## Q31

Which statement is true about the graphs of the exponential functions $f(x) = a^x$ and $g(x) = \left(\frac{1}{a}\right)^x$ where $a > 1$?

A. They are reflections of each other across the x-axis.

B. They are reflections of each other across the y-axis.

C. They never intersect each other.

D. Both functions are monotonically increasing.

Answer: B

Using exponent laws, rewrite $g(x)$ in terms of $f(x)$:

$$g(x) = \left(\frac{1}{a}\right)^x = (a^{-1})^x = a^{-x} = f(-x)$$

Replacing $x$ with $-x$ in a function maps every point $(x, y)$ on the graph of $f$ to $(-x, y)$ on the graph of $g$. Therefore, the graphs of $f(x) = a^x$ and $g(x) = (1/a)^x$ are symmetric reflections of each other across the $y$-axis (and they intersect at $(0, 1)$, with $f$ increasing and $g$ decreasing for $a > 1$).

## Q32

Which of the following statements is NOT true about the mean of a given data set?

A. It is highly affected by extreme values (outliers).

B. The sum of the deviations of the items from the mean is always zero.

C. It must always be one of the actual data values present in the set.

D. It uses every value in the data set for its calculation.

Answer: C

The arithmetic mean $\bar{x} = \frac{1}{n}\sum_{i=1}^n x_i$ incorporates every value in the data set, satisfies the algebraic identity $\sum_{i=1}^n (x_i - \bar{x}) = 0$, and is sensitive to extreme outliers. However, the mean does not need to equal any observation actually present in the data set (for example, the data set $\{1, 3\}$ has mean $2$, which is not in the set).

## Q33

Which one of the following numbers is an irrational number?

A. $3.14159$

B. $\sqrt{16}$

C. $\frac{22}{7}$

D. $\pi$

Answer: D

A real number is rational if it can be expressed as a ratio of two integers $\frac{p}{q}$ ($q \neq 0$), which corresponds to a terminating or repeating decimal expansion; otherwise, it is irrational. Looking at the choices: $3.14159 = \frac{314159}{100000}$ is a terminating decimal, $\sqrt{16} = 4 = \frac{4}{1}$ is an integer, and $\frac{22}{7}$ is an explicit fraction of integers. Only $\pi = 3.14159265\ldots$ has a non-terminating, non-repeating decimal expansion and is an irrational number.

## Q34

What is the area of the parallelogram spanned by the vectors $u = i - 2j + k$ and $v = 2i + 2j - k$?

A. $\sqrt{14}$

B. $3\sqrt{5}$

C. $9$

D. $\sqrt{35}$

Answer: B

The area of a parallelogram spanned by two three-dimensional vectors $\mathbf{u}$ and $\mathbf{v}$ equals the magnitude of their cross product, $\|\mathbf{u} \times \mathbf{v}\|$. First compute the cross product $\mathbf{u} \times \mathbf{v}$:

$$\mathbf{u} \times \mathbf{v} = \begin{vmatrix} \mathbf{i} & \mathbf{j} & \mathbf{k} \\ 1 & -2 & 1 \\ 2 & 2 & -1 \end{vmatrix} = \bigl((-2)(-1) - (1)(2)\bigr)\mathbf{i} - \bigl((1)(-1) - (1)(2)\bigr)\mathbf{j} + \bigl((1)(2) - (-2)(2)\bigr)\mathbf{k}$$

$$\mathbf{u} \times \mathbf{v} = (2 - 2)\mathbf{i} - (-1 - 2)\mathbf{j} + (2 + 4)\mathbf{k} = 0\mathbf{i} + 3\mathbf{j} + 6\mathbf{k}$$

Now take the magnitude of $\mathbf{u} \times \mathbf{v}$:

$$\text{Area} = \|\mathbf{u} \times \mathbf{v}\| = \sqrt{0^2 + 3^2 + 6^2} = \sqrt{9 + 36} = \sqrt{45} = 3\sqrt{5}$$

## Q35

What is the fundamental period of the function $f(x) = \sin(x)$?

A. $\frac{\pi}{2}$

B. $\pi$

C. $2\pi$

D. $4\pi$

Answer: C

The fundamental period of a periodic function $f(x)$ is the smallest positive real number $T$ such that $f(x + T) = f(x)$ for all $x$ in the domain. Because the sine wave repeats one complete cycle every full revolution around the unit circle, the fundamental period of $f(x) = \sin(x)$ is $2\pi$.

## Q36

What is the simplified form of the expression $\left(\sqrt{45} + \frac{1}{\sqrt{5}}\right)\left(\sqrt{5} - \sqrt{20}\right)$?

$$\left(\sqrt{45} + \frac{1}{\sqrt{5}}\right)\left(\sqrt{5} - \sqrt{20}\right)?$$

A. $16$

B. $-16$

C. $8$

D. $-8$

Answer: B

Simplify each factor in terms of $\sqrt{5}$:
- In the first factor, $\sqrt{45} = \sqrt{9 \times 5} = 3\sqrt{5}$ and $\frac{1}{\sqrt{5}} = \frac{\sqrt{5}}{5}$, so:
  $$\sqrt{45} + \frac{1}{\sqrt{5}} = 3\sqrt{5} + \frac{1}{5}\sqrt{5} = \frac{16}{5}\sqrt{5}$$
- In the second factor, $\sqrt{20} = \sqrt{4 \times 5} = 2\sqrt{5}$, so:
  $$\sqrt{5} - \sqrt{20} = \sqrt{5} - 2\sqrt{5} = -\sqrt{5}$$

Multiply the two simplified expressions:

$$\left(\frac{16}{5}\sqrt{5}\right)\left(-\sqrt{5}\right) = -\frac{16}{5}(\sqrt{5})^2 = -\frac{16}{5} \times 5 = -16$$

## Q37

In statistical sampling, if a population is divided into homogeneous groups and a random sample is drawn from each group, this method is known as:

A. Simple random sampling

B. Cluster sampling

C. Stratified sampling

D. Systematic sampling

Answer: C

In stratified random sampling, a heterogeneous population is first partitioned into non-overlapping, internally homogeneous subgroups called strata (based on a shared characteristic such as age group, grade level, or income bracket), and a simple random sample is then selected independently from every stratum. (In cluster sampling, by contrast, the population is divided into heterogeneous clusters and entire clusters are randomly selected.)

## Q38

A mathematics exam contains 10 multiple-choice questions and 3 short-answer questions. According to the multiplication principle, how many ways can a student select exactly one multiple-choice question and exactly one short-answer question to solve first?

A. $13$

B. $30$

C. $10^3$

D. $\binom{13}{2}$

Answer: B

By the fundamental counting (multiplication) principle, if a first choice can be made in $m$ ways and a second independent choice can be made in $n$ ways, then the pair of choices can be made in $m \times n$ ways. Here there are $m = 10$ ways to choose one multiple-choice question and $n = 3$ ways to choose one short-answer question, giving:

$$10 \times 3 = 30\ \text{ways}$$

## Q39

A translation vector maps the origin $(0, 0)$ to the point $(-2, 4)$. Under this same translation, what is the image of the point $(3, 1)$?

A. $(5, -3)$

B. $(1, 5)$

C. $(-6, 4)$

D. $(-5, 3)$

Answer: B

A translation in the coordinate plane shifts every point $(x, y)$ by a constant translation vector $(h, k)$ according to $T(x, y) = (x + h, y + k)$. Because the origin $(0, 0)$ is mapped to $(-2, 4)$, the translation vector is $(h, k) = (-2, 4)$. Applying this translation to the point $(3, 1)$ gives:

$$T(3, 1) = (3 + (-2),\ 1 + 4) = (1, 5)$$

## Q40

If the initial point of a vector is $A(2, -1, 4)$ and the terminal point is $B(4, 3, 2)$, what is the position vector $AB$?

A. $(-2, -4, 2)$

B. $(6, 2, 6)$

C. $(2, 4, -2)$

D. $(8, -3, 8)$

Answer: C

The component (position) vector representing the directed segment $\overrightarrow{AB}$ from initial point $A(x_1, y_1, z_1)$ to terminal point $B(x_2, y_2, z_2)$ is obtained by subtracting the coordinates of the initial point from those of the terminal point:

$$\overrightarrow{AB} = B - A = (4 - 2,\ 3 - (-1),\ 2 - 4) = (2, 4, -2)$$

## Q41

Let vector $u$ have an initial point at $(1, 2)$ and a terminal point at $(-3, 6)$. What are the components of the vector $\left(-\frac{1}{2}\right)u$?

A. $(2, -2)$

B. $(-2, 2)$

C. $(4, -4)$

D. $(1, -1)$

Answer: A

First, find the components of vector $\mathbf{u}$ by subtracting its initial point $(1, 2)$ from its terminal point $(-3, 6)$:

$$\mathbf{u} = (-3 - 1,\ 6 - 2) = (-4, 4)$$

Next, multiply each component of $\mathbf{u}$ by the scalar $-\frac{1}{2}$:

$$\left(-\frac{1}{2}\right)\mathbf{u} = \left(-\frac{1}{2}(-4),\ -\frac{1}{2}(4)\right) = (2, -2)$$

## Q42

Consider the rational function $f(x) = \frac{x^2 - 4}{x - 2}$. The domain of $f$ is the set of all real numbers EXCEPT:

A. $-2$

B. $2$

C. $0$

D. The domain is all real numbers.

Answer: B

The domain of a rational function must be determined before any algebraic cancellation of common factors. In $f(x) = \frac{x^2 - 4}{x - 2}$, the denominator $x - 2$ equals zero when $x = 2$, leaving the division undefined at $x = 2$ (a removable discontinuity or hole in the graph). Therefore, the domain is all real numbers except $2$.

## Q43

Which of the following properties of matrices and scalar multiplication $r$ is TRUE for any two matrices $A$ and $B$ of the same dimension?

A. $r(AB) = (rA)(rB)$

B. $r(A + B) = rA + rB$

C. $(A + B)^T = A^T - B^T$

D. $\det(A + B) = \det(A) + \det(B)$

Answer: B

Scalar multiplication distributes over matrix addition for any two matrices $A$ and $B$ of the same dimensions:

$$r(A + B) = rA + rB$$

By contrast, for matrix multiplication $r(AB) = (rA)B = A(rB)$ whereas $(rA)(rB) = r^2(AB)$; for transposition $(A + B)^T = A^T + B^T$; and determinants do not distribute over matrix addition.

## Q44

If $A$ is a $3 \times 3$ square matrix, which of the following is always true about its transpose $A^T$?

A. $\det(A^T) = -\det(A)$

B. $\det(A^T) = \frac{1}{\det(A)}$

C. $\det(A^T) = \det(A)$

D. $A^T = A^{-1}$

Answer: C

Interchanging the rows and columns of any square matrix leaves its determinant unchanged, because cofactor expansion along any row of $A$ is identical to cofactor expansion along the corresponding column of $A^T$. Therefore, $\det(A^T) = \det(A)$ holds for every square matrix $A$.

## Q45

Let $A$ be a $3 \times 3$ invertible matrix with determinant $|A| = 4$. What is the determinant of $2(A^{-1})$?

A. $\frac{1}{2}$

B. $2$

C. $8$

D. $\frac{1}{4}$

Answer: B

For any $n \times n$ square matrix $M$ and scalar $k$, multiplying every entry of $M$ by $k$ multiplies all $n$ rows by $k$, so $\det(kM) = k^n \det(M)$. Furthermore, the determinant of an inverse matrix satisfies $\det(A^{-1}) = \frac{1}{\det(A)}$.

Here $A$ is a $3 \times 3$ matrix ($n = 3$) with $\det(A) = 4$ and scalar $k = 2$:

$$\det(2A^{-1}) = 2^3 \det(A^{-1}) = \frac{8}{\det(A)} = \frac{8}{4} = 2$$

## Q46

What is the solution set for the radical equation $\sqrt{x^2 + 3x} = 2$?

$$\sqrt{x^2 + 3x} = 2?$$

A. $\{1, -4\}$

B. $\{1, 4\}$

C. $\{-1, 4\}$

D. $\{-1, -4\}$

Answer: A

Square both sides of the equation $\sqrt{x^2 + 3x} = 2$:

$$x^2 + 3x = 2^2 = 4 \implies x^2 + 3x - 4 = 0$$

Factor the quadratic equation:

$$(x + 4)(x - 1) = 0 \implies x = 1 \text{ or } x = -4$$

Check both values in the original radical equation:
- For $x = 1$: $\sqrt{1^2 + 3(1)} = \sqrt{4} = 2$.
- For $x = -4$: $\sqrt{(-4)^2 + 3(-4)} = \sqrt{16 - 12} = \sqrt{4} = 2$.

Both roots are valid, so the solution set is $\{1, -4\}$.

## Q47

Using logarithm rules, which expression is equivalent to $\log_3(9x^2)$?

A. $2 \cdot \log_3(9x)$

B. $2 + 2 \cdot \log_3(x)$

C. $9 \cdot \log_3(x^2)$

D. $3 + 2 \cdot \log_3(x)$

Answer: B

Assuming $x > 0$, apply the product rule $\log_b(MN) = \log_b(M) + \log_b(N)$ followed by the power rule $\log_b(x^k) = k\log_b(x)$:

$$\log_3(9x^2) = \log_3(9) + \log_3(x^2) = \log_3(3^2) + 2\log_3(x) = 2 + 2\log_3(x)$$

FIXED: Option A was printed as $2 \cdot \log_3(3x)$, which also simplifies to $\log_3((3x)^2) = \log_3(9x^2)$ for $x > 0$, making two options correct. Option A was changed to $2 \cdot \log_3(9x)$ so that Option B is the unique correct choice.

## Q48

Given the exponential functions $f(x) = 2^x$ and $g(x) = 0.5^x$, which statement describes their monotonicity?

A. Both functions are increasing.

B. Both functions are decreasing.

C. $f(x)$ is decreasing and $g(x)$ is increasing.

D. $f(x)$ is increasing and $g(x)$ is decreasing.

Answer: D

An exponential function $h(x) = b^x$ ($b > 0, b \neq 1$) is strictly increasing on $\mathbb{R}$ when its base satisfies $b > 1$, and strictly decreasing on $\mathbb{R}$ when its base satisfies $0 < b < 1$. Because $f(x) = 2^x$ has base $2 > 1$ and $g(x) = 0.5^x$ has base $0.5 \in (0, 1)$, $f(x)$ is increasing and $g(x)$ is decreasing.

## Q49

In an arithmetic progression, the first term is 11 and the common difference is $-13$. What is the sum of the first 7 terms?

A. $-28$

B. $-196$

C. $-67$

D. $196$

Answer: B

The sum $S_n$ of the first $n$ terms of an arithmetic progression with first term $a_1$ and common difference $d$ is given by:

$$S_n = \frac{n}{2}\bigl(2a_1 + (n - 1)d\bigr)$$

Substituting $n = 7$, $a_1 = 11$, and $d = -13$:

$$S_7 = \frac{7}{2}\bigl(2(11) + (7 - 1)(-13)\bigr) = \frac{7}{2}(22 - 78) = \frac{7}{2}(-56) = 7 \times (-28) = -196$$

## Q50

In a geometric sequence, the first term is $g_1 = 2$ and the fifth term is $g_5 = 8$ (assume the common ratio is positive). What is the value of the 13th term ($g_{13}$)?

A. $32$

B. $64$

C. $128$

D. $256$

Answer: C

In a geometric sequence with first term $g_1$ and common ratio $r$, the $n$-th term is $g_n = g_1 r^{n-1}$. Using $g_1 = 2$ and $g_5 = 8$:

$$g_5 = g_1 r^4 \implies 8 = 2r^4 \implies r^4 = 4$$

Now express the 13th term $g_{13} = g_1 r^{12}$ in terms of $r^4$:

$$g_{13} = g_1 (r^4)^3 = 2 \times 4^3 = 2 \times 64 = 128$$

## Q51

The infinite repeating decimal $0.373737\ldots$ can be expressed as which rational fraction in lowest terms?

A. $\frac{37}{100}$

B. $\frac{37}{99}$

C. $\frac{37}{90}$

D. $\frac{1}{3}$

Answer: B

Let $x = 0.373737\ldots$. Because the repeating block has $2$ digits, multiply both sides by $10^2 = 100$:

$$100x = 37.373737\ldots$$

Subtract the original equation $x = 0.373737\ldots$ from $100x$:

$$100x - x = 37 \implies 99x = 37 \implies x = \frac{37}{99}$$

Since $37$ is prime and does not divide $99$, $\frac{37}{99}$ is in lowest terms.

## Q52

According to the properties of integration, which of the following is equivalent to $\int (3f(x) - g(x))\,dx$?

A. $3\int f(x)\,dx \cdot \int g(x)\,dx$

B. $\int 3f(x)\,dx - \int g(x)\,dx$

C. $3\left(\int f(x)\,dx - \int g(x)\,dx\right)$

D. $\int f(x)\,dx - 3\int g(x)\,dx$

Answer: B

By the difference rule (linearity) of indefinite integrals, the integral of the difference of two functions equals the difference of their integrals:

$$\int \bigl(3f(x) - g(x)\bigr)\,dx = \int 3f(x)\,dx - \int g(x)\,dx$$

## Q53

Three vertices of a parallelogram $ABCD$ are $A(0, 0)$, $B(5, 0)$, and $C(7, 4)$. If $AD$ is parallel to $BC$, what are the coordinates of vertex $D$?

A. $(2, 4)$

B. $(-2, 4)$

C. $(12, 4)$

D. $(2, -4)$

Answer: A

In a parallelogram $ABCD$ labeled in cyclic order around the perimeter, opposite sides are parallel and equal in length, so the directed vectors $\overrightarrow{AD}$ and $\overrightarrow{BC}$ are equal:

$$\overrightarrow{AD} = \overrightarrow{BC} \implies D - A = C - B$$

Substitute $A = (0, 0)$, $B = (5, 0)$, and $C = (7, 4)$:

$$D = A + (C - B) = (0, 0) + (7 - 5,\ 4 - 0) = (2, 4)$$

## Q54

If $\alpha$ and $\beta$ are complementary angles ($\alpha + \beta = 90^\circ$), which of the following trigonometric relations is always true?

A. $\sin(\alpha) = \sin(\beta)$

B. $\tan(\alpha) = \tan(\beta)$

C. $\sin(\alpha) = \cos(\beta)$

D. $\sec(\alpha) = \cos(\beta)$

Answer: C

By the cofunction identity for complementary angles ($\alpha + \beta = 90^\circ$, so $\alpha = 90^\circ - \beta$), the sine of an acute angle equals the cosine of its complement:

$$\sin(\alpha) = \sin(90^\circ - \beta) = \cos(\beta)$$

## Q55

In descriptive statistics, the third decile ($D_3$) corresponds to which percentile?

A. 3rd percentile

B. 30th percentile

C. 33rd percentile

D. 70th percentile

Answer: B

Deciles divide an ordered data distribution into $10$ equal parts (each representing $10\%$ of the observations), whereas percentiles divide the distribution into $100$ equal parts (each representing $1\%$). Consequently, the $k$-th decile $D_k$ equals the $(10k)$-th percentile $P_{10k}$, so the third decile $D_3$ corresponds to the $30$th percentile ($P_{30}$).

## Q56

Which one of the following statements defines a matrix?

A. A matrix is a rectangular array of numbers.

B. A matrix is a vertical array of letters.

C. A matrix is a horizontal array of letters.

D. A matrix is a circular array of numbers.

Answer: A

In linear algebra, a matrix is defined as a rectangular array of numbers (or expressions) arranged in horizontal rows and vertical columns and enclosed in brackets or parentheses.

## Q57

Which one of the following is the decomposition of the rational expression $\frac{3x^2 + 5x - 1}{(x + 2)(x + 1)^2}$ as a sum of partial fractions?

A. $\frac{2}{x + 2} + \frac{3}{x + 1} + \frac{1}{(x + 1)^2}$

B. $\frac{3}{x + 2} - \frac{3}{(x + 1)^2}$

C. $\frac{1}{x + 2} + \frac{2}{x + 1} - \frac{3}{(x + 1)^2}$

D. $\frac{5}{x + 2} + \frac{4}{(x + 1)^2}$

Answer: C

Because the denominator has a distinct linear factor $(x + 2)$ and a repeated linear factor $(x + 1)^2$, the partial fraction decomposition takes the form:

$$\frac{3x^2 + 5x - 1}{(x + 2)(x + 1)^2} = \frac{A}{x + 2} + \frac{B}{x + 1} + \frac{C}{(x + 1)^2}$$

Multiply both sides by the common denominator $(x + 2)(x + 1)^2$:

$$3x^2 + 5x - 1 = A(x + 1)^2 + B(x + 2)(x + 1) + C(x + 2)$$

Find $A, B,$ and $C$ by substituting convenient values of $x$ and comparing coefficients:
- Substitute $x = -2$:
  $$3(-2)^2 + 5(-2) - 1 = A(-2 + 1)^2 \implies 12 - 10 - 1 = A \implies A = 1$$
- Substitute $x = -1$:
  $$3(-1)^2 + 5(-1) - 1 = C(-1 + 2) \implies 3 - 5 - 1 = C \implies C = -3$$
- Equate the coefficients of $x^2$ on both sides:
  $$3 = A + B \implies 3 = 1 + B \implies B = 2$$

Substituting $A = 1$, $B = 2$, and $C = -3$ yields:

$$\frac{1}{x + 2} + \frac{2}{x + 1} - \frac{3}{(x + 1)^2}$$

## Q58

A farmer having a total capital of Birr 400,000 bought oxen and sheep. An ox costs Birr 60,000 and a sheep Birr 5,000. He sold each ox at Birr 65,000 and each sheep at Birr 6,000. Which one of the following is a representation of the problem in order to maximize his profit, assuming uniform prices where $x$ is the number of oxen and $y$ is the number of sheep?

A. $Z(x, y) = 6000x + 5000y$ subject to $x + y \le 35$, $12x + y \le 80$, $x \ge 0$, $y \ge 0$

B. $Z(x, y) = 60000x + 5000y$ subject to $x + y \le 35$, $12x + y \le 80$, $x \ge 0$, $y \ge 0$

C. $Z(x, y) = 5000x + 1000y$ subject to $x + y \le 35$, $12x + y \le 800$, $x \ge 0$, $y \ge 0$

D. $Z(x, y) = 5000x + 1000y$ subject to $x + y \le 35$, $12x + y \le 80$, $x \ge 0$, $y \ge 0$

Answer: D

First, find the profit earned on each animal by subtracting its purchase cost from its selling price:
- Profit per ox: $65{,}000 - 60{,}000 = 5{,}000\ \text{Birr}$
- Profit per sheep: $6{,}000 - 5{,}000 = 1{,}000\ \text{Birr}$

So the total profit objective function to maximize is:

$$Z(x, y) = 5000x + 1000y$$

Next, formulate the capital constraint: buying $x$ oxen at $60{,}000\ \text{Birr}$ each and $y$ sheep at $5{,}000\ \text{Birr}$ each cannot exceed the total capital of $400{,}000\ \text{Birr}$:

$$60{,}000x + 5{,}000y \le 400{,}000$$

Dividing every term of this inequality by $5{,}000$ simplifies the budget constraint to:

$$12x + y \le 80$$

Together with the capacity constraint $x + y \le 35$ and non-negativity constraints $x \ge 0,\ y \ge 0$, this matches Option D.

## Q59

Which one of the following statements is true about the given numbers and points on the number line?

A. There is a one-to-one correspondence between the set of natural numbers and points on the number line.

B. There is a one-to-one correspondence between the set of rational numbers and points on the number line.

C. There is a one-to-one correspondence between the set of irrational numbers and points on the number line.

D. There is a one-to-one correspondence between the set of real numbers and points on the number line.

Answer: D

By the completeness property of the real number system (the Cantor-Dedekind axiom), every real number corresponds to a unique point on the directed number line, and every point on the number line corresponds to a unique real number. Rational numbers alone leave infinitely many gaps corresponding to irrational numbers (such as $\sqrt{2}$ and $\pi$), and irrational numbers alone omit all rational coordinates; only the union of both—the set of all real numbers $\mathbb{R}$—is in one-to-one correspondence with the points of the number line.

## Q60

A spherical ball has diameter 30 cm. What is its surface area (in $\text{cm}^2$)?

A. $3600\pi$

B. $1000\pi$

C. $900\pi$

D. $600\pi$

Answer: C

A sphere of diameter $d = 30\ \text{cm}$ has radius $r = \frac{d}{2} = 15\ \text{cm}$. The surface area $S$ of a sphere of radius $r$ is:

$$S = 4\pi r^2 = 4\pi (15\ \text{cm})^2 = 4\pi (225\ \text{cm}^2) = 900\pi\ \text{cm}^2$$
