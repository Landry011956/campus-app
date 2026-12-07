---
lang: en
ue: STI 2083
matiere: Multilinear algebra
ecole: ENSPY · University of Yaoundé I
filiere: MSP · Level 2
type: cours
titre: Key points of the semester
annee: 2025-2026
citation: Algebra is but written geometry; geometry is but figured algebra.
auteur: Sophie Germain, Considérations générales sur l'état des sciences et des lettres (1833)
---

# Sujet

**How to use this summary:** it gathers the definitions, theorems and methods you need to know. Then practise with tutorial sheet no. 1.

## 1. Duality

- The **dual** of $E$ (of dimension $n$) is $E^* = \mathcal{L}(E, \mathbb{K})$, the space of linear forms; $\dim E^* = n$.
- If $\mathcal{B} = (e_1, \dots, e_n)$ is a basis of $E$, the **dual basis** $(e_1^*, \dots, e_n^*)$ is defined by $e_i^*(e_j) = \delta_{ij}$. The form $e_i^*$ gives the $i$-th coordinate.
- **Method:** if $P$ has the $e_j$ as columns (in the standard basis), the $e_i^*$ have the **rows** of $P^{-1}$ as coefficients.
- A **hyperplane** is the kernel of a non-zero linear form; two forms have the same kernel if and only if they are proportional.
- **Annihilator** of a subset $A \subset E$ in $E^*$: $A^\circ = \{\varphi \in E^* : \varphi(a) = 0\ \forall a \in A\}$, and $\dim F^\circ = n - \dim F$.

## 2. Bilinear forms

- $\varphi : E \times E \to \mathbb{R}$ is **bilinear** if it is linear in each variable. Its **matrix** in $\mathcal{B}$ is $A = (\varphi(e_i, e_j))$, and $\varphi(x, y) = X^{\mathsf T} A Y$.
- **Change of basis:** $A' = P^{\mathsf T} A P$. This is a **congruence**, not a similarity: do not confuse it with $P^{-1}AP$.
- $\varphi$ is **symmetric** if and only if $A$ is symmetric.
- **Kernel:** $\ker\varphi = \{x : \varphi(x, y) = 0\ \forall y\}$; $\varphi$ is **non-degenerate** if and only if $\ker\varphi = \{0\}$, if and only if $\det A \neq 0$. The **rank** of $\varphi$ is that of $A$.

## 3. Quadratic forms

- The form $q(x) = \varphi(x, x)$, with $\varphi$ symmetric, is the associated **quadratic form**. $\varphi$ is recovered by the **polar form**:
$$\varphi(x, y) = \frac12\big(q(x + y) - q(x) - q(y)\big).$$
- **Reading the matrix:** the coefficient of $x_i^2$ goes to $a_{ii}$; the coefficient $c$ of $x_i x_j$ ($i \neq j$) is **split**: $a_{ij} = a_{ji} = \frac c2$.
- **Isotropic vector:** $q(x) = 0$ with $x \neq 0$. The isotropic cone contains the kernel, but may be larger.
- **Positive:** $q(x) \ge 0$ for all $x$. **Positive definite:** moreover, $q(x) = 0 \Rightarrow x = 0$.

**Gauss's method:**
1. If there is a term $x_1^2$, group all terms containing $x_1$: $a x_1^2 + x_1 L(x_2, \dots) = a\left(x_1 + \frac{L}{2a}\right)^2 - \frac{L^2}{4a}$. Repeat with the remaining variables.
2. If there is no square but a term $x_1 x_2$, use $xy = \frac14\big((x + y)^2 - (x - y)^2\big)$ after grouping the terms in $x_1$ and $x_2$.

We get $q = \sum \lambda_i \ell_i^2$ with **independent** forms $\ell_i$.

**Sylvester's law of inertia:** the number $s$ of $\lambda_i > 0$ and the number $t$ of $\lambda_i < 0$ do not depend on the reduction. The **signature** is $(s, t)$ and the rank is $s + t$. For example, $q$ is positive definite if and only if its signature is $(n, 0)$.

## 4. Inner product spaces and Euclidean spaces

- An **inner product** is a positive definite symmetric bilinear form. A **Euclidean** space is a finite-dimensional space equipped with an inner product.
- **Cauchy–Schwarz:** $|\langle x, y \rangle| \le \|x\|\,\|y\|$, with equality if and only if $x$ and $y$ are collinear. The triangle inequality follows.
- **Pythagoras:** if $x \perp y$, $\|x + y\|^2 = \|x\|^2 + \|y\|^2$.
- **Gram–Schmidt:** from a basis $(v_k)$, set $w_k = v_k - \sum_{i<k} \langle v_k, \varepsilon_i \rangle \varepsilon_i$ and $\varepsilon_k = \frac{w_k}{\|w_k\|}$. This gives an orthonormal basis with $\operatorname{Vect}(\varepsilon_1, \dots, \varepsilon_k) = \operatorname{Vect}(v_1, \dots, v_k)$.
- **Orthogonal projection** onto $F$ with orthonormal basis $(\varepsilon_i)$: $p_F(x) = \sum \langle x, \varepsilon_i \rangle \varepsilon_i$. We have $E = F \oplus F^\perp$, and $d(x, F) = \|x - p_F(x)\|$; $p_F(x)$ is the **best approximation** of $x$ in $F$.

## 5. Notable endomorphisms

- **Adjoint:** $\langle u(x), y \rangle = \langle x, u^*(y) \rangle$; in an orthonormal basis, the matrix of $u^*$ is $A^{\mathsf T}$.
- **Symmetric endomorphism** ($u^* = u$, symmetric matrix in an orthonormal basis). **Spectral theorem:** $u$ is diagonalisable **in an orthonormal basis**, its eigenvalues are real and its eigenspaces are orthogonal. In matrix form: $A = P D P^{\mathsf T}$ with $P$ orthogonal.
- **Application to quadratic forms:** the signature of $X^{\mathsf T}AX$ is read from the signs of the eigenvalues of $A$.
- **Isometry** (orthogonal endomorphism): $\|u(x)\| = \|x\|$, which is equivalent to $A^{\mathsf T}A = I$, that is, columns forming an orthonormal basis. Then $\det A = \pm 1$.
- **In $\mathbb{R}^3$**, if $A \in SO(3)$ ($\det = 1$), it is a **rotation**:
  - axis: $\ker(A - I)$;
  - angle: $\operatorname{tr} A = 1 + 2\cos\theta$;
  - sign: $\sin\theta$ has the sign of $\det(u, Au, w)$ for $u \perp w$, with $w$ orienting the axis.

## 6. Common mistakes

- Forgetting to **divide by 2** the coefficients of cross terms in the matrix of a quadratic form.
- Doing a Gauss reduction with **non-independent** forms: the signature read is then wrong.
- Confusing congruence ($P^{\mathsf T}AP$) and similarity ($P^{-1}AP$): they coincide only if $P$ is orthogonal.
- Normalising eigenvectors but forgetting to **orthogonalise** them within an eigenspace of dimension $\ge 2$.
