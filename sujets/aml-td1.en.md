---
lang: en
ue: STI 2083
matiere: Multilinear algebra
ecole: ENSPY · University of Yaoundé I
filiere: MSP · Level 2
type: td
num: 1
titre: Duality, quadratic forms, Euclidean spaces
annee: 2025-2026
citation: Algebra is but written geometry; geometry is but figured algebra.
auteur: Sophie Germain, Considérations générales sur l'état des sciences et des lettres (1833)
---

# Sujet

**Goals:** compute a dual basis, reduce a quadratic form by Gauss's method, find a signature, orthonormalise a basis, diagonalise a symmetric matrix in an orthonormal basis and recognise a rotation.

## Exercise 1 — Dual basis

In $E = \mathbb{R}^3$, consider the vectors $e_1 = (1, 0, 1)$, $e_2 = (1, 1, 0)$ and $e_3 = (0, 1, 1)$.

1. Show that $\mathcal{B} = (e_1, e_2, e_3)$ is a basis of $E$.
2. Find the dual basis $\mathcal{B}^* = (e_1^*, e_2^*, e_3^*)$: give $e_i^*(x, y, z)$ for $i = 1, 2, 3$.
3. Deduce the coordinates of $u = (2, 3, 5)$ in the basis $\mathcal{B}$.

## Exercise 2 — Gauss reduction

Consider the quadratic form on $\mathbb{R}^3$:
$$q(x, y, z) = x^2 + 2y^2 + 3z^2 + 2xy + 4yz.$$

1. Write the matrix $A$ of $q$ in the standard basis and its polar form $\varphi$.
2. Write $q$ as a linear combination of squares of independent linear forms (Gauss's method).
3. Deduce the rank and signature of $q$. Is $q$ positive? non-degenerate?
4. Find a non-zero isotropic vector of $q$.

## Exercise 3 — Signature depending on a parameter

For $a \in \mathbb{R}$, let
$$q_a(x, y, z) = x^2 + y^2 + z^2 + 2a\,(xy + yz + zx).$$

1. Write the matrix $A_a$ of $q_a$. Show that $A_a = (1 - a)\,I_3 + a\,J$, where $J$ is the matrix whose entries are all equal to 1.
2. Find the eigenvalues of $J$, then those of $A_a$.
3. Deduce the rank and signature of $q_a$ according to $a$. For which values of $a$ is $q_a$ an inner product?

## Exercise 4 — Gram–Schmidt process and best approximation

Equip $\mathbb{R}_2[X]$ with the inner product $\langle P, Q \rangle = \displaystyle\int_{-1}^{1} P(t)\,Q(t)\,\mathrm{d}t$.

1. Check briefly that $\langle \cdot, \cdot \rangle$ is indeed an inner product.
2. Orthonormalise the basis $(1, X, X^2)$ by the Gram–Schmidt process.
3. Compute
$$m = \min_{(a, b, c) \in \mathbb{R}^3} \int_{-1}^{1} \left(t^3 - a t^2 - b t - c\right)^2 \mathrm{d}t$$
and give the triple $(a, b, c)$ achieving this minimum.

## Exercise 5 — Orthogonal diagonalisation

Let
$$A = \begin{pmatrix} 2 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2 \end{pmatrix}.$$

1. Explain without computation why $A$ can be diagonalised in an orthonormal basis.
2. Find the eigenvalues and eigenspaces of $A$.
3. Give an orthogonal matrix $P$ and a diagonal matrix $D$ such that $A = P D P^{\mathsf T}$.
4. What kind of surface has the equation $2x^2 + 2y^2 + 2z^2 + 2xy + 2yz + 2zx = 4$?

## Exercise 6 — Recognising a rotation

Let
$$M = \frac{1}{3}\begin{pmatrix} 2 & -1 & 2 \\ 2 & 2 & -1 \\ -1 & 2 & 2 \end{pmatrix}.$$

1. Show that $M$ is an orthogonal matrix and compute $\det M$.
2. Show that $M$ is the matrix of a rotation of $\mathbb{R}^3$ and find its axis and angle (with its sign, the axis being oriented by a vector you will specify).

## Exercise 7 — Symmetric and skew-symmetric matrices

Equip $\mathcal{M}_n(\mathbb{R})$ with $\langle A, B \rangle = \operatorname{tr}(A^{\mathsf T} B)$.

1. Show that this is an inner product and express it in terms of the entries of $A$ and $B$.
2. Show that the set $\mathcal{S}_n$ of symmetric matrices and the set $\mathcal{A}_n$ of skew-symmetric matrices are orthogonal complements.
3. Compute the distance from $M = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$ to $\mathcal{S}_2$.

# Corrigé

## Exercise 1

**1.** Let $P$ be the matrix whose columns are $e_1, e_2, e_3$:
$$P = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 1 & 0 & 1 \end{pmatrix}, \qquad \det P = 1 \times (1 - 0) - 1 \times (0 - 1) + 0 = 2 \neq 0.$$
The three vectors are linearly independent in a 3-dimensional space: they form a basis.

**2.** The forms $e_i^*$ are given by the **rows** of $P^{-1}$: indeed, if $v = x_1 e_1 + x_2 e_2 + x_3 e_3$, the coordinates $(x_1, x_2, x_3)$ equal $P^{-1}v$, and $e_i^*(v) = x_i$. We find
$$P^{-1} = \frac12 \begin{pmatrix} 1 & -1 & 1 \\ 1 & 1 & -1 \\ -1 & 1 & 1 \end{pmatrix}$$
(check that $P P^{-1} = I_3$). Hence
$$e_1^*(x, y, z) = \frac{x - y + z}{2}, \qquad e_2^*(x, y, z) = \frac{x + y - z}{2}, \qquad e_3^*(x, y, z) = \frac{-x + y + z}{2}.$$
*Check:* $e_1^*(e_1) = \frac{1 - 0 + 1}{2} = 1$, $e_1^*(e_2) = \frac{1 - 1 + 0}{2} = 0$, $e_1^*(e_3) = \frac{0 - 1 + 1}{2} = 0$.

**3.** The coordinates of $u$ are $\big(e_1^*(u), e_2^*(u), e_3^*(u)\big) = \left(\frac{2 - 3 + 5}{2}, \frac{2 + 3 - 5}{2}, \frac{-2 + 3 + 5}{2}\right) = (2, 0, 3)$.
*Check:* $2 e_1 + 3 e_3 = (2, 0, 2) + (0, 3, 3) = (2, 3, 5)$.

## Exercise 2

**1.** The diagonal entries are the coefficients of the squares; a term $2\,b\,xy$ puts $b$ in positions $(1,2)$ and $(2,1)$:
$$A = \begin{pmatrix} 1 & 1 & 0 \\ 1 & 2 & 2 \\ 0 & 2 & 3 \end{pmatrix}, \qquad \varphi(u, u') = xx' + 2yy' + 3zz' + (xy' + x'y) + 2(yz' + y'z).$$

**2.** First group the terms in $x$:
$$x^2 + 2xy = (x + y)^2 - y^2, \quad\text{so}\quad q = (x + y)^2 + y^2 + 4yz + 3z^2.$$
Then the terms in $y$: $y^2 + 4yz = (y + 2z)^2 - 4z^2$. Finally
$$\boxed{q(x, y, z) = (x + y)^2 + (y + 2z)^2 - z^2.}$$
The linear forms $x + y$, $y + 2z$ and $z$ are independent (triangular matrix with diagonal $1, 1, 1$).

**3.** Two positive squares and one negative: **rank 3, signature $(2, 1)$**. The form is **non-degenerate** but **not positive**: $q(0, -2, 1) = 0 + 0 - 1 = -1 < 0$.
*Check:* $\det A = 1 \times (6 - 4) - 1 \times (3 - 0) = -1 < 0$, a sign consistent with exactly one negative eigenvalue.

**4.** Look for $q = 0$ with $z = 1$: it is enough that $(x + y)^2 + (y + 2)^2 = 1$, for example $x + y = 0$ and $y + 2 = 1$. This gives $y = -1$, $x = 1$: the vector $(1, -1, 1)$ is isotropic.
*Check:* $q(1, -1, 1) = 1 + 2 + 3 - 2 - 4 = 0$.

## Exercise 3

**1.** $A_a = \begin{pmatrix} 1 & a & a \\ a & 1 & a \\ a & a & 1 \end{pmatrix} = (1 - a) I_3 + a J$.

**2.** $J$ has rank 1, so 0 is an eigenvalue of multiplicity 2 (kernel: the plane $x + y + z = 0$). The trace is 3, so the last eigenvalue is 3, with eigenvector $(1, 1, 1)$. The eigenvalues of $A_a$ are therefore
$$\lambda_1 = 1 + 2a \ \ (\text{simple}), \qquad \lambda_2 = 1 - a \ \ (\text{double}).$$

**3.** By the spectral theorem, the signature of $q_a$ is given by the signs of the eigenvalues:

| Values of $a$ | Sign of $1 + 2a$ | Sign of $1 - a$ | Rank | Signature |
|---|---|---|---|---|
| $a < -\frac12$ | $-$ | $+$ (double) | 3 | $(2, 1)$ |
| $a = -\frac12$ | $0$ | $+$ (double) | 2 | $(2, 0)$ |
| $-\frac12 < a < 1$ | $+$ | $+$ (double) | 3 | $(3, 0)$ |
| $a = 1$ | $+$ | $0$ (double) | 1 | $(1, 0)$ |
| $a > 1$ | $+$ | $-$ (double) | 3 | $(1, 2)$ |

$q_a$ is an inner product (positive definite form) **if and only if $-\frac12 < a < 1$**.
*Remark:* for $a = 1$, $q_1 = (x + y + z)^2$, which confirms rank 1.

## Exercise 4

**1.** The form is bilinear and symmetric. It is positive since $\langle P, P \rangle = \int_{-1}^1 P^2 \ge 0$. If $\langle P, P \rangle = 0$, the continuous non-negative function $P^2$ vanishes on $[-1, 1]$; the polynomial $P$ then has infinitely many roots, so $P = 0$.

**2.** We use $\int_{-1}^1 t^{k}\,\mathrm{d}t = \frac{2}{k + 1}$ if $k$ is even, and $0$ if $k$ is odd.
- $\|1\|^2 = 2$, so $\varepsilon_0 = \dfrac{1}{\sqrt 2}$.
- $\langle X, 1 \rangle = 0$ and $\|X\|^2 = \frac23$, so $\varepsilon_1 = \sqrt{\dfrac32}\, X$.
- $\langle X^2, 1 \rangle = \frac23$, $\langle X^2, X \rangle = 0$. The vector $X^2 - \dfrac{\langle X^2, 1\rangle}{\|1\|^2} \cdot 1 = X^2 - \dfrac13$ is orthogonal to $1$ and $X$, and
$$\left\|X^2 - \tfrac13\right\|^2 = \int_{-1}^1 \left(t^4 - \tfrac23 t^2 + \tfrac19\right)\mathrm{d}t = \frac25 - \frac49 + \frac29 = \frac{8}{45}.$$
So $\varepsilon_2 = \sqrt{\dfrac{45}{8}}\left(X^2 - \dfrac13\right) = \dfrac{3\sqrt{10}}{4}\left(X^2 - \dfrac13\right)$.

Up to a factor, these are the **Legendre polynomials** $1$, $X$, $\frac12(3X^2 - 1)$.

**3.** $m$ is the squared distance from $X^3$ to $\mathbb{R}_2[X]$. The orthogonal projection is $p = \sum_i \langle X^3, \varepsilon_i \rangle\,\varepsilon_i$. By parity, $\langle X^3, \varepsilon_0 \rangle = \langle X^3, \varepsilon_2 \rangle = 0$, and
$$\langle X^3, \varepsilon_1 \rangle\,\varepsilon_1 = \frac32 \left(\int_{-1}^1 t^4\,\mathrm{d}t\right) X = \frac32 \times \frac25\,X = \frac35\,X.$$
By Pythagoras:
$$m = \|X^3\|^2 - \|p\|^2 = \frac27 - \frac{9}{25} \times \frac23 = \frac27 - \frac{6}{25} = \boxed{\frac{8}{175}},$$
attained for $(a, b, c) = \left(0, \dfrac35, 0\right)$.

## Exercise 5

**1.** $A$ is **real symmetric**: by the spectral theorem, it can be diagonalised in an orthonormal basis of eigenvectors.

**2.** $A = I_3 + J$ (notation of exercise 3). The eigenvalues are therefore $1 + 3 = 4$, simple, with eigenspace $\operatorname{Vect}(1, 1, 1)$, and $1 + 0 = 1$, double, with eigenspace the plane $x + y + z = 0$.

**3.** Choose an orthonormal basis of each eigenspace (they are orthogonal to each other):
$$u_1 = \frac{1}{\sqrt3}(1, 1, 1), \qquad u_2 = \frac{1}{\sqrt2}(1, -1, 0), \qquad u_3 = \frac{1}{\sqrt6}(1, 1, -2).$$
$$P = \begin{pmatrix} \frac{1}{\sqrt3} & \frac{1}{\sqrt2} & \frac{1}{\sqrt6} \\ \frac{1}{\sqrt3} & -\frac{1}{\sqrt2} & \frac{1}{\sqrt6} \\ \frac{1}{\sqrt3} & 0 & -\frac{2}{\sqrt6} \end{pmatrix}, \qquad D = \operatorname{diag}(4, 1, 1), \qquad A = P D P^{\mathsf T}.$$

**4.** The left-hand side is $X^{\mathsf T} A X$. In the orthonormal frame $(u_1, u_2, u_3)$, with coordinates $(X', Y', Z')$, the equation becomes
$$4X'^2 + Y'^2 + Z'^2 = 4 \iff X'^2 + \frac{Y'^2}{4} + \frac{Z'^2}{4} = 1.$$
It is an **ellipsoid of revolution** with axis along $(1, 1, 1)$, semi-axes $1$ (along the axis) and $2$ (in the plane $x + y + z = 0$).

## Exercise 6

**1.** The columns $c_1 = \frac13(2, 2, -1)$, $c_2 = \frac13(-1, 2, 2)$, $c_3 = \frac13(2, -1, 2)$ are unit vectors ($\frac{4 + 4 + 1}{9} = 1$) and pairwise orthogonal: $c_1 \cdot c_2 = \frac{-2 + 4 - 2}{9} = 0$, $c_1 \cdot c_3 = \frac{4 - 2 - 2}{9} = 0$, $c_2 \cdot c_3 = \frac{-2 - 2 + 4}{9} = 0$. Hence $M^{\mathsf T} M = I_3$.
$$\det M = \frac{1}{27}\left[2(4 + 2) + 1 \times (4 - 1) + 2(4 + 2)\right] = \frac{27}{27} = 1.$$

**2.** $M \in SO(3)$: it is a rotation.
- **Axis:** solve $MX = X$, that is $-x - y + 2z = 0$ and $2x - y - z = 0$. We get $x = y = z$: the axis is directed by $w = \frac{1}{\sqrt3}(1, 1, 1)$.
- **Angle:** $\operatorname{tr} M = 1 + 2\cos\theta$, with $\operatorname{tr} M = \frac{6}{3} = 2$. So $\cos\theta = \frac12$.
- **Sign:** take $u = \frac{1}{\sqrt2}(1, -1, 0)$, a unit vector orthogonal to $w$. Then $Mu = \frac{1}{\sqrt2}(1, 0, -1)$ and
$$\sin\theta = \det(u, Mu, w) = \frac{1}{2\sqrt3}\begin{vmatrix} 1 & 1 & 1 \\ -1 & 0 & 1 \\ 0 & -1 & 1 \end{vmatrix} = \frac{3}{2\sqrt3} = \frac{\sqrt3}{2} > 0.$$

$M$ is the **rotation by $+\dfrac{\pi}{3}$ about the axis oriented by $(1, 1, 1)$**.

## Exercise 7

**1.** $\langle A, B \rangle = \operatorname{tr}(A^{\mathsf T}B) = \sum_{i,j} a_{ij} b_{ij}$: it is the standard inner product of $\mathbb{R}^{n^2}$, reading matrices as vectors. It is therefore bilinear, symmetric and positive definite, with $\langle A, A \rangle = \sum a_{ij}^2$.

**2.** Every matrix can be written $M = \dfrac{M + M^{\mathsf T}}{2} + \dfrac{M - M^{\mathsf T}}{2}$, the sum of a symmetric and a skew-symmetric matrix, and $\mathcal{S}_n \cap \mathcal{A}_n = \{0\}$. For $S \in \mathcal{S}_n$ and $T \in \mathcal{A}_n$:
$$\langle S, T \rangle = \operatorname{tr}(S^{\mathsf T}T) = \operatorname{tr}(ST) = \operatorname{tr}\big((ST)^{\mathsf T}\big) = \operatorname{tr}(T^{\mathsf T}S^{\mathsf T}) = -\operatorname{tr}(TS) = -\operatorname{tr}(ST),$$
so $\langle S, T \rangle = 0$. The two subspaces are **orthogonal complements**.

**3.** The orthogonal projection of $M$ onto $\mathcal{S}_2$ is its symmetric part $\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}$, and
$$d(M, \mathcal{S}_2) = \left\|\frac{M - M^{\mathsf T}}{2}\right\| = \left\|\begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}\right\| = \sqrt{0 + 1 + 1 + 0} = \boxed{\sqrt2}.$$
