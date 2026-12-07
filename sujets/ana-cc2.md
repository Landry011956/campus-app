---
ue: STI 1081
matiere: Analyse réelle 1
ecole: ENSPY · Université de Yaoundé I
filiere: MSP · Niveau 1
type: cc2
annee: 2025-2026
date: 19 décembre 2025
duree: 3 h
examinateur: Pr E. Takou
citation: Dans les champs de l'observation, le hasard ne favorise que les esprits préparés.
auteur: Louis Pasteur (1854)
---

# Sujet

## Exercice 1 (4 points)

1. Pour chacune des parties suivantes de $\mathbb{R}$, dire si elle est majorée, minorée, bornée. Si oui, donner sa borne supérieure et/ou inférieure.
   (a) $A = \left\{(-1)^n + \dfrac{(-1)^n}{n},\ n \in \mathbb{N}^*\right\}$
   (b) $B = \{x \in \mathbb{R},\ \sin(x) = \cos(x)\}$
   (c) $D = \left\{\dfrac{x-1}{x},\ x \in \,]0, +\infty[\right\}$
2. Montrer les inégalités suivantes :
   (a) $|x| + |y| \le |x+y| + |x-y|$ ;
   (b) $\left|\sqrt x - \sqrt y\right| \le \sqrt{|x-y|}$.

## Exercice 2 (4 points)

Donner un exemple dans chacune des situations suivantes :
1. une suite décroissante positive dont le terme général ne tend pas vers 0 ;
2. une suite bornée non convergente ;
3. une suite positive non bornée ne tendant pas vers $+\infty$ ;
4. une suite non monotone qui tend vers 0 ;
5. une suite positive qui tend vers 0 et qui n'est pas décroissante.

## Exercice 3 (8 points)

1. On considère la suite $(u_n)_{n \in \mathbb{N}}$ définie par $u_n = \displaystyle\sum_{k=0}^{n} \frac{1}{k^2 + 3k + 2}$.
   (a) Déterminer deux réels $a$ et $b$ tels que $\dfrac{1}{k^2 - 1} = \dfrac{a}{k-1} + \dfrac{b}{k+1}$.
   (b) En déduire que la suite $(a_n)_{n \ge 2}$ définie par $a_n = \displaystyle\sum_{k=2}^{n} \frac{1}{k^2 - 1}$ converge et déterminer sa limite.
   (c) Sur le même modèle, déterminer la limite de la suite $(u_n)_{n \ge 0}$.
2. On définit deux suites $(u_n)_{n\ge1}$ et $(v_n)_{n\ge1}$ par $u_n = \displaystyle\sum_{k=1}^{n} \frac{1}{k+n}$ et $v_n = \displaystyle\sum_{k=n}^{2n} \frac1k$. Montrer que les suites $(u_n)$ et $(v_n)$ sont adjacentes.
3. On définit les suites $(x_n)$, $(y_n)$ et $(z_n)$ par : $x_n = \dfrac{n+2}{n - \frac12}$, $y_n = \dfrac{\sin n + 3\cos(n^2)}{\sqrt n}$ et $z_n = \sqrt{n+3} - \sqrt{n+1}$.
   (a) Déterminer la limite de $(x_n)$ et justifier votre réponse en revenant à la définition.
   (b) Déterminer la limite de $(y_n)$ et justifier votre réponse en revenant à la définition.
   (c) Déterminer la limite de $(z_n)$ et justifier votre réponse en revenant à la définition.

## Exercice 4 (4 points)

1. Donner les définitions de partie ouverte et de partie fermée de $\mathbb{R}$.
2. Soit $A$ une partie de $\mathbb{R}$.
   (a) Quand dit-on qu'un élément $x \in \mathbb{R}$ est un point d'accumulation de $A$ ?
   (b) Quand dit-on qu'un élément $x \in A$ est un point intérieur à $A$ ?
3. On pose $A = \left\{\frac1n,\ n \in \mathbb{N}^*\right\}$.
   (a) 0 est-il un point d'accumulation de $A$ ? Justifier votre réponse.
   (b) $\frac12$ est-il un point d'accumulation de $A$ ? Justifier votre réponse.


# Corrigé

## Exercice 1

**1. (a)** $a_n = (-1)^n\left(1 + \frac1n\right)$. Pour $n$ pair, $a_n = 1 + \frac1n \in \,]1, \tfrac32]$, maximal en $n = 2$. Pour $n$ impair, $a_n = -\left(1 + \frac1n\right) \in [-2, -1[$, minimal en $n = 1$. $A$ est **bornée** : $\sup A = \max A = \frac32$ et $\inf A = \min A = -2$.

**(b)** $\sin x = \cos x \iff \tan x = 1 \iff x = \frac\pi4 + k\pi$, $k \in \mathbb{Z}$. $B$ n'est **ni majorée ni minorée**.

**(c)** $h(x) = \frac{x-1}{x} = 1 - \frac1x$ est continue et strictement croissante sur $]0, +\infty[$, avec $\lim_{0^+} h = -\infty$ et $\lim_{+\infty} h = 1$. Donc $D = \,]-\infty, 1[$ : **majorée**, $\sup D = 1$ (non atteint), **non minorée**.

**2. (a)** On écrit $x = \frac{x+y}{2} + \frac{x-y}{2}$ et $y = \frac{x+y}{2} - \frac{x-y}{2}$. Par l'inégalité triangulaire,
$$|x| \le \frac{|x+y| + |x-y|}{2}, \qquad |y| \le \frac{|x+y| + |x-y|}{2}.$$
En additionnant : $|x| + |y| \le |x+y| + |x-y|$.

**(b)** Soient $x, y \ge 0$ ; par symétrie on peut supposer $x \ge y$. Alors $\sqrt{xy} \ge \sqrt{y\cdot y} = y$, donc
$$\left(\sqrt x - \sqrt y\right)^2 = x + y - 2\sqrt{xy} \le x + y - 2y = x - y = |x - y| .$$
En prenant la racine carrée (fonction croissante) : $\left|\sqrt x - \sqrt y\right| \le \sqrt{|x-y|}$.

## Exercice 2

1. $u_n = 1 + \frac{1}{n}$ ($n \ge 1$) : positive, décroissante, de limite $1 \neq 0$.
2. $u_n = (-1)^n$ : bornée par 1, mais les sous-suites $(u_{2n})$ et $(u_{2n+1})$ ont des limites différentes (1 et $-1$), donc elle diverge.
3. $u_n = n$ si $n$ est pair, $u_n = 0$ si $n$ est impair : positive, non bornée, mais $u_{2n+1} = 0$ ne tend pas vers $+\infty$.
4. $u_n = \frac{(-1)^n}{n}$ ($n \ge 1$) : $|u_n| = \frac1n \to 0$, et elle change de signe à chaque rang, donc n'est pas monotone.
5. $u_n = \frac{2 + (-1)^n}{n}$ ($n \ge 1$) : positive, $0 < u_n \le \frac3n \to 0$, mais $u_1 = 1 < u_2 = \frac32$ : elle n'est pas décroissante.

## Exercice 3

**1. (a)** $\frac{a}{k-1} + \frac{b}{k+1} = \frac{(a+b)k + (a - b)}{k^2 - 1}$, donc $a + b = 0$ et $a - b = 1$ : $a = \frac12$, $b = -\frac12$.
$$\frac{1}{k^2-1} = \frac12\left(\frac{1}{k-1} - \frac{1}{k+1}\right).$$

**(b)** Somme télescopique (les termes se compensent deux à deux avec un décalage de 2) :
$$a_n = \frac12\sum_{k=2}^{n}\left(\frac{1}{k-1} - \frac{1}{k+1}\right) = \frac12\left(1 + \frac12 - \frac1n - \frac{1}{n+1}\right) \xrightarrow[n\to+\infty]{} \frac34 .$$

**(c)** $k^2 + 3k + 2 = (k+1)(k+2)$ et $\frac{1}{(k+1)(k+2)} = \frac{1}{k+1} - \frac{1}{k+2}$. Donc
$$u_n = \sum_{k=0}^{n}\left(\frac{1}{k+1} - \frac{1}{k+2}\right) = 1 - \frac{1}{n+2} \xrightarrow[n\to+\infty]{} 1 .$$

**2.** $u_n = \displaystyle\sum_{j=n+1}^{2n}\frac1j$ et $v_n = u_n + \frac1n$.
- $u_{n+1} - u_n = \frac{1}{2n+1} + \frac{1}{2n+2} - \frac{1}{n+1} = \frac{1}{2n+1} - \frac{1}{2n+2} > 0$ : $(u_n)$ croissante.
- $v_{n+1} - v_n = (u_{n+1} - u_n) + \frac{1}{n+1} - \frac1n = \frac{1}{(2n+1)(2n+2)} - \frac{1}{n(n+1)} < 0$ car $(2n+1)(2n+2) > n(n+1)$ : $(v_n)$ décroissante.
- $v_n - u_n = \frac1n \to 0$.

Les suites sont **adjacentes** (leur limite commune est $\ln 2$).

**3. (a)** $\lim x_n = 1$. Pour $n \ge 1$ : $|x_n - 1| = \dfrac{5/2}{n - \frac12}$. Soit $\varepsilon > 0$ : $|x_n - 1| < \varepsilon \iff n > \frac12 + \frac{5}{2\varepsilon}$. Avec $N = E\left(\frac12 + \frac{5}{2\varepsilon}\right) + 1$, pour $n \ge N$ : $|x_n - 1| < \varepsilon$.

**(b)** $\lim y_n = 0$. $|\sin n + 3\cos(n^2)| \le 4$, donc $|y_n| \le \frac{4}{\sqrt n}$. Soit $\varepsilon > 0$ ; avec $N = E\left(\frac{16}{\varepsilon^2}\right) + 1$, pour $n \ge N$ : $|y_n| < \varepsilon$.

**(c)** $\lim z_n = 0$. $z_n = \dfrac{(n+3) - (n+1)}{\sqrt{n+3} + \sqrt{n+1}} = \dfrac{2}{\sqrt{n+3} + \sqrt{n+1}} \le \dfrac{2}{2\sqrt n} = \dfrac{1}{\sqrt n}$, et $z_n > 0$. Soit $\varepsilon > 0$ ; avec $N = E\left(\frac{1}{\varepsilon^2}\right) + 1$, pour $n \ge N$ : $|z_n| < \varepsilon$.

## Exercice 4

**1.** $X \subset \mathbb{R}$ est **ouverte** si $\forall x \in X$, $\exists \varepsilon > 0$, $]x - \varepsilon, x + \varepsilon[ \subset X$ ; elle est **fermée** si $\mathbb{R} \setminus X$ est ouverte.

**2. (a)** $x$ est un **point d'accumulation** de $A$ si tout voisinage de $x$ contient un point de $A$ distinct de $x$ : $\forall \varepsilon > 0$, $]x - \varepsilon, x + \varepsilon[ \,\cap\, (A \setminus \{x\}) \neq \emptyset$.
**(b)** $x \in A$ est **intérieur** à $A$ si $\exists \varepsilon > 0$, $]x - \varepsilon, x + \varepsilon[ \subset A$.

**3. (a) Oui.** Soit $\varepsilon > 0$ ; il existe $n \in \mathbb{N}^*$ avec $n > \frac1\varepsilon$, et alors $\frac1n \in \,]0, \varepsilon[$, donc $\frac1n \in \,]-\varepsilon, \varepsilon[ \,\cap\, (A \setminus \{0\})$. 0 est un point d'accumulation de $A$.

**(b) Non.** Avec $\varepsilon = \frac16$ : $]\frac13, \frac23[ \,\cap\, A = \{\frac12\}$ (car $\frac1n \le \frac13$ pour $n \ge 3$ et $1 > \frac23$). Donc $]\frac12 - \varepsilon, \frac12 + \varepsilon[ \,\cap\, (A \setminus \{\frac12\}) = \emptyset$ : $\frac12$ est un point **isolé** de $A$, pas un point d'accumulation.
