---
lang: en
ue: STI 2073
matiere: Series and integrals
ecole: ENSPY · University of Yaoundé I
filiere: MSP · Level 2
type: cours
titre: Key points of the semester
annee: 2025-2026
citation: Read Euler, read Euler, he is the master of us all.
auteur: Pierre-Simon de Laplace, as reported by Guglielmo Libri (Journal des savants, 1846)
---

# Sujet

**How to use this summary:** it gathers the definitions, tests and methods you need to know. Then practise with tutorial sheet no. 1.

## 1. Numerical series

- $\sum u_n$ **converges** if the sequence of partial sums $S_N = \sum_{n \le N} u_n$ has a finite limit. **Necessary condition:** $u_n \to 0$ (otherwise, trivial divergence).
- **Reference series:** the geometric series $\sum q^n$ converges if and only if $|q| < 1$, with sum $\frac{1}{1 - q}$; the **Riemann** series $\sum \frac{1}{n^\alpha}$ converges if and only if $\alpha > 1$; the **Bertrand** series $\sum \frac{1}{n^\alpha (\ln n)^\beta}$ converges if and only if $\alpha > 1$, or $\alpha = 1$ and $\beta > 1$.
- **Series with non-negative terms:**
  - comparison: $0 \le u_n \le v_n$;
  - equivalents: $u_n \sim v_n$ with $v_n \ge 0$ gives the same nature;
  - domination: $u_n = O(v_n)$;
  - series–integral comparison for a non-negative decreasing $f$.
- **Ratio test:** if $\frac{u_{n+1}}{u_n} \to \ell$, the series converges for $\ell < 1$, diverges for $\ell > 1$, and no conclusion is possible for $\ell = 1$. **Root test:** same with $\sqrt[n]{u_n} \to \ell$.
- **Absolute convergence:** if $\sum |u_n|$ converges, then $\sum u_n$ converges. The converse is false: $\sum \frac{(-1)^n}{n}$ converges without converging absolutely (conditional convergence).
- **Alternating series test:** if $u_n = (-1)^n a_n$ with $a_n$ decreasing to zero, the series converges and $|R_n| \le a_{n+1}$.
- **Method for a term of varying sign:** make an asymptotic expansion until the remainder is absolutely convergent. Equivalents are not enough.

## 2. Improper integrals

- $\int_a^{b} f$, with $f$ continuous on $[a, b[$, **converges** if $\lim_{x \to b} \int_a^x f$ exists and is finite.
- **Reference integrals:**
  - $\int_1^{+\infty} \frac{\mathrm{d}t}{t^\alpha}$ converges if and only if $\alpha > 1$;
  - $\int_0^1 \frac{\mathrm{d}t}{t^\alpha}$ converges if and only if $\alpha < 1$;
  - $\int_0^{+\infty} e^{-\lambda t}\,\mathrm{d}t$ converges if and only if $\lambda > 0$;
  - $\int_0^1 \ln t\,\mathrm{d}t = -1$.
- For $f \ge 0$, the same tools as for series are available: comparison, equivalents, $O$.
- **Absolute convergence:** if $\int |f|$ converges, then $\int f$ converges. Example of conditional convergence: $\int_0^{+\infty} \frac{\sin t}{t}\,\mathrm{d}t = \frac\pi2$.
- **Integration by parts** and **changes of variable** ($C^1$ and bijective) are done on a closed interval $[a, x]$, then we take the limit. They can also be done directly if all terms converge.
- **Gamma function:** $\Gamma(x) = \int_0^{+\infty} t^{x-1} e^{-t}\,\mathrm{d}t$ for $x > 0$; $\Gamma(x + 1) = x\,\Gamma(x)$, $\Gamma(n + 1) = n!$ and $\Gamma\!\left(\frac12\right) = \sqrt\pi$.

## 3. Sequences and series of functions

- **Pointwise convergence:** $f_n(x) \to f(x)$ for each $x$. **Uniform convergence:** $\|f_n - f\|_\infty = \sup_x |f_n(x) - f(x)| \to 0$.
- **Method:** compute (or bound) $\sup |f_n - f|$, often by studying the variations of $f_n - f$. To **disprove** uniform convergence, find points $x_n$ such that $|f_n(x_n) - f(x_n)| \not\to 0$.
- **Transfer theorems** (on an interval $I$):
  - if the $f_n$ are **continuous** and converge uniformly, the limit is continuous;
  - **integration:** uniform convergence on a **closed bounded interval** $[a, b]$ gives $\int_a^b f_n \to \int_a^b f$;
  - **differentiation:** if $(f_n)$ converges pointwise and $(f_n')$ converges uniformly, then $f$ is $C^1$ and $f' = \lim f_n'$.
- **Series of functions:** **normal** convergence ($\sum \|u_n\|_\infty < +\infty$) implies uniform convergence, which implies pointwise convergence. For alternating series, uniform convergence often follows from the remainder bound.
- In practice, prove normal convergence **on every closed bounded interval** (or on $[a, +\infty[$) inside the domain, then conclude continuity on the whole domain.

## 4. Power series

- **Radius of convergence** $R$ of $\sum a_n x^n$: the series converges absolutely for $|x| < R$ and diverges trivially for $|x| > R$. On the boundary, each case must be studied separately.
- **Computation:** if $\left|\frac{a_{n+1}}{a_n}\right| \to \ell$, then $R = \frac1\ell$. One can also compare with a known series.
- **Properties:** on $]-R, R[$, the sum is $C^\infty$ and can be differentiated and integrated term by term, with the **same radius**. Moreover, $a_n = \frac{f^{(n)}(0)}{n!}$.
- **Standard expansions:**

| Function | Expansion | Radius |
|---|---|---|
| $\dfrac{1}{1 - x}$ | $\sum x^n$ | 1 |
| $e^x$ | $\sum \dfrac{x^n}{n!}$ | $+\infty$ |
| $\cos x$, $\sin x$ | $\sum \dfrac{(-1)^n x^{2n}}{(2n)!}$, $\sum \dfrac{(-1)^n x^{2n+1}}{(2n+1)!}$ | $+\infty$ |
| $\ln(1 + x)$ | $\sum_{n \ge 1} \dfrac{(-1)^{n-1} x^n}{n}$ | 1 |
| $\arctan x$ | $\sum \dfrac{(-1)^n x^{2n+1}}{2n+1}$ | 1 |
| $(1 + x)^\alpha$ | $\sum \dfrac{\alpha(\alpha - 1)\cdots(\alpha - n + 1)}{n!}\,x^n$ | 1 (if $\alpha \notin \mathbb{N}$) |

- **Summation methods:**
  - recognise a standard expansion;
  - differentiate or integrate $\sum x^n$ (for example $\sum n x^n = \frac{x}{(1 - x)^2}$);
  - use partial fractions for a rational function;
  - find a differential equation satisfied by the sum.

## 5. Common mistakes

- Using an **equivalent** for a series of non-constant sign: see the example $\ln\!\left(1 + \frac{(-1)^n}{\sqrt n}\right)$ in the tutorial.
- Swapping limit and integral with mere pointwise convergence.
- Forgetting to study the **boundary** of the disc of convergence.
- Writing $\int_0^{+\infty} (f - g) = \int_0^{+\infty} f - \int_0^{+\infty} g$ when both integrals diverge.
