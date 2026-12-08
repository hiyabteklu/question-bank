status: complete (Q34-Q65)

## Q34

The following table shows the age distribution of Grade 12 students in one section of a certain school.

| Age (in years) | 17–19 | 20–22 | 23–25 | 26–28 |
| --- | ---: | ---: | ---: | ---: |
| Frequency ($f$) | 10 | 11 | 6 | 3 |

Which one of the following is the mean age in years?

A. 20.2

B. 22.2

C. 23.2

D. 21.2

Answer: D

To calculate the mean $\bar{x}$ of grouped data, we represent each class interval by its class mark (midpoint) $x_i = \frac{\text{lower limit} + \text{upper limit}}{2}$, multiply each midpoint by its class frequency $f_i$, and divide the sum of those products by the total frequency $N = \sum f_i$:

$$\bar{x} = \frac{\sum f_i x_i}{\sum f_i}$$

First find the midpoint $x_i$ of each of the four age classes:

For $17\text{--}19$: $x_1 = \frac{17 + 19}{2} = 18$, with $f_1 = 10$

For $20\text{--}22$: $x_2 = \frac{20 + 22}{2} = 21$, with $f_2 = 11$

For $23\text{--}25$: $x_3 = \frac{23 + 25}{2} = 24$, with $f_3 = 6$

For $26\text{--}28$: $x_4 = \frac{26 + 28}{2} = 27$, with $f_4 = 3$

Now compute the total number of students $N = 10 + 11 + 6 + 3 = 30$ and the weighted sum $\sum f_i x_i$:

$$\bar{x} = \frac{10(18) + 11(21) + 6(24) + 3(27)}{30} = \frac{180 + 231 + 144 + 81}{30} = \frac{636}{30} = 21.2\text{ years}$$

## Q35

Let p, q and r be propositions. If the truth value of the proposition $\left[(p\Rightarrow q)\land r\right]\Rightarrow q$ is False. Then the converse of which proposition has truth value True?

A. $p\Rightarrow\neg q$

B. $p\Rightarrow r$

C. $r\Rightarrow q$

D. $q\Rightarrow\neg p$

Answer: C

Work backward from the truth rule for an implication $A \Rightarrow B$: a conditional statement is False in only one situation—when the hypothesis $A$ is True and the conclusion $B$ is False.

Since $\bigl[(p \Rightarrow q) \land r\bigr] \Rightarrow q$ is False, its conclusion $q$ must be False ($q \equiv F$) and its hypothesis $(p \Rightarrow q) \land r$ must be True.

Next, a conjunction $X \land Y$ is True only when both $X$ and $Y$ are True. So both $r$ and $p \Rightarrow q$ must be True ($r \equiv T$). Finally, because $q$ is already known to be False, the implication $p \Rightarrow F$ can be True only when $p$ is False ($p \equiv F$). Thus we have deduced all three truth values:

$$p \equiv F, \qquad q \equiv F, \qquad r \equiv T$$

Be careful with the wording of the question: it asks for the choice whose *converse* is True! The converse of a conditional $U \Rightarrow V$ is $V \Rightarrow U$ (swapping hypothesis and conclusion):

Converse of A ($p \Rightarrow \neg q$) is $\neg q \Rightarrow p$, which has truth value $T \Rightarrow F \equiv F$.

Converse of B ($p \Rightarrow r$) is $r \Rightarrow p$, which has truth value $T \Rightarrow F \equiv F$.

Converse of C ($r \Rightarrow q$) is $q \Rightarrow r$, which has truth value $F \Rightarrow T \equiv T$.

Converse of D ($q \Rightarrow \neg p$) is $\neg p \Rightarrow q$, which has truth value $T \Rightarrow F \equiv F$.

Only option C has a converse that evaluates to True.

## Q36

Which one of the following is the converse of the conditional statement “If life in Ethiopia was simpler, then people in Ethiopia would not go to other nations.”

A. If life in Ethiopia was simpler, then people in Ethiopia would go to other nations.

B. If life in Ethiopia was not simpler, then people in Ethiopia would go to other nations.

C. If people of Ethiopia would go to other nations, then life in the Ethiopia was not simpler.

D. If people of Ethiopia would not go to other nations, then life in Ethiopia was simpler.

Answer: D

Let $p$ be the hypothesis ("life in Ethiopia was simpler") and $q$ be the conclusion ("people in Ethiopia would not go to other nations"), so the original sentence is "If $p$, then $q$" ($p \Rightarrow q$).

Do not confuse the three related conditional forms:

The converse swaps the two clauses without negating either one: "If $q$, then $p$" ($q \Rightarrow p$).

The inverse negates both clauses in their original order: "If $\neg p$, then $\neg q$" ($\neg p \Rightarrow \neg q$, which is option B).

The contrapositive both swaps and negates the two clauses: "If $\neg q$, then $\neg p$" ($\neg q \Rightarrow \neg p$, which is option C).

Simply swapping $p$ and $q$ to form the converse $q \Rightarrow p$ gives: "If people of Ethiopia would not go to other nations, then life in Ethiopia was simpler," which is option D.

## Q37

Which one of the following is true about addition of complex numbers?

A. $(a+bi)+(b+bi)i=(a+b)+(a+b)i$

B. $(x+yi)+x i^5-y i^{10}=(x+y)+(x+y)i$

C. $(3+12i)+(-7-\sqrt{169})i=-4+i$

D. $(5i+9i)i^2=14i$

Answer: B

Powers of the imaginary unit $i$ repeat in a cycle of length $4$: $i^1 = i$, $i^2 = -1$, $i^3 = -i$ and $i^4 = 1$. To simplify any higher power $i^n$, divide the exponent $n$ by $4$ and keep only the remainder:

$$i^5 = i^{4(1) + 1} = i^1 = i, \qquad i^{10} = i^{4(2) + 2} = i^2 = -1$$

Now substitute $i^5 = i$ and $i^{10} = -1$ into the left-hand side of option B and group the real parts and imaginary parts together:

$$(x + yi) + x i^5 - y i^{10} = x + yi + xi - y(-1)$$

$$= (x + y) + (x + y)i$$

which matches the right-hand side of B identically.

Checking the others shows their sign errors: in A, $(b+bi)i = bi + bi^2 = -b + bi$, so the sum is $(a-b) + 2bi$; in C, $\sqrt{169} = 13$, so $(-7 - 13)i = -20i$ and the sum is $3 - 8i$; and in D, $(14i)i^2 = -14i$.

## Q38

Which one of the following is true about product of two complex numbers?

A. $(x+yi)(x-yi)=(x^2-y^2)+(2xy)i$

B. $(\sqrt5-2i)(-\sqrt7+3i)=(6-\sqrt{35})+(3\sqrt5+2\sqrt7)i$

C. $(\sqrt3-i)(4+i\sqrt3)=-9-4i$

D. $(a-bi)(-a-bi)=a^2+b^2$

Answer: B

To multiply two complex numbers, expand the product using the distributive property (FOIL) and replace $i^2$ with $-1$. Let us expand the product in option B:

$$\left(\sqrt{5} - 2i\right)\left(-\sqrt{7} + 3i\right) = \sqrt{5}\left(-\sqrt{7}\right) + \sqrt{5}(3i) - 2i\left(-\sqrt{7}\right) - 2i(3i)$$

$$= -\sqrt{35} + 3\sqrt{5}\,i + 2\sqrt{7}\,i - 6i^2$$

Since $i^2 = -1$, the last term $-6i^2$ becomes $-6(-1) = +6$. Grouping the real terms and factoring $i$ out of the imaginary terms gives:

$$(6 - \sqrt{35}) + \left(3\sqrt{5} + 2\sqrt{7}\right)i$$

which is the exact expression in B. (Notice that in A, a complex number times its conjugate is $(x+yi)(x-yi) = x^2 + y^2$, whereas in D, $(a-bi)(-a-bi) = -(a^2 - b^2) + 2abi$.)

## Q39

Which one of the following is true about the system of linear equations $\left\{\begin{matrix}3x+y-z=1\\2x-y+2z=2\\-x+y+z=-1\end{matrix}\right.$ ?

A. $x=\frac{\begin{vmatrix}3&1&1\\2&-1&2\\-1&1&-1\end{vmatrix}}{\begin{vmatrix}3&1&-2\\2&-1&2\\-1&1&1\end{vmatrix}}$

B. $z=\frac{\begin{vmatrix}1&1&3\\2&-1&2\\-1&1&-1\end{vmatrix}}{\begin{vmatrix}3&1&-2\\2&-1&2\\-1&1&1\end{vmatrix}}$

C. $y=\frac{\begin{vmatrix}3&1&-1\\2&-1&2\\-1&1&1\end{vmatrix}}{\begin{vmatrix}3&1&-2\\2&-1&2\\-1&1&1\end{vmatrix}}$

D. $x=\frac{\begin{vmatrix}1&1&-1\\2&-1&2\\-1&1&1\end{vmatrix}}{\begin{vmatrix}3&1&-1\\2&-1&2\\-1&1&1\end{vmatrix}}$

Answer: D

Cramer's Rule expresses each unknown in a linear system $A\mathbf{x} = \mathbf{b}$ (when $|A| \neq 0$) as a ratio of two determinants:

$$x = \frac{|A_x|}{|A|}, \qquad y = \frac{|A_y|}{|A|}, \qquad z = \frac{|A_z|}{|A|}$$

The denominator in every case is the determinant $|A|$ of the coefficient matrix, read straight from the left-hand sides of the three equations:

$$|A| = \begin{vmatrix} 3 & 1 & -1 \\ 2 & -1 & 2 \\ -1 & 1 & 1 \end{vmatrix}$$

Notice that choices A, B and C all printed $-2$ instead of $-1$ in the top-right corner of the denominator determinant!

For the variable $x$ (the first unknown), the numerator determinant $|A_x|$ is obtained by replacing the *first column* of $|A|$ with the column of right-hand constants $\begin{pmatrix}1 \\ 2 \\ -1\end{pmatrix}$ while keeping the second and third columns untouched:

$$|A_x| = \begin{vmatrix} 1 & 1 & -1 \\ 2 & -1 & 2 \\ -1 & 1 & 1 \end{vmatrix}$$

Dividing $|A_x|$ by $|A|$ gives the exact ratio shown in option D.

## Q40

A man deposited Birr 5000 in a bank with annual interest rate of 14% compounded semi-annually. What is the total interest earned at the end of the second year approximately?

A. Birr 6554

B. Birr 1554

C. Birr 5554

D. Birr 1654

Answer: B

When principal $P$ is invested at a nominal annual rate $r$ compounded $m$ times per year for $t$ years, the interest rate per compounding period is $i = \frac{r}{m}$, the total number of compounding periods is $n = mt$, and the accumulated amount $A$ at the end of $t$ years is:

$$A = P(1 + i)^n = P\left(1 + \frac{r}{m}\right)^{mt}$$

Here $P = 5000\text{ Birr}$, $r = 14\% = 0.14$, compounding is semi-annual ($m = 2$ times per year), and $t = 2\text{ years}$. That gives a semi-annual interest rate of $i = \frac{0.14}{2} = 0.07$ ($7\%$ per half-year) over $n = 2 \times 2 = 4$ half-year periods:

$$A = 5000(1.07)^4 = 5000(1.31079601) \approx 6553.98 \approx 6554\text{ Birr}$$

Watch out for the trap in option A ($6554\text{ Birr}$)! That figure is the total balance (principal plus interest), whereas the question asks specifically for the *total interest earned* ($I = A - P$):

$$I = A - P \approx 6554 - 5000 = 1554\text{ Birr}$$

## Q41

On the coordinate plane a graph is given as shown below.

[IMAGE: Q41 p9]

Which one of the following system of linear inequalities has the above shaded region as its solution?

A. $\left\{\begin{matrix}-x-y\leq-3\\x+4y\geq2\end{matrix}\right.$

B. $\left\{\begin{matrix}x+y\leq3\\x+4y\geq2\end{matrix}\right.$

C. $\left\{\begin{matrix}-x-y\geq-3\\x+4y\leq2\end{matrix}\right.$

D. $\left\{\begin{matrix}x+y\geq-3\\x+4y\geq2\end{matrix}\right.$

FLAG: image missing

Note: The coordinate-plane figure showing the two boundary lines and which region between them is shaded is missing from the transcribed source. In the original paper, the two lines have intercepts at $(3,0)$ and $(0,3)$ (giving $x+y=3$) and at $(2,0)$ and $(0,\frac{1}{2})$ (giving $x+4y=2$), with the region shaded above both lines ($x+y\geq3$, written as $-x-y\leq-3$, and $x+4y\geq2$, matching A), but because the shaded figure is absent the question is left flagged.

## Q42

Which one of the following statements is true?

A. $1+3+5+7+\cdots=\sum_{k=1}^{\infty}(2k+1)$, where $k\in\mathbb N$

B. $(x_1+x_2+\cdots+x_n)+(y_1+y_2+\cdots+y_n)=\sum_{j=1}^{2n}(x_j+y_j)$, where $n\in\mathbb N$

C. $2y_1+2y_2+\cdots+2y_k=\sum_{i=1}^{2k}y_i$, where $k\in\mathbb N$

D. $1+16+81+256+\cdots=\sum_{n=0}^{\infty}(1+n)^4$

Answer: D

To check whether a sigma ($\sum$) expression matches an expanded series, plug in the starting value of the index and the next few integer values to see if it generates the exact terms on the left:

In option D, the index $n$ starts at $n = 0$ in the formula $(1 + n)^4$:

For $n = 0$: $(1 + 0)^4 = 1^4 = 1$

For $n = 1$: $(1 + 1)^4 = 2^4 = 16$

For $n = 2$: $(1 + 2)^4 = 3^4 = 81$

For $n = 3$: $(1 + 3)^4 = 4^4 = 256$

This produces $1 + 16 + 81 + 256 + \cdots$, so D is true.

Why are A, B and C wrong? In A, starting $2k + 1$ at $k = 1$ gives $2(1) + 1 = 3$ as the first term, missing the initial $1$ (it would need $2k - 1$ for $k \geq 1$). In B and C, the upper limits of summation were wrongly doubled to $2n$ and $2k$ instead of keeping $n$ and factoring out the constant $2$: $(x_1+\cdots+x_n)+(y_1+\cdots+y_n) = \sum_{j=1}^n (x_j+y_j)$ and $2y_1+\cdots+2y_k = 2\sum_{i=1}^k y_i$.

## Q43

Which one of the following is the minimum value of the objective function $Z=2x-5y$, subjected to the constraints: $\left\{\begin{matrix}3x+2y\leq6\\2x+5y\leq10\\x\geq0\\y\geq0\end{matrix}\right.$ ?

A. $-\frac{150}{11}$

B. 4

C. $-10$

D. 0

Answer: C

By the Fundamental Theorem of Linear Programming, a linear objective function $Z = 2x - 5y$ on a bounded convex polygonal feasible region attains its maximum and minimum values at the corner points (vertices) of the feasible region.

Let us find the corner points in the first quadrant ($x \geq 0, y \geq 0$) bounded by $3x + 2y \leq 6$ and $2x + 5y \leq 10$:

On the $x$-axis ($y = 0$), the two inequalities require $3x \leq 6 \implies x \leq 2$ and $2x \leq 10 \implies x \leq 5$, so the $x$-intercept corner of the feasible region is $(2, 0)$.

On the $y$-axis ($x = 0$), the two inequalities require $2y \leq 6 \implies y \leq 3$ and $5y \leq 10 \implies y \leq 2$, so the $y$-intercept corner of the feasible region is $(0, 2)$.

The two boundary lines $3x + 2y = 6$ and $2x + 5y = 10$ intersect where $11x = 5(6) - 2(10) = 10 \implies x = \frac{10}{11}$ and $y = \frac{18}{11}$.

Now evaluate $Z = 2x - 5y$ at each of the four corner points $(0, 0)$, $(2, 0)$, $(0, 2)$ and $\left(\frac{10}{11}, \frac{18}{11}\right)$:

At $(0, 0)$: $Z = 2(0) - 5(0) = 0$

At $(2, 0)$: $Z = 2(2) - 5(0) = 4$

At $(0, 2)$: $Z = 2(0) - 5(2) = -10$

At $\left(\frac{10}{11}, \frac{18}{11}\right)$: $Z = 2\left(\frac{10}{11}\right) - 5\left(\frac{18}{11}\right) = \frac{20 - 90}{11} = -\frac{70}{11} \approx -6.36$

Comparing $0, 4, -10$ and $-\frac{70}{11}$, the smallest (minimum) value is $-10$ at $(0, 2)$. (Option A, $-\frac{150}{11}$, is a trap from arithmetic error at the intersection point, and testing $(0, 3)$ would fail the second constraint $2(0) + 5(3) = 15 \not\leq 10$.)

## Q44

Which one of the following geometric series is convergent?

A. $\sum_{n=1}^{\infty}(-3)^n$

B. $\sum_{n=1}^{\infty}\left(\frac12\right)^n$

C. $\sum_{n=1}^{\infty}\left(\frac1{10}\right)^{-n}$

D. $\sum_{n=1}^{\infty}(\sqrt3)^n$

Answer: B

An infinite geometric series $\sum_{n=1}^\infty a r^{n-1}$ (or $\sum_{n=1}^\infty r^n$) converges to a finite sum if and only if the absolute value of its common ratio $r$ is strictly less than $1$:

$$|r| < 1 \iff -1 < r < 1$$

Let us check the common ratio $r$ in each of the four series:

In A, $r = -3$, so $|r| = 3 > 1$ (divergent).

In B, $r = \frac{1}{2}$, so $|r| = \frac{1}{2} < 1$ (convergent, with sum $\frac{1/2}{1 - 1/2} = 1$).

In C, beware of the negative exponent $-n$: $\left(\frac{1}{10}\right)^{-n} = \left[\left(\frac{1}{10}\right)^{-1}\right]^n = 10^n$, so the actual common ratio is $r = 10 > 1$ (divergent).

In D, $r = \sqrt{3} \approx 1.732 > 1$ (divergent).

## Q45

A woman wants to buy a new car that costs Birr 1,100,000. She paid Birr 870,000 and agreed with the seller to pay Birr 10,000 per month to cover the remaining amount at 0% interest rate. How many months will it take the woman to pay all the remaining money?

A. Twenty Three months.

B. Seventeen months.

C. Thirteen months.

D. Seven months.

Answer: A

First find the unpaid balance remaining after her initial down payment of $870{,}000\text{ Birr}$:

$$\text{Remaining balance} = 1{,}100{,}000 - 870{,}000 = 230{,}000\text{ Birr}$$

Because the interest rate is $0\%$, no extra interest accrues on the balance. Dividing the remaining balance of $230{,}000\text{ Birr}$ by the fixed monthly installment of $10{,}000\text{ Birr}$ gives the number of months needed to pay off the car:

$$\text{Number of months} = \frac{230{,}000}{10{,}000} = 23\text{ months}$$

## Q46

If f, g, and h are functions defined by $f(x)=\sqrt{1-x^2}$, $g(x)=\frac{x}{x-1}$ and $h(x)=\sin x$ respectively, which one of the following is true?

A. The function $f+g$ is continuous on $[-1,1]$.

B. The function $h-g$ is continuous on $[-1,1]$.

C. The function $3g$ is continuous on the interval where g is continuous.

D. The function $hg$ is continuous on the interval $(-\infty,1]$.

Answer: C

By the algebra of continuous functions, if a function $g$ is continuous on a set or interval $I$ and $c$ is any real constant, then the constant multiple $c g$ is also continuous on that exact same set $I$. Therefore, $3g$ is continuous on every interval where $g$ is continuous, making C true without any exception.

Why do A, B and D all fail? Look at the denominator of $g(x) = \frac{x}{x - 1}$: at $x = 1$, the denominator is $1 - 1 = 0$, so $g(x)$ is undefined and has a vertical asymptote (discontinuity) at $x = 1$. Every one of the intervals given in A, B and D—namely $[-1, 1]$ and $(-\infty, 1]$—includes the point $x = 1$ (written with a closed square bracket at $1$), where $f + g$, $h - g$ and $hg$ are all undefined and discontinuous.

## Q47

Which one of the following limit values is correct for the limit of the given function?

A. $\lim_{x\to2}\frac{x^3-8}{2-x}=12$

B. $\lim_{x\to1}\frac{1-x^2}{x-1}=-2$

C. $\lim_{x\to10}2^x=100$

D. $\lim_{x\to\sqrt5}\frac{x^2-5}{x^4-25}=\frac15$

Answer: B

Let us evaluate each limit carefully, paying attention to signs and factoring:

In option B, substituting $x = 1$ gives the indeterminate form $\frac{0}{0}$. Factor the numerator $1 - x^2$ as a difference of squares $(1 - x)(1 + x) = -(x - 1)(1 + x)$ and cancel $x - 1$ (since $x \neq 1$ as $x \to 1$):

$$\lim_{x \to 1} \frac{1 - x^2}{x - 1} = \lim_{x \to 1} \frac{-(x - 1)(1 + x)}{x - 1} = \lim_{x \to 1} -(1 + x) = -(1 + 1) = -2$$

That confirms B is right.

Now see where the other three go wrong:

In A, $x^3 - 8 = (x - 2)(x^2 + 2x + 4)$ while the denominator is $2 - x = -(x - 2)$, so canceling leaves $-(x^2 + 2x + 4) \to -(4 + 4 + 4) = -12$, not $+12$.

In C, $\lim_{x \to 10} 2^x = 2^{10} = 1024$, not $10^2 = 100$.

In D, $x^4 - 25 = (x^2 - 5)(x^2 + 5)$, so canceling $x^2 - 5$ leaves $\lim_{x \to \sqrt{5}} \frac{1}{x^2 + 5} = \frac{1}{5 + 5} = \frac{1}{10}$, not $\frac{1}{5}$.

## Q48

If f, g, h and m are functions defined by $f(x)=\frac{x+7}{x^2+9x+14}$, $g(x)=\frac{\cos x}{\sqrt{x}}$, $h(x)=\sqrt{\frac{5x-1}{x-3}}$, and $m(x)=\frac{\sin x\cos x}{x}$, which one of the following is the correct result?

A. $\lim_{x\to0}m(x)=0$.

B. $\lim_{x\to-7}f(x)=-\frac15$.

C. $\lim_{x\to3^+}h(x)=\sqrt{15}$.

D. $\lim_{x\to0^+}g(x)=1$.

Answer: B

Examine the limit of $f(x) = \frac{x + 7}{x^2 + 9x + 14}$ as $x \to -7$ in option B. Direct substitution gives $\frac{0}{49 - 63 + 14} = \frac{0}{0}$, so we factor the quadratic denominator $x^2 + 9x + 14 = (x + 7)(x + 2)$ and cancel the common factor $x + 7$ for $x \neq -7$:

$$\lim_{x \to -7} \frac{x + 7}{(x + 7)(x + 2)} = \lim_{x \to -7} \frac{1}{x + 2} = \frac{1}{-7 + 2} = -\frac{1}{5}$$

Thus B is correct.

Comparing the remaining choices shows why they fail:

In A, using the standard limit $\lim_{x \to 0} \frac{\sin x}{x} = 1$, we get $\lim_{x \to 0} \left(\frac{\sin x}{x} \cdot \cos x\right) = 1 \cdot \cos 0 = 1 \cdot 1 = 1 \neq 0$.

In C, as $x \to 3^+$, the numerator $5x - 1 \to 14$ while the denominator $x - 3 \to 0^+$, so $\sqrt{\frac{5x-1}{x-3}} \to +\infty$.

In D, as $x \to 0^+$, $\cos x \to 1$ while $\sqrt{x} \to 0^+$, so $\frac{\cos x}{\sqrt{x}} \to +\infty$.

## Q49

Which one of the following is the correct definition of continuity of a function on the given interval?

A. If a function h is continuous on the open interval $(a,b)$, then $\lim_{x\to k}h(x)=h(k),\ \forall k\in[a,b]$.

B. If a function g is continuous on the interval $(a,b]$, then g is continuous on $(a,b)$ and continuous from the right of b.

C. If a function m is continuous on the interval $[a,\infty)$, then m is continuous on $(a,\infty)$ and continuous from the right of a.

D. If a function f is continuous on the interval $(a,b]$, then f is continuous for every point c in the interval $[a,b]$.

Answer: C

For a function to be continuous on an interval, it must be continuous (have a two-sided limit equal to the function value) at every interior point of the interval, and at any included endpoint of the interval it must be one-sided continuous from the side that lies *inside* the interval:

At an included left endpoint $a$ (as in $[a, \infty)$ or $[a, b]$), numbers in the interval lie to the right of $a$, so continuity at $a$ means continuity *from the right* ($\lim_{x \to a^+} m(x) = m(a)$).

At an included right endpoint $b$ (as in $(a, b]$ or $[a, b]$), numbers in the interval lie to the left of $b$, so continuity at $b$ means continuity *from the left* ($\lim_{x \to b^-} g(x) = g(b)$).

Option C applies this definition accurately to $[a, \infty)$: $m$ is continuous at every interior point in $(a, \infty)$ and continuous from the right at the left endpoint $a$. Option B gets the side backwards at the right endpoint $b$ (saying "from the right of $b$" instead of "from the left of $b$"), and options A and D wrongly require continuity at excluded endpoints where the function need not even be defined.

## Q50

Which one of the following is NOT true about the derivative of a function?

A. The derivative of a function at a point is equal to the area of the region enclosed by the graph of the function and the coordinate axes.

B. The derivative of a function f at a point $x_0$ is the instantaneous rate of change of f(x) at $(x_0,f(x_0))$.

C. The derivative of a function g at a point t is equal to the limit of the ratio of the difference of functional values of g at x and at t to x minus t, as x approaches t.

D. The derivative of a function f at a point x is the slope of a line tangent to the graph of the function at the point $(x,f(x))$.

Answer: A

The two main branches of calculus—differentiation and integration—solve two different geometric and physical problems:

The derivative of a function at a point is defined by the limit of the difference quotient:

$$g'(t) = \lim_{x \to t} \frac{g(x) - g(t)}{x - t}$$

(which is stated in words in C), measures the instantaneous rate of change of the function at that point (stated in B), and geometrically gives the slope of the line tangent to the graph at that point (stated in D).

Finding the *area* of a region bounded by the graph of a function and the coordinate axes is the geometric meaning of a definite integral, not a derivative. Therefore, statement A is NOT true.

## Q51

The following table is the distance traveled by a car in the given times.

| Distance (in km) | 30 | 50 | 60 | 80 |
| --- | ---: | ---: | ---: | ---: |
| Time (in hours) | 1 | 2 | 3 | 4 |

Which of the following time intervals has the maximum average rate of change of the distance with respect to time?

A. t = 1 hour and t = 2 hours

B. t = 2 hours and t = 3 hours

C. t = 3 hour and t = 4 hours

D. t = 4 hours and t = 5 hours

FLAG: data missing

Note: The average rate of change of distance $s(t)$ over an interval $[t_1, t_2]$ is $\frac{s(t_2) - s(t_1)}{t_2 - t_1}$. From the printed table, the average rate of change on $[1,2]$ is $\frac{50-30}{2-1}=20\text{ km/h}$, on $[2,3]$ is $\frac{60-50}{3-2}=10\text{ km/h}$, and on $[3,4]$ is $\frac{80-60}{4-3}=20\text{ km/h}$ (a tie between A and C), while the column for $t = 5\text{ hours}$ referenced in option D is missing from the printed table.

## Q52

If f and g are functions defined by $f(x)=x^7-10x^5+x^3$ and $g(x)=e^{-2x}$ respectively, then which one of the following is true?

A. $f^{(n)}(x)=0,\ \forall n\geq6$.

B. $g^{(n)}(x)=(-1)^n2^ne^{-2x},\ \forall n\in\mathbb N$.

C. $\left(\frac12f\right)^{(n)}(x)=0,\ \forall n\geq6$.

D. $(-g)^{(n)}(x)=(-1)^n2^{n+1}e^{-2x},\ \forall n\in\mathbb N$.

Answer: B

Let us check how repeated differentiation works on both functions:

First, $f(x) = x^7 - 10x^5 + x^3$ is a polynomial of degree $7$. When you differentiate $x^7$ repeatedly, its $7\text{th}$ derivative is $7! = 5040 \neq 0$, and only for $n \geq 8$ do the $n$-th derivatives of $f(x)$ (and of $\frac{1}{2}f(x)$) become zero. At $n = 6$ and $n = 7$, $f^{(6)}(x) = 5040x \neq 0$ and $f^{(7)}(x) = 5040 \neq 0$, which makes both A and C false.

Second, for the exponential function $g(x) = e^{-2x}$, the chain rule brings down a factor of $-2$ each time we differentiate:

$$g^{(1)}(x) = -2e^{-2x}$$

$$g^{(2)}(x) = (-2)^2 e^{-2x}$$

$$g^{(n)}(x) = (-2)^n e^{-2x} = (-1)^n 2^n e^{-2x} \quad \forall n \in \mathbb{N}$$

That matches option B. (In option D, $(-g)^{(n)}(x) = -g^{(n)}(x) = (-1)^{n+1} 2^n e^{-2x}$, where the extra $+1$ belongs on the exponent of $-1$, not on the exponent of $2$.)

## Q53

If a rectangular region of length x and width y has an area of $64\ \text{m}^2$, what are the values of x and y such that its perimeter is minimum?

A. $x=16$ and $y=4$

B. $x=8$ and $y=8$

C. $x=64$ and $y=1$

D. $x=32$ and $y=2$

Answer: B

We want to minimize the perimeter $P = 2x + 2y$ of a rectangle whose area is fixed at $xy = 64$ (with $x > 0, y > 0$). Express $y$ in terms of $x$ using the area constraint, $y = \frac{64}{x}$, and substitute into the perimeter function:

$$P(x) = 2x + \frac{128}{x}, \qquad x > 0$$

Differentiate $P(x)$ with respect to $x$ and set $P'(x) = 0$ to find the critical point:

$$P'(x) = 2 - \frac{128}{x^2} = 0 \implies x^2 = 64 \implies x = 8\text{ m}$$

Since the second derivative $P''(x) = \frac{256}{x^3} > 0$ for all $x > 0$, $x = 8\text{ m}$ gives the absolute minimum perimeter, and the corresponding width is $y = \frac{64}{8} = 8\text{ m}$. This illustrates a classic geometric principle: among all rectangles with a given fixed area, the square always has the smallest perimeter.

## Q54

Which one of the following is true about the zeros of a function?

A. The zero of a function f is the functional value of the function at zero.

B. If h is a function defined by $h(x)=\frac{x^3-27}{x-3}$, then 3 is the zero of h.

C. The functions g and h given by $g(x)=\sqrt{1-x^2}+1-x^2$ and $h(x)=\frac1{\sqrt{1-x^2}}$ have identical zeros.

D. The zeros of a given function f and cf for $c\neq0$ are identical, if it exist(s).

Answer: D

A zero (or root) of a function $f$ is an input value $r$ in the domain of $f$ for which the output is zero: $f(r) = 0$.

If $c \neq 0$ is any nonzero constant, then $(cf)(x) = c \cdot f(x) = 0$ if and only if $f(x) = 0$ (because a product of two numbers is zero only when at least one factor is zero, and $c \neq 0$). Scaling a graph vertically by a nonzero constant $c$ stretches or reflects the graph without ever moving where it crosses the $x$-axis, so $f$ and $cf$ have the exact same zeros.

Notice the misconceptions in the other options:

Option A describes the $y$-intercept $f(0)$, not a zero of $f$.

In option B, $x = 3$ makes the denominator $x - 3$ equal to zero, so $3$ is not even in the domain of $h$ (and simplifying $h(x) = x^2 + 3x + 9$ for $x \neq 3$ shows $h$ has no real zeros at all).

In option C, $g(x) = 0$ at $x = \pm 1$, whereas $h(x) = \frac{1}{\sqrt{1-x^2}}$ has numerator $1 \neq 0$ and is undefined at $x = \pm 1$, so $h$ has no zeros.

## Q55

Which one of the following is true about the derivative of the given functions?

A. $\frac{d}{dx}(x\sin x)=\cos x-x\sin x$.

B. $\frac{d}{dx}\left(\frac{x-\ln x}{x^4}\right)=\frac{-4x^2+x-1+4x\ln x}{x^6},\ x\neq0$.

C. If $f(x)=\frac{\cos x}{1+\sin x}$, then $\left.\frac{d}{dx}f(x)\right|_{x=\pi}=0$.

D. If $h(x)=\sqrt[3]{x}\,e^x$, then $\left.\frac{d}{dx}h(x)\right|_{x=27}=\frac{82}{27}e^{27}$.

Answer: D

Apply the product rule $(uv)' = u'v + uv'$ to $h(x) = \sqrt[3]{x}\,e^x = x^{1/3}e^x$ in option D:

$$h'(x) = \frac{d}{dx}\left(x^{1/3}\right)e^x + x^{1/3}\frac{d}{dx}\left(e^x\right) = \frac{1}{3}x^{-2/3}e^x + x^{1/3}e^x$$

Factor out $e^x$ and rewrite $x^{-2/3} = \frac{1}{(\sqrt[3]{x})^2}$:

$$h'(x) = \left(\frac{1}{3(\sqrt[3]{x})^2} + \sqrt[3]{x}\right)e^x$$

Now evaluate at $x = 27$, using $\sqrt[3]{27} = 3$:

$$h'(27) = \left(\frac{1}{3(3)^2} + 3\right)e^{27} = \left(\frac{1}{27} + 3\right)e^{27} = \frac{1 + 81}{27}e^{27} = \frac{82}{27}e^{27}$$

which confirms D is true.

Checking the other choices briefly: in A, $\frac{d}{dx}(x\sin x) = \sin x + x\cos x$; in B, simplifying to $x^{-3} - x^{-4}\ln x$ gives derivative $\frac{-3x - 1 + 4\ln x}{x^5} = \frac{-3x^2 - x + 4x\ln x}{x^6}$; and in C, $f'(\pi) = \frac{-1}{1 + \sin \pi} = -1 \neq 0$.

## Q56

Which one of the following is an equation of the line tangent to the graph of the function $f(x)=x^3-3x^2+x+1$ at $(1,0)$ ?

A. $y=2x+2$

B. $y=-2x-2$

C. $y=-2x+2$

D. $y=2x-2$

Answer: C

To write the equation of the tangent line to $y = f(x)$ at the given point $(x_0, y_0) = (1, 0)$, we need the slope of the tangent line, which is the derivative $m = f'(1)$.

Differentiate $f(x) = x^3 - 3x^2 + x + 1$ term by term using the power rule:

$$f'(x) = 3x^2 - 6x + 1$$

Evaluate $f'(x)$ at $x = 1$:

$$m = f'(1) = 3(1)^2 - 6(1) + 1 = 3 - 6 + 1 = -2$$

Now substitute the point $(1, 0)$ and slope $m = -2$ into the point-slope line equation $y - y_0 = m(x - x_0)$:

$$y - 0 = -2(x - 1) \implies y = -2x + 2$$

## Q57

A man purchased a house from a Real estate for Birr 3,550,000 and made a down payment of 20% of the purchase price. The Real estate from which he purchased the house charges an annual interest rate of 8% on his 15 years mortgage. Then what is the monthly mortgage payment?

You may use: $\frac{0.005}{1-(1.005)^{-180}}=0.002963$ ; $\frac{0.005}{1-(1.005)^{-90}}=0.001808$ ; $\frac{0.006}{1-(1.006)^{-180}}=0.003656$ ; $\frac{0.006}{1-(1.006)^{-90}}=0.002498$

A. Birr 8,414.92

B. Birr 5,134.72

C. Birr 10,383.04

D. Birr 7,094.32

Answer: C

Walk through the mortgage payment formula step by step:

First, find the mortgage loan amount $P$ (the unpaid balance after the $20\%$ down payment). Paying $20\%$ down leaves $100\% - 20\% = 80\%$ of the purchase price to be financed:

$$P = 0.80 \times 3{,}550{,}000 = 2{,}840{,}000\text{ Birr}$$

Second, match the monthly interest rate $i$ and the total number of monthly payments $n$ to the four helper values supplied in the problem:

With $12$ monthly payments per year over $t = 15\text{ years}$, the total number of monthly payments is:

$$n = 12 \times 15 = 180\text{ months}$$

With an annual rate of $r = 8\% = 0.08$, the monthly rate is $i = \frac{0.08}{12} = 0.00666\ldots$, which the problem truncated to three decimal places as $i = 0.006$.

Selecting the supplied factor with $i = 0.006$ and $n = 180$ gives $\frac{0.006}{1 - (1.006)^{-180}} = 0.003656$, and multiplying the loan principal $P$ by that factor gives the monthly payment $R$:

$$R = P \cdot \left(\frac{i}{1 - (1 + i)^{-n}}\right) = 2{,}840{,}000 \times 0.003656 = 10{,}383.04\text{ Birr}$$

(Note that the four helper values printed in the exam paper match each of the four choices when multiplied by $2{,}840{,}000$, so picking the entry with $i = 0.006$ and $n = 180$ leads straight to C.)

## Q58

Which one of the following is true about integration and differentiation?

A. Integral of a function is an anti-derivative of its derivative.

B. The process of finding $f(x)$ from $\int f(x)\,dx$ is called integration.

C. Integration is the reverse process of differentiation.

D. Any continuous function has only one anti-derivative.

Answer: C

By the Fundamental Theorem of Calculus, differentiation and integration are inverse (reverse) operations of one another: differentiation takes a function $F(x)$ and finds its rate of change $F'(x) = f(x)$, while indefinite integration takes $f(x)$ and recovers the family of antiderivatives $F(x) + C$ whose derivative is $f(x)$.

Look at why the other statements are flawed: in B, recovering the integrand $f(x)$ from the integral $\int f(x)\,dx$ is differentiation, whereas finding $\int f(x)\,dx$ from $f(x)$ is integration; and in D, because the derivative of any constant $C$ is zero, any continuous function has *infinitely many* antiderivatives $F(x) + C$ differing by an arbitrary constant $C$, not just one.

## Q59

Which one of the following statements is true?

A. If the price of an egg reduced from Birr 13.00 to Birr 11.25, then the percent decrease is 0.142%.

B. If a woman buys 20 kg of sugar by Birr 2000.00, and she sells one kilogram of it by Birr 85.00, then she sells by 30% price decrease.

C. If a shop owner offered 75 T-shirts by a price of Birr 325.00 for each and he bought all by Birr 25,000.00, then the percent decrease he had made for one T-shirt is 2.5%.

D. A person earns Birr 175.00 commission per service he provides. If he provided 13 services and got Birr 2000.00, then the percent decrease of his income is approximately 10%.

Answer: C

A percentage decrease is always calculated relative to the original (starting) value:

$$\text{Percent decrease} = \frac{\text{Original value} - \text{New value}}{\text{Original value}} \times 100\%$$

Let us test option C: the shop owner bought $75$ T-shirts for a total of $25{,}000\text{ Birr}$ and sold them at $325\text{ Birr}$ each, meaning his total selling revenue for all $75$ T-shirts was $75 \times 325 = 24{,}375\text{ Birr}$ (or per shirt, an original cost of $\frac{25{,}000}{75} = \frac{1000}{3}\text{ Birr}$ reduced to $325\text{ Birr}$). The percentage decrease (whether computed per shirt or on all $75$ shirts together) is:

$$\frac{25{,}000 - 24{,}375}{25{,}000} \times 100\% = \frac{625}{25{,}000} \times 100\% = 2.5\%$$

which is exact, making C true.

Compare the other three: in A, $\frac{13 - 11.25}{13} \times 100\% = \frac{1.75}{13} \times 100\% \approx 13.46\%$ (not $0.142\%$); in B, the purchase cost per kg is $\frac{2000}{20} = 100\text{ Birr}$, so selling at $85\text{ Birr}$ is a $15\%$ decrease (not $30\%$); and in D, $13 \times 175 = 2275\text{ Birr}$, so receiving $2000\text{ Birr}$ is a $\frac{275}{2275} \times 100\% \approx 12.09\%$ decrease.

## Q60

Which one of the following integrals of trigonometric functions is the true?

A. $\int(\sin 2x)\,dx=\frac12\cos2x+C$

B. $\int10(\cos10x)\,dx=-\sin10x+C$

C. $\int5(\cos7x+3)\,dx=-\frac57\sin7x+C$

D. $\int\cos(-5x)\,dx=\frac15\sin(5x)+C$

Answer: D

Remember the signs of trigonometric antiderivatives (which are the reverse of derivatives): since $\frac{d}{dx}(\sin kx) = k\cos kx$ and $\frac{d}{dx}(\cos kx) = -k\sin kx$, we have:

$$\int \cos(kx)\,dx = \frac{1}{k}\sin(kx) + C, \qquad \int \sin(kx)\,dx = -\frac{1}{k}\cos(kx) + C$$

In option D, because cosine is an even function ($\cos(-\theta) = \cos\theta$), we can first rewrite $\cos(-5x) = \cos(5x)$ and then integrate:

$$\int \cos(-5x)\,dx = \int \cos(5x)\,dx = \frac{1}{5}\sin(5x) + C$$

(Even if you keep $-5x$ inside, $\frac{1}{-5}\sin(-5x) + C = \frac{1}{5}\sin(5x) + C$ because sine is odd!)

Choices A, B and C all have the wrong sign on the trigonometric antiderivative (and C also drops the $\int 15\,dx = 15x$ term).

## Q61

Students in class P, Q, R and S took similar test which is marked out of 20. The following table shows the mean score and the standard deviation of scores of the students in each class.

| Class | Mean | Standard deviation |
| --- | ---: | ---: |
| P | 16 | 3.05 |
| Q | 16 | 2.62 |
| R | 16 | 3.05 |
| S | 16 | 3.02 |

Which of the following statements is true about these data?

A. The most consistent test result is class P students’ result.

B. Test result of class Q students is highly variable.

C. Test result of class P students is more consistent than class R students.

D. Test result of class S students is more consistent than class R students.

Answer: D

In statistics, "more consistent" means "less spread out" (lower dispersion or variability). When comparing groups that have the exact same mean ($\bar{x} = 16$ for all four classes), consistency is measured directly by the standard deviation $\sigma$: a *smaller* standard deviation means the scores cluster more tightly around the mean and are *more consistent*, while a *larger* standard deviation means greater variability.

Ranking the four classes from smallest standard deviation (most consistent) to largest standard deviation (most variable):

$$\sigma_Q = 2.62 < \sigma_S = 3.02 < \sigma_P = \sigma_R = 3.05$$

From this ordering: class Q has the smallest standard deviation ($2.62$), so Q is the most consistent class (making A and B false); classes P and R have the exact same standard deviation ($3.05$), so they are equally consistent (making C false); and class S ($\sigma_S = 3.02$) has a smaller standard deviation than class R ($\sigma_R = 3.05$), so class S is more consistent than class R, making D true.

## Q62

What is the area (in square units) of the regions bounded by the graph of the equation $f(x)=2x+1$, $y=0$, $x=-1$ and $x=4$ ?

A. 41

B. 20.5

C. 40

D. 21.5

Answer: B

When computing the geometric area bounded between a graph $y = f(x)$ and the $x$-axis ($y = 0$) over an interval $[a, b]$, we must check whether $f(x)$ crosses the $x$-axis inside the interval, because any part of the region lying below the $x$-axis has $f(x) < 0$ and must be integrated with a minus sign (using $|f(x)|$) so its area counts positively:

$$\text{Area} = \int_{-1}^4 |2x + 1|\,dx$$

Setting $2x + 1 = 0$ gives the $x$-intercept $x = -\frac{1}{2}$, which lies inside $[-1, 4]$. On $\left[-1, -\frac{1}{2}\right]$, $2x + 1 \leq 0$; on $\left[-\frac{1}{2}, 4\right]$, $2x + 1 \geq 0$. Split the integral at $x = -\frac{1}{2}$:

$$\text{Area} = \int_{-1}^{-1/2} -(2x + 1)\,dx + \int_{-1/2}^4 (2x + 1)\,dx$$

$$= \Bigl[-(x^2 + x)\Bigr]_{-1}^{-1/2} + \Bigl[x^2 + x\Bigr]_{-1/2}^4$$

$$= \left[\left(\frac{1}{4}\right) - 0\right] + \left[(16 + 4) - \left(-\frac{1}{4}\right)\right] = \frac{1}{4} + 20 + \frac{1}{4} = 20.5\text{ square units}$$

(You can also see this immediately from two right triangles: a small triangle below the axis from $x = -1$ to $-\frac{1}{2}$ with base $\frac{1}{2}$ and height $1$, area $\frac{1}{2}\left(\frac{1}{2}\right)(1) = 0.25$, plus a large triangle above the axis from $x = -\frac{1}{2}$ to $4$ with base $4.5$ and height $9$, area $\frac{1}{2}(4.5)(9) = 20.25$, giving $0.25 + 20.25 = 20.5$.)

## Q63

What is the area (in square units) of the region enclosed by the curve $f(x)=x^2-4x+3$, the x-axis, the vertical lines $x=-1$ and $x=3$ ?

A. 8

B. 12

C. 5

D. 17

Answer: A

First find where the parabola $f(x) = x^2 - 4x + 3$ crosses the $x$-axis by factoring:

$$x^2 - 4x + 3 = (x - 1)(x - 3) = 0 \implies x = 1 \text{ or } x = 3$$

On the interval $[-1, 3]$, the curve crosses the $x$-axis at $x = 1$:

For $-1 \leq x \leq 1$, both factors $(x - 1)$ and $(x - 3)$ are negative (or zero), so their product $f(x) \geq 0$ (the curve lies above the $x$-axis).

For $1 \leq x \leq 3$, $(x - 1) \geq 0$ and $(x - 3) \leq 0$, so $f(x) \leq 0$ (the curve dips below the $x$-axis).

Using the antiderivative $F(x) = \int (x^2 - 4x + 3)\,dx = \frac{x^3}{3} - 2x^2 + 3x$, evaluate $F(x)$ at the three boundary points $x = -1$, $x = 1$ and $x = 3$:

$$F(-1) = -\frac{1}{3} - 2 - 3 = -\frac{16}{3}$$

$$F(1) = \frac{1}{3} - 2 + 3 = \frac{4}{3}$$

$$F(3) = \frac{27}{3} - 18 + 9 = 9 - 18 + 9 = 0$$

Now add the areas of the two parts above and below the $x$-axis:

$$\text{Area} = \int_{-1}^1 f(x)\,dx + \left|\int_1^3 f(x)\,dx\right| = \bigl[F(1) - F(-1)\bigr] + \bigl|F(3) - F(1)\bigr|$$

$$= \left(\frac{4}{3} - \left(-\frac{16}{3}\right)\right) + \left|0 - \frac{4}{3}\right| = \frac{20}{3} + \frac{4}{3} = \frac{24}{3} = 8\text{ square units}$$

Notice that if you failed to split the integral at $x = 1$, the negative part would subtract from the positive part to give $\frac{20}{3} - \frac{4}{3} = \frac{16}{3}$.

## Q64

The following table shows the first quartile $Q_1$ and the third quartile $Q_3$ of two data sets X and Y.

|  | X | Y |
| --- | ---: | ---: |
| $Q_1$ | 5 | 3 |
| $Q_3$ | 9 | 6 |

Which of the following is true about the given data?

A. Data X possesses higher variability than data Y.

B. Data Y possesses higher variability than data X.

C. The inter quartile range of data X is 7

D. The inter quartile range of data Y is 4.5

Answer: A

The Interquartile Range ($\text{IQR}$) is a measure of dispersion (variability) that gives the spread of the middle $50\%$ of a data set, defined as the difference between the third quartile and the first quartile:

$$\text{IQR} = Q_3 - Q_1$$

Calculate the interquartile range for data set $X$ and data set $Y$:

$$\text{IQR}_X = 9 - 5 = 4$$

$$\text{IQR}_Y = 6 - 3 = 3$$

(Choices C and D took the averages $\frac{9+5}{2} = 7$ and $\frac{6+3}{2} = 4.5$ instead of the differences $Q_3 - Q_1$.) Because $\text{IQR}_X = 4 > \text{IQR}_Y = 3$ (and even by the relative coefficient of quartile deviation $\frac{Q_3 - Q_1}{Q_3 + Q_1}$, notice both have close ratios while in absolute quartile spread $\text{IQR}_X > \text{IQR}_Y$), data set $X$ has the larger interquartile range and therefore possesses higher variability than data set $Y$.

## Q65

Suppose the following data represents the weight in kg of 10 students in a classroom.

61, 49, 52, 68, 61, 55, 64, 63, 67, 60

Which one of the following statements is NOT true about the data?

A. Mean deviation about the mean of the data is 4.8

B. Mean deviation about the median of the data is 4.6

C. Mean deviation about the mode of the data is 4.6

D. Mean deviation about the mean of the data is 4.7

Answer: D

First notice that options A and D make contradictory claims about the exact same quantity ("Mean deviation about the mean of the data" cannot be both $4.8$ and $4.7$), so one of those two must be the false statement!

Let us calculate the mean $\bar{x}$ of the $n = 10$ weights by first arranging them in ascending order:

$$49,\ 52,\ 55,\ 60,\ 61,\ 61,\ 63,\ 64,\ 67,\ 68$$

Their sum is $49 + 52 + 55 + 60 + 61 + 61 + 63 + 64 + 67 + 68 = 600$, so the mean is:

$$\bar{x} = \frac{600}{10} = 60\text{ kg}$$

The mean deviation about the mean, $\text{MD}(\bar{x}) = \frac{1}{n}\sum_{i=1}^n |x_i - \bar{x}|$, is the average of the absolute distances of the $10$ data values from $60$:

$$\sum |x_i - 60| = |49-60| + |52-60| + |55-60| + |60-60| + |61-60| + |61-60| + |63-60| + |64-60| + |67-60| + |68-60|$$

$$= 11 + 8 + 5 + 0 + 1 + 1 + 3 + 4 + 7 + 8 = 48$$

$$\text{MD}(\bar{x}) = \frac{48}{10} = 4.8$$

That proves A is true and D ($4.7$) is NOT true.

To double-check B and C: in the ordered list of $10$ weights, both the fifth and sixth values are $61$ (so the median is $\frac{61 + 61}{2} = 61$) and the only repeated value is $61$ (so the mode is also $61$). The sum of absolute deviations from $61$ is $12 + 9 + 6 + 1 + 0 + 0 + 2 + 3 + 6 + 7 = 46$, giving $\text{MD}(\text{median}) = \text{MD}(\text{mode}) = \frac{46}{10} = 4.6$, confirming B and C are both true.
