---
lang: en
ue: STI 1081
matiere: Real analysis 1
ecole: ENSPY · University of Yaoundé I
filiere: MSP · Level 1
type: rat
annee: 2025-2026
duree: 3 h
examinateur: Pr E. Takou
citation: What is well conceived is clearly stated, and the words to say it come easily.
auteur: Nicolas Boileau, The Art of Poetry (1674)
---

# Sujet

## Exercise 1 (10 points)

1. Are the following statements true or false? Give a proof of each true statement and a counterexample to each false one.
   (a) If a negative sequence is not bounded below, it tends to $-\infty$.
   (b) If a sequence of integers converges, it is eventually constant.
   (c) If a negative sequence tends to zero, it is increasing.
   (d) If a positive sequence tends to zero, it is eventually decreasing.
   (e) If a sequence is not bounded below, it is bounded above.
   (f) If a sequence is decreasing and unbounded, it tends to infinity.
2. Let $(u_n)_{n \ge 0}$ be the real sequence defined by $u_0 \in \,]0, 1]$ and the recurrence relation $u_{n+1} = \dfrac{u_n}{2} + \dfrac{(u_n)^2}{4}$.
   (a) Show that $\forall n \in \mathbb{N}$, $u_n > 0$.
   (b) Show that $\forall n \in \mathbb{N}$, $u_n \le 1$.
   (c) Show that the sequence is monotonic. Deduce that it converges.
   (d) Find the limit of $(u_n)_{n \ge 0}$.
3. Define the sequences $(\alpha_n)_{n \ge 1}$ and $(\beta_n)_{n\ge1}$ by
$$\alpha_n = \frac{2n + \sqrt{4n^2 + 1}}{n + \sqrt{n^2 + 1}}, \qquad \beta_n = \sum_{k=1}^{n} \frac{2n+1}{3n^2 + k}.$$
   (a) Determine whether $(\alpha_n)_{n \ge 1}$ converges and find its limit if any.
   (b) Determine whether $(\beta_n)_{n \ge 1}$ converges and find its limit if any.

## Exercise 2 (5 points)

1. State the mean value theorem clearly.
2. Using the mean value theorem applied to the function $x \mapsto \ln x$, show that
$$\forall x > 0, \quad \frac{1}{1+x} < \ln\left(1 + \frac1x\right) < \frac1x .$$
3. Define the functions $f$ and $g$ from $]0, +\infty[$ to $\mathbb{R}$ by
$$f(x) = \left(1 + \frac1x\right)^{x}, \qquad g(x) = \left(1 + \frac1x\right)^{x+1}.$$
   (a) Study the variations of $\ln(f)$, then deduce the variations of $f$.
   (b) Study the variations of $\ln(g)$, then deduce the variations of $g$.
   (c) Find the limits at $+\infty$ of $\ln(f)$ and $\ln(g)$.
   (d) Deduce the limits at $+\infty$ of $f$ and $g$.

## Exercise 3 (5 points)

1. Consider the subset $A = \left\{(-1)^n + \dfrac{(-1)^n}{n^2},\ n \in \mathbb{N}^*\right\}$ of $\mathbb{R}$.
   (a) Is $A$ bounded above in $\mathbb{R}$? Bounded below?
   (b) Find the supremum and infimum of $A$ if they exist.
   (c) Find the maximum and minimum of $A$ if they exist.
2. Let $X$ be a subset of $\mathbb{R}$.
   (a) When is $X$ said to be an open subset of $\mathbb{R}$? A closed subset of $\mathbb{R}$?
   (b) Give, with justification, an example of a subset $X$ of $\mathbb{R}$ that is neither open nor closed.
   (c) When is a real $a$ said to be an accumulation point of $X$? An adherent point of $X$?
   (d) By a suitable choice of $X$, show that the notions of adherent point and accumulation point are different.

**NB:** The quality of the writing will be taken into account.

# Corrigé

## Exercise 1

**1. (a) False.** Let $u_n = -n$ if $n$ is even and $u_n = -10$ if $n$ is odd. The sequence is negative and not bounded below (the subsequence $u_{2n} = -2n$ tends to $-\infty$), but it does not tend to $-\infty$: the subsequence $(u_{2n+1})$ is constant equal to $-10$.

**(b) True.** Let $(u_n)$ be a sequence of integers converging to $\ell$. With $\varepsilon = \frac12$, there is $N$ such that $|u_n - \ell| < \frac12$ for $n \ge N$. Then for $n, m \ge N$: $|u_n - u_m| \le |u_n - \ell| + |\ell - u_m| < 1$. But $u_n - u_m$ is an integer with absolute value $< 1$, so $u_n = u_m$. The sequence is constant (equal to $u_N$) from index $N$ on.

**(c) False.** $u_n = -\dfrac{2 + (-1)^n}{n}$ ($n \ge 1$) is negative and tends to 0 (since $|u_n| \le \frac3n$), but $u_1 = -1 > u_2 = -\frac32$: it is not increasing.

**(d) False.** $u_n = \frac1n$ if $n$ is even, $u_n = \frac2n$ if $n$ is odd ($n \ge 1$). The sequence is positive and tends to 0. For even $n = 2k$ ($k \ge 1$): $u_{2k+1} - u_{2k} = \frac{2}{2k+1} - \frac{1}{2k} = \frac{2k - 1}{2k(2k+1)} > 0$. So it is not decreasing from any index on.

**(e) False.** $u_n = (-1)^n n$ is neither bounded below ($u_{2n+1} = -(2n+1) \to -\infty$) nor bounded above ($u_{2n} = 2n \to +\infty$).

**(f) True** (the limit is $-\infty$). If $(u_n)$ is decreasing, it is bounded above by $u_0$; since it is unbounded, it is not bounded below. Let $A > 0$: there is $N$ such that $u_N < -A$, and for $n \ge N$, $u_n \le u_N < -A$. So $\lim u_n = -\infty$.

**2. (a)** Induction: $u_0 > 0$; if $u_n > 0$, then $u_{n+1} = \frac{u_n}{2} + \frac{u_n^2}{4} > 0$.

**(b)** Induction: $u_0 \le 1$; if $0 < u_n \le 1$, then $u_{n+1} \le \frac12 + \frac14 = \frac34 \le 1$.

**(c)** $u_{n+1} - u_n = \frac{u_n(u_n - 2)}{4} < 0$ since $0 < u_n \le 1$. The sequence is decreasing and bounded below by 0, hence convergent.

**(d)** The limit $\ell \in [0, 1]$ satisfies $\ell = \frac\ell2 + \frac{\ell^2}{4}$, i.e. $\ell(\ell - 2) = 0$. Since $\ell \le 1$, $\lim u_n = 0$.

**3. (a)** Dividing numerator and denominator by $n$:
$$\alpha_n = \frac{2 + \sqrt{4 + \frac{1}{n^2}}}{1 + \sqrt{1 + \frac{1}{n^2}}} \xrightarrow[n\to+\infty]{} \frac{2 + 2}{1 + 1} = 2 .$$
$(\alpha_n)$ converges, with limit 2.

**(b)** For $1 \le k \le n$: $3n^2 + 1 \le 3n^2 + k \le 3n^2 + n$, so
$$\frac{2n+1}{3n^2+n} \le \frac{2n+1}{3n^2+k} \le \frac{2n+1}{3n^2+1}.$$
Adding the $n$ inequalities:
$$\frac{n(2n+1)}{3n^2+n} \le \beta_n \le \frac{n(2n+1)}{3n^2+1}.$$
Both bounds tend to $\frac23$ (ratio of the highest-degree terms). By the squeeze theorem, $(\beta_n)$ converges and $\lim \beta_n = \frac23$.

## Exercise 2

**1. Mean value theorem.** Let $a < b$ and $f : [a, b] \to \mathbb{R}$ be continuous on $[a, b]$ and differentiable on $]a, b[$. Then there exists $c \in \,]a, b[$ such that
$$f(b) - f(a) = f'(c)\,(b - a).$$

**2.** Let $x > 0$. The function $\ln$ is continuous on $[x, x+1]$ and differentiable on $]x, x+1[$, with derivative $\frac1t$. So there is $c \in \,]x, x+1[$ such that
$$\ln(x+1) - \ln x = \frac{1}{c}\,(x + 1 - x) = \frac1c .$$
Since $x < c < x + 1$, we have $\frac{1}{x+1} < \frac1c < \frac1x$, and $\ln(x+1) - \ln x = \ln\left(1 + \frac1x\right)$. Hence
$$\frac{1}{1+x} < \ln\left(1 + \frac1x\right) < \frac1x .$$

**3. (a)** For $x > 0$, $\ln f(x) = x\ln\left(1 + \frac1x\right)$, differentiable on $]0, +\infty[$ and
$$(\ln f)'(x) = \ln\left(1 + \frac1x\right) + x\cdot\frac{-1/x^2}{1 + 1/x} = \ln\left(1 + \frac1x\right) - \frac{1}{x+1} > 0$$
by question 2. $\ln f$ is strictly increasing; since $\exp$ is strictly increasing, $f = \exp(\ln f)$ is **strictly increasing** on $]0, +\infty[$.

**(b)** $\ln g(x) = (x+1)\ln\left(1 + \frac1x\right)$ and
$$(\ln g)'(x) = \ln\left(1 + \frac1x\right) + (x+1)\cdot\frac{-1/x^2}{(x+1)/x} = \ln\left(1 + \frac1x\right) - \frac1x < 0$$
by question 2. $\ln g$, hence $g$, is **strictly decreasing** on $]0, +\infty[$.

**(c)** Let $X = \frac1x \to 0^+$ as $x \to +\infty$:
$$\ln f(x) = \frac{\ln(1 + X)}{X} \xrightarrow[X\to0]{} 1, \qquad \ln g(x) = \ln f(x) + \ln\left(1 + \frac1x\right) \xrightarrow[x\to+\infty]{} 1 + 0 = 1 .$$

**(d)** By continuity of the exponential, $\lim\limits_{x\to+\infty} f(x) = \lim\limits_{x\to+\infty} g(x) = e$. (Moreover $f(x) < e < g(x)$ for every $x > 0$, since $f$ increases to $e$ and $g$ decreases to $e$.)

## Exercise 3

**1.** For $n \in \mathbb{N}^*$, $a_n = (-1)^n\left(1 + \frac{1}{n^2}\right)$.
- $n$ even ($n \ge 2$): $a_n = 1 + \frac{1}{n^2} \in \,]1, \tfrac54]$, the largest value being $a_2 = \frac54$.
- $n$ odd: $a_n = -\left(1 + \frac{1}{n^2}\right) \in [-2, -1[$, the smallest value being $a_1 = -2$.

**(a)** $A$ is bounded above (by $\frac54$) and below (by $-2$): it is bounded.
**(b)** $\sup A = \frac54$ and $\inf A = -2$.
**(c)** These bounds are attained ($\frac54 = a_2$, $-2 = a_1$): $\max A = \frac54$ and $\min A = -2$.

**2. (a)** $X$ is **open** if for every $x \in X$ there is $\varepsilon > 0$ such that $]x - \varepsilon, x + \varepsilon[ \subset X$. $X$ is **closed** if its complement $\mathbb{R} \setminus X$ is open.

**(b)** $X = [0, 1[$.
- $X$ is not open: $0 \in X$, but for every $\varepsilon > 0$, $-\frac\varepsilon2 \in \,]-\varepsilon, \varepsilon[$ and $-\frac\varepsilon2 \notin X$.
- $X$ is not closed: $\mathbb{R}\setminus X = \,]-\infty, 0[ \,\cup\, [1, +\infty[$ is not open, since $1$ belongs to it but every interval $]1 - \varepsilon, 1 + \varepsilon[$ contains points of $[0, 1[$.

**(c)** $a$ is an **accumulation point** of $X$ if every neighbourhood of $a$ contains a point of $X$ **other than $a$**: $\forall \varepsilon > 0$, $]a - \varepsilon, a + \varepsilon[ \,\cap\, (X \setminus \{a\}) \neq \emptyset$.
$a$ is an **adherent point** of $X$ if every neighbourhood of $a$ meets $X$: $\forall \varepsilon > 0$, $]a - \varepsilon, a + \varepsilon[ \,\cap\, X \neq \emptyset$.

**(d)** Take $X = \{1\}$. The real 1 is adherent to $X$ ($1 \in X$, so every neighbourhood of 1 meets $X$). But 1 is not an accumulation point: $]1 - \varepsilon, 1 + \varepsilon[ \,\cap\, (X \setminus \{1\}) = \emptyset$. Every accumulation point is adherent, but the converse is false: the two notions are different.
