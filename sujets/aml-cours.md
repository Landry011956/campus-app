---
ue: STI 2083
matiere: Algèbre multilinéaire
ecole: ENSPY · Université de Yaoundé I
filiere: MSP · Niveau 2
type: cours
titre: L'essentiel du semestre
annee: 2025-2026
citation: L'algèbre n'est qu'une géométrie écrite ; la géométrie n'est qu'une algèbre figurée.
auteur: Sophie Germain, Considérations générales sur l'état des sciences et des lettres (1833)
---

# Sujet

**Comment utiliser cette fiche :** elle résume les définitions, les théorèmes et les méthodes à connaître. Entraîne-toi ensuite avec le TD n°1.

## 1. Dualité

- Le **dual** de $E$ (de dimension $n$) est $E^* = \mathcal{L}(E, \mathbb{K})$, l'espace des formes linéaires ; $\dim E^* = n$.
- Si $\mathcal{B} = (e_1, \dots, e_n)$ est une base de $E$, la **base duale** $(e_1^*, \dots, e_n^*)$ est définie par $e_i^*(e_j) = \delta_{ij}$. La forme $e_i^*$ donne la $i$-ième coordonnée.
- **Méthode :** si $P$ a pour colonnes les $e_j$ (dans la base canonique), les $e_i^*$ ont pour coefficients les **lignes** de $P^{-1}$.
- Un **hyperplan** est le noyau d'une forme linéaire non nulle ; deux formes ont le même noyau si et seulement si elles sont proportionnelles.
- **Orthogonal** d'une partie $A \subset E$ dans $E^*$ : $A^\circ = \{\varphi \in E^* : \varphi(a) = 0\ \forall a \in A\}$, et $\dim F^\circ = n - \dim F$.

## 2. Formes bilinéaires

- $\varphi : E \times E \to \mathbb{R}$ est **bilinéaire** si elle est linéaire par rapport à chaque variable. Sa **matrice** dans $\mathcal{B}$ est $A = (\varphi(e_i, e_j))$, et $\varphi(x, y) = X^{\mathsf T} A Y$.
- **Changement de base :** $A' = P^{\mathsf T} A P$. C'est une **congruence**, et non une similitude : ne pas confondre avec $P^{-1}AP$.
- $\varphi$ est **symétrique** si et seulement si $A$ est symétrique.
- **Noyau :** $\ker\varphi = \{x : \varphi(x, y) = 0\ \forall y\}$ ; $\varphi$ est **non dégénérée** si et seulement si $\ker\varphi = \{0\}$, si et seulement si $\det A \neq 0$. Le **rang** de $\varphi$ est celui de $A$.

## 3. Formes quadratiques

- La forme $q(x) = \varphi(x, x)$, avec $\varphi$ symétrique, est la **forme quadratique** associée. On retrouve $\varphi$ par la **forme polaire** :
$$\varphi(x, y) = \frac12\big(q(x + y) - q(x) - q(y)\big).$$
- **Lecture de la matrice :** le coefficient de $x_i^2$ va en $a_{ii}$ ; le coefficient $c$ de $x_i x_j$ ($i \neq j$) est **partagé** : $a_{ij} = a_{ji} = \frac c2$.
- **Vecteur isotrope :** $q(x) = 0$ avec $x \neq 0$. Le cône isotrope contient le noyau, mais peut être plus gros.
- **Positive :** $q(x) \ge 0$ pour tout $x$. **Définie positive :** de plus, $q(x) = 0 \Rightarrow x = 0$.

**Méthode de Gauss :**
1. S'il y a un terme $x_1^2$, regrouper tous les termes contenant $x_1$ : $a x_1^2 + x_1 L(x_2, \dots) = a\left(x_1 + \frac{L}{2a}\right)^2 - \frac{L^2}{4a}$. Recommencer avec les variables restantes.
2. S'il n'y a aucun carré mais un terme $x_1 x_2$, utiliser $xy = \frac14\big((x + y)^2 - (x - y)^2\big)$ après avoir regroupé les termes en $x_1$ et $x_2$.

On obtient $q = \sum \lambda_i \ell_i^2$ avec des formes $\ell_i$ **indépendantes**.

**Loi d'inertie de Sylvester :** le nombre $s$ de $\lambda_i > 0$ et le nombre $t$ de $\lambda_i < 0$ ne dépendent pas de la réduction. La **signature** est $(s, t)$ et le rang vaut $s + t$. Par exemple, $q$ est définie positive si et seulement si sa signature est $(n, 0)$.

## 4. Espaces préhilbertiens et euclidiens

- Un **produit scalaire** est une forme bilinéaire symétrique définie positive. Un espace **euclidien** est un espace de dimension finie muni d'un produit scalaire.
- **Cauchy-Schwarz :** $|\langle x, y \rangle| \le \|x\|\,\|y\|$, avec égalité si et seulement si $x$ et $y$ sont colinéaires. On en déduit l'inégalité triangulaire.
- **Pythagore :** si $x \perp y$, $\|x + y\|^2 = \|x\|^2 + \|y\|^2$.
- **Gram-Schmidt :** à partir d'une base $(v_k)$, on pose $w_k = v_k - \sum_{i<k} \langle v_k, \varepsilon_i \rangle \varepsilon_i$ et $\varepsilon_k = \frac{w_k}{\|w_k\|}$. On obtient une base orthonormée avec $\operatorname{Vect}(\varepsilon_1, \dots, \varepsilon_k) = \operatorname{Vect}(v_1, \dots, v_k)$.
- **Projection orthogonale** sur $F$ de base orthonormée $(\varepsilon_i)$ : $p_F(x) = \sum \langle x, \varepsilon_i \rangle \varepsilon_i$. On a $E = F \oplus F^\perp$, et $d(x, F) = \|x - p_F(x)\|$ ; $p_F(x)$ est le **meilleur approximant** de $x$ dans $F$.

## 5. Endomorphismes remarquables

- **Adjoint :** $\langle u(x), y \rangle = \langle x, u^*(y) \rangle$ ; en base orthonormée, la matrice de $u^*$ est $A^{\mathsf T}$.
- **Endomorphisme symétrique** ($u^* = u$, matrice symétrique en base orthonormée). **Théorème spectral :** $u$ est diagonalisable **dans une base orthonormée**, ses valeurs propres sont réelles et ses sous-espaces propres sont orthogonaux. Matriciellement : $A = P D P^{\mathsf T}$ avec $P$ orthogonale.
- **Application aux formes quadratiques :** la signature de $X^{\mathsf T}AX$ se lit sur les signes des valeurs propres de $A$.
- **Isométrie** (endomorphisme orthogonal) : $\|u(x)\| = \|x\|$, ce qui équivaut à $A^{\mathsf T}A = I$, c'est-à-dire à des colonnes formant une base orthonormée. Alors $\det A = \pm 1$.
- **Dans $\mathbb{R}^3$**, si $A \in SO(3)$ ($\det = 1$), c'est une **rotation** :
  - axe : $\ker(A - I)$ ;
  - angle : $\operatorname{tr} A = 1 + 2\cos\theta$ ;
  - signe : $\sin\theta$ a le signe de $\det(u, Au, w)$ pour $u \perp w$, $w$ orientant l'axe.

## 6. Pièges fréquents

- Oublier de **diviser par 2** les coefficients des termes croisés dans la matrice d'une forme quadratique.
- Faire une réduction de Gauss avec des formes **non indépendantes** : la signature lue est alors fausse.
- Confondre congruence ($P^{\mathsf T}AP$) et similitude ($P^{-1}AP$) : elles coïncident seulement si $P$ est orthogonale.
- Normer les vecteurs propres, mais oublier de les **orthogonaliser** à l'intérieur d'un même sous-espace propre de dimension $\ge 2$.
