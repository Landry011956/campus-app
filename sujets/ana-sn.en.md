---
lang: en
ue: STI 1081
matiere: Real analysis 1
ecole: ENSPY · University of Yaoundé I
filiere: MSP · Level 1
type: sn
annee: 2025-2026
duree: 3 h
examinateur: Pr E. Takou
citation: Pauca sed matura (Few, but ripe).
auteur: Carl Friedrich Gauss, his motto
---

# Sujet

## Exercise 1 (5 points)

At the end of 2020, a rugby club had 7000 season-ticket holders. At the end of each year, the club observes that 20% of the holders do not renew and that 4000 new holders join. The stadium has 19 000 seats, and the club wants to know whether it will have to enlarge it to welcome all the holders. Let $a_n$ be the number of holders at the end of year $2020 + n$.

1. Give $a_0$ and express $a_{n+1}$ in terms of $a_n$.
2. For $n \ge 0$, let $b_n = a_n - 20000$.
   (a) Justify that $(b_n)$ is a geometric sequence and give its ratio.
   (b) What is the limit of $(b_n)$? Deduce the limit of $(a_n)$.
   (c) Prove that $(a_n)$ is bounded above.
   (d) Prove that $(a_n)$ is increasing.
   (e) Deduce that $(a_n)$ converges and find its limit again using the first question.
3. Will the club have to enlarge its stadium? If so, find the first year in which the number of holders will exceed the capacity of the stadium.

## Exercise 2 (7 points)

1. Let $u$ be the sequence defined by $u_0 \in \,]0, 1]$ and the recurrence relation $u_{n+1} = \dfrac{u_n}{2} + \dfrac{u_n^2}{4}$.
   (a) Prove that $0 < u_n \le 1$ for every $n \in \mathbb{N}$.
   (b) Prove that the sequence is monotonic.
   (c) Deduce that it converges and find its limit.
2. Let $a$ and $b$ be two non-negative reals. Define two sequences $(u_n)_{n\ge 0}$ and $(v_n)_{n \ge 0}$ by $u_0 = a$, $v_0 = b$, $u_{n+1} = \sqrt{u_n v_n}$ and $v_{n+1} = \dfrac{u_n + v_n}{2}$.
   (a) Show that $2\sqrt{ab} \le a + b$.
   (b) Show that $(u_n)$ and $(v_n)$ are adjacent sequences.
   (c) Deduce that they converge to the same limit, denoted $l(a, b)$.
   (d) Compute $l(a, a)$ and $l(a, 0)$ for $a \in \mathbb{R}_+$.
   (e) Express $l(\lambda a, \lambda b)$ in terms of $l(a, b)$ for $\lambda \in \mathbb{R}_+$.
3. Define $(x_n)$, $(y_n)$ and $(z_n)$ by: $x_n = \dfrac{n^3 + 2^n}{n^2 + 3^n}$, $y_n = \dfrac{\sin(n) + \cos^2(n)}{\sqrt{n}}$ and $z_n = \sqrt{2n+1} - \sqrt{n+1}$.
   (a) Study the sequence $(x_n)_{n \ge 0}$ and compute its limit if it exists.
   (b) Find the limit of $(y_n)_{n \ge 1}$ and justify your answer using the definition.
   (c) Find the limit of $(z_n)_{n \ge 0}$ and justify your answer using the definition.

## Exercise 3 (4 points)

Define $f : \mathbb{R} \to \mathbb{R}$ by $f(x) = \begin{cases} x^2 \sin\frac{1}{x} & \text{if } x \neq 0 \\ 0 & \text{if } x = 0. \end{cases}$

1. When is a function said to be of class $C^1$ on an interval $I$ of $\mathbb{R}$?
2. Show that $f$ is continuous on $\mathbb{R}$, in particular at 0.
3. Show that $f$ is differentiable on $\mathbb{R}$, in particular at 0.
4. Show that $f$ is of class $C^1$.

## Exercise 4 (5 points)

1. Find (if they exist) the upper bounds, the lower bounds, the supremum, the infimum, the greatest element and the least element of the following sets:
$$A = [1, 2] \cap \mathbb{Q}, \qquad B = [1, 2[ \,\cap\, \mathbb{Q}, \qquad C = \left\{(-1)^n + \frac{1}{n+1},\ n \in \mathbb{N}\right\}.$$
2. Let $\Omega$ be a subset of $\mathbb{R}$.
   (a) When is $x \in \mathbb{R}$ said to be an adherent point (closure point) of $\Omega$?
   (b) When is $x \in \Omega$ said to be an interior point of $\Omega$?
   (c) Let $\mathbb{Q}$ be the set of rational numbers. Find, with justification, the interior $\mathring{\mathbb{Q}}$, the closure $\overline{\mathbb{Q}}$ and the boundary $\mathrm{Fr}(\mathbb{Q})$ of $\mathbb{Q}$.

**NB:** The quality of the writing will be taken into account.

# Corrigé

## Exercise 1

**1.** $a_0 = 7000$ (holders at the end of 2020). Each year, 20% of the holders leave and 4000 join:
$$a_{n+1} = a_n - \frac{20}{100}a_n + 4000 = \frac{4}{5}a_n + 4000 .$$

**2. (a)** For every $n \in \mathbb{N}$:
$$b_{n+1} = a_{n+1} - 20000 = \frac45 a_n - 16000 = \frac45\,(a_n - 20000) = \frac45\, b_n .$$
$(b_n)$ is geometric with ratio $q = \frac45$ and first term $b_0 = 7000 - 20000 = -13000$.

**(b)** $b_n = -13000\left(\frac45\right)^n$ and $\left|\frac45\right| < 1$, so $\lim b_n = 0$. Since $a_n = b_n + 20000$, $\lim a_n = 20000$.

**(c)** $b_n < 0$ for every $n$, so $a_n = 20000 + b_n < 20000$: $(a_n)$ is bounded above by 20000.

**(d)** $a_{n+1} - a_n = b_{n+1} - b_n = -13000\left(\frac45\right)^n\left(\frac45 - 1\right) = 2600\left(\frac45\right)^n > 0$: $(a_n)$ is strictly increasing.

**(e)** $(a_n)$ is increasing and bounded above, hence convergent. Its limit $\ell$ satisfies, by passing to the limit in $a_{n+1} = \frac45 a_n + 4000$ (continuous function): $\ell = \frac45\ell + 4000$, so $\ell = 20000$.

**3.** The limit $20000$ exceeds the capacity of $19000$ seats: the club **will have to enlarge** its stadium. We look for the smallest $n$ such that $a_n > 19000$:
$$20000 - 13000\left(\tfrac45\right)^n > 19000 \iff \left(\tfrac45\right)^n < \tfrac{1}{13} \iff n > \frac{\ln 13}{\ln(5/4)} \approx 11.49 .$$
So $n = 12$: it is at the end of **2032** that the number of holders will exceed the capacity of the stadium ($a_{11} \approx 18\,883$ and $a_{12} \approx 19\,107$).

## Exercise 2

**1. (a)** By induction. $0 < u_0 \le 1$. If $0 < u_n \le 1$, then $u_{n+1} = \frac{u_n}{2} + \frac{u_n^2}{4} > 0$ and $u_{n+1} \le \frac12 + \frac14 = \frac34 \le 1$. So $0 < u_n \le 1$ for every $n$.

**(b)** $u_{n+1} - u_n = \frac{u_n^2}{4} - \frac{u_n}{2} = \frac{u_n(u_n - 2)}{4} < 0$ since $u_n > 0$ and $u_n - 2 < 0$. The sequence is **strictly decreasing**.

**(c)** $(u_n)$ is decreasing and bounded below by 0, so it converges to some $\ell \in [0, 1]$. By continuity, $\ell = \frac{\ell}{2} + \frac{\ell^2}{4}$, i.e. $\ell(\ell - 2) = 0$, so $\ell = 0$ or $\ell = 2$. Since $\ell \le 1$: $\lim u_n = 0$.

**2. (a)** $a + b - 2\sqrt{ab} = (\sqrt a - \sqrt b)^2 \ge 0$, so $2\sqrt{ab} \le a + b$.

**(b)** The sequences are well defined and non-negative (immediate induction). By (a) applied to $u_n, v_n$: $u_{n+1} = \sqrt{u_nv_n} \le \frac{u_n + v_n}{2} = v_{n+1}$, so $u_n \le v_n$ for every $n \ge 1$. For $n \ge 1$:
- $u_{n+1} = \sqrt{u_n v_n} \ge \sqrt{u_n u_n} = u_n$: $(u_n)_{n\ge1}$ is increasing;
- $v_{n+1} = \frac{u_n + v_n}{2} \le \frac{v_n + v_n}{2} = v_n$: $(v_n)_{n \ge 1}$ is decreasing;
- $0 \le v_{n+1} - u_{n+1} \le v_{n+1} - u_n = \frac{v_n - u_n}{2}$, so $0 \le v_n - u_n \le \frac{v_1 - u_1}{2^{n-1}} \to 0$.

The sequences $(u_n)_{n \ge 1}$ and $(v_n)_{n\ge1}$ are therefore **adjacent**.

**(c)** Two adjacent sequences converge to the same limit $l(a, b)$, with $u_n \le l(a, b) \le v_n$ for $n \ge 1$.

**(d)** If $a = b$, both sequences are constant equal to $a$: $l(a, a) = a$. If $b = 0$: $u_1 = 0$ and then $u_n = 0$ for every $n \ge 1$, so $l(a, 0) = 0$.

**(e)** Starting from $(\lambda a, \lambda b)$ with $\lambda \ge 0$, induction gives the sequences $(\lambda u_n)$ and $(\lambda v_n)$ (since $\sqrt{\lambda u \cdot \lambda v} = \lambda\sqrt{uv}$ and $\frac{\lambda u + \lambda v}{2} = \lambda\frac{u+v}{2}$). So $l(\lambda a, \lambda b) = \lambda\, l(a, b)$.

**3. (a)** Factor out the dominant terms:
$$x_n = \frac{2^n\left(1 + \frac{n^3}{2^n}\right)}{3^n\left(1 + \frac{n^2}{3^n}\right)} = \left(\frac23\right)^n \frac{1 + n^3/2^n}{1 + n^2/3^n}.$$
By comparative growth, $\frac{n^3}{2^n} \to 0$ and $\frac{n^2}{3^n} \to 0$; since $\left(\frac23\right)^n \to 0$, we get $\lim x_n = 0$.

**(b)** For $n \ge 1$, $|\sin n + \cos^2 n| \le 2$, so $|y_n| \le \dfrac{2}{\sqrt n}$. *Definition:* let $\varepsilon > 0$; set $N = \left\lfloor \frac{4}{\varepsilon^2}\right\rfloor + 1$. For $n \ge N$, $n > \frac{4}{\varepsilon^2}$, so $\frac{2}{\sqrt n} < \varepsilon$ and $|y_n - 0| < \varepsilon$. Hence $\lim y_n = 0$.

**(c)** Using the conjugate expression:
$$z_n = \frac{(2n+1) - (n+1)}{\sqrt{2n+1} + \sqrt{n+1}} = \frac{n}{\sqrt{2n+1} + \sqrt{n+1}} .$$
For $n \ge 1$, $2n + 1 \le 3n$ and $n + 1 \le 3n$, so $z_n \ge \dfrac{n}{2\sqrt{3n}} = \dfrac{\sqrt n}{2\sqrt3}$.
*Definition:* let $A > 0$; set $N = \lfloor 12A^2 \rfloor + 1$. For $n \ge N$, $\sqrt n > 2\sqrt3\,A$, so $z_n > A$. Hence $\lim z_n = +\infty$.

## Exercise 3

**1.** $f$ is of class $C^1$ on $I$ if $f$ is differentiable on $I$ and its derivative $f'$ is continuous on $I$.

**2.** On $\mathbb{R}^*$, $f$ is continuous as a product and composition of continuous functions. At 0: $|f(x)| = x^2\left|\sin\frac1x\right| \le x^2 \xrightarrow[x\to0]{} 0 = f(0)$. So $f$ is continuous on $\mathbb{R}$.

**3.** On $\mathbb{R}^*$, $f$ is differentiable and $f'(x) = 2x\sin\frac1x - \cos\frac1x$. At 0:
$$\left|\frac{f(x) - f(0)}{x - 0}\right| = \left|x\sin\frac1x\right| \le |x| \xrightarrow[x\to0]{} 0,$$
so $f$ is differentiable at 0 and $f'(0) = 0$. $f$ is differentiable on $\mathbb{R}$.

**4. Careful: $f$ is not of class $C^1$ on $\mathbb{R}$.** $f'$ is continuous on $\mathbb{R}^*$ (so $f$ is $C^1$ on $]-\infty, 0[$ and on $]0, +\infty[$), but $f'$ is not continuous at 0. Indeed, for $x_n = \frac{1}{2\pi n} \to 0$:
$$f'(x_n) = \frac{2}{2\pi n}\sin(2\pi n) - \cos(2\pi n) = -1 \not\to 0 = f'(0).$$
More precisely, $2x\sin\frac1x \to 0$ whereas $\cos\frac1x$ has no limit at 0, so $f'$ has no limit at 0. Question 4 of the statement, as written, is false: this is the classic example of a function differentiable on $\mathbb{R}$ whose derivative is not continuous.

## Exercise 4

**1.**
- $A = [1, 2] \cap \mathbb{Q}$: upper bounds $[2, +\infty[$, lower bounds $]-\infty, 1]$; $\sup A = \max A = 2$ and $\inf A = \min A = 1$ (since $1, 2 \in \mathbb{Q}$).
- $B = [1, 2[ \,\cap\, \mathbb{Q}$: upper bounds $[2, +\infty[$, lower bounds $]-\infty, 1]$; $\inf B = \min B = 1$. $\sup B = 2$ (the rationals $2 - \frac1n$ are in $B$ and tend to 2), but $2 \notin B$: **no greatest element**.
- $C$: for even $n = 2p$, $c_n = 1 + \frac{1}{2p+1} \in \,]1, 2]$, decreasing, largest for $p = 0$: $c_0 = 2$. For odd $n = 2p + 1$, $c_n = -1 + \frac{1}{2p+2} \in \,]-1, -\tfrac12]$, decreasing to $-1$. So upper bounds $[2, +\infty[$, $\sup C = \max C = 2$; lower bounds $]-\infty, -1]$, $\inf C = -1$, but $-1 \notin C$: **no least element**.

**2. (a)** $x \in \mathbb{R}$ is an **adherent point** of $\Omega$ if every neighbourhood of $x$ meets $\Omega$: $\forall \varepsilon > 0$, $]x - \varepsilon, x + \varepsilon[ \,\cap\, \Omega \neq \emptyset$ (equivalently: $x$ is the limit of a sequence of elements of $\Omega$).

**(b)** $x \in \Omega$ is an **interior point** of $\Omega$ if there is $\varepsilon > 0$ such that $]x - \varepsilon, x + \varepsilon[ \subset \Omega$.

**(c)**
- $\mathring{\mathbb{Q}} = \emptyset$: every interval $]x - \varepsilon, x + \varepsilon[$ contains irrationals (density of $\mathbb{R} \setminus \mathbb{Q}$ in $\mathbb{R}$), so it is never contained in $\mathbb{Q}$.
- $\overline{\mathbb{Q}} = \mathbb{R}$: every interval $]x - \varepsilon, x + \varepsilon[$ contains rationals (density of $\mathbb{Q}$ in $\mathbb{R}$).
- $\mathrm{Fr}(\mathbb{Q}) = \overline{\mathbb{Q}} \setminus \mathring{\mathbb{Q}} = \mathbb{R}$.
