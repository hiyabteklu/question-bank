status: complete (Q34-Q65)

## Q34

Let $A = \begin{pmatrix} 1 & -1 \\ 0 & 2 \\ -3 & 6 \end{pmatrix}$. Then $A^T$ is

A. $\begin{pmatrix} -1 & 1 \\ 2 & 0 \\ 6 & -3 \end{pmatrix}$

B. $-\begin{pmatrix} -1 & 2 & 6 \\ 1 & 0 & -3 \end{pmatrix}$

C. $\begin{pmatrix} 1 & 0 \\ -1 & 2 \\ -3 & 6 \end{pmatrix}$

D. $\begin{pmatrix} 1 & 0 & -3 \\ -1 & 2 & 6 \end{pmatrix}$

Answer: D

The transpose turns the rows of a matrix into columns, or equivalently the columns into rows. A has 3 rows and 2 columns, so $A^T$ has 2 rows and 3 columns.

The first column of A is $(1, 0, -3)$, which becomes the first row of $A^T$, and the second column $(-1, 2, 6)$ becomes the second row. Option C has the right numbers but keeps A's shape, so nothing has been transposed.

## Q35

On the set of Natural numbers $\mathbb{N}$, which one of the following propositions has a truth value True?

A. $(\forall x)(\exists y)(xy < x)$

B. $(\forall x)(\exists y)(x - y = 5)$

C. $(\forall x)(\forall y)(x \ne y \Rightarrow x > y)$

D. $(\exists x)(\exists y)(x - y = y - x)$

Answer: D

A statement with $\forall$ is true only if it holds for every x, so one counterexample kills it. A statement with $\exists$ needs just one example.

D asks for some x and y with $x - y = y - x$. Take $x = y$: both sides are 0. So D is true.

The others each have a counterexample. In A, with the natural numbers starting at 1, $xy \ge x$ always, so $xy < x$ never happens (and if 0 is counted, $x = 0$ still gives $0 < 0$, which is false). In B, $x = 1$ would need $y = -4$, which is not a natural number. In C, take $x = 1$ and $y = 2$: they are different but $1 > 2$ is false.

## Q36

What is the value of x that satisfies the equation $5 \left(\frac{125}{8}\right)^{\frac{1}{3}x^2-\frac{2}{3}x} = 2$ ?

A. 4

B. $\frac{3}{2}$

C. $-\frac{3}{2}$

D. 1

Answer: D

The trick is to write both sides with the same base. Divide by 5 first: $\left(\frac{125}{8}\right)^{E} = \frac{2}{5}$, where $E$ stands for the exponent. Since $\frac{125}{8} = \left(\frac{5}{2}\right)^3$ and $\frac{2}{5} = \left(\frac{5}{2}\right)^{-1}$, the equation reads

$$\left(\frac{5}{2}\right)^{3E} = \left(\frac{5}{2}\right)^{-1}$$

Equal bases give equal exponents, so $3E = -1$:

$$3\left(\frac{1}{3}x^2 - \frac{2}{3}x\right) = x^2 - 2x = -1$$

This rearranges to $x^2 - 2x + 1 = (x - 1)^2 = 0$, so $x = 1$.

Check: the exponent is $\frac13 - \frac23 = -\frac13$, and $\left(\frac{125}{8}\right)^{-1/3} = \frac{2}{5}$, so the left side is $5 \cdot \frac25 = 2$.

## Q37

Let $f(x) = -\frac{1}{3} \cos \left(\frac{3}{2}x - \frac{\pi}{3}\right)+1$. Then what is the period and Phase shift of the graph of f respectively?

A. $\frac{\pi}{9}$ and $\frac{4\pi}{9}$

B. $\frac{3\pi}{2}$ and $\frac{4\pi}{9}$

C. $\frac{2\pi}{3}$ and $\frac{2\pi}{9}$

D. $\frac{4\pi}{3}$ and $\frac{2\pi}{9}$

Answer: D

For a function of the form $y = a\cos(bx - c) + d$, the cosine completes a cycle when its argument increases by $2\pi$, so the period is $\frac{2\pi}{b}$. The graph of the basic cosine starts a cycle where the argument is 0, so the phase shift is the x-value where $bx - c = 0$, namely $\frac{c}{b}$ (a shift to the right when it is positive).

Here $b = \frac{3}{2}$ and $c = \frac{\pi}{3}$:

$$\text{period} = \frac{2\pi}{3/2} = \frac{4\pi}{3}, \qquad \text{phase shift} = \frac{\pi/3}{3/2} = \frac{2\pi}{9}$$

The amplitude $\frac{1}{3}$, the reflection from the minus sign and the vertical shift $+1$ change the height of the graph but not its period or phase shift.

## Q38

Which of the following functions has a graph that completes one full cycle on $[-\frac{\pi}{4}, \frac{11\pi}{4}]$?

A. $f(x) = 2 \sin \left(2x + \frac{\pi}{6}\right)$

B. $f(x) = 2 \sin \left(\frac{2}{3}x + \frac{\pi}{6}\right)$

C. $f(x) = 3 \sin \left(\frac{4}{3}x + \frac{\pi}{2}\right)$

D. $f(x) = 3 \sin \left(3x + \frac{\pi}{6}\right)$

Answer: B

The interval has length $\frac{11\pi}{4} - \left(-\frac{\pi}{4}\right) = 3\pi$, so the function needs period $3\pi$. For $\sin(bx + c)$ the period is $\frac{2\pi}{b}$, and setting $\frac{2\pi}{b} = 3\pi$ gives $b = \frac{2}{3}$. Only B has that coefficient (the periods of A, C and D are $\pi$, $\frac{3\pi}{2}$ and $\frac{2\pi}{3}$).

The cycle must also begin at the left end of the interval. For B the argument $\frac{2}{3}x + \frac{\pi}{6}$ equals 0 at $x = -\frac{\pi}{4}$, and it equals $2\pi$ at $x = \frac{11\pi}{4}$. So a full cycle fits the interval exactly.

## Q39

If the $6^{\text{th}}$ and the $11^{\text{th}}$ term of an arithmetic sequence are 35 and 75 respectively, then what is the sum of the first 31 terms of the sequence?

A. 846

B. 3565

C. 724

D. 2145

Answer: B

In an arithmetic sequence each term is the one before plus a fixed difference $d$, so $a_n = a_1 + (n-1)d$, and the sum of the first $n$ terms is the number of terms times the average of the first and last: $S_n = \frac{n}{2}(a_1 + a_n)$.

The 6th and 11th terms are five steps apart, so $5d = 75 - 35 = 40$ and $d = 8$. Going back five steps from the 6th term gives $a_1 = 35 - 5(8) = -5$. The 31st term is $a_{31} = -5 + 30(8) = 235$. Then

$$S_{31} = \frac{31}{2}(-5 + 235) = 31 \times 115 = 3565$$

For an odd number of terms there is a shortcut: the sum is the number of terms times the middle term. The middle one here is $a_{16} = 75 + 5(8) = 115$, and $31 \times 115 = 3565$ again.

FIXED: No printed option equalled the sum 3565, because option B was printed as 2635. B, the option nearest to the correct value, was changed to 3565.

## Q40

What is the fifth term of the sequence $\{2^n + 4n - 5\}_{n=0}^\infty$ ?

A. 15

B. 47

C. 17

D. 27

Answer: D

The index here starts at $n = 0$, so the terms are numbered one behind the index: the first term is $n = 0$, the second $n = 1$, and the fifth is $n = 4$.

$$2^4 + 4(4) - 5 = 16 + 16 - 5 = 27$$

Substituting $n = 5$ gives 47, but that is the sixth term, and it is the option placed there to catch the slip.

## Q41

Let the sequence $\{a_n\}$ converges to 3 while $\{b_n\}$ converges to $-1$. Then the sequence $\{a_n - b_n\}$ converges to

A. $\frac{1}{3}$

B. 3

C. 4

D. 1

Answer: C

Limits respect the basic operations: the limit of a sum, difference, product or quotient (with a non-zero denominator limit) of convergent sequences is that same operation applied to the limits. So

$$\lim (a_n - b_n) = 3 - (-1) = 4$$

Mind the double negative: subtracting a sequence that approaches $-1$ adds 1.

## Q42

Let A be a square matrix of order $n$ and let B be a matrix obtained by multiplying one row of A by 2 and C be a matrix found by adding one row of A to another row of A. If $\det(\text{A}) = 10$, what are $\det(\text{B})$ and $\det(\text{C})$ respectively?

A. 10 and 10

B. 10 and 20

C. 20 and 0

D. 20 and 10

Answer: D

Two row facts about determinants decide this. Multiplying one row by a number $k$ multiplies the determinant by $k$, because the determinant is linear in each row. So $\det B = 2 \cdot 10 = 20$.

Replacing a row by that row plus another row leaves the determinant unchanged. By linearity the new determinant is $\det A$ plus the determinant of a matrix that has two equal rows, and a matrix with two equal rows has determinant 0. So $\det C = 10$.

## Q43

Which one of the following numbers is the upper bounds of the sequence $\left\{\frac{2n+1}{n+1}\right\}_{n=1}^\infty$

A. 4

B. 1

C. 0

D. $\frac{3}{2}$

Answer: A

An upper bound is a number that no term of the sequence exceeds. Rewrite the general term as

$$\frac{2n+1}{n+1} = 2 - \frac{1}{n+1}$$

Since $\frac{1}{n+1} > 0$, every term is below 2, and the terms climb toward 2 as n grows. So any number that is 2 or more is an upper bound, and among the options only 4 qualifies.

The other options are beaten by actual terms: the first term is $\frac32$ and the second is $\frac53$, so 1, 0 and $\frac32$ are each smaller than some term.

## Q44

Let $z_1$, $z_2$, and $z_3$ be complex numbers. Then which of the following is NOT necessarily true?

A. $(z_1z_2) z_3 = z_1 (z_2z_3)$

B. $(z_1z_2) z_3 = (z_2z_1) z_3$

C. $z_1 - (z_2 - z_3) = (z_1 - z_2) - z_3$

D. $z_1 - (z_2 + z_3) = (z_1 - z_2) - z_3$

Answer: C

Addition and multiplication of complex numbers are both associative and commutative, as with real numbers, which covers A and B. Subtraction is neither, and that is what C tests.

Remove the brackets: $z_1 - (z_2 - z_3) = z_1 - z_2 + z_3$, while $(z_1 - z_2) - z_3 = z_1 - z_2 - z_3$. These differ by $2z_3$, so they agree only when $z_3 = 0$. In D the minus sign distributes over a sum, $z_1 - (z_2 + z_3) = z_1 - z_2 - z_3$, so D always holds.

## Q45

Which of the following is true about the graph of $y = 3 \sin(4x)$?

A. The graph rises up on $[0, \frac{\pi}{4}]$.

B. The graph completes one cycle on the interval $[0, \frac{\pi}{4}]$.

C. The graph lies below the x-axis on $(\frac{\pi}{4}, \frac{\pi}{2})$.

D. The graph completes one cycle on the interval $[0, \pi]$.

Answer: C

For $y = a\sin(bx)$ the period is $\frac{2\pi}{b}$, so here it is $\frac{2\pi}{4} = \frac{\pi}{2}$. One full cycle fills $[0, \frac{\pi}{2}]$: the graph rises to its maximum at $x = \frac{\pi}{8}$, falls back to the axis at $\frac{\pi}{4}$, dips below it to the minimum at $\frac{3\pi}{8}$, and returns to the axis at $\frac{\pi}{2}$.

So on $(\frac{\pi}{4}, \frac{\pi}{2})$ the graph is below the axis. Equivalently, for such x the angle $4x$ lies between $\pi$ and $2\pi$, where sine is negative.

The other statements mismeasure the period. The graph rises only up to $\frac{\pi}{8}$, so $[0, \frac{\pi}{4}]$ holds just half a cycle, and $[0, \pi]$ holds two full cycles.

## Q46

Which of the following complex numbers corresponds to the point $(-3, -1)$ in the Argand plane?

A. $-3 - i$

B. $-1 - 3i$

C. $3 + i$

D. $-3 + i$

Answer: A

In the Argand plane the horizontal axis carries the real part and the vertical axis carries the imaginary part, so the point $(a, b)$ represents $a + bi$. The point $(-3, -1)$ is therefore $-3 - i$. Option B swaps the two coordinates.

## Q47

The solution set of the system $\begin{cases} 2x - y + 3z = 1 \\ x + y + 3z = 5 \\ x - y + z = -1 \end{cases}$ is

A. $\{(k, k + 1, k - 1) : k \in \mathbb{R}\}$

B. $\{(2 - 2k, 3 - k, k) : k \in \mathbb{R}\}$

C. $\{(k + 1, 2k, k - 1) : k \in \mathbb{R}\}$

D. $\{(-4 - 2k, k, 2 - k) : k \in \mathbb{R}\}$

Answer: B

Eliminate one variable at a time. Subtracting the third equation from the first gives $x + 2z = 2$, so $x = 2 - 2z$. Subtracting the third equation from the second gives $2y + 2z = 6$, so $y = 3 - z$.

Now put both into the first equation:

$$2(2 - 2z) - (3 - z) + 3z = 4 - 4z - 3 + z + 3z = 1$$

The z terms cancel and the equation holds for every z. So the three equations carry only two independent conditions, and z can be any real number. Calling it $k$ gives the family $(2 - 2k,\ 3 - k,\ k)$.

The second equation agrees as well: $(2 - 2k) + (3 - k) + 3k = 5$.

## Q48

If a translation T takes a point $(-1, 1)$ to a point $(3, 2)$, then the image of the circle $x^2+y^2-2x+4y+1 = 0$ under T is

A. $(x + 3)^2 + (y + 3)^2 = 4$

B. $(x - 5)^2 + (y + 1)^2 = 4$

C. $(x - 2)^2 + (y + 3)^2 = 4$

D. $(x - 3)^2 + (y - 3)^2 = 4$

Answer: B

A translation slides every point by the same vector, so it moves a circle without changing its radius. The vector is the difference between the image and the original point: $(3 - (-1),\ 2 - 1) = (4, 1)$.

Complete the squares to read off the circle:

$$(x - 1)^2 + (y + 2)^2 = 1 + 4 - 1 = 4$$

so the centre is $(1, -2)$ and the radius is 2. The centre moves to $(1 + 4,\ -2 + 1) = (5, -1)$, and the image is

$$(x - 5)^2 + (y + 1)^2 = 4$$

## Q49

Let $\mathbf{u} = (-1, 6)$ and $\mathbf{v} = (2, 4)$ be position vectors. Then the vector $4\mathbf{u} - 3\mathbf{v}$ is

A. $(-15, 18)$

B. $(-4, 24)$

C. $(-10, 11)$

D. $(-10, 12)$

Answer: D

Scalar multiples and sums of vectors are computed component by component. First $4\mathbf{u} = (-4, 24)$ and $3\mathbf{v} = (6, 12)$. Then

$$4\mathbf{u} - 3\mathbf{v} = (-4 - 6,\ 24 - 12) = (-10, 12)$$

## Q50

Let F be the anti-derivative of f. Then which of the following is NOT true about F and f?

A. $\int \frac{d}{dx} f(x) \, dx = f(x) + c$

B. $\int F(x) \, dx = f(x) + c$

C. $F'(x) = f(x)$

D. $\frac{d}{dx} \int F(x) \, dx = F(x)$

Answer: B

Saying that F is an anti-derivative of f means $F' = f$, which is the same as $\int f(x)\,dx = F(x) + c$. Integration and differentiation undo one another, in either order.

That makes A, C and D correct statements: integrating a derivative returns the function plus a constant, and differentiating an integral returns the integrand. B turns the relation around. Integrating F produces an anti-derivative of F, which is not f. The correct version would be $\int f(x)\,dx = F(x) + c$.

## Q51

Which of the following assertions is true applying the Principle of Mathematical Induction?

A. $3 + 5 + 7 + \dots + (2n + 1) = n^2$ for $n \ge 1$

B. $2 + 3 + 4 + \dots + n = \frac{n(n+1)}{2} + 1$ for $n \ge 2$

C. $n! \ge 2^n$ for $n \ge 0$

D. $1 + 2 + 2^2 + \dots + 2^n = 2^{n+1} - 1$ for $n \ge 0$

Answer: D

Induction proves a statement for every n from a starting value onward. It needs two things: the statement must hold at the starting value, and whenever it holds for $n = k$ it must hold for $n = k + 1$. A statement that fails at the start cannot be proved by induction, so test the first case of each.

A at $n = 1$: the left side is 3 and the right side is 1. B at $n = 2$: the left side is 2 and the right side is $3 + 1 = 4$. C at $n = 1$: $1! = 1$ is not at least $2$. Each fails immediately.

D holds at $n = 0$, where both sides equal 1. For the inductive step, assume $1 + 2 + \dots + 2^k = 2^{k+1} - 1$. Adding the next term $2^{k+1}$ gives

$$2^{k+1} - 1 + 2^{k+1} = 2 \cdot 2^{k+1} - 1 = 2^{k+2} - 1$$

which is the statement for $n = k + 1$. So D is true for all $n \ge 0$.

## Q52

What is the area of the region bounded by the graph of $f(x) = x^2 - 4$ and the x-axis in square units?

A. $\frac{32}{3}$

B. $\frac{16}{3}$

C. 32

D. 16

Answer: A

The parabola meets the x-axis where $x^2 - 4 = 0$, at $x = \pm 2$. Between those points it lies below the axis, so the plain integral of $f$ would come out negative, and the area is the integral of $-f = 4 - x^2$.

Because $4 - x^2$ is symmetric about the y-axis, we can double the integral over $[0, 2]$:

$$A = 2\int_0^2 (4 - x^2)\,dx = 2\left[4x - \frac{x^3}{3}\right]_0^2 = 2\left(8 - \frac{8}{3}\right) = \frac{32}{3}$$

## Q53

Which of the following set of equations define the xz-plane?

A. $\{(x, y, z) \mid x, y, z \in \mathbb{R} \text{ and } z = 0\}$

B. $\{(x, y, z) \mid x, y, z \in \mathbb{R} \text{ and } x = 0\}$

C. $\{(x, y, z) \mid x, y, z \in \mathbb{R} \text{ and } y = 0\}$

D. $\{(x, y, z) \mid x, y, z \in \mathbb{R} \text{ and } x = z = 0\}$

Answer: C

A coordinate plane contains two of the axes, and the coordinate belonging to the missing axis is zero everywhere on it. The xz-plane contains the x-axis and the z-axis, so the missing coordinate is y, and the plane is $y = 0$.

By the same rule, $z = 0$ is the xy-plane and $x = 0$ is the yz-plane. Option D asks for two coordinates to be zero at once, which describes only a line, the y-axis.

## Q54

Let f be a continuous function on $[0, 1]$ and let F be an anti-derivative of f with $F(1) = -11$ and $F(0) = 11$. Then $\int_0^1 f(x) \, dx$ is equal to

A. 22

B. 0

C. 11

D. $-22$

Answer: D

The Fundamental Theorem of Calculus says that a definite integral is the change in any anti-derivative between the endpoints:

$$\int_0^1 f(x)\,dx = F(1) - F(0) = -11 - 11 = -22$$

The order matters: upper limit minus lower limit. Reversing it gives the wrong sign, which is option A.

## Q55

Which of the following is equal to $\int 3 \cos 3x \, dx$ ?

A. $-\sin x + c$

B. $\sin x + c$

C. $\sin 3x + c$

D. $\frac{1}{3} \sin 3x + c$

Answer: C

Use the substitution $u = 3x$, so that $du = 3\,dx$. The integrand $3\cos 3x\,dx$ becomes $\cos u\,du$, and

$$\int \cos u\,du = \sin u + c = \sin 3x + c$$

The 3 in front of the cosine is exactly the derivative of the inner function $3x$, which is why no extra factor of $\frac13$ appears. Differentiating the result confirms it: $\frac{d}{dx}\sin 3x = 3\cos 3x$. The $\frac{1}{3}\sin 3x$ in option D would be the answer to $\int \cos 3x\,dx$, without the 3.

## Q56

What are the coordinates of the midpoint of the line segment joining $(-1, -3, 3)$ and $(-1, 5, -7)$ in space?

A. $(-1, 3, 5)$

B. $(-1, 1, -2)$

C. $(1, 4, 3)$

D. $(-1, 3, -\frac{9}{2})$

Answer: B

The midpoint is the average of the endpoints, taken coordinate by coordinate:

$$\left(\frac{-1 + (-1)}{2},\ \frac{-3 + 5}{2},\ \frac{3 + (-7)}{2}\right) = (-1,\ 1,\ -2)$$

## Q57

What is the value of a number in the interval $(0, 1)$ that satisfies the Mean Value Theorem for the function $f(x) = 3x^2 - 5x + 1$?

A. 1

B. $\frac{5}{6}$

C. $\frac{3}{5}$

D. $\frac{1}{2}$

Answer: D

The Mean Value Theorem says that for a function continuous on $[a, b]$ and differentiable on $(a, b)$, there is a point $c$ inside where the instantaneous slope equals the average slope over the whole interval:

$$f'(c) = \frac{f(b) - f(a)}{b - a}$$

Here $[a, b] = [0, 1]$, with $f(0) = 1$ and $f(1) = 3 - 5 + 1 = -1$, so the average slope is $\frac{-1 - 1}{1} = -2$. The derivative is $f'(x) = 6x - 5$. Setting $6c - 5 = -2$ gives $c = \frac{1}{2}$, which lies inside $(0, 1)$.

## Q58

Which of the following argument is valid?

A. $p \Rightarrow q, \neg r \land q \vdash p \lor r$

B. $p \Rightarrow q, q, r \Rightarrow p \vdash r$

C. $p, p \Rightarrow q, r \lor \neg q \vdash p \land r$

D. $p \lor q, p \Rightarrow q \vdash \neg q$

Answer: C

An argument is valid when its conclusion is true in every case where all the premises are true. A single case with true premises and a false conclusion breaks it, so look at what the premises force.

In C the premise $p$ is true, and together with $p \Rightarrow q$ this forces $q$ to be true. In $r \lor \neg q$ the part $\neg q$ is then false, so for the disjunction to be true $r$ must be true. With $p$ and $r$ both true, the conclusion $p \land r$ holds in every case, and the argument is valid.

The others have counterexamples. B affirms the consequent: with $p$ false, $q$ true and $r$ false, all three premises hold and $r$ is false. In D, with $p$ and $q$ both true, both premises hold but $\neg q$ is false.

FIXED: No printed argument was valid, because the conclusion of C was printed as $p \land \neg r$, which does not follow from its premises. The conclusion of C was changed to $p \land r$.

## Q59

Which of the following is true about the zero(s) of a function f(x)?

A. If f(a)=0, then a is not necessarily in the domain.

B. If f(a)=0, then $(x - a)^2$ is a factor of f(x).

C. If f(a)=0, then y=a is the y-intercept.

D. If f(a)=0, then $x - a$ is a factor for f(x).

Answer: D

This is the factor theorem: if $f(a) = 0$, then $x - a$ divides $f(x)$, and conversely. Dividing $f(x)$ by $x - a$ leaves the remainder $f(a)$, so a zero remainder means a clean factor.

The other statements each confuse a neighbouring idea. To write $f(a) = 0$ the function must be defined at $a$, so $a$ is in the domain. A zero $a$ gives the x-intercept $(a, 0)$, and the y-intercept is $f(0)$. The square $(x - a)^2$ is a factor only when $a$ is a double zero, not for every zero.

## Q60

Water is running into a conical tank which is pointed down at a constant rate of $6\pi\text{ cm}^3/\text{sec}$. The cone has height of 10 cm and a base radius 5cm, then how fast is the water level rising when the water reaches 2 cm deep?

A. $\frac{6}{\pi}\text{ cm/sec}$

B. $4\text{cm/sec}$

C. $6\text{cm/sec}$

D. $\frac{4}{\pi}\text{ cm/sec}$

Answer: C

This is a related-rates problem: the volume of water and its depth both change with time, and the geometry of the cone ties them together. The water itself forms a smaller cone with the same shape as the tank, so its radius and depth keep the ratio $\frac{r}{h} = \frac{5}{10}$, meaning $r = \frac{h}{2}$.

Write the volume in terms of h alone:

$$V = \frac{1}{3}\pi r^2 h = \frac{1}{3}\pi\left(\frac{h}{2}\right)^2 h = \frac{\pi h^3}{12}$$

Differentiate with respect to time, remembering that h changes with t:

$$\frac{dV}{dt} = \frac{\pi h^2}{4}\,\frac{dh}{dt}$$

At $h = 2$ and $\frac{dV}{dt} = 6\pi$ this gives $6\pi = \frac{\pi (4)}{4}\frac{dh}{dt} = \pi\,\frac{dh}{dt}$, so $\frac{dh}{dt} = 6$ cm/s.

## Q61

Let $f(x) = 5x^3 + 2x - \sin x + e^x$. What is the value of $f'(0)$?

A. 4

B. $-1$

C. 1

D. 2

Answer: D

Differentiate term by term: the power rule handles the polynomial part, $(\sin x)' = \cos x$ and $(e^x)' = e^x$. So

$$f'(x) = 15x^2 + 2 - \cos x + e^x$$

At $x = 0$: $0 + 2 - 1 + 1 = 2$. The minus sign in front of $\sin x$ carries through to $-\cos x$, and the value $\cos 0 = 1$ is easy to forget.

## Q62

Which one of the following is the value of $\alpha$ so that the function given by $f(x) = \begin{cases} \alpha x + 1 & \text{for } x \ge 1 \\ x^2 - 4 & \text{for } x < 1 \end{cases}$ is continuous at 1?

A. 1

B. $-1$

C. $-4$

D. 4

Answer: C

A function is continuous at a point when the value there equals the limit from both sides. Each piece is a polynomial and so continuous by itself, which means the only issue is whether they meet at $x = 1$.

From the right, and the value at 1 itself, the function gives $\alpha(1) + 1 = \alpha + 1$. From the left, it approaches $1^2 - 4 = -3$. These must be equal:

$$\alpha + 1 = -3 \quad\Rightarrow\quad \alpha = -4$$

## Q63

Let $f(x) = \frac{1}{\sqrt{x}}$ and $g(x) = 2 - \frac{1}{6}x^3$ be two functions. For what values of x do the graphs of f and g have tangent lines of the same slope?

A. $\frac{1}{4}$

B. 4

C. 1

D. $\frac{\sqrt{3}}{2}$

Answer: C

The slope of the tangent line at a point is the derivative there, so we need the x where $f'(x) = g'(x)$. Writing $f(x) = x^{-1/2}$, we get

$$f'(x) = -\frac{1}{2}x^{-3/2}, \qquad g'(x) = -\frac{1}{2}x^2$$

Setting them equal and cancelling $-\frac12$ gives $x^{-3/2} = x^2$, so $x^{7/2} = 1$ and $x = 1$. The function $f$ is only defined for $x > 0$, so no negative solutions are in play.

Check: $f'(1) = -\frac{1}{2}$ and $g'(1) = -\frac{1}{2}$.

## Q64

Which of the following describes the mechanical meaning of derivative?

A. Slope of tangent line

B. Instantaneous rate of change

C. Area under the curve

D. Gradient of graphs of functions

Answer: B

The derivative has two classic readings. The geometric one is the slope of the tangent line to the graph. The mechanical one, which comes from motion, is the instantaneous rate of change of a quantity: the derivative of position with respect to time is velocity, and the derivative of velocity is acceleration.

"Slope of the tangent line" and "gradient of the graph" both describe the geometric picture. Area under the curve belongs to the definite integral.

## Q65

Let f and g be differentiable functions and $h(x) = g(f(3x + 1))$. If $f'(1) = f(1) = 2$ and $g'(2) = 1$, then what is the value of $h'(0)$?

A. 4

B. 6

C. 1

D. 2

Answer: B

The function is three layers deep, an inner $3x + 1$, then $f$, then $g$, so the chain rule is applied layer by layer, working from the outside in and multiplying:

$$h'(x) = g'\big(f(3x + 1)\big)\cdot f'(3x + 1)\cdot 3$$

At $x = 0$ the inner expression is $3(0) + 1 = 1$. Then $f(1) = 2$, so the outer factor is $g'(2) = 1$, and the middle factor is $f'(1) = 2$:

$$h'(0) = 1 \cdot 2 \cdot 3 = 6$$

The easy slip is to leave out the final factor of 3, the derivative of $3x + 1$, which would give 2.
