---
ue: STI 1071
matiere: Algèbre générale
ecole: ENSPY · Université de Yaoundé I
filiere: MSP · Niveau 1
type: cc
annee: 2025-2026
duree: 3 h
examinateur: Pr Bouetou Bouetou T.
citation: Les mathématiques pures sont, à leur manière, la poésie des idées logiques.
auteur: Albert Einstein, hommage à Emmy Noether (1935)
---

# Sujet

## Questions de cours (7 pts)

1. Dresser les tables d'addition et de multiplication de $\mathbb{Z}/8\mathbb{Z}$. *(2 pts)*
2. Quels sont les éléments inversibles de $\mathbb{Z}/8\mathbb{Z}$ pour la multiplication ? *(1 pt)*
3. Montrer qu'en général, un élément $\bar a$ de $\mathbb{Z}/n\mathbb{Z}$ ($a \in \mathbb{Z}$, $n \ge 2$) est inversible pour la multiplication si, et seulement si, $a$ et $n$ sont premiers entre eux (c'est-à-dire $\operatorname{pgcd}(a, n) = 1$). *(1 pt)*
4. Déterminer l'ordre de chacun des éléments de $\mathbb{Z}/12\mathbb{Z}$ pour l'addition. *(1 pt)*
5. Déterminer l'ordre de chacun des éléments $\bar 1, \bar 2, \bar 6, \bar 9, \overline{10}, \overline{12}, \overline{-1}, \overline{-10}, \overline{-18}$ de $\mathbb{Z}/36\mathbb{Z}$ pour la multiplication. *(2 pts)*
6. Soit $A \subset X$. L'application caractéristique de $A$ est l'application notée $\chi_A$ définie par
$$\chi_A : X \to \{0, 1\},\qquad \chi_A(x) = \begin{cases} 1 & \text{si } x \in A \\ 0 & \text{sinon.} \end{cases}$$
Montrer que l'application $\chi$ définie de $\mathcal{P}(X)$ dans $\{0, 1\}^X$ par $\chi(A) = \chi_A$ est une bijection. *(1,25 pt)*

## Exercice 1 (3,5 pts) — Un peu de relation d'équivalence

On identifie le plan $\mathcal{P}$ à $\mathbb{C}$ et on note $O$ l'origine. On définit sur $\mathcal{P} \setminus \{O\}$ la relation $\mathfrak{L}$ par :
$$\forall A, B \in \mathcal{P} \setminus \{O\},\quad A \,\mathfrak{L}\, B \iff O, A \text{ et } B \text{ sont alignés.}$$

1. Montrer que $\mathfrak{L}$ est une relation d'équivalence. *(0,75 pt)*
2. Soit $A \in \mathcal{P} \setminus \{O\}$ ; déterminez la classe de $A$, notée $\bar A$. *(0,75 pt)*
3. En déduire et représenter : $\overline{-2 + 3i}$ et $\overline{\begin{pmatrix} 4 \\ -1 \end{pmatrix}}$. *(0,75 pt)*
4. Étudier la position relative de ces 2 classes. *(0,75 pt)*
5. Que vaut l'ensemble quotient $(\mathcal{P} \setminus \{O\}) / \mathfrak{L}$ ? *(0,5 pt)*

## Exercice 2 (5,5 pts) — Logique et groupes

**I.** Un argument logique est une suite $P_1 ; P_2 ; \dots ; P_n ; P_{n+1}$ de propositions ($n \in \mathbb{N}$) ; les propositions $P_1, \dots, P_n$ sont appelées les prémisses et la proposition $P_{n+1}$ est appelée la conclusion. Il est dit **valide** lorsqu'il n'est pas possible que les prémisses soient toutes vraies et que la conclusion soit fausse. Un argument qui n'est pas valide est appelé une **fausseté**. L'argument $P_1 ; \dots ; P_n ; P_{n+1}$ se note aussi $\dfrac{P_1 ; P_2 ; \dots ; P_n}{P_{n+1}}$.

Dire si les arguments suivants sont valides ($p$, $q$ et $r$ sont des variables propositionnelles) : *(2,5 pts)*
$$\text{(i)}\ \big((\neg p) \wedge q\big) \Rightarrow r, \qquad \text{(ii)}\ \neg(p \vee \neg q) \wedge (r \Rightarrow p).$$

**II.** On considère dans le plan affine le triangle équilatéral $ABC$. On note $\mathrm{Isom}(ABC)$ l'ensemble des isométries du plan qui préservent le triangle, c'est-à-dire l'ensemble des isométries $f$ telles que $f(A), f(B), f(C) \in \{A, B, C\}$.

1. Montrer que $\mathrm{Isom}(ABC)$ est un groupe pour la composition des applications. *(1 pt)*
2. Déterminer tous les éléments de $\mathrm{Isom}(ABC)$ et dresser la table de ce groupe. *(1 pt)*
3. Le groupe $\mathrm{Isom}(ABC)$ est-il commutatif ? Justifier. *(0,5 + 0,5 pt)*

## Exercice 3 (4 pts) — La touche de l'ingénieur

Soit $E$ un ensemble muni d'une loi de composition interne notée multiplicativement qui vérifie les axiomes suivants :

i. Pour tout $a \in E$, la translation à gauche $\gamma_a : E \to E$, $\gamma_a(x) = ax$, et la translation à droite $\delta_a : E \to E$, $\delta_a(x) = xa$, sont des bijections de $E$ sur $E$.
ii. Pour tous $x, y, z, t \in E$ : $(xy)(zt) = (xz)(yt)$.
iii. Il existe un élément $e$ de $E$ tel que $ee = e$.

1. Montrer qu'une condition nécessaire et suffisante pour que la loi soit associative est que $e$ soit l'élément neutre pour cette loi. *(1 pt)*
2. Montrer que, si l'ensemble $E$ comporte 2 éléments, la loi considérée est associative, et que $E$ muni de cette loi est un groupe abélien. *(1,5 pt)*
3. Sur l'ensemble $E = \{e, x, y\}$, on définit une loi de composition interne par la table ci-dessous (ligne $\cdot$ colonne) :
$$\begin{array}{c|ccc} \cdot & e & x & y \\ \hline e & e & y & x \\ x & y & x & e \\ y & x & e & y \end{array}$$
Montrer que cette loi vérifie les axiomes i), ii) et iii) et qu'elle n'est pas associative. *(1,5 pt)*


# Corrigé

## Questions de cours

**1.** Les éléments de $\mathbb{Z}/8\mathbb{Z}$ sont les classes des restes de la division euclidienne par 8 : $\mathbb{Z}/8\mathbb{Z} = \{\bar 0, \bar 1, \bar 2, \bar 3, \bar 4, \bar 5, \bar 6, \bar 7\}$, où $\bar r$ est la classe des entiers $a$ tels que $a \equiv r\ [8]$.

*Table d'addition :*
$$\begin{array}{c|cccccccc} + & \bar 0 & \bar 1 & \bar 2 & \bar 3 & \bar 4 & \bar 5 & \bar 6 & \bar 7 \\ \hline \bar 0 & \bar 0 & \bar 1 & \bar 2 & \bar 3 & \bar 4 & \bar 5 & \bar 6 & \bar 7 \\ \bar 1 & \bar 1 & \bar 2 & \bar 3 & \bar 4 & \bar 5 & \bar 6 & \bar 7 & \bar 0 \\ \bar 2 & \bar 2 & \bar 3 & \bar 4 & \bar 5 & \bar 6 & \bar 7 & \bar 0 & \bar 1 \\ \bar 3 & \bar 3 & \bar 4 & \bar 5 & \bar 6 & \bar 7 & \bar 0 & \bar 1 & \bar 2 \\ \bar 4 & \bar 4 & \bar 5 & \bar 6 & \bar 7 & \bar 0 & \bar 1 & \bar 2 & \bar 3 \\ \bar 5 & \bar 5 & \bar 6 & \bar 7 & \bar 0 & \bar 1 & \bar 2 & \bar 3 & \bar 4 \\ \bar 6 & \bar 6 & \bar 7 & \bar 0 & \bar 1 & \bar 2 & \bar 3 & \bar 4 & \bar 5 \\ \bar 7 & \bar 7 & \bar 0 & \bar 1 & \bar 2 & \bar 3 & \bar 4 & \bar 5 & \bar 6 \end{array}$$
*Table de multiplication :*
$$\begin{array}{c|cccccccc} \times & \bar 0 & \bar 1 & \bar 2 & \bar 3 & \bar 4 & \bar 5 & \bar 6 & \bar 7 \\ \hline \bar 0 & \bar 0 & \bar 0 & \bar 0 & \bar 0 & \bar 0 & \bar 0 & \bar 0 & \bar 0 \\ \bar 1 & \bar 0 & \bar 1 & \bar 2 & \bar 3 & \bar 4 & \bar 5 & \bar 6 & \bar 7 \\ \bar 2 & \bar 0 & \bar 2 & \bar 4 & \bar 6 & \bar 0 & \bar 2 & \bar 4 & \bar 6 \\ \bar 3 & \bar 0 & \bar 3 & \bar 6 & \bar 1 & \bar 4 & \bar 7 & \bar 2 & \bar 5 \\ \bar 4 & \bar 0 & \bar 4 & \bar 0 & \bar 4 & \bar 0 & \bar 4 & \bar 0 & \bar 4 \\ \bar 5 & \bar 0 & \bar 5 & \bar 2 & \bar 7 & \bar 4 & \bar 1 & \bar 6 & \bar 3 \\ \bar 6 & \bar 0 & \bar 6 & \bar 4 & \bar 2 & \bar 0 & \bar 6 & \bar 4 & \bar 2 \\ \bar 7 & \bar 0 & \bar 7 & \bar 6 & \bar 5 & \bar 4 & \bar 3 & \bar 2 & \bar 1 \end{array}$$
**2.** $\bar a$ est inversible s'il existe $\bar b$ tel que $\bar a\,\bar b = \bar 1$. On lit dans la table de multiplication que $\bar 1$ apparaît uniquement dans les lignes de $\bar 1, \bar 3, \bar 5, \bar 7$ :
$$\bar 1\cdot\bar 1 = \bar 3\cdot\bar 3 = \bar 5\cdot\bar 5 = \bar 7\cdot\bar 7 = \bar 1 .$$
Les inversibles de $\mathbb{Z}/8\mathbb{Z}$ sont $\bar 1, \bar 3, \bar 5, \bar 7$ (chacun est son propre inverse).

**3.** *Si $\operatorname{pgcd}(a, n) = 1$ :* d'après le théorème de Bézout, il existe $(u, v) \in \mathbb{Z}^2$ tel que $au + nv = 1$, donc $au \equiv 1\ [n]$, c'est-à-dire $\bar a\,\bar u = \bar 1$ : $\bar a$ est inversible, d'inverse $\bar u$.

*Si $\bar a$ est inversible :* il existe $\bar b$ tel que $\bar a\,\bar b = \bar 1$, donc $ab \equiv 1\ [n]$ : il existe $k \in \mathbb{Z}$ tel que $ab - kn = 1$. D'après Bézout, $\operatorname{pgcd}(a, n) = 1$.

**4.** L'ordre d'un élément $\bar a$ du groupe $(\mathbb{Z}/12\mathbb{Z}, +)$ est le plus petit entier $k \ge 1$ tel que $k\bar a = \bar 0$ ; il vaut $\dfrac{12}{\operatorname{pgcd}(a, 12)}$.
$$\begin{array}{c|cccccccccccc} \bar a & \bar 0 & \bar 1 & \bar 2 & \bar 3 & \bar 4 & \bar 5 & \bar 6 & \bar 7 & \bar 8 & \bar 9 & \overline{10} & \overline{11} \\ \hline \text{ordre} & 1 & 12 & 6 & 4 & 3 & 12 & 2 & 12 & 3 & 4 & 6 & 12 \end{array}$$
Par exemple $\bar 3 + \bar 3 + \bar 3 + \bar 3 = \overline{12} = \bar 0$, donc $\bar 3$ est d'ordre 4.

**5.** *Attention à l'énoncé :* dans le monoïde $(\mathbb{Z}/36\mathbb{Z}, \times)$, seuls les éléments inversibles ont un ordre au sens des groupes. Parmi les éléments proposés, seuls $\bar 1$ et $\overline{-1} = \overline{35}$ sont premiers avec 36 : $\bar 1$ est d'ordre 1 et $\overline{-1}$ est d'ordre 2 (car $(-1)^2 = 1$). Les autres ($\bar 2, \bar 6, \bar 9, \overline{10}, \overline{12}, \overline{-10}, \overline{-18}$) ne sont pas inversibles : aucune puissance ne vaut $\bar 1$.

L'énoncé attend vraisemblablement l'ordre **additif** dans $(\mathbb{Z}/36\mathbb{Z}, +)$, qui vaut $\dfrac{36}{\operatorname{pgcd}(a, 36)}$ :
$$\begin{array}{c|ccccccccc} \bar a & \bar 1 & \bar 2 & \bar 6 & \bar 9 & \overline{10} & \overline{12} & \overline{-1} & \overline{-10} & \overline{-18} \\ \hline \text{ordre} & 36 & 18 & 6 & 4 & 18 & 3 & 36 & 18 & 2 \end{array}$$
Par exemple $\overline{-18} + \overline{-18} = \overline{-36} = \bar 0$, donc $\overline{-18}$ est d'ordre 2.

**6.** *Injectivité.* Soient $A, B \in \mathcal{P}(X)$ tels que $\chi_A = \chi_B$. Si $x \in A$, alors $\chi_B(x) = \chi_A(x) = 1$, donc $x \in B$ : $A \subset B$. De même $B \subset A$. Donc $A = B$.

*Surjectivité.* Soit $g \in \{0, 1\}^X$, c'est-à-dire $g : X \to \{0, 1\}$. Posons $A = \{x \in X \mid g(x) = 1\} = g^{-1}(\{1\})$. Pour $x \in A$, $\chi_A(x) = 1 = g(x)$ ; pour $x \notin A$, $\chi_A(x) = 0 = g(x)$. Donc $\chi(A) = \chi_A = g$.

$\chi$ est injective et surjective : c'est une **bijection** de $\mathcal{P}(X)$ sur $\{0, 1\}^X$.

## Exercice 1

**1.** *Réflexivité :* pour $A \neq O$, les points $O, A, A$ sont alignés (ils sont sur la droite $(OA)$), donc $A \,\mathfrak{L}\, A$.
*Symétrie :* « $O, A, B$ alignés » équivaut à « $O, B, A$ alignés », donc $A \,\mathfrak{L}\, B \iff B \,\mathfrak{L}\, A$.
*Transitivité :* si $A \,\mathfrak{L}\, B$ et $B \,\mathfrak{L}\, C$, comme $B \neq O$ les points $O$ et $B$ définissent une unique droite $(OB)$ ; on a $A \in (OB)$ et $C \in (OB)$, donc $O, A, C$ sont alignés : $A \,\mathfrak{L}\, C$.

$\mathfrak{L}$ est une relation d'équivalence.

**2.** Soit $B \in \mathcal{P} \setminus \{O\}$. On a $B \in \bar A \iff O, A, B$ alignés $\iff B \in (OA)$. Donc
$$\bar A = (OA) \setminus \{O\},$$
la droite passant par $O$ et $A$, privée du point $O$.

**3.** Posons $A(-2 ; 3)$, d'affixe $-2 + 3i$, et $B(4 ; -1)$.
- $\overline{-2+3i} = (D_1) \setminus \{O\}$, où $(D_1) = (OA)$ a pour équation $y = -\frac{3}{2}x$.
- $\overline{\begin{pmatrix} 4 \\ -1 \end{pmatrix}} = (D_2) \setminus \{O\}$, où $(D_2) = (OB)$ a pour équation $y = -\frac{1}{4}x$.

*Représentation (repère orthonormé, unité 1 cm) :* tracer la droite $(D_1)$ passant par $O$ et $A(-2 ; 3)$, et la droite $(D_2)$ passant par $O$ et $B(4 ; -1)$, puis enlever le point $O$.

**4.** Les droites $(D_1)$ et $(D_2)$ ont des pentes différentes ($-\frac32 \neq -\frac14$) : elles sont sécantes en $O$ uniquement. Comme $O$ est retiré, les deux classes sont **disjointes** (ce qui est normal : deux classes d'équivalence distinctes sont toujours disjointes).

**5.** Chaque classe est une droite passant par $O$, privée de $O$, et toute droite passant par $O$ est obtenue ainsi. L'ensemble quotient $(\mathcal{P} \setminus \{O\})/\mathfrak{L}$ est donc **l'ensemble des droites du plan passant par $O$** (privées de $O$) ; il est en bijection avec l'ensemble des directions du plan.

## Exercice 2

**I.** Table de vérité (1 = vrai, 0 = faux) :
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

**(i)** L'argument a pour prémisse $(\neg p)\wedge q$ et pour conclusion $r$. Pour $p = 0$, $q = 1$, $r = 0$, la prémisse est vraie et la conclusion fausse (c'est la seule ligne où $\big((\neg p)\wedge q\big)\Rightarrow r$ est fausse). L'argument **n'est pas valide** : c'est une fausseté.

**(ii)** Les prémisses $\neg(p\vee\neg q)$ et $r\Rightarrow p$ ne sont vraies simultanément que pour $p = 0$, $q = 1$, $r = 0$. Toute conclusion vraie dans ce cas en découle validement : par exemple $\dfrac{\neg(p\vee\neg q)\ ;\ r\Rightarrow p}{\neg r}$ est **valide** ($\neg(p \vee \neg q)$ force $p$ faux, puis $r \Rightarrow p$ force $r$ faux). En revanche la formule $\neg(p\vee\neg q)\wedge(r\Rightarrow p)$ n'est pas une tautologie (elle est fausse sur 7 lignes sur 8).

*Remarque :* l'énoncé ne précise pas clairement quelle proposition de l'argument (ii) est la conclusion ; vérifie l'énoncé exact avec ton enseignant.

**II. 1.** Notons $O$ le centre du triangle. $\mathrm{Isom}(ABC)$ est une partie du groupe des isométries du plan (pour $\circ$) ; montrons que c'en est un sous-groupe.
- $\mathrm{Id} \in \mathrm{Isom}(ABC)$.
- *Stabilité :* si $f, g \in \mathrm{Isom}(ABC)$, $f\circ g$ est une isométrie et envoie chaque sommet sur $f(\text{un sommet}) \in \{A, B, C\}$.
- *Inverse :* une isométrie est bijective. Si $f$ préserve $\{A, B, C\}$, elle induit une injection de cet ensemble fini dans lui-même, donc une bijection ; ainsi $f^{-1}$ envoie aussi chaque sommet sur un sommet, et $f^{-1} \in \mathrm{Isom}(ABC)$.

L'associativité est celle de la composition des applications. $\mathrm{Isom}(ABC)$ est donc un groupe.

**2.** Une isométrie du plan est déterminée par les images de trois points non alignés ; un élément de $\mathrm{Isom}(ABC)$ est donc déterminé par la permutation qu'il induit sur $\{A, B, C\}$ : il y en a au plus $3! = 6$, et les 6 sont réalisées :
- $\mathrm{Id}$ ;
- $r = R\big(O, \tfrac{2\pi}{3}\big)$ : $A \mapsto B$, $B \mapsto C$, $C \mapsto A$ ;
- $r^2 = R\big(O, \tfrac{4\pi}{3}\big) = R\big(O, -\tfrac{2\pi}{3}\big)$ : $A \mapsto C$, $B \mapsto A$, $C \mapsto B$ ;
- $s_A$, $s_B$, $s_C$ : les symétries orthogonales d'axes les médiatrices (= médianes) issues de $A$, $B$, $C$ ; par exemple $s_A$ fixe $A$ et échange $B$ et $C$.

(On a orienté le plan pour que $ABC$ soit direct.) Table de $G = \mathrm{Isom}(ABC)$ (la case ligne $f$, colonne $g$ contient $f\circ g$) :
$$\begin{array}{c|cccccc} \circ & \mathrm{Id} & r & r^2 & s_A & s_B & s_C \\ \hline \mathrm{Id} & \mathrm{Id} & r & r^2 & s_A & s_B & s_C \\ r & r & r^2 & \mathrm{Id} & s_C & s_A & s_B \\ r^2 & r^2 & \mathrm{Id} & r & s_B & s_C & s_A \\ s_A & s_A & s_B & s_C & \mathrm{Id} & r & r^2 \\ s_B & s_B & s_C & s_A & r^2 & \mathrm{Id} & r \\ s_C & s_C & s_A & s_B & r & r^2 & \mathrm{Id} \end{array}$$
**3.** Non : $\mathrm{Isom}(ABC)$ n'est pas commutatif. Par exemple $s_A\circ s_B = r$ alors que $s_B\circ s_A = r^2$.

## Exercice 3 — La touche de l'ingénieur

**1.** *Si $e$ est neutre, la loi est associative.* Dans l'axiome ii), prenons $y = e$ : pour tous $x, z, t \in E$,
$$(xe)(zt) = (xz)(et) \iff x(zt) = (xz)t .$$
La loi est associative.

*Si la loi est associative, $e$ est neutre.* Soit $x \in E$. Par associativité et iii) : $e(ex) = (ee)x = ex$, c'est-à-dire $\gamma_e(ex) = \gamma_e(x)$. Comme $\gamma_e$ est injective (axiome i), $ex = x$. De même $(xe)e = x(ee) = xe$, soit $\delta_e(xe) = \delta_e(x)$, et l'injectivité de $\delta_e$ donne $xe = x$. Donc $e$ est l'élément neutre.

**2.** Soit $E = \{e, x\}$ avec $ee = e$. L'axiome i) signifie que chaque ligne et chaque colonne de la table de la loi est une permutation de $E$.
- Ligne de $e$ : $ee = e$, donc $ex = x$.
- Colonne de $e$ : $ee = e$, donc $xe = x$.
- Ligne de $x$ : $xe = x$, donc $xx = e$.

La table est donc
$$\begin{array}{c|cc} \cdot & e & x \\ \hline e & e & x \\ x & x & e \end{array}$$
$e$ est neutre, donc d'après 1. la loi est associative ; chaque élément est son propre symétrique ($ee = xx = e$) et la table est symétrique. $E$ est un **groupe abélien** (isomorphe à $\mathbb{Z}/2\mathbb{Z}$).

**3.** *Axiome i) :* chaque ligne $(e, y, x)$, $(y, x, e)$, $(x, e, y)$ et chaque colonne de la table est une permutation de $\{e, x, y\}$, donc toutes les translations sont bijectives.
*Axiome iii) :* $ee = e$.
*Axiome ii) :* identifions $e, x, y$ à $0, 1, 2$ dans $\mathbb{Z}/3\mathbb{Z}$. On vérifie sur la table que la loi s'écrit $a\cdot b = -a - b$ (par exemple $e\cdot x = -1 = 2 = y$, $x\cdot x = -2 = 1 = x$, $x\cdot y = -3 = 0 = e$, $y\cdot y = -4 = 2 = y$). Alors
$$(ab)(cd) = -(-a-b) - (-c-d) = a + b + c + d,$$
expression symétrique en $b$ et $c$ ; donc $(ab)(cd) = (ac)(bd)$ pour tous $a, b, c, d$.
*Non-associativité :* $(e\cdot x)\cdot x = y\cdot x = e$ alors que $e\cdot(x\cdot x) = e\cdot x = y$. Donc $(ex)x \neq e(xx)$ : la loi n'est pas associative (ce qui est cohérent avec 1., car $e$ n'est pas neutre : $ex = y \neq x$).
