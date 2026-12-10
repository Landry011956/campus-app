---
ue: MAT 121
matiere: Analyse de la droite réelle
ecole: Faculté des sciences · Université de Douala
filiere: Mathématiques · Licence 1
type: cours
titre: Le corps des réels et les suites numériques
annee: 2026-2027
citation: Les nombres sont de libres créations de l'esprit humain.
auteur: Richard Dedekind, Que sont et à quoi servent les nombres ? (1888)
---

# Sujet

**Comment utiliser cette fiche :** elle reprend les chapitres 1 et 2 du cours (le corps des réels, les suites numériques) avec les définitions, les théorèmes et les méthodes à connaître. Entraîne-toi ensuite avec le TD n°1.

## 1. Des entiers aux réels

- $(\mathbb{N}, +)$ n'est pas un groupe : $1$ n'a pas d'opposé dans $\mathbb{N}$.
- $(\mathbb{Z}, +)$ est un groupe, mais $(\mathbb{Z}, +, \times)$ n'est pas un corps : $2$ n'a pas d'inverse dans $\mathbb{Z}$.
- $(\mathbb{Q}, +, \times)$ est un corps, mais il lui manque la **propriété de la borne supérieure** : l'ensemble $A = \{x \in \mathbb{Q},\ x \ge 0,\ x^2 \le 3\}$ est non vide et majoré dans $\mathbb{Q}$, mais n'a pas de borne supérieure dans $\mathbb{Q}$ (elle vaudrait $\sqrt 3 \notin \mathbb{Q}$).

## 2. Majorants, bornes et extremums

Soit $(E, \le)$ totalement ordonné et $A$ une partie non vide de $E$.

- $M$ est un **majorant** de $A$ si $\forall x \in A,\ x \le M$ ; $m$ est un **minorant** si $\forall x \in A,\ m \le x$.
- $\max A$ (plus grand élément) est un majorant de $A$ **qui appartient à** $A$ ; de même pour $\min A$.
- $\sup A$ (borne supérieure) est le **plus petit des majorants** ; $\inf A$ est le **plus grand des minorants**.
- Si $\max A$ existe, alors $\sup A = \max A$. La réciproque est fausse : $\sup\,]0, 1[\ = 1$ mais $]0, 1[$ n'a pas de maximum.

## 3. Le corps des réels

**Théorème.** $\mathbb{R}$ est un corps totalement ordonné dans lequel **toute partie non vide et majorée admet une borne supérieure** (et toute partie non vide et minorée une borne inférieure). La valeur absolue vérifie $|x| = 0 \iff x = 0$, $|xy| = |x|\,|y|$ et l'inégalité triangulaire $|x + y| \le |x| + |y|$.

- **$\mathbb{R}$ est archimédien :** pour tout $x > 0$ et tout $y \in \mathbb{R}$, il existe $n \in \mathbb{N}$ tel que $nx > y$.
- **Caractérisation de la borne supérieure :**

$$\alpha = \sup A \iff \begin{cases} \forall x \in A,\ x \le \alpha, \\ \forall \varepsilon > 0,\ \exists x \in A,\ \alpha - \varepsilon < x. \end{cases}$$

- **Caractérisation de la borne inférieure :**

$$\beta = \inf A \iff \begin{cases} \forall x \in A,\ \beta \le x, \\ \forall \varepsilon > 0,\ \exists x \in A,\ x < \beta + \varepsilon. \end{cases}$$

- **Densité de $\mathbb{Q}$ dans $\mathbb{R}$ :** entre deux réels $a < b$, il existe toujours un rationnel $q$ (et même une infinité). Idée de la preuve : on choisit $n$ avec $\frac1n < b - a$, puis le plus petit entier $r \ge nb$ ; alors $q = \frac{r - 1}{n}$ convient.

**Méthode.** Pour montrer que $\alpha = \sup A$ : vérifier que $\alpha$ majore $A$, puis, pour $\varepsilon > 0$ donné, exhiber un élément de $A$ dans $]\alpha - \varepsilon, \alpha]$.

## 4. Limite d'une suite

- **Définition :** $\lim U_n = \ell \iff \forall \varepsilon > 0,\ \exists N \in \mathbb{N},\ \forall n \ge N,\ |U_n - \ell| \le \varepsilon$. Le rang $N$ dépend de $\varepsilon$ : l'ordre des quantificateurs est essentiel.
- $\lim U_n = +\infty \iff \forall A > 0,\ \exists N,\ \forall n \ge N,\ U_n \ge A$.
- Une suite est **convergente** si elle a une limite finie, **divergente** sinon. La limite, si elle existe, est **unique**.
- Toute suite convergente est **bornée** (la réciproque est fausse : $(-1)^n$).
- **Opérations :** sommes, produits, quotients (limite du dénominateur non nulle) se comportent comme attendu. Formes indéterminées : $+\infty - \infty$, $0 \times \infty$, $\frac{\infty}{\infty}$, $\frac00$.
- Si $(U_n)$ est bornée et $V_n \to 0$, alors $U_n V_n \to 0$.

## 5. Limites et inégalités

- **Passage à la limite :** si $U_n \le V_n$ pour tout $n$ et si les deux suites convergent, alors $\lim U_n \le \lim V_n$. Les inégalités strictes deviennent larges : $\frac{1}{n + 1} > 0$ mais la limite vaut $0$.
- **Comparaison :** si $U_n \le V_n$ et $U_n \to +\infty$, alors $V_n \to +\infty$.
- **Théorème des gendarmes :** si $U_n \le V_n \le W_n$ et $U_n \to \ell$, $W_n \to \ell$, alors $V_n \to \ell$.

## 6. Suites monotones et suites adjacentes

- **Théorème de la limite monotone :** toute suite croissante et majorée converge ; toute suite décroissante et minorée converge. Une suite croissante non majorée tend vers $+\infty$.
- **Suites adjacentes :** $(U_n)$ croissante, $(V_n)$ décroissante et $V_n - U_n \to 0$. Elles convergent alors vers la **même limite** $\ell$, avec $U_n \le \ell \le V_n$ pour tout $n$.

## 7. Suites extraites et suites de Cauchy

- Une **suite extraite** est $(U_{\varphi(n)})$ avec $\varphi : \mathbb{N} \to \mathbb{N}$ strictement croissante (on a alors $\varphi(n) \ge n$).
- Si $U_n \to \ell$, toute suite extraite tend vers $\ell$. **Pour montrer une divergence**, il suffit de trouver deux suites extraites de limites différentes.
- Si $U_{2n} \to \ell$ et $U_{2n+1} \to \ell$, alors $U_n \to \ell$.
- **Bolzano-Weierstrass :** toute suite bornée admet une suite extraite convergente.
- **Suite de Cauchy :** $\forall \varepsilon > 0,\ \exists N,\ \forall n, m \ge N,\ |U_n - U_m| \le \varepsilon$. Dans $\mathbb{R}$, une suite converge **si et seulement si** elle est de Cauchy.

## 8. Suites récurrentes $U_{n+1} = f(U_n)$

- **Points fixes :** si $f$ est **continue** et si $U_n \to \ell$, alors $f(\ell) = \ell$. On cherche donc la limite parmi les points fixes.
- **Intervalle stable :** on vérifie d'abord que $f([a, b]) \subset [a, b]$ et que $U_0 \in [a, b]$ ; alors $U_n \in [a, b]$ pour tout $n$.
- **$f$ croissante et continue :** la suite est monotone (dans le sens donné par la comparaison de $U_0$ et $U_1$), bornée, donc convergente vers un point fixe.
- **$f$ décroissante et continue :** $f \circ f$ est croissante ; les suites $(U_{2n})$ et $(U_{2n+1})$ sont monotones de sens contraires et convergent vers des points fixes de $f \circ f$, égaux ou non.

**Méthode complète :** (1) intervalle stable ; (2) sens de variation de $f$, puis de la suite ; (3) convergence par la limite monotone ; (4) limite parmi les points fixes de $f$ dans $[a, b]$.
