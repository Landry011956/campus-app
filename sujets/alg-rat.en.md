---
lang: en
ue: STI 1071
matiere: General algebra
ecole: ENSPY · University of Yaoundé I
filiere: MSP · Level 1
type: rat
annee: 2025-2026
date: February 2026
duree: 3 h
examinateur: Pr Bouetou Bouetou T.
citation: It is not because things are difficult that we do not dare; it is because we do not dare that they are difficult.
auteur: Seneca, Letters to Lucilius
---

# Sujet

## Course questions (5 pts)

1. Let $a$ and $b \in \mathbb{Z}$. Prove that if $a \equiv b\ [n]$, then $\gcd(a, n) = \gcd(b, n)$. *(1 pt)*
2. Let $m \in \mathbb{N}$. Prove that if $m$ is not prime, then $m\mathbb{Z}$ is not a prime ideal of $\mathbb{Z}$. Deduce all the prime ideals of $\mathbb{Z}$. *(1.5 pt)*
3. Using the expansion of $(1 + x)^n$, compute the following sums *(1.5 pt)*:
$$\sum_{k=0}^{n} (-1)^k C_n^k \qquad\text{and}\qquad \sum_{k=0}^{n} \frac{1}{k+1}\, C_n^k .$$
4. Let $\sigma \in S_9$ be defined by $\sigma = \begin{pmatrix} 1&2&3&4&5&6&7&8&9\\ 4&7&2&8&3&5&6&1&9 \end{pmatrix}$.
   a. Compute $\sigma^{2347}$. *(1 pt)*

## Exercise 1 (3 pts)

Let $E$ be a non-empty set. Consider the ring $(\mathcal{P}(E), \triangle, \cap)$, where $\mathcal{P}(E)$ is the set of subsets of $E$. While checking that this triple is a ring, Jules had trouble finding the identity element of the abelian group $(\mathcal{P}(E), \triangle)$ and proving distributivity.

1. Help Jules. *(1.5 pt)*
2. Show that this ring is commutative. *(0.5 pt)*
3. Show that the ring is unital. *(0.5 pt)*
4. Show that the ring is not an integral domain. *(0.5 pt)*

## Problem (6 pts)

Let $(E, \le)$ and $(F, \le)$ be two ordered sets and let $f : E \to F$. The map $f$ is called a **similarity** (or an order isomorphism) if $f$ is bijective and $x \le y \iff f(x) \le f(y)$.

1. Show that $f$ is a similarity if and only if $f$ is bijective and $f$ and $f^{-1}$ are increasing. *(1 pt)*
2. Construct an increasing bijection from an ordered set $(E, \le)$ to an ordered set $(F, \le)$ that is not a similarity.
3. Show that if $(E, \le)$ and $(F, \le)$ are totally ordered and $f$ is bijective and increasing, then $f$ is a similarity. *(1 pt)*
4. Let $f$ be a similarity from $E$ onto $F$. Show that:
   a) $(E, \le)$ is totally ordered if and only if $(F, \le)$ is totally ordered; *(0.75 pt)*
   b) $(E, \le)$ is well ordered if and only if $(F, \le)$ is well ordered; *(0.75 pt)*
   c) if $m$ is a maximal element of $E$, then $f(m)$ is a maximal element of $F$; *(0.5 pt)*
   d) if $A$ is a non-empty subset of $E$ with least upper bound $M \in E$, then $f(M) = \sup_F f(A)$. *(1 pt)*

## The engineer's touch (6 pts)

Let $(G, \cdot)$ be a group with identity element $e$ and $\mathcal{R}$ an equivalence relation on $G$, left-compatible with the operation of $G$, that is, such that for all $x, x', y \in G$:
$$x \,\mathcal{R}\, x' \implies (y\cdot x) \,\mathcal{R}\, (y\cdot x').$$
For $x \in G$, let $Cl_{\mathcal{R}}(x)$ denote the equivalence class of $x$ modulo $\mathcal{R}$.

1. Show that $Cl_{\mathcal{R}}(e)$ is a subgroup of $G$. *(1 pt)*
2. Prove that: $\forall x, x' \in G$, $\big(x \,\mathcal{R}\, x' \iff x^{-1}x' \in Cl_{\mathcal{R}}(e)\big)$. *(1 pt)*
3. Deduce that $\forall x \in G$, $Cl_{\mathcal{R}}(x) = x\cdot Cl_{\mathcal{R}}(e)$, where $x\cdot Cl_{\mathcal{R}}(e) = \{x\cdot y \;;\; y \in Cl_{\mathcal{R}}(e)\}$. *(1 pt)*
4. Conversely, let $H$ be a subgroup of $G$ and $\mathcal{R}_H$ the relation on $G$ defined by: $\forall x, x' \in G$, $x \,\mathcal{R}_H\, x' \iff x^{-1}x' \in H$.
   a) Show that $\mathcal{R}_H$ is an equivalence relation on $G$, left-compatible with the operation of $G$. *(1.5 pt)*
   b) Show that $H = Cl_{\mathcal{R}_H}(e)$. *(1.5 pt)*


# Corrigé

## Course questions

**1.** Suppose $a \equiv b\ [n]$: there is $k \in \mathbb{Z}$ with $a = b + kn$. Let $d_1 = \gcd(a, n)$ and $d_2 = \gcd(b, n)$.

- $d_2 \mid b$ and $d_2 \mid n$, so $d_2 \mid b + kn = a$. Thus $d_2$ divides $a$ and $n$, so $d_2 \mid d_1$. (1)
- $d_1 \mid a$ and $d_1 \mid n$, so $d_1 \mid a - kn = b$. Thus $d_1$ divides $b$ and $n$, so $d_1 \mid d_2$. (2)

By (1) and (2), and since $d_1, d_2 \ge 0$: $d_1 = d_2$, that is, $\gcd(a, n) = \gcd(b, n)$.

**2.** *Reminder:* an ideal $P$ of a commutative ring $A$ is **prime** if $P \neq A$ and, for all $a, b \in A$, $ab \in P \implies a \in P$ or $b \in P$.

*If $m$ is not prime, $m\mathbb{Z}$ is not prime* (for $m \ge 1$):
- if $m = 1$, $m\mathbb{Z} = \mathbb{Z}$, which is not prime by definition;
- if $m \ge 2$ is not prime, it can be written $m = pq$ with $1 < p, q < m$. Then $pq = m \in m\mathbb{Z}$, but $p \notin m\mathbb{Z}$ and $q \notin m\mathbb{Z}$ (they are integers strictly between $0$ and $m$, so not multiples of $m$). Hence $m\mathbb{Z}$ is not prime.

*Conversely, if $p$ is prime, $p\mathbb{Z}$ is prime:* $p\mathbb{Z} \neq \mathbb{Z}$ since $1 \notin p\mathbb{Z}$. If $ab \in p\mathbb{Z}$, then $p \mid ab$; by Euclid's lemma ($p$ prime), $p \mid a$ or $p \mid b$, that is, $a \in p\mathbb{Z}$ or $b \in p\mathbb{Z}$.

*Conclusion:* every ideal of $\mathbb{Z}$ is of the form $m\mathbb{Z}$ with $m \in \mathbb{N}$. The case $m = 0$ gives $\{0\}$, which is prime because $\mathbb{Z}$ is an integral domain ($ab = 0 \Rightarrow a = 0$ or $b = 0$). The prime ideals of $\mathbb{Z}$ are therefore
$$\{0\}\quad\text{and}\quad p\mathbb{Z}\ \text{ with } p \text{ a prime number}.$$

**3.** By the binomial formula, for every real $x$:
$$(1 + x)^n = \sum_{k=0}^{n} C_n^k\, x^k .$$

- For $x = -1$: $\displaystyle\sum_{k=0}^{n} (-1)^k C_n^k = (1 - 1)^n = 0$ (for $n \ge 1$).
- Integrating between $0$ and $1$:
$$\int_0^1 (1+x)^n\,dx = \sum_{k=0}^{n} C_n^k \int_0^1 x^k\,dx \iff \left[\frac{(1+x)^{n+1}}{n+1}\right]_0^1 = \sum_{k=0}^{n} C_n^k \left[\frac{x^{k+1}}{k+1}\right]_0^1 .$$
Hence
$$\sum_{k=0}^{n} (-1)^k C_n^k = 0 \qquad\text{and}\qquad \sum_{k=0}^{n} \frac{1}{k+1}\, C_n^k = \frac{2^{n+1} - 1}{n+1} .$$

**4. a.** We have $\sigma = (1\,4\,8)(2\,7\,6\,5\,3)$ (product of disjoint cycles of lengths 3 and 5), so $\sigma$ has order $\operatorname{lcm}(3, 5) = 15$: $\sigma^{15} = \mathrm{Id}$. Since $2347 = 156 \times 15 + 7$,
$$\sigma^{2347} = (\sigma^{15})^{156}\circ\sigma^{7} = \sigma^{7} = \begin{pmatrix} 1&2&3&4&5&6&7&8&9\\ 4&6&7&8&2&3&5&1&9 \end{pmatrix}$$
(the detailed computation of $\sigma^7$ is in the solutions of the final exam).

## Exercise 1

Recall that $X \triangle Y = (X \setminus Y) \cup (Y \setminus X) = (X \cap Y^c) \cup (Y \cap X^c)$, where $Y^c = C_E^{Y}$ is the complement of $Y$ in $E$.

**1. Identity element of $(\mathcal{P}(E), \triangle)$.** If there is an identity $A$, then in particular $\emptyset \triangle A = \emptyset$, that is, $(\emptyset \setminus A) \cup (A \setminus \emptyset) = A = \emptyset$. Conversely, for every $X \in \mathcal{P}(E)$, $X \triangle \emptyset = (X \setminus \emptyset) \cup (\emptyset \setminus X) = X$. So **$\emptyset$ is the identity element** of $(\mathcal{P}(E), \triangle)$. (Each $X$ is its own inverse: $X \triangle X = \emptyset$.)

**Distributivity of $\cap$ over $\triangle$.** Let $A, B, C \in \mathcal{P}(E)$. On one hand, by distributivity of $\cap$ over $\cup$:
$$A \cap (B \triangle C) = A \cap \big[(B \cap C^c) \cup (C \cap B^c)\big] = (A \cap B \cap C^c) \cup (A \cap C \cap B^c).$$
On the other hand, with $(A \cap C)^c = A^c \cup C^c$:
$$\begin{aligned}(A \cap B) \triangle (A \cap C) &= \big[(A \cap B) \cap (A^c \cup C^c)\big] \\ &\quad \cup \big[(A \cap C) \cap (A^c \cup B^c)\big].\end{aligned}$$
Since $A \cap A^c = \emptyset$, what remains is
$$(A \cap B) \triangle (A \cap C) = (A \cap B \cap C^c) \cup (A \cap C \cap B^c) = A \cap (B \triangle C).$$
As $\cap$ is commutative, right distributivity follows. Hence $\cap$ distributes over $\triangle$.

**2.** For $A, B \in \mathcal{P}(E)$: $A \cap B = \{x \mid x \in A \text{ and } x \in B\} = B \cap A$. The ring is **commutative**.

**3.** We look for $U \in \mathcal{P}(E)$ with $U \cap X = X$ for every $X \in \mathcal{P}(E)$, that is, $X \subset U$ for every $X$. With $X = E$: $E \subset U \subset E$, so $U = E$. Conversely $E \cap X = X$ for every $X \subset E$. The ring is **unital**, with unit $E$.

**4.** If $E$ has at least two elements $a \neq b$, then $\{a\} \neq \emptyset$, $\{b\} \neq \emptyset$, but $\{a\} \cap \{b\} = \emptyset$ (the zero of the ring). So there are zero divisors: the ring **is not an integral domain**. More generally, for every subset $A$ with $\emptyset \neq A \neq E$, we have $A \cap A^c = \emptyset$.

*Remark:* if $E$ is a singleton, $\mathcal{P}(E) = \{\emptyset, E\}$ is isomorphic to the field $\mathbb{Z}/2\mathbb{Z}$, hence an integral domain; the statement implicitly assumes that $E$ has at least two elements.

## Problem

**1.** *Direct implication.* If $f$ is a similarity, $f$ is bijective by definition. If $x \le y$ then $f(x) \le f(y)$: $f$ is increasing. Let $u, v \in F$ with $u \le v$; set $x = f^{-1}(u)$, $y = f^{-1}(v)$. Then $f(x) \le f(y)$, so $x \le y$ (similarity), that is, $f^{-1}(u) \le f^{-1}(v)$: $f^{-1}$ is increasing.

*Converse.* Suppose $f$ is bijective and $f$, $f^{-1}$ are increasing. If $x \le y$, then $f(x) \le f(y)$ ($f$ increasing). If $f(x) \le f(y)$, then $x = f^{-1}(f(x)) \le f^{-1}(f(y)) = y$ ($f^{-1}$ increasing). So $x \le y \iff f(x) \le f(y)$: $f$ is a similarity.

**2.** Take $E = \{1, 2\}$ with the **discrete** order (equality: $x \le_E y \iff x = y$) and $F = \{1, 2\}$ with the **usual** order. Let $f : E \to F$, $f(x) = x$.
- $f$ is bijective (it is the identity of $\{1, 2\}$).
- $f$ is increasing: if $x \le_E y$, then $x = y$, so $f(x) = f(y)$ and $f(x) \le_F f(y)$.
- But $f(1) = 1 \le_F 2 = f(2)$ whereas $1 \not\le_E 2$.

So $f$ is bijective and increasing but not a similarity.

**3.** By 1., it suffices to show that $f^{-1}$ is increasing. Let $u \le v$ in $F$, $x = f^{-1}(u)$, $y = f^{-1}(v)$. Since $E$ is totally ordered, $x \le y$ or $y < x$. If we had $y < x$ ($y \le x$ and $y \neq x$), monotonicity of $f$ would give $v \le u$, so $u = v$ by antisymmetry, then $x = y$ by injectivity: contradiction. Hence $x \le y$, that is, $f^{-1}(u) \le f^{-1}(v)$: $f$ is a similarity.

**4. a)** Suppose $E$ is totally ordered. Let $u, v \in F$; write $u = f(x)$, $v = f(y)$. We have $x \le y$ or $y \le x$, so $u \le v$ or $v \le u$ ($f$ increasing): $F$ is totally ordered. The converse follows by applying this result to the similarity $f^{-1} : F \to E$.

**b)** Suppose $E$ is well ordered (every non-empty subset has a least element). Let $B \subset F$ be non-empty; $A = f^{-1}(B)$ is a non-empty subset of $E$, which has a least element $m_A$. For every $y \in B$, $y = f(x)$ with $x \in A$, and $m_A \le x$ gives $f(m_A) \le y$. Since $f(m_A) \in B$, it is the least element of $B$: $F$ is well ordered. The converse follows with $f^{-1}$.

**c)** Let $m$ be a maximal element of $E$ and $z \in F$ with $f(m) \le z$. Write $z = f(x_0)$. Then $f(m) \le f(x_0)$ gives $m \le x_0$ (similarity), so $x_0 = m$ ($m$ maximal), hence $z = f(m)$. Thus $f(m)$ is a maximal element of $F$.

**d)** Let $M = \sup A$.
- *$f(M)$ is an upper bound of $f(A)$:* for $y = f(x) \in f(A)$, $x \le M$ so $y \le f(M)$.
- *It is the least upper bound:* let $i \in F$ be an upper bound of $f(A)$. For every $x \in A$, $f(x) \le i$, so $x \le f^{-1}(i)$ ($f^{-1}$ increasing): $f^{-1}(i)$ is an upper bound of $A$, so $M \le f^{-1}(i)$ and $f(M) \le i$.

Hence $f(M) = \sup_F f(A)$.

## The engineer's touch

**1.** $\mathcal{R}$ is reflexive, so $e \,\mathcal{R}\, e$ and $e \in Cl_{\mathcal{R}}(e)$: this class is non-empty. Let $x, y \in Cl_{\mathcal{R}}(e)$; let us show that $xy^{-1} \in Cl_{\mathcal{R}}(e)$.

- $y \,\mathcal{R}\, e$; by left compatibility (multiplying by $y^{-1}$): $y^{-1}y \,\mathcal{R}\, y^{-1}e$, i.e. $e \,\mathcal{R}\, y^{-1}$.
- Multiplying on the left by $x$: $x \,\mathcal{R}\, xy^{-1}$.
- Since $x \,\mathcal{R}\, e$, by symmetry and transitivity: $xy^{-1} \,\mathcal{R}\, e$.

So $xy^{-1} \in Cl_{\mathcal{R}}(e)$: **$Cl_{\mathcal{R}}(e)$ is a subgroup of $G$**.

**2.** Let $x, x' \in G$. If $x \,\mathcal{R}\, x'$, multiplying on the left by $x^{-1}$: $e \,\mathcal{R}\, x^{-1}x'$, so $x^{-1}x' \in Cl_{\mathcal{R}}(e)$. Conversely, if $e \,\mathcal{R}\, x^{-1}x'$, multiplying on the left by $x$: $x \,\mathcal{R}\, x'$. Hence
$$x \,\mathcal{R}\, x' \iff x^{-1}x' \in Cl_{\mathcal{R}}(e).$$

**3.** Let $x \in G$.
- If $y \in Cl_{\mathcal{R}}(x)$, then $x \,\mathcal{R}\, y$, so $x^{-1}y \in Cl_{\mathcal{R}}(e)$ by 2., and $y = x\,(x^{-1}y) \in x\cdot Cl_{\mathcal{R}}(e)$.
- If $z = xy$ with $y \in Cl_{\mathcal{R}}(e)$, then $x^{-1}z = y \in Cl_{\mathcal{R}}(e)$, so $x \,\mathcal{R}\, z$ by 2., that is, $z \in Cl_{\mathcal{R}}(x)$.

By double inclusion, $Cl_{\mathcal{R}}(x) = x\cdot Cl_{\mathcal{R}}(e)$.

**4. a)** *Reflexivity:* $x^{-1}x = e \in H$, so $x \,\mathcal{R}_H\, x$.
*Symmetry:* if $x^{-1}x' \in H$, then its inverse $(x^{-1}x')^{-1} = x'^{-1}x \in H$, so $x' \,\mathcal{R}_H\, x$.
*Transitivity:* if $x^{-1}y \in H$ and $y^{-1}z \in H$, then $(x^{-1}y)(y^{-1}z) = x^{-1}z \in H$, so $x \,\mathcal{R}_H\, z$.
*Left compatibility:* if $x^{-1}x' \in H$ and $y \in G$, then $(yx)^{-1}(yx') = x^{-1}y^{-1}yx' = x^{-1}x' \in H$, so $yx \,\mathcal{R}_H\, yx'$.

So $\mathcal{R}_H$ is an equivalence relation, left-compatible with the operation of $G$.

**4. b)** For $x \in G$: $x \in Cl_{\mathcal{R}_H}(e) \iff e \,\mathcal{R}_H\, x \iff e^{-1}x = x \in H$. Hence $H = Cl_{\mathcal{R}_H}(e)$.
