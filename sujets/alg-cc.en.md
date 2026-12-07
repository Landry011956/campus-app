---
lang: en
ue: STI 1071
matiere: General algebra
ecole: ENSPY · University of Yaoundé I
filiere: MSP · Level 1
type: cc
annee: 2025-2026
duree: 3 h
examinateur: Pr Bouetou Bouetou T.
citation: Pure mathematics is, in its way, the poetry of logical ideas.
auteur: Albert Einstein, tribute to Emmy Noether (1935)
---

# Sujet

## Course questions (7 pts)

1. Write the addition and multiplication tables of $\mathbb{Z}/8\mathbb{Z}$. *(2 pts)*
2. Which elements of $\mathbb{Z}/8\mathbb{Z}$ are invertible for multiplication? *(1 pt)*
3. Show that, in general, an element $\bar a$ of $\mathbb{Z}/n\mathbb{Z}$ ($a \in \mathbb{Z}$, $n \ge 2$) is invertible for multiplication if and only if $a$ and $n$ are coprime (that is, $\gcd(a, n) = 1$). *(1 pt)*
4. Find the order of each element of $\mathbb{Z}/12\mathbb{Z}$ for addition. *(1 pt)*
5. Find the order of each of the elements $\bar 1, \bar 2, \bar 6, \bar 9, \overline{10}, \overline{12}, \overline{-1}, \overline{-10}, \overline{-18}$ of $\mathbb{Z}/36\mathbb{Z}$ for multiplication. *(2 pts)*
6. Let $A \subset X$. The characteristic map of $A$ is the map $\chi_A$ defined by
$$\chi_A : X \to \{0, 1\},\qquad \chi_A(x) = \begin{cases} 1 & \text{if } x \in A \\ 0 & \text{otherwise.} \end{cases}$$
Show that the map $\chi$ from $\mathcal{P}(X)$ to $\{0, 1\}^X$ defined by $\chi(A) = \chi_A$ is a bijection. *(1.25 pt)*

## Exercise 1 (3.5 pts) — A little about equivalence relations

We identify the plane $\mathcal{P}$ with $\mathbb{C}$ and denote by $O$ the origin. On $\mathcal{P} \setminus \{O\}$ we define the relation $\mathfrak{L}$ by:
$$\forall A, B \in \mathcal{P} \setminus \{O\},\quad A \,\mathfrak{L}\, B \iff O, A \text{ and } B \text{ are collinear.}$$

1. Show that $\mathfrak{L}$ is an equivalence relation. *(0.75 pt)*
2. Let $A \in \mathcal{P} \setminus \{O\}$; find the class of $A$, denoted $\bar A$. *(0.75 pt)*
3. Deduce and draw: $\overline{-2 + 3i}$ and $\overline{\begin{pmatrix} 4 \\ -1 \end{pmatrix}}$. *(0.75 pt)*
4. Study the relative position of these 2 classes. *(0.75 pt)*
5. What is the quotient set $(\mathcal{P} \setminus \{O\}) / \mathfrak{L}$? *(0.5 pt)*

## Exercise 2 (5.5 pts) — Logic and groups

**I.** A logical argument is a sequence $P_1 ; P_2 ; \dots ; P_n ; P_{n+1}$ of propositions ($n \in \mathbb{N}$); the propositions $P_1, \dots, P_n$ are called the premises and the proposition $P_{n+1}$ is called the conclusion. It is called **valid** when it is impossible for all the premises to be true while the conclusion is false. An argument that is not valid is called a **fallacy**. The argument $P_1 ; \dots ; P_n ; P_{n+1}$ is also written $\dfrac{P_1 ; P_2 ; \dots ; P_n}{P_{n+1}}$.

State whether the following arguments are valid ($p$, $q$ and $r$ are propositional variables): *(2.5 pts)*
$$\text{(i)}\ \big((\neg p) \wedge q\big) \Rightarrow r, \qquad \text{(ii)}\ \neg(p \vee \neg q) \wedge (r \Rightarrow p).$$

**II.** In the affine plane, consider the equilateral triangle $ABC$. Let $\mathrm{Isom}(ABC)$ be the set of isometries of the plane that preserve the triangle, that is, the set of isometries $f$ such that $f(A), f(B), f(C) \in \{A, B, C\}$.

1. Show that $\mathrm{Isom}(ABC)$ is a group under composition of maps. *(1 pt)*
2. Find all the elements of $\mathrm{Isom}(ABC)$ and write the table of this group. *(1 pt)*
3. Is the group $\mathrm{Isom}(ABC)$ commutative? Justify. *(0.5 + 0.5 pt)*

## Exercise 3 (4 pts) — The engineer's touch

Let $E$ be a set with an internal binary operation, written multiplicatively, satisfying the following axioms:

i. For every $a \in E$, the left translation $\gamma_a : E \to E$, $\gamma_a(x) = ax$, and the right translation $\delta_a : E \to E$, $\delta_a(x) = xa$, are bijections from $E$ onto $E$.
ii. For all $x, y, z, t \in E$: $(xy)(zt) = (xz)(yt)$.
iii. There is an element $e$ of $E$ such that $ee = e$.

1. Show that a necessary and sufficient condition for the operation to be associative is that $e$ be the identity element for this operation. *(1 pt)*
2. Show that if the set $E$ has 2 elements, the operation is associative and $E$ with this operation is an abelian group. *(1.5 pt)*
3. On the set $E = \{e, x, y\}$, an internal operation is defined by the table below (row $\cdot$ column):
$$\begin{array}{c|ccc} \cdot & e & x & y \\ \hline e & e & y & x \\ x & y & x & e \\ y & x & e & y \end{array}$$
Show that this operation satisfies axioms i), ii) and iii) and that it is not associative. *(1.5 pt)*


# Corrigé

## Course questions

**1.** The elements of $\mathbb{Z}/8\mathbb{Z}$ are the classes of the remainders of Euclidean division by 8: $\mathbb{Z}/8\mathbb{Z} = \{\bar 0, \bar 1, \bar 2, \bar 3, \bar 4, \bar 5, \bar 6, \bar 7\}$, where $\bar r$ is the class of the integers $a$ such that $a \equiv r\ [8]$.

*Addition table:*
$$\begin{array}{c|cccccccc} + & \bar 0 & \bar 1 & \bar 2 & \bar 3 & \bar 4 & \bar 5 & \bar 6 & \bar 7 \\ \hline \bar 0 & \bar 0 & \bar 1 & \bar 2 & \bar 3 & \bar 4 & \bar 5 & \bar 6 & \bar 7 \\ \bar 1 & \bar 1 & \bar 2 & \bar 3 & \bar 4 & \bar 5 & \bar 6 & \bar 7 & \bar 0 \\ \bar 2 & \bar 2 & \bar 3 & \bar 4 & \bar 5 & \bar 6 & \bar 7 & \bar 0 & \bar 1 \\ \bar 3 & \bar 3 & \bar 4 & \bar 5 & \bar 6 & \bar 7 & \bar 0 & \bar 1 & \bar 2 \\ \bar 4 & \bar 4 & \bar 5 & \bar 6 & \bar 7 & \bar 0 & \bar 1 & \bar 2 & \bar 3 \\ \bar 5 & \bar 5 & \bar 6 & \bar 7 & \bar 0 & \bar 1 & \bar 2 & \bar 3 & \bar 4 \\ \bar 6 & \bar 6 & \bar 7 & \bar 0 & \bar 1 & \bar 2 & \bar 3 & \bar 4 & \bar 5 \\ \bar 7 & \bar 7 & \bar 0 & \bar 1 & \bar 2 & \bar 3 & \bar 4 & \bar 5 & \bar 6 \end{array}$$
*Multiplication table:*
$$\begin{array}{c|cccccccc} \times & \bar 0 & \bar 1 & \bar 2 & \bar 3 & \bar 4 & \bar 5 & \bar 6 & \bar 7 \\ \hline \bar 0 & \bar 0 & \bar 0 & \bar 0 & \bar 0 & \bar 0 & \bar 0 & \bar 0 & \bar 0 \\ \bar 1 & \bar 0 & \bar 1 & \bar 2 & \bar 3 & \bar 4 & \bar 5 & \bar 6 & \bar 7 \\ \bar 2 & \bar 0 & \bar 2 & \bar 4 & \bar 6 & \bar 0 & \bar 2 & \bar 4 & \bar 6 \\ \bar 3 & \bar 0 & \bar 3 & \bar 6 & \bar 1 & \bar 4 & \bar 7 & \bar 2 & \bar 5 \\ \bar 4 & \bar 0 & \bar 4 & \bar 0 & \bar 4 & \bar 0 & \bar 4 & \bar 0 & \bar 4 \\ \bar 5 & \bar 0 & \bar 5 & \bar 2 & \bar 7 & \bar 4 & \bar 1 & \bar 6 & \bar 3 \\ \bar 6 & \bar 0 & \bar 6 & \bar 4 & \bar 2 & \bar 0 & \bar 6 & \bar 4 & \bar 2 \\ \bar 7 & \bar 0 & \bar 7 & \bar 6 & \bar 5 & \bar 4 & \bar 3 & \bar 2 & \bar 1 \end{array}$$
**2.** $\bar a$ is invertible if there exists $\bar b$ such that $\bar a\,\bar b = \bar 1$. The multiplication table shows that $\bar 1$ appears only in the rows of $\bar 1, \bar 3, \bar 5, \bar 7$:
$$\bar 1\cdot\bar 1 = \bar 3\cdot\bar 3 = \bar 5\cdot\bar 5 = \bar 7\cdot\bar 7 = \bar 1 .$$
The invertible elements of $\mathbb{Z}/8\mathbb{Z}$ are $\bar 1, \bar 3, \bar 5, \bar 7$ (each is its own inverse).

**3.** *If $\gcd(a, n) = 1$:* by Bézout's theorem, there exists $(u, v) \in \mathbb{Z}^2$ such that $au + nv = 1$, so $au \equiv 1\ [n]$, that is, $\bar a\,\bar u = \bar 1$: $\bar a$ is invertible, with inverse $\bar u$.

*If $\bar a$ is invertible:* there exists $\bar b$ such that $\bar a\,\bar b = \bar 1$, so $ab \equiv 1\ [n]$: there exists $k \in \mathbb{Z}$ such that $ab - kn = 1$. By Bézout, $\gcd(a, n) = 1$.

**4.** The order of an element $\bar a$ of the group $(\mathbb{Z}/12\mathbb{Z}, +)$ is the smallest integer $k \ge 1$ such that $k\bar a = \bar 0$; it equals $\dfrac{12}{\gcd(a, 12)}$.
$$\begin{array}{c|cccccccccccc} \bar a & \bar 0 & \bar 1 & \bar 2 & \bar 3 & \bar 4 & \bar 5 & \bar 6 & \bar 7 & \bar 8 & \bar 9 & \overline{10} & \overline{11} \\ \hline \text{order} & 1 & 12 & 6 & 4 & 3 & 12 & 2 & 12 & 3 & 4 & 6 & 12 \end{array}$$
For example $\bar 3 + \bar 3 + \bar 3 + \bar 3 = \overline{12} = \bar 0$, so $\bar 3$ has order 4.

**5.** *Careful with the statement:* in the monoid $(\mathbb{Z}/36\mathbb{Z}, \times)$, only invertible elements have an order in the group sense. Among the given elements, only $\bar 1$ and $\overline{-1} = \overline{35}$ are coprime to 36: $\bar 1$ has order 1 and $\overline{-1}$ has order 2 (since $(-1)^2 = 1$). The others ($\bar 2, \bar 6, \bar 9, \overline{10}, \overline{12}, \overline{-10}, \overline{-18}$) are not invertible: no power of them equals $\bar 1$.

The statement most likely expects the **additive** order in $(\mathbb{Z}/36\mathbb{Z}, +)$, which equals $\dfrac{36}{\gcd(a, 36)}$:
$$\begin{array}{c|ccccccccc} \bar a & \bar 1 & \bar 2 & \bar 6 & \bar 9 & \overline{10} & \overline{12} & \overline{-1} & \overline{-10} & \overline{-18} \\ \hline \text{order} & 36 & 18 & 6 & 4 & 18 & 3 & 36 & 18 & 2 \end{array}$$
For example $\overline{-18} + \overline{-18} = \overline{-36} = \bar 0$, so $\overline{-18}$ has order 2.

**6.** *Injectivity.* Let $A, B \in \mathcal{P}(X)$ with $\chi_A = \chi_B$. If $x \in A$, then $\chi_B(x) = \chi_A(x) = 1$, so $x \in B$: $A \subset B$. Likewise $B \subset A$. Hence $A = B$.

*Surjectivity.* Let $g \in \{0, 1\}^X$, that is, $g : X \to \{0, 1\}$. Set $A = \{x \in X \mid g(x) = 1\} = g^{-1}(\{1\})$. For $x \in A$, $\chi_A(x) = 1 = g(x)$; for $x \notin A$, $\chi_A(x) = 0 = g(x)$. Hence $\chi(A) = \chi_A = g$.

$\chi$ is injective and surjective: it is a **bijection** from $\mathcal{P}(X)$ onto $\{0, 1\}^X$.

## Exercise 1

**1.** *Reflexivity:* for $A \neq O$, the points $O, A, A$ are collinear (they lie on the line $(OA)$), so $A \,\mathfrak{L}\, A$.
*Symmetry:* "$O, A, B$ collinear" is equivalent to "$O, B, A$ collinear", so $A \,\mathfrak{L}\, B \iff B \,\mathfrak{L}\, A$.
*Transitivity:* if $A \,\mathfrak{L}\, B$ and $B \,\mathfrak{L}\, C$, since $B \neq O$ the points $O$ and $B$ define a unique line $(OB)$; we have $A \in (OB)$ and $C \in (OB)$, so $O, A, C$ are collinear: $A \,\mathfrak{L}\, C$.

$\mathfrak{L}$ is an equivalence relation.

**2.** Let $B \in \mathcal{P} \setminus \{O\}$. Then $B \in \bar A \iff O, A, B$ collinear $\iff B \in (OA)$. Hence
$$\bar A = (OA) \setminus \{O\},$$
the line through $O$ and $A$, with the point $O$ removed.

**3.** Let $A(-2 ; 3)$, with affix $-2 + 3i$, and $B(4 ; -1)$.
- $\overline{-2+3i} = (D_1) \setminus \{O\}$, where $(D_1) = (OA)$ has equation $y = -\frac{3}{2}x$.
- $\overline{\begin{pmatrix} 4 \\ -1 \end{pmatrix}} = (D_2) \setminus \{O\}$, where $(D_2) = (OB)$ has equation $y = -\frac{1}{4}x$.

*Drawing (orthonormal frame, unit 1 cm):* draw the line $(D_1)$ through $O$ and $A(-2 ; 3)$, and the line $(D_2)$ through $O$ and $B(4 ; -1)$, then remove the point $O$.

**4.** The lines $(D_1)$ and $(D_2)$ have different slopes ($-\frac32 \neq -\frac14$): they meet only at $O$. Since $O$ is removed, the two classes are **disjoint** (as expected: two distinct equivalence classes are always disjoint).

**5.** Each class is a line through $O$ with $O$ removed, and every line through $O$ arises this way. The quotient set $(\mathcal{P} \setminus \{O\})/\mathfrak{L}$ is therefore **the set of lines of the plane through $O$** (with $O$ removed); it is in bijection with the set of directions of the plane.

## Exercise 2

**I.** Truth table (1 = true, 0 = false):
| $p$ | $q$ | $r$ | $(\neg p)\wedge q$ | $\big((\neg p)\wedge q\big)\Rightarrow r$ | $\neg(p\vee\neg q)$ | $\neg(p\vee\neg q)\wedge(r\Rightarrow p)$ |
|---|---|---|---|---|---|---|
| 1 | 1 | 1 | 0 | 1 | 0 | 0 |
| 1 | 1 | 0 | 0 | 1 | 0 | 0 |
| 1 | 0 | 1 | 0 | 1 | 0 | 0 |
| 1 | 0 | 0 | 0 | 1 | 0 | 0 |
| 0 | 1 | 1 | 1 | 1 | 1 | 0 |
| 0 | 1 | 0 | 1 | 0 | 1 | 1 |
| 0 | 0 | 1 | 0 | 1 | 0 | 0 |
| 0 | 0 | 0 | 0 | 1 | 0 | 0 |

**(i)** The argument has premise $(\neg p)\wedge q$ and conclusion $r$. For $p = 0$, $q = 1$, $r = 0$, the premise is true and the conclusion false (this is the only row where $\big((\neg p)\wedge q\big)\Rightarrow r$ is false). The argument is **not valid**: it is a fallacy.

**(ii)** The premises $\neg(p\vee\neg q)$ and $r\Rightarrow p$ are true together only for $p = 0$, $q = 1$, $r = 0$. Any conclusion true in that case follows validly: for example $\dfrac{\neg(p\vee\neg q)\ ;\ r\Rightarrow p}{\neg r}$ is **valid** ($\neg(p \vee \neg q)$ forces $p$ false, then $r \Rightarrow p$ forces $r$ false). On the other hand, the formula $\neg(p\vee\neg q)\wedge(r\Rightarrow p)$ is not a tautology (it is false on 7 rows out of 8).

*Remark:* the statement does not say clearly which proposition of argument (ii) is the conclusion; check the exact statement with your lecturer.

**II. 1.** Let $O$ be the centre of the triangle. $\mathrm{Isom}(ABC)$ is a subset of the group of isometries of the plane (under $\circ$); let us show it is a subgroup.
- $\mathrm{Id} \in \mathrm{Isom}(ABC)$.
- *Closure:* if $f, g \in \mathrm{Isom}(ABC)$, $f\circ g$ is an isometry and sends each vertex to $f(\text{a vertex}) \in \{A, B, C\}$.
- *Inverse:* an isometry is bijective. If $f$ preserves $\{A, B, C\}$, it induces an injection of this finite set into itself, hence a bijection; so $f^{-1}$ also sends each vertex to a vertex, and $f^{-1} \in \mathrm{Isom}(ABC)$.

Associativity is that of composition of maps. Hence $\mathrm{Isom}(ABC)$ is a group.

**2.** An isometry of the plane is determined by the images of three non-collinear points; an element of $\mathrm{Isom}(ABC)$ is therefore determined by the permutation it induces on $\{A, B, C\}$: there are at most $3! = 6$ of them, and all 6 occur:
- $\mathrm{Id}$;
- $r = R\big(O, \tfrac{2\pi}{3}\big)$: $A \mapsto B$, $B \mapsto C$, $C \mapsto A$;
- $r^2 = R\big(O, \tfrac{4\pi}{3}\big) = R\big(O, -\tfrac{2\pi}{3}\big)$: $A \mapsto C$, $B \mapsto A$, $C \mapsto B$;
- $s_A$, $s_B$, $s_C$: the reflections whose axes are the perpendicular bisectors (= medians) through $A$, $B$, $C$; for example $s_A$ fixes $A$ and swaps $B$ and $C$.

(The plane is oriented so that $ABC$ is direct.) Table of $G = \mathrm{Isom}(ABC)$ (the cell in row $f$, column $g$ contains $f\circ g$):
$$\begin{array}{c|cccccc} \circ & \mathrm{Id} & r & r^2 & s_A & s_B & s_C \\ \hline \mathrm{Id} & \mathrm{Id} & r & r^2 & s_A & s_B & s_C \\ r & r & r^2 & \mathrm{Id} & s_C & s_A & s_B \\ r^2 & r^2 & \mathrm{Id} & r & s_B & s_C & s_A \\ s_A & s_A & s_B & s_C & \mathrm{Id} & r & r^2 \\ s_B & s_B & s_C & s_A & r^2 & \mathrm{Id} & r \\ s_C & s_C & s_A & s_B & r & r^2 & \mathrm{Id} \end{array}$$
**3.** No: $\mathrm{Isom}(ABC)$ is not commutative. For example $s_A\circ s_B = r$ whereas $s_B\circ s_A = r^2$.

## Exercise 3 — The engineer's touch

**1.** *If $e$ is the identity, the operation is associative.* In axiom ii), take $y = e$: for all $x, z, t \in E$,
$$(xe)(zt) = (xz)(et) \iff x(zt) = (xz)t .$$
The operation is associative.

*If the operation is associative, $e$ is the identity.* Let $x \in E$. By associativity and iii): $e(ex) = (ee)x = ex$, that is, $\gamma_e(ex) = \gamma_e(x)$. Since $\gamma_e$ is injective (axiom i), $ex = x$. Likewise $(xe)e = x(ee) = xe$, i.e. $\delta_e(xe) = \delta_e(x)$, and injectivity of $\delta_e$ gives $xe = x$. Hence $e$ is the identity element.

**2.** Let $E = \{e, x\}$ with $ee = e$. Axiom i) means that every row and every column of the operation table is a permutation of $E$.
- Row of $e$: $ee = e$, so $ex = x$.
- Column of $e$: $ee = e$, so $xe = x$.
- Row of $x$: $xe = x$, so $xx = e$.

The table is therefore
$$\begin{array}{c|cc} \cdot & e & x \\ \hline e & e & x \\ x & x & e \end{array}$$
$e$ is the identity, so by 1. the operation is associative; each element is its own inverse ($ee = xx = e$) and the table is symmetric. $E$ is an **abelian group** (isomorphic to $\mathbb{Z}/2\mathbb{Z}$).

**3.** *Axiom i):* each row $(e, y, x)$, $(y, x, e)$, $(x, e, y)$ and each column of the table is a permutation of $\{e, x, y\}$, so all translations are bijective.
*Axiom iii):* $ee = e$.
*Axiom ii):* identify $e, x, y$ with $0, 1, 2$ in $\mathbb{Z}/3\mathbb{Z}$. One checks on the table that the operation is $a\cdot b = -a - b$ (for example $e\cdot x = -1 = 2 = y$, $x\cdot x = -2 = 1 = x$, $x\cdot y = -3 = 0 = e$, $y\cdot y = -4 = 2 = y$). Then
$$(ab)(cd) = -(-a-b) - (-c-d) = a + b + c + d,$$
an expression symmetric in $b$ and $c$; hence $(ab)(cd) = (ac)(bd)$ for all $a, b, c, d$.
*Non-associativity:* $(e\cdot x)\cdot x = y\cdot x = e$ whereas $e\cdot(x\cdot x) = e\cdot x = y$. Hence $(ex)x \neq e(xx)$: the operation is not associative (consistent with 1., since $e$ is not the identity: $ex = y \neq x$).
