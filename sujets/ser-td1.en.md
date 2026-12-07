---
lang: en
ue: STI 2073
matiere: Series and integrals
ecole: ENSPY · University of Yaoundé I
filiere: MSP · Level 2
type: td
num: 1
titre: Numerical series, improper integrals, series of functions and power series
annee: 2025-2026
citation: Divergent series are in general something fatal, and it is a disgrace to base any proof on them.
auteur: Niels Henrik Abel, letter to Holmboe (1826)
---

# Sujet

**Goals:** choose the right convergence test, compute sums and improper integrals, distinguish pointwise, uniform and normal convergence, find a radius of convergence and sum a power series.

## Exercise 1 — Nature of numerical series

Determine the nature of the series with general term:

a) $u_n = \dfrac{n^2}{2^n}$; b) $u_n = \dfrac{1}{n \ln n}$ ($n \ge 2$); c) $u_n = 1 - \cos\dfrac1n$; d) $u_n = \dfrac{(-1)^n}{\sqrt n}$;

e) $u_n = \dfrac{n!}{n^n}$; f) $u_n = \sqrt{n + 1} - \sqrt n$; g) $u_n = \ln\!\left(1 + \dfrac{(-1)^n}{\sqrt n}\right)$ ($n \ge 2$).

## Exercise 2 — Computing sums

1. Compute $\displaystyle\sum_{n=1}^{+\infty} \frac{1}{n(n+1)}$.
2. For $|x| < 1$, compute $\displaystyle\sum_{n=0}^{+\infty} x^n$ then $\displaystyle\sum_{n=1}^{+\infty} n\,x^{n}$. Deduce $\displaystyle\sum_{n=1}^{+\infty} \frac{n}{2^n}$.

## Exercise 3 — Improper integrals

1. Justify convergence and compute:
   a) $\displaystyle\int_1^{+\infty} \frac{\ln t}{t^2}\,\mathrm{d}t$; b) $\displaystyle\int_0^1 \ln t\,\mathrm{d}t$; c) $\displaystyle\int_0^{+\infty} \frac{\mathrm{d}t}{1 + t^2}$; d) $\displaystyle\int_0^1 \frac{\mathrm{d}t}{\sqrt{t(1 - t)}}$ (substitute $t = \sin^2\theta$).
2. Show that for every integer $n \ge 0$, $I_n = \displaystyle\int_0^{+\infty} t^n e^{-t}\,\mathrm{d}t$ converges and equals $n!$.
3. Show that $\displaystyle\int_0^{+\infty} \frac{\sin t}{t}\,\mathrm{d}t$ converges, but not absolutely.

## Exercise 4 — Pointwise and uniform convergence

1. Study pointwise then uniform convergence of $f_n(x) = x^n$ on $[0, 1]$, then on $[0, a]$ with $0 < a < 1$.
2. Same question for $g_n(x) = n x\,e^{-nx}$ on $[0, +\infty[$, then on $[a, +\infty[$ with $a > 0$.
3. Let $h_n(x) = n^2 x\,e^{-nx}$. Show that $(h_n)$ converges pointwise to 0 on $[0, 1]$ but that $\displaystyle\int_0^1 h_n(x)\,\mathrm{d}x \to 1$. What can you conclude?

## Exercise 5 — Series of functions

1. Show that the series $\displaystyle\sum_{n \ge 1} \frac{(-1)^n}{n + x}$ converges uniformly on $[0, +\infty[$, but not normally.
2. Let $\zeta(x) = \displaystyle\sum_{n=1}^{+\infty} \frac{1}{n^x}$.
   a) Find the domain of $\zeta$.
   b) Show that $\zeta$ is continuous on $]1, +\infty[$.
   c) Show that $\zeta$ is $C^1$ on $]1, +\infty[$ and decreasing.
   d) Find $\lim\limits_{x \to +\infty} \zeta(x)$.

## Exercise 6 — Power series

1. Find the radius of convergence, study the boundary and compute the sum of $\displaystyle\sum_{n \ge 1} \frac{x^n}{n\,3^n}$.
2. Radius of convergence and sum of $\displaystyle\sum_{n \ge 0} n^2 x^n$.
3. Radius of convergence and sum of $\displaystyle\sum_{n \ge 0} \frac{x^{2n}}{(2n)!}$.
4. Expand $f(x) = \dfrac{1}{1 - 3x + 2x^2}$ as a power series and give the radius of convergence.

# Corrigé

## Exercise 1

a) **Ratio test:** $\dfrac{u_{n+1}}{u_n} = \dfrac{(n + 1)^2}{2 n^2} \to \dfrac12 < 1$. The series **converges**.

b) **Series–integral comparison:** $t \mapsto \dfrac{1}{t \ln t}$ is positive and decreasing on $[2, +\infty[$, and
$$\int_2^X \frac{\mathrm{d}t}{t \ln t} = \ln(\ln X) - \ln(\ln 2) \xrightarrow[X \to +\infty]{} +\infty.$$
The series **diverges** (it is a Bertrand series).

c) $1 - \cos\dfrac1n \sim \dfrac{1}{2n^2}$, the positive general term of a convergent Riemann series: the series **converges**.

d) **Alternating series test:** $\dfrac{1}{\sqrt n}$ decreases to 0, so the series **converges**. It does not converge absolutely, since $\sum \frac{1}{\sqrt n}$ diverges (Riemann, $\alpha = \frac12 \le 1$).

e) $\dfrac{u_{n+1}}{u_n} = \dfrac{(n + 1)!}{(n + 1)^{n + 1}} \cdot \dfrac{n^n}{n!} = \left(\dfrac{n}{n + 1}\right)^n = \left(1 + \dfrac1n\right)^{-n} \to e^{-1} < 1$. The series **converges**.

f) The series **telescopes**: $\displaystyle\sum_{n=0}^{N} u_n = \sqrt{N + 1} \to +\infty$. It **diverges** (we also have $u_n = \dfrac{1}{\sqrt{n + 1} + \sqrt n} \sim \dfrac{1}{2\sqrt n}$).

g) **Trap:** $u_n \sim \dfrac{(-1)^n}{\sqrt n}$, but we cannot conclude with an equivalent, because $u_n$ does not have a constant sign. Expand to order 2, with $\ln(1 + v) = v - \frac{v^2}{2} + O(v^3)$:
$$u_n = \frac{(-1)^n}{\sqrt n} - \frac{1}{2n} + O\!\left(\frac{1}{n^{3/2}}\right).$$
The first term gives a convergent series (d), the third an absolutely convergent one, and the second a **divergent** one. By summation, $\sum u_n$ **diverges**.

## Exercise 2

**1.** $\dfrac{1}{n(n+1)} = \dfrac1n - \dfrac{1}{n+1}$, so $\displaystyle\sum_{n=1}^{N} \frac{1}{n(n+1)} = 1 - \frac{1}{N + 1} \to \boxed{1}$.

**2.** $\displaystyle\sum_{n=0}^{+\infty} x^n = \frac{1}{1 - x}$. This power series has radius 1: it can be differentiated term by term on $]-1, 1[$, giving $\displaystyle\sum_{n \ge 1} n x^{n-1} = \frac{1}{(1 - x)^2}$. Multiplying by $x$:
$$\sum_{n=1}^{+\infty} n x^n = \frac{x}{(1 - x)^2}, \qquad \text{hence} \qquad \sum_{n=1}^{+\infty} \frac{n}{2^n} = \frac{1/2}{(1/2)^2} = \boxed{2}.$$

## Exercise 3

**1.**
a) At $+\infty$, $\dfrac{\ln t}{t^2} = o\!\left(\dfrac{1}{t^{3/2}}\right)$: the integral converges. Integrating by parts:
$$\int_1^{X} \frac{\ln t}{t^2}\,\mathrm{d}t = \left[-\frac{\ln t}{t}\right]_1^X + \int_1^X \frac{\mathrm{d}t}{t^2} = -\frac{\ln X}{X} + 1 - \frac1X \to \boxed{1}.$$

b) An antiderivative of $\ln t$ is $t \ln t - t$, and $t \ln t \to 0$ as $t \to 0^+$. So $\displaystyle\int_0^1 \ln t\,\mathrm{d}t = (0 - 1) - 0 = \boxed{-1}$.

c) $\displaystyle\int_0^X \frac{\mathrm{d}t}{1 + t^2} = \arctan X \to \boxed{\frac{\pi}{2}}$.

d) Both endpoints are improper, with $\dfrac{1}{\sqrt{t(1-t)}} \sim \dfrac{1}{\sqrt t}$ at 0 and $\sim \dfrac{1}{\sqrt{1 - t}}$ at 1: the integral converges. With $t = \sin^2\theta$, $\theta \in \left]0, \frac\pi2\right[$: $\mathrm{d}t = 2\sin\theta\cos\theta\,\mathrm{d}\theta$ and $\sqrt{t(1 - t)} = \sin\theta\cos\theta$. Hence
$$\int_0^1 \frac{\mathrm{d}t}{\sqrt{t(1 - t)}} = \int_0^{\pi/2} 2\,\mathrm{d}\theta = \boxed{\pi}.$$

**2.** **Convergence:** $t^n e^{-t} = o\!\left(\frac{1}{t^2}\right)$ at $+\infty$, because $t^{n+2} e^{-t} \to 0$. **Value:** $I_0 = 1$. For $n \ge 0$, integration by parts gives
$$I_{n+1} = \left[-t^{n+1} e^{-t}\right]_0^{+\infty} + (n + 1)\int_0^{+\infty} t^n e^{-t}\,\mathrm{d}t = (n + 1)\,I_n.$$
By induction, $I_n = n!$. This is Euler's Gamma function: $\Gamma(n + 1) = n!$.

**3.** At 0, $\frac{\sin t}{t} \to 1$: there is no problem. On $[1, X]$, integrating by parts:
$$\int_1^X \frac{\sin t}{t}\,\mathrm{d}t = \left[-\frac{\cos t}{t}\right]_1^X - \int_1^X \frac{\cos t}{t^2}\,\mathrm{d}t.$$
The bracket has a limit, and $\left|\frac{\cos t}{t^2}\right| \le \frac{1}{t^2}$ is integrable: the integral **converges**.
It does **not converge absolutely**: $|\sin t| \ge \sin^2 t = \dfrac{1 - \cos 2t}{2}$, and
$$\int_1^X \frac{\sin^2 t}{t}\,\mathrm{d}t = \frac12 \ln X - \frac12\int_1^X \frac{\cos 2t}{t}\,\mathrm{d}t.$$
The second integral converges (same argument), and $\frac12 \ln X \to +\infty$. (One can show that the value of the integral is $\frac{\pi}{2}$.)

## Exercise 4

**1.** **Pointwise limit:** $f(x) = 0$ if $0 \le x < 1$ and $f(1) = 1$. The limit is not continuous while the $f_n$ are: convergence is **not uniform** on $[0, 1]$. On $[0, a]$: $\sup_{[0, a]} |f_n - 0| = a^n \to 0$, so convergence is **uniform**.

**2.** **Pointwise limit:** $g_n(0) = 0$, and for $x > 0$, $n x e^{-nx} \to 0$ (comparative growth). So $g = 0$.
$g_n'(x) = n e^{-nx}(1 - nx)$: $g_n$ is maximal at $x = \frac1n$, with $g_n\!\left(\frac1n\right) = e^{-1}$. So $\sup |g_n| = e^{-1} \not\to 0$: **no uniform convergence** on $[0, +\infty[$.
On $[a, +\infty[$: as soon as $\frac1n \le a$, $g_n$ is decreasing on this interval, so $\sup_{[a, +\infty[} g_n = g_n(a) = n a e^{-na} \to 0$. Convergence is **uniform**.

**3.** As in 2, $h_n(x) \to 0$ for every $x \in [0, 1]$. With $u = nx$:
$$\int_0^1 n^2 x e^{-nx}\,\mathrm{d}x = \int_0^n u\,e^{-u}\,\mathrm{d}u = 1 - (n + 1)e^{-n} \to 1 \neq \int_0^1 0\,\mathrm{d}x.$$
**Conclusion:** pointwise convergence does not allow swapping limit and integral. A stronger hypothesis is needed, such as uniform convergence on a closed bounded interval. Here, $\sup h_n = h_n(1/n) = n/e \to +\infty$.

## Exercise 5

**1.** For fixed $x \ge 0$, $\frac{1}{n + x}$ decreases to 0: the series converges (alternating series). The test bounds the remainder:
$$|R_n(x)| \le \frac{1}{n + 1 + x} \le \frac{1}{n + 1},$$
a bound independent of $x$ that tends to 0: convergence is **uniform** on $[0, +\infty[$. However, $\sup_{x \ge 0} \left|\frac{(-1)^n}{n + x}\right| = \frac1n$, the general term of a divergent series: convergence is **not normal**.

**2.**
a) For fixed real $x$, $\sum \frac{1}{n^x}$ is a Riemann series: it converges if and only if $x > 1$. The domain is $]1, +\infty[$.

b) Let $a > 1$. For $x \ge a$, $\left|\frac{1}{n^x}\right| \le \frac{1}{n^a}$, the general term of a convergent series: convergence is **normal** on $[a, +\infty[$. Each term is continuous, so $\zeta$ is continuous on $[a, +\infty[$ for every $a > 1$, hence on $]1, +\infty[$.

c) $\frac{\mathrm{d}}{\mathrm{d}x}\left(n^{-x}\right) = -\frac{\ln n}{n^x}$, and for $x \ge a > 1$, $\frac{\ln n}{n^x} \le \frac{\ln n}{n^a}$, which is summable (compare with $\frac{1}{n^b}$ for $1 < b < a$). The series of derivatives converges normally on $[a, +\infty[$: $\zeta$ is $C^1$ and
$$\zeta'(x) = -\sum_{n=2}^{+\infty} \frac{\ln n}{n^x} < 0.$$
So $\zeta$ is strictly decreasing.

d) For $x \ge 2$, $0 \le \zeta(x) - 1 = \sum_{n \ge 2} n^{-x}$. Each term tends to 0, and convergence is normal on $[2, +\infty[$: we may take the limit term by term. So $\lim\limits_{x \to +\infty} \zeta(x) = 1$.

## Exercise 6

**1.** $a_n = \frac{1}{n 3^n}$ and $\frac{a_{n+1}}{a_n} \to \frac13$: **$R = 3$**.
- At $x = 3$: $\sum \frac1n$ diverges.
- At $x = -3$: $\sum \frac{(-1)^n}{n}$ converges (alternating series).

For $|x| < 3$, with $-\ln(1 - u) = \sum_{n \ge 1} \frac{u^n}{n}$ and $u = \frac{x}{3}$:
$$\sum_{n \ge 1} \frac{x^n}{n 3^n} = -\ln\!\left(1 - \frac x3\right).$$

**2.** $\left(\frac{(n + 1)^2}{n^2}\right) \to 1$: **$R = 1$**. Start from $S_1(x) = \sum n x^n = \frac{x}{(1 - x)^2}$ (exercise 2). Then $\sum n^2 x^n = x\,S_1'(x)$, and
$$S_1'(x) = \frac{(1 - x)^2 + 2x(1 - x)}{(1 - x)^4} = \frac{1 + x}{(1 - x)^3}, \qquad \text{so} \qquad \sum_{n \ge 0} n^2 x^n = \boxed{\frac{x(1 + x)}{(1 - x)^3}}.$$

**3.** For every $x$, $\frac{x^{2n}}{(2n)!} \to 0$ very fast (ratio test: the ratio is $\frac{x^2}{(2n+1)(2n+2)} \to 0$): **$R = +\infty$**. It is the even part of $e^x = \sum \frac{x^n}{n!}$:
$$\sum_{n \ge 0} \frac{x^{2n}}{(2n)!} = \frac{e^x + e^{-x}}{2} = \boxed{\operatorname{ch} x}.$$

**4.** $1 - 3x + 2x^2 = (1 - x)(1 - 2x)$, and partial fractions give
$$f(x) = \frac{2}{1 - 2x} - \frac{1}{1 - x}.$$
*Check:* $2(1 - x) - (1 - 2x) = 1$. For $|x| < \frac12$:
$$f(x) = \sum_{n \ge 0} \left(2^{n+1} - 1\right) x^n, \qquad \text{radius } R = \frac12.$$
The radius cannot be larger, because $f$ is unbounded near $\frac12$.
