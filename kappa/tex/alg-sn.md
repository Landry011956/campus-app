---
titre: Algèbre générale — Session normale (janvier 2026)
ue: STI 1071
source: KAPPA Semestre 1, COPA 2031 (pages 134–150)
---

# Sujet

**École Nationale Supérieure Polytechnique de Yaoundé** — Filière MSP, Niveau 1
Session d'examen, janvier 2026 · Durée : 3 h
Épreuve d'algèbre générale · Examinateur : Pr Bouetou Bouetou T.

## Questions de cours (2 pts)

Soit $\sigma \in S_9$ définie par $\sigma = \begin{pmatrix} 1&2&3&4&5&6&7&8&9\\ 4&7&2&8&3&5&6&1&9 \end{pmatrix}$.

a. Déterminez la parité de $\sigma$. *(1 pt)*
b. Déterminez $\sigma^{2347}$. *(1 pt)*

## Exercice 1 (3 pts)

1. Résoudre dans $\mathbb{Z}$ : $\begin{cases} ab + c = 2026 \\ a + bc = 2025 \end{cases}$
2. Si $x + \sqrt{x} = 4$, calculer $x + \dfrac{16}{x}$.

## Exercice 2 (5 pts) — Développons un peu plus la notion de groupe

Soit $G$ un groupe d'élément neutre $e$.

1. On considère l'application $f$ de $G$ dans $G$ définie par $f(x) = x^{-1}$, inverse de $x$. Vérifiez que $f$ est un automorphisme de $G$ si, et seulement si, $G$ est un groupe abélien. *(1 pt)*
2. On suppose dans toute la suite que : pour tout $x \in G$, $x^2 = e$.
   a. Montrez que $G$ est abélien. *(0,75 pt)*
   b. Montrez qu'une partie $H$ de $G$ est un sous-groupe de $G$ si, et seulement si, $H$ est une partie stable de $G$ (on rappelle que $H$ est dite stable si $\forall x, y \in H$, $xy \in H$). *(1 pt)*
   c. Soit $H$ un sous-groupe quelconque de $G$, $a$ un élément de $G$ n'appartenant pas à $H$. Montrez que :
      i. $H \cap aH = \emptyset$ *(0,75 pt)*
      ii. $H \cup aH$ est un sous-groupe $K$ de $G$ *(1 pt)*
      iii. $H$ étant supposé d'ordre $p$, quel est l'ordre de $K$ ? *(0,5 pt)*

## Problème (6 pts) — Introduisons la notion d'anneau, que nous approfondirons à la prochaine évaluation

1. Définir idéal. *(0,5 pt)*
2. Quelle différence faites-vous entre un idéal et un sous-anneau ? *(0,5 pt)*
3. On appelle ensemble des entiers de Gauss, noté $\mathbb{Z}[i]$, l'ensemble des nombres complexes qui s'écrivent $a + ib$, avec $a, b \in \mathbb{Z}$.
   i. Démontrez que $\mathbb{Z}[i]$, muni de l'addition et de la multiplication usuelles de $\mathbb{C}$, est un anneau. *(2 pts)*
   ii. Pour tout nombre complexe $z$, on note $N(z) = z\bar z$.
      a) Démontrez que, pour tous nombres complexes $z$ et $z'$, $N(zz') = N(z)N(z')$. *(0,75 pt)*
      b) Démontrez que, pour tout entier de Gauss $z$, $N(z)$ est un entier naturel. *(0,5 pt)*
      c) Soit $z$ un entier de Gauss inversible ; déduire des questions précédentes que $N(z) = 1$. *(1 pt)*
      d) Quels sont les éléments inversibles de $\mathbb{Z}[i]$ ? *(1 pt)*
      e) $\mathbb{Z}[i]$ est-il un corps ? *(0,25 pt)*

## La touche de l'ingénieur (4 pts)

Soit $G$ un groupe multiplicatif, d'élément neutre $e$. On dit d'un ensemble $E$ qu'il est un $G$-ensemble si les conditions suivantes sont satisfaites :

i. $E$ est non vide ;
ii. il existe une application $\phi : G \times E \to E$ vérifiant :
   - $\phi(e, x) = x$ pour tout $x \in E$ ;
   - $\phi(ab, x) = \phi\big(a, \phi(b, x)\big)$ pour tous $a, b \in G$, $x \in E$.

1. Montrer que $G$ est un $G$-ensemble pour l'application $\phi$ définie par $\phi(a, x) = axa^{-1}$. *(1 pt)*
2. Soit $E$ un $G$-ensemble (associé à l'application $\phi$). Pour tout $a \in G$, on définit l'application $\theta_a : E \to E$, $\theta_a(x) = \phi(a, x)$. Montrer que $\theta_a$ est bijective pour tout $a \in G$. *(1 pt)*
3. On désigne par $G_E$ le groupe des permutations de $E$ (la loi de $G_E$ est la composition des applications). Soit $\psi : G \to G_E$, $\psi(a) = \theta_a$. Montrer que $\psi$ est un homomorphisme de groupes. Caractérisez le noyau de $\psi$. *(1,5 pt)*
4. Soit $N = \{a \in G \mid \phi(a, x) = x \ \ \forall x \in E\}$, où $E$ désigne le $G$-ensemble des questions 2) et 3). Montrez que $N$ est un sous-groupe distingué de $G$. *(0,5 pt)*

*Avoir un diplôme d'ingénieur est une chose, mais l'être en est une autre : alors soyez-le.*

# Corrigé

## Questions de cours

**a. Parité de $\sigma$.** On lit $\sigma(1)=4$, $\sigma(4)=8$, $\sigma(8)=1$ et $\sigma(2)=7$, $\sigma(7)=6$, $\sigma(6)=5$, $\sigma(5)=3$, $\sigma(3)=2$, $\sigma(9)=9$. En décomposant en cycles à supports disjoints :
$$\sigma = (1\,4\,8)(2\,7\,6\,5\,3).$$
Un cycle de longueur $k$ a pour signature $(-1)^{k-1}$, donc
$$\varepsilon(\sigma) = (-1)^{3-1}\times(-1)^{5-1} = 1 .$$
Donc $\sigma$ est **paire**.

**b. Calcul de $\sigma^{2347}$.** Posons $\sigma_1 = (1\,4\,8)$ et $\sigma_2 = (2\,7\,6\,5\,3)$ ; ils commutent (supports disjoints) et $\sigma = \sigma_1\circ\sigma_2$. L'ordre de $\sigma$ est $\operatorname{ppcm}(3, 5) = 15$. Comme $2347 = 15 \times 156 + 7$,
$$\sigma^{2347} = (\sigma^{15})^{156}\circ\sigma^{7} = \sigma^{7} = \sigma_1^{7}\circ\sigma_2^{7}.$$
Or $\sigma_1^{7} = (\sigma_1^{3})^{2}\circ\sigma_1 = \sigma_1$ et $\sigma_2^{7} = \sigma_2^{5}\circ\sigma_2^{2} = \sigma_2^{2} = (2\,6\,3\,7\,5)$. Ainsi $\sigma^{2347} = \sigma_1\circ\sigma_2^{2}$, c'est-à-dire
$$\sigma^{2347} = \begin{pmatrix} 1&2&3&4&5&6&7&8&9\\ 4&6&7&8&2&3&5&1&9 \end{pmatrix}.$$

## Exercice 1

**1.** Notons (1) : $ab + c = 2026$ et (2) : $a + bc = 2025$. En faisant (1) − (2) :
$$ab - a - bc + c = 1 \iff a(b-1) - c(b-1) = 1 \iff (b-1)(a-c) = 1 .$$
Comme $a, b, c \in \mathbb{Z}$, les seules possibilités sont :

- **Cas I :** $b - 1 = 1$ et $a - c = 1$, soit $b = 2$. Alors (1) donne $2a + c = 2026$ et avec $a - c = 1$ on obtient $3a = 2027$, d'où $a = \frac{2027}{3} \notin \mathbb{Z}$ : impossible.
- **Cas II :** $b - 1 = -1$ et $a - c = -1$, soit $b = 0$. Alors (1) donne $c = 2026$, puis $a = c - 1 = 2025$. On vérifie (2) : $2025 + 0 = 2025$.

$$S_{\mathbb{Z}^3} = \{(2025,\ 0,\ 2026)\}.$$

**2.** On a $x > 0$ (car $\sqrt{x}$ existe et $x = 0$ ne vérifie pas l'équation). De $x + \sqrt{x} = 4$ on tire $x - 4 = -\sqrt{x}$, donc $(x-4)^2 = x$. Alors
$$x + \frac{16}{x} = \left(\sqrt{x} - \frac{4}{\sqrt{x}}\right)^2 + 2\cdot\sqrt{x}\cdot\frac{4}{\sqrt{x}} = \frac{(x-4)^2}{x} + 8 = \frac{x}{x} + 8 = 9 .$$
$$x + \frac{16}{x} = 9 .$$

## Exercice 2

**1.** $f$ est toujours bijective : $f\circ f(x) = (x^{-1})^{-1} = x$, donc $f\circ f = \mathrm{Id}_G$ et $f^{-1} = f$. Il reste donc à voir quand $f$ est un morphisme.

- *Si $f$ est un automorphisme, alors $G$ est abélien.* Pour tous $x, y \in G$ : $f(xy) = f(x)f(y) = x^{-1}y^{-1}$, et par définition de l'inverse $f(xy) = (xy)^{-1} = y^{-1}x^{-1}$. Donc $y^{-1}x^{-1} = x^{-1}y^{-1}$ ; en prenant l'inverse des deux membres, $xy = yx$. $G$ est abélien.
- *Si $G$ est abélien, alors $f$ est un automorphisme.* Pour tous $x, y \in G$ : $f(xy) = (xy)^{-1} = y^{-1}x^{-1} = x^{-1}y^{-1} = f(x)f(y)$. Donc $f$ est un morphisme bijectif de $G$ dans $G$ : un automorphisme.

**2. a.** Soient $x, y \in G$. Comme $xy \in G$, $(xy)^2 = e$, donc $xy = (xy)^{-1} = y^{-1}x^{-1}$. Or $x^2 = e$ et $y^2 = e$ donnent $x^{-1} = x$ et $y^{-1} = y$. Ainsi $xy = yx$ pour tous $x, y \in G$ : $G$ est abélien.

**2. b.** *Sens direct :* un sous-groupe est par définition stable par la loi de $G$, donc c'est une partie stable.

*Réciproque :* soit $H$ une partie **non vide** et stable de $G$.
- $H$ est stable par la loi interne (hypothèse). (∗)
- Pour tout $h \in H$, $h^2 = e$ donc $h^{-1} = h \in H$ : $H$ est stable par passage à l'inverse. (∗∗)
- $H \neq \emptyset$ : soit $x \in H$ ; alors $x\cdot x = x^2 = e \in H$. (∗∗∗)

Par (∗), (∗∗) et (∗∗∗), $H$ est un sous-groupe de $G$.

**2. c. i.** Supposons qu'il existe $x \in H \cap aH$. Alors $x \in H$ et il existe $h \in H$ tel que $x = ah$. On en déduit $a = xh^{-1}$ ; comme $x, h \in H$ et que $H$ est un sous-groupe, $a \in H$ : contradiction avec $a \notin H$. Donc
$$H \cap aH = \emptyset .$$

**2. c. ii.** D'après 2.b, il suffit de montrer que $K = H \cup aH$ (non vide) est une partie stable de $G$. Soient $x, y \in K$ ; on utilise que $G$ est abélien et que $a^2 = e$.

- Si $x, y \in H$ : $xy \in H \subset K$.
- Si $x = ah \in aH$ et $y \in H$ : $xy = a(hy) \in aH \subset K$ car $hy \in H$.
- Si $x \in H$ et $y = ah' \in aH$ : $xy = x a h' = a(xh') \in aH \subset K$.
- Si $x = ah_1$ et $y = ah_2$ dans $aH$ : $xy = a^2 h_1 h_2 = h_1h_2 \in H \subset K$.

Ainsi $\forall x, y \in K$, $xy \in K$ : $K$ est une partie stable de $G$, donc **$K = H \cup aH$ est un sous-groupe de $G$**.

**2. c. iii.** Comme $H \cap aH = \emptyset$, $|K| = |H| + |aH|$. L'application $\varphi : H \to aH$, $h \mapsto ah$ est bijective :
- injective : $ah_1 = ah_2 \Rightarrow h_1 = h_2$ (en multipliant à gauche par $a^{-1}$) ;
- surjective : par définition, tout $y \in aH$ s'écrit $y = ah$ avec $h \in H$.

Donc $|aH| = |H| = p$ et
$$|K| = 2p .$$

## Problème

**1.** Un **idéal** $I$ d'un anneau commutatif $A$ est une partie de $A$ telle que :
- $I \neq \emptyset$ ;
- $\forall x, y \in I$, $x - y \in I$ ($I$ est un sous-groupe de $(A, +)$) ;
- $\forall a \in A$, $\forall x \in I$, $ax \in I$ (absorption).

**2.** Un **sous-anneau** $S$ de $A$ contient l'unité $1_A$ et est stable par différence et par produit ($\forall x, y \in S$, $x - y \in S$ et $xy \in S$). Un **idéal** $I$ est stable par différence et **absorbe** la multiplication par n'importe quel élément de $A$ : $\forall a \in A$, $\forall x \in I$, $ax \in I$. En général un idéal ne contient pas $1_A$ : si $1_A \in I$, alors pour tout $a \in A$, $a = a\cdot 1_A \in I$, donc $I = A$. Ainsi le seul idéal qui soit aussi un sous-anneau est $A$ lui-même.

**3. i.** Montrons que $(\mathbb{Z}[i], +, \times)$ est un sous-anneau de $(\mathbb{C}, +, \times)$, donc un anneau. Soient $z = a + ib$ et $z' = a' + ib'$ avec $a, b, a', b' \in \mathbb{Z}$.

- $1 = 1 + i\cdot 0 \in \mathbb{Z}[i]$ (et $0 = 0 + i\cdot 0 \in \mathbb{Z}[i]$).
- Différence : $z - z' = (a - a') + i(b - b') \in \mathbb{Z}[i]$ car $a - a', b - b' \in \mathbb{Z}$. En particulier $\mathbb{Z}[i]$ est stable par addition et l'opposé $-z = -a + i(-b)$ est dans $\mathbb{Z}[i]$.
- Produit : $zz' = (aa' - bb') + i(ab' + a'b) \in \mathbb{Z}[i]$ car $aa' - bb', ab' + a'b \in \mathbb{Z}$.
- Les opérations étant celles de $\mathbb{C}$, elles sont associatives, l'addition est commutative et la multiplication est distributive par rapport à l'addition.

Par conséquent, $\mathbb{Z}[i]$ est un anneau (commutatif).

**3. ii. a)** Pour tous $z, z' \in \mathbb{C}$ : $N(zz') = zz'\,\overline{zz'} = zz'\,\bar z\,\bar z' = (z\bar z)(z'\bar z') = N(z)N(z')$, par commutativité de la multiplication dans $\mathbb{C}$.

**b)** Si $z = a + ib \in \mathbb{Z}[i]$, alors $N(z) = (a + ib)(a - ib) = a^2 + b^2$. Comme $a, b \in \mathbb{Z}$, $a^2 + b^2 \in \mathbb{N}$.

**c)** Si $z$ est inversible dans $\mathbb{Z}[i]$, il existe $z' \in \mathbb{Z}[i]$ tel que $zz' = 1$. Alors $N(z)N(z') = N(zz') = N(1) = 1$. Comme $N(z)$ et $N(z')$ sont des entiers naturels dont le produit vaut 1, $N(z) = N(z') = 1$.

**d)** Soit $z = a + ib$ inversible. Alors $N(z) = a^2 + b^2 = 1$ avec $a, b \in \mathbb{Z}$, donc ($a^2 = 0$ et $b^2 = 1$) ou ($a^2 = 1$ et $b^2 = 0$), c'est-à-dire $z \in \{i, -i, 1, -1\}$. Réciproquement ces quatre éléments sont inversibles : $1\cdot 1 = 1$, $(-1)(-1) = 1$, $i\cdot(-i) = 1$. Donc
$$\mathbb{Z}[i]^{\times} = \{1,\ -1,\ i,\ -i\}.$$

**e)** Non : $\mathbb{Z}[i]$ n'est pas un corps, car tous ses éléments non nuls ne sont pas inversibles (par exemple $2$, puisque $N(2) = 4 \neq 1$).

## La touche de l'ingénieur

**1.** $e \in G$ donc $G \neq \emptyset$. Pour $x \in G$ : $\phi(e, x) = exe^{-1} = x$. Pour $a, b, x \in G$ :
$$\phi(ab, x) = (ab)x(ab)^{-1} = a\,(bxb^{-1})\,a^{-1} = a\,\phi(b, x)\,a^{-1} = \phi\big(a, \phi(b, x)\big).$$
Donc $G$ est un $G$-ensemble pour $\phi(a, x) = axa^{-1}$.

**2.** Soit $a \in G$. Considérons $\theta_{a^{-1}} : x \mapsto \phi(a^{-1}, x)$. Pour tout $x \in E$ :
$$\theta_a\circ\theta_{a^{-1}}(x) = \phi\big(a, \phi(a^{-1}, x)\big) = \phi(aa^{-1}, x) = \phi(e, x) = x,$$
$$\theta_{a^{-1}}\circ\theta_a(x) = \phi\big(a^{-1}, \phi(a, x)\big) = \phi(a^{-1}a, x) = \phi(e, x) = x.$$
Donc $\theta_a\circ\theta_{a^{-1}} = \theta_{a^{-1}}\circ\theta_a = \mathrm{Id}_E$ : $\theta_a$ est bijective, de réciproque $\theta_{a^{-1}}$, pour tout $a \in G$.

**3.** D'après 2., $\psi$ est bien à valeurs dans $G_E$. Pour $a, b \in G$ et $x \in E$ :
$$\psi(ab)(x) = \theta_{ab}(x) = \phi(ab, x) = \phi\big(a, \phi(b, x)\big) = \theta_a\circ\theta_b(x) = \big(\psi(a)\circ\psi(b)\big)(x).$$
Donc $\psi(ab) = \psi(a)\circ\psi(b)$ : $\psi$ est un homomorphisme de groupes.

*Noyau :* $\psi(a) = \mathrm{Id}_E \iff \forall x \in E,\ \theta_a(x) = x$, donc
$$\ker\psi = \{a \in G \mid \phi(a, x) = x\ \ \forall x \in E\}.$$
C'est l'ensemble des éléments de $G$ qui fixent tous les points de $E$.

**4.** D'après 3., $N = \ker\psi$. Le noyau d'un homomorphisme de groupes est toujours un sous-groupe distingué : si $n \in N$ et $g \in G$, alors $\psi(gng^{-1}) = \psi(g)\circ\mathrm{Id}_E\circ\psi(g)^{-1} = \mathrm{Id}_E$, donc $gng^{-1} \in N$. Ainsi **$N$ est un sous-groupe distingué de $G$**.

*Remarque :* dans l'exemple de la question 1 ($E = G$, $\phi(a, x) = axa^{-1}$), $\phi(a, x) = x \iff ax = xa$ ; $N$ est alors le **centre** de $G$.
