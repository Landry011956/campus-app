---
lang: en
ue: STI 1081
matiere: Real analysis 1
ecole: ENSPY · University of Yaoundé I
filiere: MSP · Level 1
type: cc2
annee: 2025-2026
date: 19 December 2025
duree: 3 h
examinateur: Pr E. Takou
citation: In the fields of observation, chance favours only the prepared mind.
auteur: Louis Pasteur (1854)
---

# Sujet

## Exercise 1 (4 points)

1. For each of the following subsets of $\mathbb{R}$, say whether it is bounded above, bounded below, bounded. If so, give its supremum and/or infimum.
   (a) $A = \left\{(-1)^n + \dfrac{(-1)^n}{n},\ n \in \mathbb{N}^*\right\}$
   (b) $B = \{x \in \mathbb{R},\ \sin(x) = \cos(x)\}$
   (c) $D = \left\{\dfrac{x-1}{x},\ x \in \,]0, +\infty[\right\}$
2. Prove the following inequalities:
   (a) $|x| + |y| \le |x+y| + |x-y|$;
   (b) $\left|\sqrt x - \sqrt y\right| \le \sqrt{|x-y|}$.

## Exercise 2 (4 points)

Give an example in each of the following situations:
1. a decreasing positive sequence whose general term does not tend to 0;
2. a bounded sequence that does not converge;
3. an unbounded positive sequence that does not tend to $+\infty$;
4. a non-monotonic sequence that tends to 0;
5. a positive sequence that tends to 0 and is not decreasing.

## Exercise 3 (8 points)

1. Consider the sequence $(u_n)_{n \in \mathbb{N}}$ defined by $u_n = \displaystyle\sum_{k=0}^{n} \frac{1}{k^2 + 3k + 2}$.
   (a) Find two reals $a$ and $b$ such that $\dfrac{1}{k^2 - 1} = \dfrac{a}{k-1} + \dfrac{b}{k+1}$.
   (b) Deduce that the sequence $(a_n)_{n \ge 2}$ defined by $a_n = \displaystyle\sum_{k=2}^{n} \frac{1}{k^2 - 1}$ converges and find its limit.
   (c) In the same way, find the limit of $(u_n)_{n \ge 0}$.
2. Define two sequences $(u_n)_{n\ge1}$ and $(v_n)_{n\ge1}$ by $u_n = \displaystyle\sum_{k=1}^{n} \frac{1}{k+n}$ and $v_n = \displaystyle\sum_{k=n}^{2n} \frac1k$. Show that $(u_n)$ and $(v_n)$ are adjacent sequences.
3. Define the sequences $(x_n)$, $(y_n)$ and $(z_n)$ by: $x_n = \dfrac{n+2}{n - \frac12}$, $y_n = \dfrac{\sin n + 3\cos(n^2)}{\sqrt n}$ and $z_n = \sqrt{n+3} - \sqrt{n+1}$.
   (a) Find the limit of $(x_n)$ and justify your answer using the definition.
   (b) Find the limit of $(y_n)$ and justify your answer using the definition.
   (c) Find the limit of $(z_n)$ and justify your answer using the definition.

## Exercise 4 (4 points)

1. Give the definitions of an open subset and a closed subset of $\mathbb{R}$.
2. Let $A$ be a subset of $\mathbb{R}$.
   (a) When is $x \in \mathbb{R}$ said to be an accumulation point of $A$?
   (b) When is $x \in A$ said to be an interior point of $A$?
3. Let $A = \left\{\frac1n,\ n \in \mathbb{N}^*\right\}$.
   (a) Is 0 an accumulation point of $A$? Justify your answer.
   (b) Is $\frac12$ an accumulation point of $A$? Justify your answer.


# Corrigé

## Exercise 1

**1. (a)** $a_n = (-1)^n\left(1 + \frac1n\right)$. For even $n$, $a_n = 1 + \frac1n \in \,]1, \tfrac32]$, largest at $n = 2$. For odd $n$, $a_n = -\left(1 + \frac1n\right) \in [-2, -1[$, smallest at $n = 1$. $A$ is **bounded**: $\sup A = \max A = \frac32$ and $\inf A = \min A = -2$.

**(b)** $\sin x = \cos x \iff \tan x = 1 \iff x = \frac\pi4 + k\pi$, $k \in \mathbb{Z}$. $B$ is **neither bounded above nor bounded below**.

**(c)** $h(x) = \frac{x-1}{x} = 1 - \frac1x$ is continuous and strictly increasing on $]0, +\infty[$, with $\lim_{0^+} h = -\infty$ and $\lim_{+\infty} h = 1$. So $D = \,]-\infty, 1[$: **bounded above**, $\sup D = 1$ (not attained), **not bounded below**.

**2. (a)** Write $x = \frac{x+y}{2} + \frac{x-y}{2}$ and $y = \frac{x+y}{2} - \frac{x-y}{2}$. By the triangle inequality,
$$|x| \le \frac{|x+y| + |x-y|}{2}, \qquad |y| \le \frac{|x+y| + |x-y|}{2}.$$
Adding: $|x| + |y| \le |x+y| + |x-y|$.

**(b)** Let $x, y \ge 0$; by symmetry we may assume $x \ge y$. Then $\sqrt{xy} \ge \sqrt{y\cdot y} = y$, so
$$\left(\sqrt x - \sqrt y\right)^2 = x + y - 2\sqrt{xy} \le x + y - 2y = x - y = |x - y| .$$
Taking square roots (an increasing function): $\left|\sqrt x - \sqrt y\right| \le \sqrt{|x-y|}$.

## Exercise 2

1. $u_n = 1 + \frac{1}{n}$ ($n \ge 1$): positive, decreasing, with limit $1 \neq 0$.
2. $u_n = (-1)^n$: bounded by 1, but the subsequences $(u_{2n})$ and $(u_{2n+1})$ have different limits (1 and $-1$), so it diverges.
3. $u_n = n$ if $n$ is even, $u_n = 0$ if $n$ is odd: positive, unbounded, but $u_{2n+1} = 0$ does not tend to $+\infty$.
4. $u_n = \frac{(-1)^n}{n}$ ($n \ge 1$): $|u_n| = \frac1n \to 0$, and it changes sign at every index, so it is not monotonic.
5. $u_n = \frac{2 + (-1)^n}{n}$ ($n \ge 1$): positive, $0 < u_n \le \frac3n \to 0$, but $u_1 = 1 < u_2 = \frac32$: it is not decreasing.

## Exercise 3

**1. (a)** $\frac{a}{k-1} + \frac{b}{k+1} = \frac{(a+b)k + (a - b)}{k^2 - 1}$, so $a + b = 0$ and $a - b = 1$: $a = \frac12$, $b = -\frac12$.
$$\frac{1}{k^2-1} = \frac12\left(\frac{1}{k-1} - \frac{1}{k+1}\right).$$

**(b)** Telescoping sum (terms cancel in pairs with a shift of 2):
$$a_n = \frac12\sum_{k=2}^{n}\left(\frac{1}{k-1} - \frac{1}{k+1}\right) = \frac12\left(1 + \frac12 - \frac1n - \frac{1}{n+1}\right) \xrightarrow[n\to+\infty]{} \frac34 .$$

**(c)** $k^2 + 3k + 2 = (k+1)(k+2)$ and $\frac{1}{(k+1)(k+2)} = \frac{1}{k+1} - \frac{1}{k+2}$. Hence
$$u_n = \sum_{k=0}^{n}\left(\frac{1}{k+1} - \frac{1}{k+2}\right) = 1 - \frac{1}{n+2} \xrightarrow[n\to+\infty]{} 1 .$$

**2.** $u_n = \displaystyle\sum_{j=n+1}^{2n}\frac1j$ and $v_n = u_n + \frac1n$.
- $u_{n+1} - u_n = \frac{1}{2n+1} + \frac{1}{2n+2} - \frac{1}{n+1} = \frac{1}{2n+1} - \frac{1}{2n+2} > 0$: $(u_n)$ is increasing.
- $v_{n+1} - v_n = (u_{n+1} - u_n) + \frac{1}{n+1} - \frac1n = \frac{1}{(2n+1)(2n+2)} - \frac{1}{n(n+1)} < 0$ since $(2n+1)(2n+2) > n(n+1)$: $(v_n)$ is decreasing.
- $v_n - u_n = \frac1n \to 0$.

The sequences are **adjacent** (their common limit is $\ln 2$).

**3. (a)** $\lim x_n = 1$. For $n \ge 1$: $|x_n - 1| = \dfrac{5/2}{n - \frac12}$. Let $\varepsilon > 0$: $|x_n - 1| < \varepsilon \iff n > \frac12 + \frac{5}{2\varepsilon}$. With $N = E\left(\frac12 + \frac{5}{2\varepsilon}\right) + 1$, for $n \ge N$: $|x_n - 1| < \varepsilon$.

**(b)** $\lim y_n = 0$. $|\sin n + 3\cos(n^2)| \le 4$, so $|y_n| \le \frac{4}{\sqrt n}$. Let $\varepsilon > 0$; with $N = E\left(\frac{16}{\varepsilon^2}\right) + 1$, for $n \ge N$: $|y_n| < \varepsilon$.

**(c)** $\lim z_n = 0$. $z_n = \dfrac{(n+3) - (n+1)}{\sqrt{n+3} + \sqrt{n+1}} = \dfrac{2}{\sqrt{n+3} + \sqrt{n+1}} \le \dfrac{2}{2\sqrt n} = \dfrac{1}{\sqrt n}$, and $z_n > 0$. Let $\varepsilon > 0$; with $N = E\left(\frac{1}{\varepsilon^2}\right) + 1$, for $n \ge N$: $|z_n| < \varepsilon$.

## Exercise 4

**1.** $X \subset \mathbb{R}$ is **open** if $\forall x \in X$, $\exists \varepsilon > 0$, $]x - \varepsilon, x + \varepsilon[ \subset X$; it is **closed** if $\mathbb{R} \setminus X$ is open.

**2. (a)** $x$ is an **accumulation point** of $A$ if every neighbourhood of $x$ contains a point of $A$ other than $x$: $\forall \varepsilon > 0$, $]x - \varepsilon, x + \varepsilon[ \,\cap\, (A \setminus \{x\}) \neq \emptyset$.
**(b)** $x \in A$ is **interior** to $A$ if $\exists \varepsilon > 0$, $]x - \varepsilon, x + \varepsilon[ \subset A$.

**3. (a) Yes.** Let $\varepsilon > 0$; there is $n \in \mathbb{N}^*$ with $n > \frac1\varepsilon$, and then $\frac1n \in \,]0, \varepsilon[$, so $\frac1n \in \,]-\varepsilon, \varepsilon[ \,\cap\, (A \setminus \{0\})$. 0 is an accumulation point of $A$.

**(b) No.** With $\varepsilon = \frac16$: $]\frac13, \frac23[ \,\cap\, A = \{\frac12\}$ (since $\frac1n \le \frac13$ for $n \ge 3$ and $1 > \frac23$). So $]\frac12 - \varepsilon, \frac12 + \varepsilon[ \,\cap\, (A \setminus \{\frac12\}) = \emptyset$: $\frac12$ is an **isolated** point of $A$, not an accumulation point.
