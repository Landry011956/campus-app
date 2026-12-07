---
titre: Analyse réelle 1 — Contrôle continu n°1 (06/12/2025)
ue: STI 1081
source: KAPPA Semestre 1, COPA 2031 (pages 23–41)
---

# Sujet

**Université de Yaoundé I — École Nationale Supérieure Polytechnique de Yaoundé**
Année 2025-2026 · UE : Analyse réelle I (MSP1) et Analyse I (LSI1) · Contrôle continu n°1 (06/12/2025) · Durée : 3 h
Pr E. Takou

## Exercice 1 (5 points)

1. Pour chacune des parties suivantes de $\mathbb{R}$, dire si elle est majorée, minorée, bornée. Si oui, donner sa borne supérieure et/ou inférieure.
   (a) $A = \left\{2 + \dfrac{(-1)^n}{n},\ n \in \mathbb{N}^*\right\}$
   (b) $B = \left\{x \in \mathbb{R},\ \sin(x) = \frac12\right\}$
   (c) $D = \left\{\dfrac{x}{1+x},\ x \in \,]0, +\infty[\right\}$
   (d) $E = \left\{\dfrac{x}{x-1},\ x \in \,]0, 1[\right\}$
2. Montrer les inégalités suivantes :
   (a) $|x| + |y| \le |x + y| + |x - y|$ ;
   (b) $\left|\sqrt x - \sqrt y\right| \le \sqrt{|x - y|}$.

## Exercice 2 (11 points)

1. Soit $x \in \mathbb{R}$. On définit la suite $(x_n)_{n \ge 1}$ par $x_n = \dfrac{E(x) + E(2x) + E(3x) + \dots + E(nx)}{n^2}$ ($E$ désigne la partie entière).
   (a) Donner un encadrement de $(x_n)_{n\ge1}$ par deux suites qui convergent vers une même limite.
   (b) En déduire que $(x_n)_{n \ge 1}$ est convergente et déterminer sa limite.
2. On considère la suite $(u_n)_{n \in \mathbb{N}^*}$ définie par $u_n = \dfrac{1}{n+1} + \dfrac{1}{n+2} + \dots + \dfrac{1}{2n}$.
   (a) Montrer que $(u_n)$ est croissante.
   (b) Montrer que $(u_n)$ est majorée.
   (c) Montrer que $(u_n)$ est convergente et que sa limite $l$ vérifie $\frac12 \le l \le 1$.
3. Soit $(u_n)_{n\ge0}$ la suite définie par $u_0 \in \,]0, 1]$ et $u_{n+1} = \dfrac{u_n}{2} + \dfrac{(u_n)^2}{4}$.
   (a) Montrer que : $\forall n \in \mathbb{N}$, $u_n > 0$.
   (b) Montrer que : $\forall n \in \mathbb{N}$, $u_n \le 1$.
   (c) Montrer que la suite est monotone. En déduire que la suite est convergente.
   (d) Déterminer la limite de la suite $(u_n)_{n \ge 0}$.
4. On définit deux suites $(u_n)_{n\ge1}$ et $(v_n)_{n\ge1}$ par $u_n = \displaystyle\sum_{k=1}^{n} \frac{1}{k^3}$ et $v_n = u_n + \dfrac{1}{n^2}$. Montrer que les suites $(u_n)$ et $(v_n)$ sont adjacentes.
5. On définit les suites $(x_n)$, $(y_n)$ et $(z_n)$ par : $x_n = \dfrac{3n+2}{2n-3}$, $y_n = \dfrac{n^2 + (-1)^n}{\sin(n) + 2n^2}$ et $z_n = \sqrt{2n+1} - \sqrt{n+1}$.
   (a) Déterminer la limite de $(x_n)$ et justifier votre réponse en revenant à la définition.
   (b) Déterminer la limite de $(y_n)$ et justifier votre réponse en revenant à la définition.
   (c) Déterminer la limite de $(z_n)$ et justifier votre réponse en revenant à la définition.

## Exercice 3 (4 points)

1. Donner les définitions de partie ouverte et de partie fermée de $\mathbb{R}$.
2. Soit $A$ une partie de $\mathbb{R}$.
   (a) Quand dit-on qu'un élément $x \in \mathbb{R}$ est un point adhérent à $A$ ?
   (b) Quand dit-on qu'un élément $x \in A$ est un point intérieur à $A$ ?
3. On pose $A = \left\{\frac1n,\ n \in \mathbb{N}^*\right\}$.
   (a) 0 est-il un point adhérent à $A$ ? Justifier votre réponse.
   (b) $\frac12$ est-il un point intérieur à $A$ ? Justifier votre réponse.

**NB :** L'important n'est pas de tout faire, mais de bien faire tout ce que l'on peut faire.

# Corrigé

## Exercice 1

**1. (a)** Pour $n = 2p$ pair, $2 + \frac{1}{2p}$ décroît de $\frac52$ (en $n = 2$) vers 2. Pour $n = 2p+1$ impair, $2 - \frac{1}{2p+1}$ croît de 1 (en $n = 1$) vers 2. Donc $1 \le a \le \frac52$ pour tout $a \in A$ : $A$ est **bornée**, $\sup A = \max A = \frac52$ et $\inf A = \min A = 1$.

**(b)** $\sin x = \frac12 \iff x = \frac\pi6 + 2k\pi$ ou $x = \frac{5\pi}6 + 2k\pi$, $k \in \mathbb{Z}$. Comme $k$ parcourt $\mathbb{Z}$, $B$ n'est **ni majorée ni minorée**.

**(c)** $h(x) = \frac{x}{1+x} = 1 - \frac{1}{1+x}$ est strictement croissante sur $]0, +\infty[$, avec $\lim_{0} h = 0$ et $\lim_{+\infty} h = 1$. Donc $D = \,]0, 1[$ : $D$ est **bornée**, $\sup D = 1$, $\inf D = 0$, bornes non atteintes (ni plus grand ni plus petit élément).

**(d)** $k(x) = \frac{x}{x-1} = 1 + \frac{1}{x - 1}$. Pour $x \in \,]0, 1[$, $x - 1 \in \,]-1, 0[$, donc $\frac{1}{x-1} \in \,]-\infty, -1[$ et $k(x) \in \,]-\infty, 0[$ ; $k$ est continue et strictement décroissante, de limite $0$ en $0$ et $-\infty$ en $1^-$. Donc $E = \,]-\infty, 0[$ : $E$ est **majorée**, $\sup E = 0$ (non atteint), et **non minorée**.

**2. (a)** On écrit $x = \frac{x+y}{2} + \frac{x-y}{2}$ et $y = \frac{x+y}{2} - \frac{x-y}{2}$. Par l'inégalité triangulaire,
$$|x| \le \frac{|x+y| + |x-y|}{2}, \qquad |y| \le \frac{|x+y| + |x-y|}{2}.$$
En additionnant : $|x| + |y| \le |x+y| + |x-y|$.

**(b)** Soient $x, y \ge 0$ ; par symétrie on peut supposer $x \ge y$. Alors $\sqrt{xy} \ge \sqrt{y\cdot y} = y$, donc
$$\left(\sqrt x - \sqrt y\right)^2 = x + y - 2\sqrt{xy} \le x + y - 2y = x - y = |x - y| .$$
En prenant la racine carrée (fonction croissante) : $\left|\sqrt x - \sqrt y\right| \le \sqrt{|x-y|}$.

## Exercice 2

**1. (a)** Pour tout réel $t$, $t - 1 < E(t) \le t$. Avec $t = kx$ et en sommant pour $k = 1, \dots, n$ :
$$x\frac{n(n+1)}{2} - n < \sum_{k=1}^{n} E(kx) \le x\frac{n(n+1)}{2}.$$
En divisant par $n^2$ :
$$\frac{x(n+1)}{2n} - \frac1n < x_n \le \frac{x(n+1)}{2n}.$$
**(b)** Les deux suites qui encadrent tendent vers $\frac{x}{2}$. Par le théorème des gendarmes, $(x_n)$ converge et $\lim x_n = \dfrac{x}{2}$.

**2. (a)** $u_n = \displaystyle\sum_{k=n+1}^{2n}\frac1k$, donc
$$u_{n+1} - u_n = \frac{1}{2n+1} + \frac{1}{2n+2} - \frac{1}{n+1} = \frac{1}{2n+1} - \frac{1}{2n+2} > 0 .$$
$(u_n)$ est strictement croissante.

**(b)** $u_n$ est une somme de $n$ termes, chacun $\le \frac{1}{n+1}$ : $u_n \le \frac{n}{n+1} \le 1$.

**(c)** Croissante et majorée, $(u_n)$ converge vers $l$. De plus chacun des $n$ termes est $\ge \frac{1}{2n}$, donc $u_n \ge \frac12$. Par passage à la limite dans $\frac12 \le u_n \le 1$ : $\frac12 \le l \le 1$. (On peut montrer que $l = \ln 2$.)

**3. (a)** Récurrence : $u_0 > 0$ et si $u_n > 0$, $u_{n+1} = \frac{u_n}{2} + \frac{u_n^2}{4} > 0$.
**(b)** Récurrence : si $0 < u_n \le 1$, $u_{n+1} \le \frac12 + \frac14 \le 1$.
**(c)** $u_{n+1} - u_n = \frac{u_n(u_n - 2)}{4} < 0$ : la suite est décroissante et minorée par 0, donc convergente.
**(d)** Sa limite $\ell \in [0, 1]$ vérifie $\ell = \frac\ell2 + \frac{\ell^2}4$, soit $\ell(\ell - 2) = 0$, donc $\ell = 0$.

**4.** $u_{n+1} - u_n = \frac{1}{(n+1)^3} > 0$ : $(u_n)$ est croissante. Ensuite
$$v_{n+1} - v_n = \frac{1}{(n+1)^3} + \frac{1}{(n+1)^2} - \frac{1}{n^2} = \frac{n^2 + n^2(n+1) - (n+1)^3}{n^2(n+1)^3} = \frac{-n^2 - 3n - 1}{n^2(n+1)^3} < 0 :$$
$(v_n)$ est décroissante. Enfin $v_n - u_n = \frac{1}{n^2} \to 0$. Les suites $(u_n)$ et $(v_n)$ sont **adjacentes**.

**5. (a)** $\lim x_n = \frac32$. Pour $n \ge 2$ ($2n - 3 > 0$) :
$$\left|x_n - \frac32\right| = \left|\frac{2(3n+2) - 3(2n-3)}{2(2n-3)}\right| = \frac{13}{2(2n-3)} .$$
Soit $\varepsilon > 0$. On a $\frac{13}{2(2n-3)} < \varepsilon \iff n > \frac32 + \frac{13}{4\varepsilon}$. Avec $N = \max\left(2,\ E\left(\frac32 + \frac{13}{4\varepsilon}\right) + 1\right)$, pour $n \ge N$ : $\left|x_n - \frac32\right| < \varepsilon$.

**(b)** $\lim y_n = \frac12$. Pour $n \ge 1$ :
$$y_n - \frac12 = \frac{2n^2 + 2(-1)^n - \sin n - 2n^2}{2(2n^2 + \sin n)} = \frac{2(-1)^n - \sin n}{2(2n^2 + \sin n)} .$$
Le numérateur est majoré en valeur absolue par 3 et $2n^2 + \sin n \ge 2n^2 - 1 \ge n^2$, donc $\left|y_n - \frac12\right| \le \frac{3}{2n^2}$. Soit $\varepsilon > 0$ ; avec $N = E\left(\sqrt{\frac{3}{2\varepsilon}}\right) + 1$, pour $n \ge N$ : $\left|y_n - \frac12\right| < \varepsilon$.

**(c)** $\lim z_n = +\infty$. Par la quantité conjuguée, $z_n = \dfrac{n}{\sqrt{2n+1} + \sqrt{n+1}}$, et pour $n \ge 1$, $\sqrt{2n+1} + \sqrt{n+1} \le 2\sqrt{3n}$, donc $z_n \ge \dfrac{\sqrt n}{2\sqrt3}$. Soit $A > 0$ ; avec $N = E(12A^2) + 1$, pour $n \ge N$ : $z_n > A$.

## Exercice 3

**1.** Une partie $X$ de $\mathbb{R}$ est **ouverte** si pour tout $x \in X$, il existe $\varepsilon > 0$ tel que $]x - \varepsilon, x + \varepsilon[ \subset X$. Elle est **fermée** si son complémentaire $\mathbb{R} \setminus X$ est ouvert.

**2. (a)** $x$ est **adhérent** à $A$ si $\forall \varepsilon > 0$, $]x - \varepsilon, x + \varepsilon[ \,\cap\, A \neq \emptyset$.
**(b)** $x \in A$ est **intérieur** à $A$ s'il existe $\varepsilon > 0$ tel que $]x - \varepsilon, x + \varepsilon[ \subset A$.

**3. (a) Oui.** Soit $\varepsilon > 0$ ; d'après la propriété d'Archimède, il existe $n \in \mathbb{N}^*$ tel que $n > \frac1\varepsilon$, donc $0 < \frac1n < \varepsilon$ et $\frac1n \in \,]-\varepsilon, \varepsilon[ \,\cap\, A$. Donc 0 est adhérent à $A$ (sans appartenir à $A$).

**(b) Non.** Soit $\varepsilon > 0$ et $\eta = \min\left(\varepsilon, \frac16\right)$. Le réel $t = \frac12 - \frac\eta2$ est dans $]\frac12 - \varepsilon, \frac12 + \varepsilon[$ et vérifie $\frac13 < t < \frac12$ ; il n'est donc de la forme $\frac1n$ pour aucun $n$ (il n'y a aucun $\frac1n$ strictement entre $\frac13$ et $\frac12$). Aucun intervalle centré en $\frac12$ n'est inclus dans $A$ : $\frac12$ n'est pas intérieur à $A$.
