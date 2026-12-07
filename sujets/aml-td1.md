---
ue: STI 2083
matiere: Algèbre multilinéaire
ecole: ENSPY · Université de Yaoundé I
filiere: MSP · Niveau 2
type: td
num: 1
titre: Dualité, formes quadratiques, espaces euclidiens
annee: 2025-2026
citation: L'algèbre n'est qu'une géométrie écrite ; la géométrie n'est qu'une algèbre figurée.
auteur: Sophie Germain, Considérations générales sur l'état des sciences et des lettres (1833)
---

# Sujet

**Objectifs :** calculer une base duale, réduire une forme quadratique par la méthode de Gauss, déterminer une signature, orthonormaliser une base, diagonaliser une matrice symétrique dans une base orthonormée et reconnaître une rotation.

## Exercice 1 — Base duale

Dans $E = \mathbb{R}^3$, on considère les vecteurs $e_1 = (1, 0, 1)$, $e_2 = (1, 1, 0)$ et $e_3 = (0, 1, 1)$.

1. Montrer que $\mathcal{B} = (e_1, e_2, e_3)$ est une base de $E$.
2. Déterminer la base duale $\mathcal{B}^* = (e_1^*, e_2^*, e_3^*)$ : donner $e_i^*(x, y, z)$ pour $i = 1, 2, 3$.
3. En déduire les coordonnées du vecteur $u = (2, 3, 5)$ dans la base $\mathcal{B}$.

## Exercice 2 — Réduction de Gauss

On considère la forme quadratique sur $\mathbb{R}^3$ :
$$q(x, y, z) = x^2 + 2y^2 + 3z^2 + 2xy + 4yz.$$

1. Écrire la matrice $A$ de $q$ dans la base canonique et sa forme polaire $\varphi$.
2. Réduire $q$ en combinaison linéaire de carrés de formes linéaires indépendantes (méthode de Gauss).
3. En déduire le rang et la signature de $q$. La forme $q$ est-elle positive ? non dégénérée ?
4. Trouver un vecteur isotrope non nul de $q$.

## Exercice 3 — Signature selon un paramètre

Pour $a \in \mathbb{R}$, on pose
$$q_a(x, y, z) = x^2 + y^2 + z^2 + 2a\,(xy + yz + zx).$$

1. Écrire la matrice $A_a$ de $q_a$. Montrer que $A_a = (1 - a)\,I_3 + a\,J$, où $J$ est la matrice dont tous les coefficients valent 1.
2. Déterminer les valeurs propres de $J$, puis celles de $A_a$.
3. En déduire, selon $a$, le rang et la signature de $q_a$. Pour quelles valeurs de $a$ la forme $q_a$ est-elle un produit scalaire ?

## Exercice 4 — Procédé de Gram-Schmidt et meilleure approximation

On munit $\mathbb{R}_2[X]$ du produit scalaire $\langle P, Q \rangle = \displaystyle\int_{-1}^{1} P(t)\,Q(t)\,\mathrm{d}t$.

1. Vérifier rapidement que $\langle \cdot, \cdot \rangle$ est bien un produit scalaire.
2. Orthonormaliser la base $(1, X, X^2)$ par le procédé de Gram-Schmidt.
3. Calculer
$$m = \min_{(a, b, c) \in \mathbb{R}^3} \int_{-1}^{1} \left(t^3 - a t^2 - b t - c\right)^2 \mathrm{d}t$$
et préciser le triplet $(a, b, c)$ qui réalise ce minimum.

## Exercice 5 — Diagonalisation orthogonale

Soit
$$A = \begin{pmatrix} 2 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2 \end{pmatrix}.$$

1. Justifier sans calcul que $A$ est diagonalisable dans une base orthonormée.
2. Déterminer les valeurs propres et les sous-espaces propres de $A$.
3. Donner une matrice orthogonale $P$ et une matrice diagonale $D$ telles que $A = P D P^{\mathsf T}$.
4. Quelle est la nature de la surface d'équation $2x^2 + 2y^2 + 2z^2 + 2xy + 2yz + 2zx = 4$ ?

## Exercice 6 — Reconnaître une rotation

Soit
$$M = \frac{1}{3}\begin{pmatrix} 2 & -1 & 2 \\ 2 & 2 & -1 \\ -1 & 2 & 2 \end{pmatrix}.$$

1. Montrer que $M$ est une matrice orthogonale et calculer $\det M$.
2. Montrer que $M$ est la matrice d'une rotation de $\mathbb{R}^3$ dont on déterminera l'axe et l'angle (avec son signe, l'axe étant orienté par un vecteur que l'on précisera).

## Exercice 7 — Matrices symétriques et antisymétriques

On munit $\mathcal{M}_n(\mathbb{R})$ de $\langle A, B \rangle = \operatorname{tr}(A^{\mathsf T} B)$.

1. Montrer que c'est un produit scalaire et l'exprimer à l'aide des coefficients de $A$ et $B$.
2. Montrer que l'ensemble $\mathcal{S}_n$ des matrices symétriques et l'ensemble $\mathcal{A}_n$ des matrices antisymétriques sont supplémentaires orthogonaux.
3. Calculer la distance de $M = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$ à $\mathcal{S}_2$.

# Corrigé

## Exercice 1

**1.** Soit $P$ la matrice dont les colonnes sont $e_1, e_2, e_3$ :
$$P = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 1 & 0 & 1 \end{pmatrix}, \qquad \det P = 1 \times (1 - 0) - 1 \times (0 - 1) + 0 = 2 \neq 0.$$
Les trois vecteurs sont donc libres dans un espace de dimension 3 : c'est une base.

**2.** Les formes $e_i^*$ sont données par les **lignes** de $P^{-1}$ : en effet, si $v = x_1 e_1 + x_2 e_2 + x_3 e_3$, les coordonnées $(x_1, x_2, x_3)$ valent $P^{-1}v$, et $e_i^*(v) = x_i$. On trouve
$$P^{-1} = \frac12 \begin{pmatrix} 1 & -1 & 1 \\ 1 & 1 & -1 \\ -1 & 1 & 1 \end{pmatrix}$$
(on vérifie que $P P^{-1} = I_3$). D'où
$$e_1^*(x, y, z) = \frac{x - y + z}{2}, \qquad e_2^*(x, y, z) = \frac{x + y - z}{2}, \qquad e_3^*(x, y, z) = \frac{-x + y + z}{2}.$$
*Contrôle :* $e_1^*(e_1) = \frac{1 - 0 + 1}{2} = 1$, $e_1^*(e_2) = \frac{1 - 1 + 0}{2} = 0$, $e_1^*(e_3) = \frac{0 - 1 + 1}{2} = 0$.

**3.** Les coordonnées de $u$ sont $\big(e_1^*(u), e_2^*(u), e_3^*(u)\big) = \left(\frac{2 - 3 + 5}{2}, \frac{2 + 3 - 5}{2}, \frac{-2 + 3 + 5}{2}\right) = (2, 0, 3)$.
*Vérification :* $2 e_1 + 3 e_3 = (2, 0, 2) + (0, 3, 3) = (2, 3, 5)$.

## Exercice 2

**1.** Les coefficients diagonaux sont ceux des carrés ; un terme $2\,b\,xy$ donne $b$ aux places $(1,2)$ et $(2,1)$ :
$$A = \begin{pmatrix} 1 & 1 & 0 \\ 1 & 2 & 2 \\ 0 & 2 & 3 \end{pmatrix}, \qquad \varphi(u, u') = xx' + 2yy' + 3zz' + (xy' + x'y) + 2(yz' + y'z).$$

**2.** On regroupe d'abord les termes en $x$ :
$$x^2 + 2xy = (x + y)^2 - y^2, \quad\text{donc}\quad q = (x + y)^2 + y^2 + 4yz + 3z^2.$$
Puis les termes en $y$ : $y^2 + 4yz = (y + 2z)^2 - 4z^2$. Finalement
$$\boxed{q(x, y, z) = (x + y)^2 + (y + 2z)^2 - z^2.}$$
Les formes linéaires $x + y$, $y + 2z$ et $z$ sont indépendantes (matrice triangulaire de diagonale $1, 1, 1$).

**3.** Deux carrés positifs et un négatif : **rang 3, signature $(2, 1)$**. La forme est **non dégénérée** mais **pas positive** : $q(0, -2, 1) = 0 + 0 - 1 = -1 < 0$.
*Contrôle :* $\det A = 1 \times (6 - 4) - 1 \times (3 - 0) = -1 < 0$, signe compatible avec une seule valeur propre négative.

**4.** On cherche $q = 0$ avec $z = 1$ : il suffit que $(x + y)^2 + (y + 2)^2 = 1$, par exemple $x + y = 0$ et $y + 2 = 1$. On obtient $y = -1$, $x = 1$ : le vecteur $(1, -1, 1)$ est isotrope.
*Vérification :* $q(1, -1, 1) = 1 + 2 + 3 - 2 - 4 = 0$.

## Exercice 3

**1.** $A_a = \begin{pmatrix} 1 & a & a \\ a & 1 & a \\ a & a & 1 \end{pmatrix} = (1 - a) I_3 + a J$.

**2.** $J$ est de rang 1, donc 0 est valeur propre d'ordre 2 (noyau : le plan $x + y + z = 0$). La trace vaut 3, donc la dernière valeur propre est 3, de vecteur propre $(1, 1, 1)$. Les valeurs propres de $A_a$ sont donc
$$\lambda_1 = 1 + 2a \ \ (\text{simple}), \qquad \lambda_2 = 1 - a \ \ (\text{double}).$$

**3.** Par le théorème spectral, la signature de $q_a$ est donnée par les signes des valeurs propres :

| Valeurs de $a$ | Signe de $1 + 2a$ | Signe de $1 - a$ | Rang | Signature |
|---|---|---|---|---|
| $a < -\frac12$ | $-$ | $+$ (double) | 3 | $(2, 1)$ |
| $a = -\frac12$ | $0$ | $+$ (double) | 2 | $(2, 0)$ |
| $-\frac12 < a < 1$ | $+$ | $+$ (double) | 3 | $(3, 0)$ |
| $a = 1$ | $+$ | $0$ (double) | 1 | $(1, 0)$ |
| $a > 1$ | $+$ | $-$ (double) | 3 | $(1, 2)$ |

$q_a$ est un produit scalaire (forme définie positive) **si et seulement si $-\frac12 < a < 1$**.
*Remarque :* pour $a = 1$, $q_1 = (x + y + z)^2$, ce qui confirme le rang 1.

## Exercice 4

**1.** La forme est bilinéaire et symétrique. Elle est positive car $\langle P, P \rangle = \int_{-1}^1 P^2 \ge 0$. Si $\langle P, P \rangle = 0$, la fonction continue et positive $P^2$ est nulle sur $[-1, 1]$ ; le polynôme $P$ a alors une infinité de racines, donc $P = 0$.

**2.** On utilise $\int_{-1}^1 t^{k}\,\mathrm{d}t = \frac{2}{k + 1}$ si $k$ est pair, et $0$ si $k$ est impair.
- $\|1\|^2 = 2$, donc $\varepsilon_0 = \dfrac{1}{\sqrt 2}$.
- $\langle X, 1 \rangle = 0$ et $\|X\|^2 = \frac23$, donc $\varepsilon_1 = \sqrt{\dfrac32}\, X$.
- $\langle X^2, 1 \rangle = \frac23$, $\langle X^2, X \rangle = 0$. Le vecteur $X^2 - \dfrac{\langle X^2, 1\rangle}{\|1\|^2} \cdot 1 = X^2 - \dfrac13$ est orthogonal à $1$ et à $X$, et
$$\left\|X^2 - \tfrac13\right\|^2 = \int_{-1}^1 \left(t^4 - \tfrac23 t^2 + \tfrac19\right)\mathrm{d}t = \frac25 - \frac49 + \frac29 = \frac{8}{45}.$$
Donc $\varepsilon_2 = \sqrt{\dfrac{45}{8}}\left(X^2 - \dfrac13\right) = \dfrac{3\sqrt{10}}{4}\left(X^2 - \dfrac13\right)$.

On retrouve, à un facteur près, les **polynômes de Legendre** $1$, $X$, $\frac12(3X^2 - 1)$.

**3.** $m$ est le carré de la distance de $X^3$ à $\mathbb{R}_2[X]$. Le projeté orthogonal est $p = \sum_i \langle X^3, \varepsilon_i \rangle\,\varepsilon_i$. Par parité, $\langle X^3, \varepsilon_0 \rangle = \langle X^3, \varepsilon_2 \rangle = 0$, et
$$\langle X^3, \varepsilon_1 \rangle\,\varepsilon_1 = \frac32 \left(\int_{-1}^1 t^4\,\mathrm{d}t\right) X = \frac32 \times \frac25\,X = \frac35\,X.$$
Par Pythagore :
$$m = \|X^3\|^2 - \|p\|^2 = \frac27 - \frac{9}{25} \times \frac23 = \frac27 - \frac{6}{25} = \boxed{\frac{8}{175}},$$
atteint pour $(a, b, c) = \left(0, \dfrac35, 0\right)$.

## Exercice 5

**1.** $A$ est **symétrique réelle** : par le théorème spectral, elle est diagonalisable dans une base orthonormée de vecteurs propres.

**2.** $A = I_3 + J$ (notations de l'exercice 3). Les valeurs propres sont donc $1 + 3 = 4$, simple, de sous-espace propre $\operatorname{Vect}(1, 1, 1)$, et $1 + 0 = 1$, double, de sous-espace propre le plan $x + y + z = 0$.

**3.** On choisit une base orthonormée de chaque sous-espace propre (ils sont orthogonaux entre eux) :
$$u_1 = \frac{1}{\sqrt3}(1, 1, 1), \qquad u_2 = \frac{1}{\sqrt2}(1, -1, 0), \qquad u_3 = \frac{1}{\sqrt6}(1, 1, -2).$$
$$P = \begin{pmatrix} \frac{1}{\sqrt3} & \frac{1}{\sqrt2} & \frac{1}{\sqrt6} \\ \frac{1}{\sqrt3} & -\frac{1}{\sqrt2} & \frac{1}{\sqrt6} \\ \frac{1}{\sqrt3} & 0 & -\frac{2}{\sqrt6} \end{pmatrix}, \qquad D = \operatorname{diag}(4, 1, 1), \qquad A = P D P^{\mathsf T}.$$

**4.** Le premier membre est $X^{\mathsf T} A X$. Dans le repère orthonormé $(u_1, u_2, u_3)$, de coordonnées $(X', Y', Z')$, l'équation devient
$$4X'^2 + Y'^2 + Z'^2 = 4 \iff X'^2 + \frac{Y'^2}{4} + \frac{Z'^2}{4} = 1.$$
C'est un **ellipsoïde de révolution** d'axe dirigé par $(1, 1, 1)$, de demi-axes $1$ (selon l'axe) et $2$ (dans le plan $x + y + z = 0$).

## Exercice 6

**1.** Les colonnes $c_1 = \frac13(2, 2, -1)$, $c_2 = \frac13(-1, 2, 2)$, $c_3 = \frac13(2, -1, 2)$ sont unitaires ($\frac{4 + 4 + 1}{9} = 1$) et deux à deux orthogonales : $c_1 \cdot c_2 = \frac{-2 + 4 - 2}{9} = 0$, $c_1 \cdot c_3 = \frac{4 - 2 - 2}{9} = 0$, $c_2 \cdot c_3 = \frac{-2 - 2 + 4}{9} = 0$. Donc $M^{\mathsf T} M = I_3$.
$$\det M = \frac{1}{27}\left[2(4 + 2) + 1 \times (4 - 1) + 2(4 + 2)\right] = \frac{27}{27} = 1.$$

**2.** $M \in SO(3)$ : c'est une rotation.
- **Axe :** on résout $MX = X$, c'est-à-dire $-x - y + 2z = 0$ et $2x - y - z = 0$. On obtient $x = y = z$ : l'axe est dirigé par $w = \frac{1}{\sqrt3}(1, 1, 1)$.
- **Angle :** $\operatorname{tr} M = 1 + 2\cos\theta$, avec $\operatorname{tr} M = \frac{6}{3} = 2$. Donc $\cos\theta = \frac12$.
- **Signe :** on prend $u = \frac{1}{\sqrt2}(1, -1, 0)$, unitaire et orthogonal à $w$. On a $Mu = \frac{1}{\sqrt2}(1, 0, -1)$ et
$$\sin\theta = \det(u, Mu, w) = \frac{1}{2\sqrt3}\begin{vmatrix} 1 & 1 & 1 \\ -1 & 0 & 1 \\ 0 & -1 & 1 \end{vmatrix} = \frac{3}{2\sqrt3} = \frac{\sqrt3}{2} > 0.$$

$M$ est la **rotation d'angle $+\dfrac{\pi}{3}$ autour de l'axe orienté par $(1, 1, 1)$**.

## Exercice 7

**1.** $\langle A, B \rangle = \operatorname{tr}(A^{\mathsf T}B) = \sum_{i,j} a_{ij} b_{ij}$ : c'est le produit scalaire canonique de $\mathbb{R}^{n^2}$, en lisant les matrices comme des vecteurs. Il est donc bilinéaire, symétrique et défini positif, avec $\langle A, A \rangle = \sum a_{ij}^2$.

**2.** Toute matrice s'écrit $M = \dfrac{M + M^{\mathsf T}}{2} + \dfrac{M - M^{\mathsf T}}{2}$, somme d'une matrice symétrique et d'une matrice antisymétrique, et $\mathcal{S}_n \cap \mathcal{A}_n = \{0\}$. Pour $S \in \mathcal{S}_n$ et $T \in \mathcal{A}_n$ :
$$\langle S, T \rangle = \operatorname{tr}(S^{\mathsf T}T) = \operatorname{tr}(ST) = \operatorname{tr}\big((ST)^{\mathsf T}\big) = \operatorname{tr}(T^{\mathsf T}S^{\mathsf T}) = -\operatorname{tr}(TS) = -\operatorname{tr}(ST),$$
donc $\langle S, T \rangle = 0$. Les deux sous-espaces sont **supplémentaires orthogonaux**.

**3.** Le projeté orthogonal de $M$ sur $\mathcal{S}_2$ est sa partie symétrique $\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}$, et
$$d(M, \mathcal{S}_2) = \left\|\frac{M - M^{\mathsf T}}{2}\right\| = \left\|\begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}\right\| = \sqrt{0 + 1 + 1 + 0} = \boxed{\sqrt2}.$$
