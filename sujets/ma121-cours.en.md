---
lang: en
ue: MAT 121
matiere: Real analysis on the real line
ecole: Faculty of Science · University of Douala
filiere: Mathematics · Bachelor year 1
type: cours
titre: The real numbers and real sequences
annee: 2026-2027
citation: Numbers are free creations of the human mind.
auteur: Richard Dedekind, What Are Numbers and What Should They Be? (1888)
---

# Sujet

**How to use this summary:** it covers chapters 1 and 2 of the course (the field of real numbers, real sequences) with the definitions, theorems and methods you must know. Then practise with tutorial sheet no. 1.

## 1. From integers to real numbers

- $(\mathbb{N}, +)$ is not a group: $1$ has no opposite in $\mathbb{N}$.
- $(\mathbb{Z}, +)$ is a group, but $(\mathbb{Z}, +, \times)$ is not a field: $2$ has no inverse in $\mathbb{Z}$.
- $(\mathbb{Q}, +, \times)$ is a field, but it lacks the **least upper bound property**: the set $A = \{x \in \mathbb{Q},\ x \ge 0,\ x^2 \le 3\}$ is non-empty and bounded above in $\mathbb{Q}$, but has no supremum in $\mathbb{Q}$ (it would be $\sqrt 3 \notin \mathbb{Q}$).

## 2. Upper bounds, suprema and extrema

Let $(E, \le)$ be totally ordered and $A$ a non-empty subset of $E$.

- $M$ is an **upper bound** of $A$ if $\forall x \in A,\ x \le M$; $m$ is a **lower bound** if $\forall x \in A,\ m \le x$.
- $\max A$ (greatest element) is an upper bound of $A$ **that belongs to** $A$; likewise for $\min A$.
- $\sup A$ (supremum) is the **least upper bound**; $\inf A$ is the **greatest lower bound**.
- If $\max A$ exists, then $\sup A = \max A$. The converse is false: $\sup\,]0, 1[\ = 1$ but $]0, 1[$ has no maximum.

## 3. The field of real numbers

**Theorem.** $\mathbb{R}$ is a totally ordered field in which **every non-empty subset that is bounded above has a supremum** (and every non-empty subset bounded below has an infimum). The absolute value satisfies $|x| = 0 \iff x = 0$, $|xy| = |x|\,|y|$ and the triangle inequality $|x + y| \le |x| + |y|$.

- **$\mathbb{R}$ is Archimedean:** for every $x > 0$ and every $y \in \mathbb{R}$, there is $n \in \mathbb{N}$ with $nx > y$.
- **Characterisation of the supremum:**

$$\alpha = \sup A \iff \begin{cases} \forall x \in A,\ x \le \alpha, \\ \forall \varepsilon > 0,\ \exists x \in A,\ \alpha - \varepsilon < x. \end{cases}$$

- **Characterisation of the infimum:**

$$\beta = \inf A \iff \begin{cases} \forall x \in A,\ \beta \le x, \\ \forall \varepsilon > 0,\ \exists x \in A,\ x < \beta + \varepsilon. \end{cases}$$

- **Density of $\mathbb{Q}$ in $\mathbb{R}$:** between two reals $a < b$ there is always a rational $q$ (in fact infinitely many). Idea of the proof: choose $n$ with $\frac1n < b - a$, then the least integer $r \ge nb$; then $q = \frac{r - 1}{n}$ works.

**Method.** To prove $\alpha = \sup A$: check that $\alpha$ is an upper bound of $A$, then, for a given $\varepsilon > 0$, find an element of $A$ in $]\alpha - \varepsilon, \alpha]$.

## 4. Limit of a sequence

- **Definition:** $\lim U_n = \ell \iff \forall \varepsilon > 0,\ \exists N \in \mathbb{N},\ \forall n \ge N,\ |U_n - \ell| \le \varepsilon$. The index $N$ depends on $\varepsilon$: the order of the quantifiers matters.
- $\lim U_n = +\infty \iff \forall A > 0,\ \exists N,\ \forall n \ge N,\ U_n \ge A$.
- A sequence is **convergent** if it has a finite limit, **divergent** otherwise. The limit, if it exists, is **unique**.
- Every convergent sequence is **bounded** (the converse is false: $(-1)^n$).
- **Operations:** sums, products and quotients (with a non-zero limit in the denominator) behave as expected. Indeterminate forms: $+\infty - \infty$, $0 \times \infty$, $\frac{\infty}{\infty}$, $\frac00$.
- If $(U_n)$ is bounded and $V_n \to 0$, then $U_n V_n \to 0$.

## 5. Limits and inequalities

- **Taking limits:** if $U_n \le V_n$ for all $n$ and both sequences converge, then $\lim U_n \le \lim V_n$. Strict inequalities become non-strict: $\frac{1}{n + 1} > 0$ but the limit is $0$.
- **Comparison:** if $U_n \le V_n$ and $U_n \to +\infty$, then $V_n \to +\infty$.
- **Squeeze theorem:** if $U_n \le V_n \le W_n$ with $U_n \to \ell$ and $W_n \to \ell$, then $V_n \to \ell$.

## 6. Monotone and adjacent sequences

- **Monotone convergence theorem:** every increasing sequence bounded above converges; every decreasing sequence bounded below converges. An increasing sequence that is not bounded above tends to $+\infty$.
- **Adjacent sequences:** $(U_n)$ increasing, $(V_n)$ decreasing and $V_n - U_n \to 0$. They then converge to the **same limit** $\ell$, with $U_n \le \ell \le V_n$ for all $n$.

## 7. Subsequences and Cauchy sequences

- A **subsequence** is $(U_{\varphi(n)})$ with $\varphi : \mathbb{N} \to \mathbb{N}$ strictly increasing (then $\varphi(n) \ge n$).
- If $U_n \to \ell$, every subsequence tends to $\ell$. **To prove divergence**, it is enough to find two subsequences with different limits.
- If $U_{2n} \to \ell$ and $U_{2n+1} \to \ell$, then $U_n \to \ell$.
- **Bolzano–Weierstrass:** every bounded sequence has a convergent subsequence.
- **Cauchy sequence:** $\forall \varepsilon > 0,\ \exists N,\ \forall n, m \ge N,\ |U_n - U_m| \le \varepsilon$. In $\mathbb{R}$, a sequence converges **if and only if** it is Cauchy.

## 8. Recursive sequences $U_{n+1} = f(U_n)$

- **Fixed points:** if $f$ is **continuous** and $U_n \to \ell$, then $f(\ell) = \ell$. So the limit is to be found among the fixed points.
- **Stable interval:** first check that $f([a, b]) \subset [a, b]$ and $U_0 \in [a, b]$; then $U_n \in [a, b]$ for all $n$.
- **$f$ increasing and continuous:** the sequence is monotone (in the direction given by comparing $U_0$ and $U_1$), bounded, hence convergent to a fixed point.
- **$f$ decreasing and continuous:** $f \circ f$ is increasing; $(U_{2n})$ and $(U_{2n+1})$ are monotone in opposite directions and converge to fixed points of $f \circ f$, which may or may not be equal.

**Full method:** (1) stable interval; (2) monotonicity of $f$, then of the sequence; (3) convergence by the monotone convergence theorem; (4) limit among the fixed points of $f$ in $[a, b]$.
