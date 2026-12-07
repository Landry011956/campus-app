---
lang: en
ue: STI 1081
matiere: Real analysis 1
ecole: ENSPY · University of Yaoundé I
filiere: MSP · Level 1
type: cc
annee: 2025-2026
date: 6 December 2025
duree: 3 h
examinateur: Pr E. Takou
citation: To divide each of the difficulties I examined into as many parts as possible, and as might be required to solve them best.
auteur: René Descartes, Discourse on the Method (1637)
---

# Sujet

## Exercise 1 (5 points)

1. For each of the following subsets of $\mathbb{R}$, say whether it is bounded above, bounded below, bounded. If so, give its supremum and/or infimum.
   (a) $A = \left\{2 + \dfrac{(-1)^n}{n},\ n \in \mathbb{N}^*\right\}$
   (b) $B = \left\{x \in \mathbb{R},\ \sin(x) = \frac12\right\}$
   (c) $D = \left\{\dfrac{x}{1+x},\ x \in \,]0, +\infty[\right\}$
   (d) $E = \left\{\dfrac{x}{x-1},\ x \in \,]0, 1[\right\}$
2. Prove the following inequalities:
   (a) $|x| + |y| \le |x + y| + |x - y|$;
   (b) $\left|\sqrt x - \sqrt y\right| \le \sqrt{|x - y|}$.

## Exercise 2 (11 points)

1. Let $x \in \mathbb{R}$. Define the sequence $(x_n)_{n \ge 1}$ by $x_n = \dfrac{E(x) + E(2x) + E(3x) + \dots + E(nx)}{n^2}$ ($E$ denotes the integer part, i.e. the floor function).
   (a) Bound $(x_n)_{n\ge1}$ between two sequences that converge to the same limit.
   (b) Deduce that $(x_n)_{n \ge 1}$ converges and find its limit.
2. Consider the sequence $(u_n)_{n \in \mathbb{N}^*}$ defined by $u_n = \dfrac{1}{n+1} + \dfrac{1}{n+2} + \dots + \dfrac{1}{2n}$.
   (a) Show that $(u_n)$ is increasing.
   (b) Show that $(u_n)$ is bounded above.
   (c) Show that $(u_n)$ converges and that its limit $l$ satisfies $\frac12 \le l \le 1$.
3. Let $(u_n)_{n\ge0}$ be the sequence defined by $u_0 \in \,]0, 1]$ and $u_{n+1} = \dfrac{u_n}{2} + \dfrac{(u_n)^2}{4}$.
   (a) Show that $\forall n \in \mathbb{N}$, $u_n > 0$.
   (b) Show that $\forall n \in \mathbb{N}$, $u_n \le 1$.
   (c) Show that the sequence is monotonic. Deduce that it converges.
   (d) Find the limit of $(u_n)_{n \ge 0}$.
4. Define two sequences $(u_n)_{n\ge1}$ and $(v_n)_{n\ge1}$ by $u_n = \displaystyle\sum_{k=1}^{n} \frac{1}{k^3}$ and $v_n = u_n + \dfrac{1}{n^2}$. Show that $(u_n)$ and $(v_n)$ are adjacent sequences.
5. Define the sequences $(x_n)$, $(y_n)$ and $(z_n)$ by: $x_n = \dfrac{3n+2}{2n-3}$, $y_n = \dfrac{n^2 + (-1)^n}{\sin(n) + 2n^2}$ and $z_n = \sqrt{2n+1} - \sqrt{n+1}$.
   (a) Find the limit of $(x_n)$ and justify your answer using the definition.
   (b) Find the limit of $(y_n)$ and justify your answer using the definition.
   (c) Find the limit of $(z_n)$ and justify your answer using the definition.

## Exercise 3 (4 points)

1. Give the definitions of an open subset and a closed subset of $\mathbb{R}$.
2. Let $A$ be a subset of $\mathbb{R}$.
   (a) When is $x \in \mathbb{R}$ said to be an adherent point of $A$?
   (b) When is $x \in A$ said to be an interior point of $A$?
3. Let $A = \left\{\frac1n,\ n \in \mathbb{N}^*\right\}$.
   (a) Is 0 an adherent point of $A$? Justify your answer.
   (b) Is $\frac12$ an interior point of $A$? Justify your answer.


# Corrigé

## Exercise 1

**1. (a)** For even $n = 2p$, $2 + \frac{1}{2p}$ decreases from $\frac52$ (at $n = 2$) to 2. For odd $n = 2p+1$, $2 - \frac{1}{2p+1}$ increases from 1 (at $n = 1$) to 2. So $1 \le a \le \frac52$ for every $a \in A$: $A$ is **bounded**, $\sup A = \max A = \frac52$ and $\inf A = \min A = 1$.

**(b)** $\sin x = \frac12 \iff x = \frac\pi6 + 2k\pi$ or $x = \frac{5\pi}6 + 2k\pi$, $k \in \mathbb{Z}$. As $k$ runs through $\mathbb{Z}$, $B$ is **neither bounded above nor bounded below**.

**(c)** $h(x) = \frac{x}{1+x} = 1 - \frac{1}{1+x}$ is strictly increasing on $]0, +\infty[$, with $\lim_{0} h = 0$ and $\lim_{+\infty} h = 1$. So $D = \,]0, 1[$: $D$ is **bounded**, $\sup D = 1$, $\inf D = 0$, bounds not attained (no greatest or least element).

**(d)** $k(x) = \frac{x}{x-1} = 1 + \frac{1}{x - 1}$. For $x \in \,]0, 1[$, $x - 1 \in \,]-1, 0[$, so $\frac{1}{x-1} \in \,]-\infty, -1[$ and $k(x) \in \,]-\infty, 0[$; $k$ is continuous and strictly decreasing, with limit $0$ at $0$ and $-\infty$ at $1^-$. So $E = \,]-\infty, 0[$: $E$ is **bounded above**, $\sup E = 0$ (not attained), and **not bounded below**.

**2. (a)** Write $x = \frac{x+y}{2} + \frac{x-y}{2}$ and $y = \frac{x+y}{2} - \frac{x-y}{2}$. By the triangle inequality,
$$|x| \le \frac{|x+y| + |x-y|}{2}, \qquad |y| \le \frac{|x+y| + |x-y|}{2}.$$
Adding: $|x| + |y| \le |x+y| + |x-y|$.

**(b)** Let $x, y \ge 0$; by symmetry we may assume $x \ge y$. Then $\sqrt{xy} \ge \sqrt{y\cdot y} = y$, so
$$\left(\sqrt x - \sqrt y\right)^2 = x + y - 2\sqrt{xy} \le x + y - 2y = x - y = |x - y| .$$
Taking square roots (an increasing function): $\left|\sqrt x - \sqrt y\right| \le \sqrt{|x-y|}$.

## Exercise 2

**1. (a)** For every real $t$, $t - 1 < E(t) \le t$. With $t = kx$ and summing for $k = 1, \dots, n$:
$$x\frac{n(n+1)}{2} - n < \sum_{k=1}^{n} E(kx) \le x\frac{n(n+1)}{2}.$$
Dividing by $n^2$:
$$\frac{x(n+1)}{2n} - \frac1n < x_n \le \frac{x(n+1)}{2n}.$$
**(b)** Both bounding sequences tend to $\frac{x}{2}$. By the squeeze theorem, $(x_n)$ converges and $\lim x_n = \dfrac{x}{2}$.

**2. (a)** $u_n = \displaystyle\sum_{k=n+1}^{2n}\frac1k$, so
$$u_{n+1} - u_n = \frac{1}{2n+1} + \frac{1}{2n+2} - \frac{1}{n+1} = \frac{1}{2n+1} - \frac{1}{2n+2} > 0 .$$
$(u_n)$ is strictly increasing.

**(b)** $u_n$ is a sum of $n$ terms, each $\le \frac{1}{n+1}$: $u_n \le \frac{n}{n+1} \le 1$.

**(c)** Being increasing and bounded above, $(u_n)$ converges to some $l$. Moreover each of the $n$ terms is $\ge \frac{1}{2n}$, so $u_n \ge \frac12$. Passing to the limit in $\frac12 \le u_n \le 1$: $\frac12 \le l \le 1$. (One can show that $l = \ln 2$.)

**3. (a)** Induction: $u_0 > 0$ and if $u_n > 0$, $u_{n+1} = \frac{u_n}{2} + \frac{u_n^2}{4} > 0$.
**(b)** Induction: if $0 < u_n \le 1$, $u_{n+1} \le \frac12 + \frac14 \le 1$.
**(c)** $u_{n+1} - u_n = \frac{u_n(u_n - 2)}{4} < 0$: the sequence is decreasing and bounded below by 0, hence convergent.
**(d)** Its limit $\ell \in [0, 1]$ satisfies $\ell = \frac\ell2 + \frac{\ell^2}4$, i.e. $\ell(\ell - 2) = 0$, so $\ell = 0$.

**4.** $u_{n+1} - u_n = \frac{1}{(n+1)^3} > 0$: $(u_n)$ is increasing. Next
$$v_{n+1} - v_n = \frac{1}{(n+1)^3} + \frac{1}{(n+1)^2} - \frac{1}{n^2} = \frac{n^2 + n^2(n+1) - (n+1)^3}{n^2(n+1)^3} = \frac{-n^2 - 3n - 1}{n^2(n+1)^3} < 0 :$$
$(v_n)$ is decreasing. Finally $v_n - u_n = \frac{1}{n^2} \to 0$. The sequences $(u_n)$ and $(v_n)$ are **adjacent**.

**5. (a)** $\lim x_n = \frac32$. For $n \ge 2$ ($2n - 3 > 0$):
$$\left|x_n - \frac32\right| = \left|\frac{2(3n+2) - 3(2n-3)}{2(2n-3)}\right| = \frac{13}{2(2n-3)} .$$
Let $\varepsilon > 0$. We have $\frac{13}{2(2n-3)} < \varepsilon \iff n > \frac32 + \frac{13}{4\varepsilon}$. With $N = \max\left(2,\ E\left(\frac32 + \frac{13}{4\varepsilon}\right) + 1\right)$, for $n \ge N$: $\left|x_n - \frac32\right| < \varepsilon$.

**(b)** $\lim y_n = \frac12$. For $n \ge 1$:
$$y_n - \frac12 = \frac{2n^2 + 2(-1)^n - \sin n - 2n^2}{2(2n^2 + \sin n)} = \frac{2(-1)^n - \sin n}{2(2n^2 + \sin n)} .$$
The numerator is at most 3 in absolute value and $2n^2 + \sin n \ge 2n^2 - 1 \ge n^2$, so $\left|y_n - \frac12\right| \le \frac{3}{2n^2}$. Let $\varepsilon > 0$; with $N = E\left(\sqrt{\frac{3}{2\varepsilon}}\right) + 1$, for $n \ge N$: $\left|y_n - \frac12\right| < \varepsilon$.

**(c)** $\lim z_n = +\infty$. Using the conjugate expression, $z_n = \dfrac{n}{\sqrt{2n+1} + \sqrt{n+1}}$, and for $n \ge 1$, $\sqrt{2n+1} + \sqrt{n+1} \le 2\sqrt{3n}$, so $z_n \ge \dfrac{\sqrt n}{2\sqrt3}$. Let $A > 0$; with $N = E(12A^2) + 1$, for $n \ge N$: $z_n > A$.

## Exercise 3

**1.** A subset $X$ of $\mathbb{R}$ is **open** if for every $x \in X$ there is $\varepsilon > 0$ such that $]x - \varepsilon, x + \varepsilon[ \subset X$. It is **closed** if its complement $\mathbb{R} \setminus X$ is open.

**2. (a)** $x$ is **adherent** to $A$ if $\forall \varepsilon > 0$, $]x - \varepsilon, x + \varepsilon[ \,\cap\, A \neq \emptyset$.
**(b)** $x \in A$ is **interior** to $A$ if there is $\varepsilon > 0$ such that $]x - \varepsilon, x + \varepsilon[ \subset A$.

**3. (a) Yes.** Let $\varepsilon > 0$; by the Archimedean property there is $n \in \mathbb{N}^*$ with $n > \frac1\varepsilon$, so $0 < \frac1n < \varepsilon$ and $\frac1n \in \,]-\varepsilon, \varepsilon[ \,\cap\, A$. So 0 is adherent to $A$ (without belonging to $A$).

**(b) No.** Let $\varepsilon > 0$ and $\eta = \min\left(\varepsilon, \frac16\right)$. The real $t = \frac12 - \frac\eta2$ lies in $]\frac12 - \varepsilon, \frac12 + \varepsilon[$ and satisfies $\frac13 < t < \frac12$; so it is not of the form $\frac1n$ for any $n$ (there is no $\frac1n$ strictly between $\frac13$ and $\frac12$). No interval centred at $\frac12$ is contained in $A$: $\frac12$ is not interior to $A$.
