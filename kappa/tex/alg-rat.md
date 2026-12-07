---
titre: Algèbre générale — Session de rattrapage (février 2026)
ue: STI 1071
source: KAPPA Semestre 1, COPA 2031 (pages 227–247)
---

# Sujet

**École Nationale Supérieure Polytechnique de Yaoundé** — Filière MSP, Niveau 1
Session de rattrapage, février 2026 · Durée : 3 h
Épreuve d'algèbre générale · Examinateur : Pr Bouetou Bouetou T.

## Questions de cours (5 pts)

1. Soient $a$ et $b \in \mathbb{Z}$. Démontrez que si $a \equiv b\ [n]$, alors $\operatorname{pgcd}(a, n) = \operatorname{pgcd}(b, n)$. *(1 pt)*
2. Soit $m \in \mathbb{N}$. Démontrez que si $m$ n'est pas premier, alors $m\mathbb{Z}$ n'est pas un idéal premier de $\mathbb{Z}$. En déduire tous les idéaux premiers de $\mathbb{Z}$. *(1,5 pt)*
3. En utilisant le développement de $(1 + x)^n$, calculez les sommes suivantes *(1,5 pt)* :
$$\sum_{k=0}^{n} (-1)^k C_n^k \qquad\text{et}\qquad \sum_{k=0}^{n} \frac{1}{k+1}\, C_n^k .$$
4. Soit $\sigma \in S_9$ définie par $\sigma = \begin{pmatrix} 1&2&3&4&5&6&7&8&9\\ 4&7&2&8&3&5&6&1&9 \end{pmatrix}$.
   a. Déterminez $\sigma^{2347}$. *(1 pt)*

## Exercice 1 (3 pts)

Soit $E$ un ensemble non vide. On considère l'anneau $(\mathcal{P}(E), \triangle, \cap)$, où $\mathcal{P}(E)$ est l'ensemble des parties de $E$. Jules, pour vérifier que ce triplet est un anneau, a eu des difficultés pour trouver l'élément neutre du groupe abélien $(\mathcal{P}(E), \triangle)$ et pour montrer la distributivité.

1. Aidez Jules. *(1,5 pt)*
2. Montrer que cet anneau est commutatif. *(0,5 pt)*
3. Montrer que l'anneau est unitaire. *(0,5 pt)*
4. Montrer que l'anneau n'est pas intègre. *(0,5 pt)*

## Problème (6 pts)

Soient $(E, \le)$ et $(F, \le)$ deux ensembles ordonnés ; soit $f : E \to F$. On dit que l'application $f$ est une **similitude** (ou un isomorphisme d'ensembles ordonnés) si $f$ est bijective et si $x \le y \iff f(x) \le f(y)$.

1. Montrer que $f$ est une similitude si et seulement si $f$ est bijective et $f$ et $f^{-1}$ sont croissantes. *(1 pt)*
2. Construire une application bijective croissante d'un ensemble ordonné $(E, \le)$ dans un ensemble ordonné $(F, \le)$ qui n'est pas une similitude.
3. Montrer que si $(E, \le)$ et $(F, \le)$ sont totalement ordonnés et si $f$ est bijective et croissante, alors $f$ est une similitude. *(1 pt)*
4. Soit $f$ une similitude de $E$ sur $F$. Montrer que :
   a) $(E, \le)$ est totalement ordonné si et seulement si $(F, \le)$ est totalement ordonné ; *(0,75 pt)*
   b) $(E, \le)$ est bien ordonné si et seulement si $(F, \le)$ est bien ordonné ; *(0,75 pt)*
   c) si $m$ est un élément maximal de $E$, alors $f(m)$ est un élément maximal de $F$ ; *(0,5 pt)*
   d) si $A$ est une partie non vide de $E$ admettant $M \in E$ pour borne supérieure, alors $f(M) = \sup_F f(A)$. *(1 pt)*

## La touche de l'ingénieur (6 pts)

Soit $(G, \cdot)$ un groupe d'élément neutre noté $e$ et $\mathcal{R}$ une relation d'équivalence dans $G$, compatible à gauche avec la loi de $G$, c'est-à-dire telle que, pour tous $x, x', y \in G$ :
$$x \,\mathcal{R}\, x' \implies (y\cdot x) \,\mathcal{R}\, (y\cdot x').$$
Pour $x \in G$, on note $Cl_{\mathcal{R}}(x)$ la classe d'équivalence de $x$ modulo $\mathcal{R}$.

1. Montrer que $Cl_{\mathcal{R}}(e)$ est un sous-groupe de $G$. *(1 pt)*
2. Démontrer que : $\forall x, x' \in G$, $\big(x \,\mathcal{R}\, x' \iff x^{-1}x' \in Cl_{\mathcal{R}}(e)\big)$. *(1 pt)*
3. En déduire que $\forall x \in G$, $Cl_{\mathcal{R}}(x) = x\cdot Cl_{\mathcal{R}}(e)$, où $x\cdot Cl_{\mathcal{R}}(e) = \{x\cdot y \;;\; y \in Cl_{\mathcal{R}}(e)\}$. *(1 pt)*
4. Réciproquement, soient $H$ un sous-groupe de $G$ et $\mathcal{R}_H$ la relation définie dans $G$ par : $\forall x, x' \in G$, $x \,\mathcal{R}_H\, x' \iff x^{-1}x' \in H$.
   a) Montrer que $\mathcal{R}_H$ est une relation d'équivalence dans $G$ compatible à gauche avec la loi de $G$. *(1,5 pt)*
   b) Montrer que $H = Cl_{\mathcal{R}_H}(e)$. *(1,5 pt)*

*Avoir un diplôme d'ingénieur est une chose, mais l'être en est une autre : alors soyez-le.*

# Corrigé

## Questions de cours

**1.** Supposons $a \equiv b\ [n]$ : il existe $k \in \mathbb{Z}$ tel que $a = b + kn$. Posons $d_1 = \operatorname{pgcd}(a, n)$ et $d_2 = \operatorname{pgcd}(b, n)$.

- $d_2 \mid b$ et $d_2 \mid n$, donc $d_2 \mid b + kn = a$. Ainsi $d_2$ divise $a$ et $n$, donc $d_2 \mid d_1$. (1)
- $d_1 \mid a$ et $d_1 \mid n$, donc $d_1 \mid a - kn = b$. Ainsi $d_1$ divise $b$ et $n$, donc $d_1 \mid d_2$. (2)

Par (1) et (2), et comme $d_1, d_2 \ge 0$ : $d_1 = d_2$, c'est-à-dire $\operatorname{pgcd}(a, n) = \operatorname{pgcd}(b, n)$.

**2.** *Rappel :* un idéal $P$ d'un anneau commutatif $A$ est **premier** si $P \neq A$ et si, pour tous $a, b \in A$, $ab \in P \implies a \in P$ ou $b \in P$.

*Si $m$ n'est pas premier, $m\mathbb{Z}$ n'est pas premier* (pour $m \ge 1$) :
- si $m = 1$, $m\mathbb{Z} = \mathbb{Z}$, qui n'est pas premier par définition ;
- si $m \ge 2$ n'est pas premier, il s'écrit $m = pq$ avec $1 < p, q < m$. Alors $pq = m \in m\mathbb{Z}$, mais $p \notin m\mathbb{Z}$ et $q \notin m\mathbb{Z}$ (ce sont des entiers strictement compris entre $0$ et $m$, donc non multiples de $m$). Donc $m\mathbb{Z}$ n'est pas premier.

*Réciproquement, si $p$ est premier, $p\mathbb{Z}$ est premier :* $p\mathbb{Z} \neq \mathbb{Z}$ car $1 \notin p\mathbb{Z}$. Si $ab \in p\mathbb{Z}$, alors $p \mid ab$ ; d'après le lemme d'Euclide ($p$ premier), $p \mid a$ ou $p \mid b$, c'est-à-dire $a \in p\mathbb{Z}$ ou $b \in p\mathbb{Z}$.

*Conclusion :* tout idéal de $\mathbb{Z}$ est de la forme $m\mathbb{Z}$ avec $m \in \mathbb{N}$. Le cas $m = 0$ donne $\{0\}$, qui est premier car $\mathbb{Z}$ est intègre ($ab = 0 \Rightarrow a = 0$ ou $b = 0$). Les idéaux premiers de $\mathbb{Z}$ sont donc
$$\{0\}\quad\text{et}\quad p\mathbb{Z}\ \text{ avec } p \text{ nombre premier}.$$

**3.** D'après la formule du binôme, pour tout réel $x$ :
$$(1 + x)^n = \sum_{k=0}^{n} C_n^k\, x^k .$$

- Pour $x = -1$ : $\displaystyle\sum_{k=0}^{n} (-1)^k C_n^k = (1 - 1)^n = 0$ (pour $n \ge 1$).
- En intégrant entre $0$ et $1$ :
$$\int_0^1 (1+x)^n\,dx = \sum_{k=0}^{n} C_n^k \int_0^1 x^k\,dx \iff \left[\frac{(1+x)^{n+1}}{n+1}\right]_0^1 = \sum_{k=0}^{n} C_n^k \left[\frac{x^{k+1}}{k+1}\right]_0^1 .$$
Donc
$$\sum_{k=0}^{n} (-1)^k C_n^k = 0 \qquad\text{et}\qquad \sum_{k=0}^{n} \frac{1}{k+1}\, C_n^k = \frac{2^{n+1} - 1}{n+1} .$$

**4. a.** On a $\sigma = (1\,4\,8)(2\,7\,6\,5\,3)$ (produit de cycles à supports disjoints, de longueurs 3 et 5), donc $\sigma$ est d'ordre $\operatorname{ppcm}(3, 5) = 15$ : $\sigma^{15} = \mathrm{Id}$. Comme $2347 = 156 \times 15 + 7$,
$$\sigma^{2347} = (\sigma^{15})^{156}\circ\sigma^{7} = \sigma^{7} = \begin{pmatrix} 1&2&3&4&5&6&7&8&9\\ 4&6&7&8&2&3&5&1&9 \end{pmatrix}$$
(le calcul détaillé de $\sigma^7$ est fait dans le corrigé de la session normale).

## Exercice 1

On rappelle que $X \triangle Y = (X \setminus Y) \cup (Y \setminus X) = (X \cap Y^c) \cup (Y \cap X^c)$, où $Y^c = C_E^{Y}$ désigne le complémentaire de $Y$ dans $E$.

**1. Élément neutre de $(\mathcal{P}(E), \triangle)$.** S'il existe un neutre $A$, alors en particulier $\emptyset \triangle A = \emptyset$, c'est-à-dire $(\emptyset \setminus A) \cup (A \setminus \emptyset) = A = \emptyset$. Réciproquement, pour tout $X \in \mathcal{P}(E)$, $X \triangle \emptyset = (X \setminus \emptyset) \cup (\emptyset \setminus X) = X$. Donc **$\emptyset$ est l'élément neutre** de $(\mathcal{P}(E), \triangle)$. (Chaque $X$ est son propre symétrique : $X \triangle X = \emptyset$.)

**Distributivité de $\cap$ par rapport à $\triangle$.** Soient $A, B, C \in \mathcal{P}(E)$. D'une part, par distributivité de $\cap$ sur $\cup$ :
$$A \cap (B \triangle C) = A \cap \big[(B \cap C^c) \cup (C \cap B^c)\big] = (A \cap B \cap C^c) \cup (A \cap C \cap B^c).$$
D'autre part, avec $(A \cap C)^c = A^c \cup C^c$ :
$$(A \cap B) \triangle (A \cap C) = \big[(A \cap B) \cap (A^c \cup C^c)\big] \cup \big[(A \cap C) \cap (A^c \cup B^c)\big].$$
Comme $A \cap A^c = \emptyset$, il reste
$$(A \cap B) \triangle (A \cap C) = (A \cap B \cap C^c) \cup (A \cap C \cap B^c) = A \cap (B \triangle C).$$
La loi $\cap$ étant commutative, la distributivité à droite s'en déduit. Donc $\cap$ est distributive par rapport à $\triangle$.

**2.** Pour $A, B \in \mathcal{P}(E)$ : $A \cap B = \{x \mid x \in A \text{ et } x \in B\} = B \cap A$. L'anneau est **commutatif**.

**3.** On cherche $U \in \mathcal{P}(E)$ tel que $U \cap X = X$ pour tout $X \in \mathcal{P}(E)$, c'est-à-dire $X \subset U$ pour tout $X$. Avec $X = E$ : $E \subset U \subset E$, donc $U = E$. Réciproquement $E \cap X = X$ pour tout $X \subset E$. L'anneau est **unitaire**, d'unité $E$.

**4.** Si $E$ a au moins deux éléments $a \neq b$, alors $\{a\} \neq \emptyset$, $\{b\} \neq \emptyset$, mais $\{a\} \cap \{b\} = \emptyset$ (le zéro de l'anneau). Il existe donc des diviseurs de zéro : l'anneau **n'est pas intègre**. Plus généralement, pour toute partie $A$ avec $\emptyset \neq A \neq E$, on a $A \cap A^c = \emptyset$.

*Remarque :* si $E$ est un singleton, $\mathcal{P}(E) = \{\emptyset, E\}$ est isomorphe au corps $\mathbb{Z}/2\mathbb{Z}$, donc intègre ; l'énoncé suppose implicitement que $E$ a au moins deux éléments.

## Problème

**1.** *Sens direct.* Si $f$ est une similitude, $f$ est bijective par définition. Si $x \le y$ alors $f(x) \le f(y)$ : $f$ est croissante. Soient $u, v \in F$ avec $u \le v$ ; posons $x = f^{-1}(u)$, $y = f^{-1}(v)$. Alors $f(x) \le f(y)$, donc $x \le y$ (similitude), c'est-à-dire $f^{-1}(u) \le f^{-1}(v)$ : $f^{-1}$ est croissante.

*Réciproque.* Supposons $f$ bijective, $f$ et $f^{-1}$ croissantes. Si $x \le y$, alors $f(x) \le f(y)$ ($f$ croissante). Si $f(x) \le f(y)$, alors $x = f^{-1}(f(x)) \le f^{-1}(f(y)) = y$ ($f^{-1}$ croissante). Donc $x \le y \iff f(x) \le f(y)$ : $f$ est une similitude.

**2.** Prenons $E = \{1, 2\}$ muni de l'ordre **discret** (égalité : $x \le_E y \iff x = y$) et $F = \{1, 2\}$ muni de l'ordre **usuel**. Soit $f : E \to F$, $f(x) = x$.
- $f$ est bijective (c'est l'identité de $\{1, 2\}$).
- $f$ est croissante : si $x \le_E y$, alors $x = y$, donc $f(x) = f(y)$ et $f(x) \le_F f(y)$.
- Mais $f(1) = 1 \le_F 2 = f(2)$ alors que $1 \not\le_E 2$.

Donc $f$ est bijective et croissante mais n'est pas une similitude.

**3.** D'après 1., il suffit de montrer que $f^{-1}$ est croissante. Soient $u \le v$ dans $F$, $x = f^{-1}(u)$, $y = f^{-1}(v)$. $E$ étant totalement ordonné, $x \le y$ ou $y < x$. Si l'on avait $y < x$ ($y \le x$ et $y \neq x$), la croissance de $f$ donnerait $v \le u$, donc $u = v$ par antisymétrie, puis $x = y$ par injectivité : contradiction. Donc $x \le y$, c'est-à-dire $f^{-1}(u) \le f^{-1}(v)$ : $f$ est une similitude.

**4. a)** Supposons $E$ totalement ordonné. Soient $u, v \in F$ ; écrivons $u = f(x)$, $v = f(y)$. On a $x \le y$ ou $y \le x$, donc $u \le v$ ou $v \le u$ ($f$ croissante) : $F$ est totalement ordonné. La réciproque s'obtient de même en appliquant ce résultat à la similitude $f^{-1} : F \to E$.

**b)** Supposons $E$ bien ordonné (toute partie non vide admet un plus petit élément). Soit $B \subset F$ non vide ; $A = f^{-1}(B)$ est une partie non vide de $E$, qui admet un plus petit élément $m_A$. Pour tout $y \in B$, $y = f(x)$ avec $x \in A$, et $m_A \le x$ donne $f(m_A) \le y$. Comme $f(m_A) \in B$, c'est le plus petit élément de $B$ : $F$ est bien ordonné. La réciproque s'obtient avec $f^{-1}$.

**c)** Soit $m$ un élément maximal de $E$ et $z \in F$ tel que $f(m) \le z$. Écrivons $z = f(x_0)$. Alors $f(m) \le f(x_0)$ donne $m \le x_0$ (similitude), donc $x_0 = m$ ($m$ maximal), d'où $z = f(m)$. Ainsi $f(m)$ est un élément maximal de $F$.

**d)** Soit $M = \sup A$.
- *$f(M)$ majore $f(A)$ :* pour $y = f(x) \in f(A)$, $x \le M$ donc $y \le f(M)$.
- *C'est le plus petit majorant :* soit $i \in F$ un majorant de $f(A)$. Pour tout $x \in A$, $f(x) \le i$, donc $x \le f^{-1}(i)$ ($f^{-1}$ croissante) : $f^{-1}(i)$ majore $A$, donc $M \le f^{-1}(i)$ et $f(M) \le i$.

Donc $f(M) = \sup_F f(A)$.

## La touche de l'ingénieur

**1.** $\mathcal{R}$ est réflexive, donc $e \,\mathcal{R}\, e$ et $e \in Cl_{\mathcal{R}}(e)$ : cette classe est non vide. Soient $x, y \in Cl_{\mathcal{R}}(e)$ ; montrons que $xy^{-1} \in Cl_{\mathcal{R}}(e)$.

- $y \,\mathcal{R}\, e$ ; par compatibilité à gauche (on multiplie par $y^{-1}$) : $y^{-1}y \,\mathcal{R}\, y^{-1}e$, soit $e \,\mathcal{R}\, y^{-1}$.
- En multipliant à gauche par $x$ : $x \,\mathcal{R}\, xy^{-1}$.
- Comme $x \,\mathcal{R}\, e$, par symétrie et transitivité : $xy^{-1} \,\mathcal{R}\, e$.

Donc $xy^{-1} \in Cl_{\mathcal{R}}(e)$ : **$Cl_{\mathcal{R}}(e)$ est un sous-groupe de $G$**.

**2.** Soient $x, x' \in G$. Si $x \,\mathcal{R}\, x'$, en multipliant à gauche par $x^{-1}$ : $e \,\mathcal{R}\, x^{-1}x'$, donc $x^{-1}x' \in Cl_{\mathcal{R}}(e)$. Réciproquement, si $e \,\mathcal{R}\, x^{-1}x'$, en multipliant à gauche par $x$ : $x \,\mathcal{R}\, x'$. Ainsi
$$x \,\mathcal{R}\, x' \iff x^{-1}x' \in Cl_{\mathcal{R}}(e).$$

**3.** Soit $x \in G$.
- Si $y \in Cl_{\mathcal{R}}(x)$, alors $x \,\mathcal{R}\, y$, donc $x^{-1}y \in Cl_{\mathcal{R}}(e)$ par 2., et $y = x\,(x^{-1}y) \in x\cdot Cl_{\mathcal{R}}(e)$.
- Si $z = xy$ avec $y \in Cl_{\mathcal{R}}(e)$, alors $x^{-1}z = y \in Cl_{\mathcal{R}}(e)$, donc $x \,\mathcal{R}\, z$ par 2., c'est-à-dire $z \in Cl_{\mathcal{R}}(x)$.

Par double inclusion, $Cl_{\mathcal{R}}(x) = x\cdot Cl_{\mathcal{R}}(e)$.

**4. a)** *Réflexivité :* $x^{-1}x = e \in H$, donc $x \,\mathcal{R}_H\, x$.
*Symétrie :* si $x^{-1}x' \in H$, alors son inverse $(x^{-1}x')^{-1} = x'^{-1}x \in H$, donc $x' \,\mathcal{R}_H\, x$.
*Transitivité :* si $x^{-1}y \in H$ et $y^{-1}z \in H$, alors $(x^{-1}y)(y^{-1}z) = x^{-1}z \in H$, donc $x \,\mathcal{R}_H\, z$.
*Compatibilité à gauche :* si $x^{-1}x' \in H$ et $y \in G$, alors $(yx)^{-1}(yx') = x^{-1}y^{-1}yx' = x^{-1}x' \in H$, donc $yx \,\mathcal{R}_H\, yx'$.

$\mathcal{R}_H$ est donc une relation d'équivalence compatible à gauche avec la loi de $G$.

**4. b)** Pour $x \in G$ : $x \in Cl_{\mathcal{R}_H}(e) \iff e \,\mathcal{R}_H\, x \iff e^{-1}x = x \in H$. Donc $H = Cl_{\mathcal{R}_H}(e)$.
