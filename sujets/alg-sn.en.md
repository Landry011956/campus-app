---
lang: en
ue: STI 1071
matiere: General algebra
ecole: ENSPY · University of Yaoundé I
filiere: MSP · Level 1
type: sn
annee: 2025-2026
date: January 2026
duree: 3 h
examinateur: Pr Bouetou Bouetou T.
citation: It is by logic that we prove, but by intuition that we discover.
auteur: Henri Poincaré, Science and Method (1908)
---

# Sujet

## Course questions (2 pts)

Let $\sigma \in S_9$ be defined by $\sigma = \begin{pmatrix} 1&2&3&4&5&6&7&8&9\\ 4&7&2&8&3&5&6&1&9 \end{pmatrix}$.

a. Find the parity of $\sigma$. *(1 pt)*
b. Compute $\sigma^{2347}$. *(1 pt)*

## Exercise 1 (3 pts)

1. Solve in $\mathbb{Z}$: $\begin{cases} ab + c = 2026 \\ a + bc = 2025 \end{cases}$
2. If $x + \sqrt{x} = 4$, compute $x + \dfrac{16}{x}$.

## Exercise 2 (5 pts) — Going further with groups

Let $G$ be a group with identity element $e$.

1. Consider the map $f$ from $G$ to $G$ defined by $f(x) = x^{-1}$, the inverse of $x$. Check that $f$ is an automorphism of $G$ if and only if $G$ is an abelian group. *(1 pt)*
2. From now on, assume that $x^2 = e$ for every $x \in G$.
   a. Show that $G$ is abelian. *(0.75 pt)*
   b. Show that a subset $H$ of $G$ is a subgroup of $G$ if and only if $H$ is a closed subset of $G$ (recall that $H$ is closed if $\forall x, y \in H$, $xy \in H$). *(1 pt)*
   c. Let $H$ be any subgroup of $G$ and $a$ an element of $G$ not in $H$. Show that:
      i. $H \cap aH = \emptyset$ *(0.75 pt)*
      ii. $H \cup aH$ is a subgroup $K$ of $G$ *(1 pt)*
      iii. If $H$ has order $p$, what is the order of $K$? *(0.5 pt)*

## Problem (6 pts) — An introduction to rings, to be developed in the next assessment

1. Define an ideal. *(0.5 pt)*
2. What is the difference between an ideal and a subring? *(0.5 pt)*
3. The set of Gaussian integers, denoted $\mathbb{Z}[i]$, is the set of complex numbers of the form $a + ib$ with $a, b \in \mathbb{Z}$.
   i. Prove that $\mathbb{Z}[i]$, with the usual addition and multiplication of $\mathbb{C}$, is a ring. *(2 pts)*
   ii. For every complex number $z$, let $N(z) = z\bar z$.
      a) Prove that $N(zz') = N(z)N(z')$ for all complex numbers $z$ and $z'$. *(0.75 pt)*
      b) Prove that $N(z)$ is a natural number for every Gaussian integer $z$. *(0.5 pt)*
      c) Let $z$ be an invertible Gaussian integer; deduce from the previous questions that $N(z) = 1$. *(1 pt)*
      d) What are the invertible elements of $\mathbb{Z}[i]$? *(1 pt)*
      e) Is $\mathbb{Z}[i]$ a field? *(0.25 pt)*

## The engineer's touch (4 pts)

Let $G$ be a multiplicative group with identity element $e$. A set $E$ is called a $G$-set if the following conditions hold:

i. $E$ is non-empty;
ii. there is a map $\phi : G \times E \to E$ such that:
   - $\phi(e, x) = x$ for every $x \in E$;
   - $\phi(ab, x) = \phi\big(a, \phi(b, x)\big)$ for all $a, b \in G$, $x \in E$.

1. Show that $G$ is a $G$-set for the map $\phi$ defined by $\phi(a, x) = axa^{-1}$. *(1 pt)*
2. Let $E$ be a $G$-set (with map $\phi$). For every $a \in G$, define $\theta_a : E \to E$, $\theta_a(x) = \phi(a, x)$. Show that $\theta_a$ is bijective for every $a \in G$. *(1 pt)*
3. Let $G_E$ be the group of permutations of $E$ (the operation of $G_E$ is composition of maps). Let $\psi : G \to G_E$, $\psi(a) = \theta_a$. Show that $\psi$ is a group homomorphism. Describe the kernel of $\psi$. *(1.5 pt)*
4. Let $N = \{a \in G \mid \phi(a, x) = x \ \ \forall x \in E\}$, where $E$ is the $G$-set of questions 2) and 3). Show that $N$ is a normal subgroup of $G$. *(0.5 pt)*


# Corrigé

## Course questions

**a. Parity of $\sigma$.** We read $\sigma(1)=4$, $\sigma(4)=8$, $\sigma(8)=1$ and $\sigma(2)=7$, $\sigma(7)=6$, $\sigma(6)=5$, $\sigma(5)=3$, $\sigma(3)=2$, $\sigma(9)=9$. Decomposing into disjoint cycles:
$$\sigma = (1\,4\,8)(2\,7\,6\,5\,3).$$
A cycle of length $k$ has signature $(-1)^{k-1}$, so
$$\varepsilon(\sigma) = (-1)^{3-1}\times(-1)^{5-1} = 1 .$$
Hence $\sigma$ is **even**.

**b. Computing $\sigma^{2347}$.** Let $\sigma_1 = (1\,4\,8)$ and $\sigma_2 = (2\,7\,6\,5\,3)$; they commute (disjoint supports) and $\sigma = \sigma_1\circ\sigma_2$. The order of $\sigma$ is $\operatorname{lcm}(3, 5) = 15$. Since $2347 = 15 \times 156 + 7$,
$$\sigma^{2347} = (\sigma^{15})^{156}\circ\sigma^{7} = \sigma^{7} = \sigma_1^{7}\circ\sigma_2^{7}.$$
Now $\sigma_1^{7} = (\sigma_1^{3})^{2}\circ\sigma_1 = \sigma_1$ and $\sigma_2^{7} = \sigma_2^{5}\circ\sigma_2^{2} = \sigma_2^{2} = (2\,6\,3\,7\,5)$. Hence $\sigma^{2347} = \sigma_1\circ\sigma_2^{2}$, that is
$$\sigma^{2347} = \begin{pmatrix} 1&2&3&4&5&6&7&8&9\\ 4&6&7&8&2&3&5&1&9 \end{pmatrix}.$$

## Exercise 1

**1.** Let (1): $ab + c = 2026$ and (2): $a + bc = 2025$. Subtracting (1) − (2):
$$ab - a - bc + c = 1 \iff a(b-1) - c(b-1) = 1 \iff (b-1)(a-c) = 1 .$$
Since $a, b, c \in \mathbb{Z}$, the only possibilities are:

- **Case I:** $b - 1 = 1$ and $a - c = 1$, so $b = 2$. Then (1) gives $2a + c = 2026$ and with $a - c = 1$ we get $3a = 2027$, so $a = \frac{2027}{3} \notin \mathbb{Z}$: impossible.
- **Case II:** $b - 1 = -1$ and $a - c = -1$, so $b = 0$. Then (1) gives $c = 2026$, then $a = c - 1 = 2025$. Check (2): $2025 + 0 = 2025$.

$$S_{\mathbb{Z}^3} = \{(2025,\ 0,\ 2026)\}.$$

**2.** We have $x > 0$ (since $\sqrt{x}$ exists and $x = 0$ does not satisfy the equation). From $x + \sqrt{x} = 4$ we get $x - 4 = -\sqrt{x}$, so $(x-4)^2 = x$. Then
$$x + \frac{16}{x} = \left(\sqrt{x} - \frac{4}{\sqrt{x}}\right)^2 + 2\cdot\sqrt{x}\cdot\frac{4}{\sqrt{x}} = \frac{(x-4)^2}{x} + 8 = \frac{x}{x} + 8 = 9 .$$
$$x + \frac{16}{x} = 9 .$$

## Exercise 2

**1.** $f$ is always bijective: $f\circ f(x) = (x^{-1})^{-1} = x$, so $f\circ f = \mathrm{Id}_G$ and $f^{-1} = f$. It remains to see when $f$ is a homomorphism.

- *If $f$ is an automorphism, then $G$ is abelian.* For all $x, y \in G$: $f(xy) = f(x)f(y) = x^{-1}y^{-1}$, and by definition of the inverse $f(xy) = (xy)^{-1} = y^{-1}x^{-1}$. So $y^{-1}x^{-1} = x^{-1}y^{-1}$; taking inverses of both sides, $xy = yx$. $G$ is abelian.
- *If $G$ is abelian, then $f$ is an automorphism.* For all $x, y \in G$: $f(xy) = (xy)^{-1} = y^{-1}x^{-1} = x^{-1}y^{-1} = f(x)f(y)$. So $f$ is a bijective homomorphism from $G$ to $G$: an automorphism.

**2. a.** Let $x, y \in G$. Since $xy \in G$, $(xy)^2 = e$, so $xy = (xy)^{-1} = y^{-1}x^{-1}$. But $x^2 = e$ and $y^2 = e$ give $x^{-1} = x$ and $y^{-1} = y$. Hence $xy = yx$ for all $x, y \in G$: $G$ is abelian.

**2. b.** *Direct implication:* a subgroup is by definition closed under the operation of $G$, so it is a closed subset.

*Converse:* let $H$ be a **non-empty** closed subset of $G$.
- $H$ is closed under the operation (hypothesis). (∗)
- For every $h \in H$, $h^2 = e$ so $h^{-1} = h \in H$: $H$ is closed under inverses. (∗∗)
- $H \neq \emptyset$: let $x \in H$; then $x\cdot x = x^2 = e \in H$. (∗∗∗)

By (∗), (∗∗) and (∗∗∗), $H$ is a subgroup of $G$.

**2. c. i.** Suppose there is $x \in H \cap aH$. Then $x \in H$ and there is $h \in H$ with $x = ah$. Hence $a = xh^{-1}$; since $x, h \in H$ and $H$ is a subgroup, $a \in H$: this contradicts $a \notin H$. Therefore
$$H \cap aH = \emptyset .$$

**2. c. ii.** By 2.b, it suffices to show that $K = H \cup aH$ (non-empty) is a closed subset of $G$. Let $x, y \in K$; we use that $G$ is abelian and $a^2 = e$.

- If $x, y \in H$: $xy \in H \subset K$.
- If $x = ah \in aH$ and $y \in H$: $xy = a(hy) \in aH \subset K$ since $hy \in H$.
- If $x \in H$ and $y = ah' \in aH$: $xy = x a h' = a(xh') \in aH \subset K$.
- If $x = ah_1$ and $y = ah_2$ are in $aH$: $xy = a^2 h_1 h_2 = h_1h_2 \in H \subset K$.

So $\forall x, y \in K$, $xy \in K$: $K$ is a closed subset of $G$, hence **$K = H \cup aH$ is a subgroup of $G$**.

**2. c. iii.** Since $H \cap aH = \emptyset$, $|K| = |H| + |aH|$. The map $\varphi : H \to aH$, $h \mapsto ah$ is bijective:
- injective: $ah_1 = ah_2 \Rightarrow h_1 = h_2$ (multiplying on the left by $a^{-1}$);
- surjective: by definition, every $y \in aH$ is of the form $y = ah$ with $h \in H$.

So $|aH| = |H| = p$ and
$$|K| = 2p .$$

## Problem

**1.** An **ideal** $I$ of a commutative ring $A$ is a subset of $A$ such that:
- $I \neq \emptyset$;
- $\forall x, y \in I$, $x - y \in I$ ($I$ is a subgroup of $(A, +)$);
- $\forall a \in A$, $\forall x \in I$, $ax \in I$ (absorption).

**2.** A **subring** $S$ of $A$ contains the unit $1_A$ and is closed under difference and product ($\forall x, y \in S$, $x - y \in S$ and $xy \in S$). An **ideal** $I$ is closed under difference and **absorbs** multiplication by any element of $A$: $\forall a \in A$, $\forall x \in I$, $ax \in I$. In general an ideal does not contain $1_A$: if $1_A \in I$, then for every $a \in A$, $a = a\cdot 1_A \in I$, so $I = A$. Thus the only ideal that is also a subring is $A$ itself.

**3. i.** Let us show that $(\mathbb{Z}[i], +, \times)$ is a subring of $(\mathbb{C}, +, \times)$, hence a ring. Let $z = a + ib$ and $z' = a' + ib'$ with $a, b, a', b' \in \mathbb{Z}$.

- $1 = 1 + i\cdot 0 \in \mathbb{Z}[i]$ (and $0 = 0 + i\cdot 0 \in \mathbb{Z}[i]$).
- Difference: $z - z' = (a - a') + i(b - b') \in \mathbb{Z}[i]$ since $a - a', b - b' \in \mathbb{Z}$. In particular $\mathbb{Z}[i]$ is closed under addition and the opposite $-z = -a + i(-b)$ is in $\mathbb{Z}[i]$.
- Product: $zz' = (aa' - bb') + i(ab' + a'b) \in \mathbb{Z}[i]$ since $aa' - bb', ab' + a'b \in \mathbb{Z}$.
- The operations are those of $\mathbb{C}$, so they are associative, addition is commutative and multiplication distributes over addition.

Therefore $\mathbb{Z}[i]$ is a (commutative) ring.

**3. ii. a)** For all $z, z' \in \mathbb{C}$: $N(zz') = zz'\,\overline{zz'} = zz'\,\bar z\,\bar z' = (z\bar z)(z'\bar z') = N(z)N(z')$, by commutativity of multiplication in $\mathbb{C}$.

**b)** If $z = a + ib \in \mathbb{Z}[i]$, then $N(z) = (a + ib)(a - ib) = a^2 + b^2$. Since $a, b \in \mathbb{Z}$, $a^2 + b^2 \in \mathbb{N}$.

**c)** If $z$ is invertible in $\mathbb{Z}[i]$, there is $z' \in \mathbb{Z}[i]$ with $zz' = 1$. Then $N(z)N(z') = N(zz') = N(1) = 1$. Since $N(z)$ and $N(z')$ are natural numbers whose product is 1, $N(z) = N(z') = 1$.

**d)** Let $z = a + ib$ be invertible. Then $N(z) = a^2 + b^2 = 1$ with $a, b \in \mathbb{Z}$, so ($a^2 = 0$ and $b^2 = 1$) or ($a^2 = 1$ and $b^2 = 0$), that is, $z \in \{i, -i, 1, -1\}$. Conversely these four elements are invertible: $1\cdot 1 = 1$, $(-1)(-1) = 1$, $i\cdot(-i) = 1$. Hence
$$\mathbb{Z}[i]^{\times} = \{1,\ -1,\ i,\ -i\}.$$

**e)** No: $\mathbb{Z}[i]$ is not a field, because not all its non-zero elements are invertible (for example $2$, since $N(2) = 4 \neq 1$).

## The engineer's touch

**1.** $e \in G$ so $G \neq \emptyset$. For $x \in G$: $\phi(e, x) = exe^{-1} = x$. For $a, b, x \in G$:
$$\phi(ab, x) = (ab)x(ab)^{-1} = a\,(bxb^{-1})\,a^{-1} = a\,\phi(b, x)\,a^{-1} = \phi\big(a, \phi(b, x)\big).$$
So $G$ is a $G$-set for $\phi(a, x) = axa^{-1}$.

**2.** Let $a \in G$. Consider $\theta_{a^{-1}} : x \mapsto \phi(a^{-1}, x)$. For every $x \in E$:
$$\theta_a\circ\theta_{a^{-1}}(x) = \phi\big(a, \phi(a^{-1}, x)\big) = \phi(aa^{-1}, x) = \phi(e, x) = x,$$
$$\theta_{a^{-1}}\circ\theta_a(x) = \phi\big(a^{-1}, \phi(a, x)\big) = \phi(a^{-1}a, x) = \phi(e, x) = x.$$
So $\theta_a\circ\theta_{a^{-1}} = \theta_{a^{-1}}\circ\theta_a = \mathrm{Id}_E$: $\theta_a$ is bijective, with inverse $\theta_{a^{-1}}$, for every $a \in G$.

**3.** By 2., $\psi$ does take values in $G_E$. For $a, b \in G$ and $x \in E$:
$$\psi(ab)(x) = \theta_{ab}(x) = \phi(ab, x) = \phi\big(a, \phi(b, x)\big) = \theta_a\circ\theta_b(x) = \big(\psi(a)\circ\psi(b)\big)(x).$$
So $\psi(ab) = \psi(a)\circ\psi(b)$: $\psi$ is a group homomorphism.

*Kernel:* $\psi(a) = \mathrm{Id}_E \iff \forall x \in E,\ \theta_a(x) = x$, so
$$\ker\psi = \{a \in G \mid \phi(a, x) = x\ \ \forall x \in E\}.$$
It is the set of elements of $G$ that fix every point of $E$.

**4.** By 3., $N = \ker\psi$. The kernel of a group homomorphism is always a normal subgroup: if $n \in N$ and $g \in G$, then $\psi(gng^{-1}) = \psi(g)\circ\mathrm{Id}_E\circ\psi(g)^{-1} = \mathrm{Id}_E$, so $gng^{-1} \in N$. Hence **$N$ is a normal subgroup of $G$**.

*Remark:* in the example of question 1 ($E = G$, $\phi(a, x) = axa^{-1}$), $\phi(a, x) = x \iff ax = xa$; $N$ is then the **centre** of $G$.
