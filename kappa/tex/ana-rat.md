---
titre: Analyse réelle 1 — Examen de rattrapage (2025-2026)
ue: STI 1081
source: KAPPA Semestre 1, COPA 2031 (pages 248–265)
---

# Sujet

**Université de Yaoundé I — École Nationale Supérieure Polytechnique de Yaoundé**
Année 2025-2026 · UE : Analyse réelle I (ING1) et Analyse 1 (LSI1) · Examen de rattrapage · Durée : 3 h
Proposé par Pr E. Takou

## Exercice 1 (10 points)

1. Les assertions suivantes sont-elles vraies ou fausses ? Donner une démonstration de chaque assertion vraie, et un contre-exemple de chaque assertion fausse.
   (a) Si une suite négative est non minorée, elle tend vers $-\infty$.
   (b) Si une suite d'entiers converge, elle est stationnaire à partir d'un certain rang.
   (c) Si une suite négative tend vers zéro, elle est croissante.
   (d) Si une suite positive tend vers zéro, elle est décroissante à partir d'un certain rang.
   (e) Si une suite n'est pas minorée, elle est majorée.
   (f) Si une suite est décroissante et non bornée, elle tend vers l'infini.
2. Soit $(u_n)_{n \ge 0}$ la suite réelle définie par $u_0 \in \,]0, 1]$ et par la relation de récurrence $u_{n+1} = \dfrac{u_n}{2} + \dfrac{(u_n)^2}{4}$.
   (a) Montrer que : $\forall n \in \mathbb{N}$, $u_n > 0$.
   (b) Montrer que : $\forall n \in \mathbb{N}$, $u_n \le 1$.
   (c) Montrer que la suite est monotone. En déduire que la suite est convergente.
   (d) Déterminer la limite de la suite $(u_n)_{n \ge 0}$.
3. On définit les suites $(\alpha_n)_{n \ge 1}$ et $(\beta_n)_{n\ge1}$ par
$$\alpha_n = \frac{2n + \sqrt{4n^2 + 1}}{n + \sqrt{n^2 + 1}}, \qquad \beta_n = \sum_{k=1}^{n} \frac{2n+1}{3n^2 + k}.$$
   (a) Étudier la nature de la suite $(\alpha_n)_{n \ge 1}$ et déterminer sa limite éventuelle.
   (b) Étudier la nature de la suite $(\beta_n)_{n \ge 1}$ et déterminer sa limite éventuelle.

## Exercice 2 (5 points)

1. Énoncer clairement le théorème des accroissements finis.
2. À l'aide du théorème des accroissements finis appliqué à la fonction $x \mapsto \ln x$, montrer que
$$\forall x > 0, \quad \frac{1}{1+x} < \ln\left(1 + \frac1x\right) < \frac1x .$$
3. On définit les fonctions $f$ et $g$ de $]0, +\infty[$ vers $\mathbb{R}$ par
$$f(x) = \left(1 + \frac1x\right)^{x}, \qquad g(x) = \left(1 + \frac1x\right)^{x+1}.$$
   (a) Étudier les variations de la fonction $\ln(f)$, puis en déduire les variations de $f$.
   (b) Étudier les variations de la fonction $\ln(g)$, puis en déduire les variations de $g$.
   (c) Déterminer les limites en $+\infty$ des fonctions $\ln(f)$ et $\ln(g)$.
   (d) En déduire les limites en $+\infty$ des fonctions $f$ et $g$.

## Exercice 3 (5 points)

1. On considère la partie $A = \left\{(-1)^n + \dfrac{(-1)^n}{n^2},\ n \in \mathbb{N}^*\right\}$ de $\mathbb{R}$.
   (a) $A$ est-elle une partie majorée de $\mathbb{R}$ ? minorée de $\mathbb{R}$ ?
   (b) Déterminer les bornes supérieure et inférieure de $A$ le cas échéant.
   (c) Déterminer le maximum et le minimum de $A$ le cas échéant.
2. Soit $X$ une partie de $\mathbb{R}$.
   (a) Quand dit-on que $X$ est une partie ouverte de $\mathbb{R}$ ? Une partie fermée de $\mathbb{R}$ ?
   (b) Donner, en vous justifiant, un exemple de partie $X$ de $\mathbb{R}$ qui n'est ni ouverte ni fermée.
   (c) Quand dit-on qu'un réel $a$ est un point d'accumulation de $X$ ? un point adhérent de $X$ ?
   (d) Par un choix judicieux de $X$, montrer que les notions de point adhérent et de point d'accumulation sont différentes.

**NB :** Il sera tenu compte de la qualité de la rédaction. D'autre part, l'essentiel n'est pas de tout faire, mais de bien faire tout ce que l'on peut faire.

# Corrigé

## Exercice 1

**1. (a) Faux.** Soit $u_n = -n$ si $n$ est pair et $u_n = -10$ si $n$ est impair. La suite est négative et non minorée (la sous-suite $u_{2n} = -2n$ tend vers $-\infty$), mais elle ne tend pas vers $-\infty$ : la sous-suite $(u_{2n+1})$ est constante égale à $-10$.

**(b) Vrai.** Soit $(u_n)$ une suite d'entiers convergeant vers $\ell$. Avec $\varepsilon = \frac12$, il existe $N$ tel que $|u_n - \ell| < \frac12$ pour $n \ge N$. Alors pour $n, m \ge N$ : $|u_n - u_m| \le |u_n - \ell| + |\ell - u_m| < 1$. Or $u_n - u_m$ est un entier de valeur absolue $< 1$, donc $u_n = u_m$. La suite est constante (égale à $u_N$) à partir du rang $N$.

**(c) Faux.** $u_n = -\dfrac{2 + (-1)^n}{n}$ ($n \ge 1$) est négative et tend vers 0 (car $|u_n| \le \frac3n$), mais $u_1 = -1 > u_2 = -\frac32$ : elle n'est pas croissante.

**(d) Faux.** $u_n = \frac1n$ si $n$ est pair, $u_n = \frac2n$ si $n$ est impair ($n \ge 1$). La suite est positive et tend vers 0. Pour $n = 2k$ pair ($k \ge 1$) : $u_{2k+1} - u_{2k} = \frac{2}{2k+1} - \frac{1}{2k} = \frac{2k - 1}{2k(2k+1)} > 0$. Elle n'est donc décroissante à partir d'aucun rang.

**(e) Faux.** $u_n = (-1)^n n$ n'est ni minorée ($u_{2n+1} = -(2n+1) \to -\infty$) ni majorée ($u_{2n} = 2n \to +\infty$).

**(f) Vrai** (la limite est $-\infty$). Si $(u_n)$ est décroissante, elle est majorée par $u_0$ ; comme elle n'est pas bornée, elle n'est pas minorée. Soit $A > 0$ : il existe $N$ tel que $u_N < -A$, et pour $n \ge N$, $u_n \le u_N < -A$. Donc $\lim u_n = -\infty$.

**2. (a)** Récurrence : $u_0 > 0$ ; si $u_n > 0$, alors $u_{n+1} = \frac{u_n}{2} + \frac{u_n^2}{4} > 0$.

**(b)** Récurrence : $u_0 \le 1$ ; si $0 < u_n \le 1$, alors $u_{n+1} \le \frac12 + \frac14 = \frac34 \le 1$.

**(c)** $u_{n+1} - u_n = \frac{u_n(u_n - 2)}{4} < 0$ car $0 < u_n \le 1$. La suite est décroissante et minorée par 0, donc convergente.

**(d)** La limite $\ell \in [0, 1]$ vérifie $\ell = \frac\ell2 + \frac{\ell^2}{4}$, soit $\ell(\ell - 2) = 0$. Comme $\ell \le 1$, $\lim u_n = 0$.

**3. (a)** En divisant numérateur et dénominateur par $n$ :
$$\alpha_n = \frac{2 + \sqrt{4 + \frac{1}{n^2}}}{1 + \sqrt{1 + \frac{1}{n^2}}} \xrightarrow[n\to+\infty]{} \frac{2 + 2}{1 + 1} = 2 .$$
$(\alpha_n)$ est convergente de limite 2.

**(b)** Pour $1 \le k \le n$ : $3n^2 + 1 \le 3n^2 + k \le 3n^2 + n$, donc
$$\frac{2n+1}{3n^2+n} \le \frac{2n+1}{3n^2+k} \le \frac{2n+1}{3n^2+1}.$$
En sommant les $n$ inégalités :
$$\frac{n(2n+1)}{3n^2+n} \le \beta_n \le \frac{n(2n+1)}{3n^2+1}.$$
Les deux bornes tendent vers $\frac23$ (rapport des termes de plus haut degré). Par le théorème des gendarmes, $(\beta_n)$ converge et $\lim \beta_n = \frac23$.

## Exercice 2

**1. Théorème des accroissements finis.** Soient $a < b$ et $f : [a, b] \to \mathbb{R}$ continue sur $[a, b]$ et dérivable sur $]a, b[$. Alors il existe $c \in \,]a, b[$ tel que
$$f(b) - f(a) = f'(c)\,(b - a).$$

**2.** Soit $x > 0$. La fonction $\ln$ est continue sur $[x, x+1]$ et dérivable sur $]x, x+1[$, de dérivée $\frac1t$. Il existe donc $c \in \,]x, x+1[$ tel que
$$\ln(x+1) - \ln x = \frac{1}{c}\,(x + 1 - x) = \frac1c .$$
Comme $x < c < x + 1$, on a $\frac{1}{x+1} < \frac1c < \frac1x$, et $\ln(x+1) - \ln x = \ln\left(1 + \frac1x\right)$. D'où
$$\frac{1}{1+x} < \ln\left(1 + \frac1x\right) < \frac1x .$$

**3. (a)** Pour $x > 0$, $\ln f(x) = x\ln\left(1 + \frac1x\right)$, dérivable sur $]0, +\infty[$ et
$$(\ln f)'(x) = \ln\left(1 + \frac1x\right) + x\cdot\frac{-1/x^2}{1 + 1/x} = \ln\left(1 + \frac1x\right) - \frac{1}{x+1} > 0$$
d'après la question 2. $\ln f$ est strictement croissante ; comme $\exp$ est strictement croissante, $f = \exp(\ln f)$ est **strictement croissante** sur $]0, +\infty[$.

**(b)** $\ln g(x) = (x+1)\ln\left(1 + \frac1x\right)$ et
$$(\ln g)'(x) = \ln\left(1 + \frac1x\right) + (x+1)\cdot\frac{-1/x^2}{(x+1)/x} = \ln\left(1 + \frac1x\right) - \frac1x < 0$$
d'après la question 2. $\ln g$, donc $g$, est **strictement décroissante** sur $]0, +\infty[$.

**(c)** Posons $X = \frac1x \to 0^+$ quand $x \to +\infty$ :
$$\ln f(x) = \frac{\ln(1 + X)}{X} \xrightarrow[X\to0]{} 1, \qquad \ln g(x) = \ln f(x) + \ln\left(1 + \frac1x\right) \xrightarrow[x\to+\infty]{} 1 + 0 = 1 .$$

**(d)** Par continuité de l'exponentielle, $\lim\limits_{x\to+\infty} f(x) = \lim\limits_{x\to+\infty} g(x) = e$. (On a de plus $f(x) < e < g(x)$ pour tout $x > 0$, puisque $f$ croît vers $e$ et $g$ décroît vers $e$.)

## Exercice 3

**1.** Pour $n \in \mathbb{N}^*$, $a_n = (-1)^n\left(1 + \frac{1}{n^2}\right)$.
- $n$ pair ($n \ge 2$) : $a_n = 1 + \frac{1}{n^2} \in \,]1, \tfrac54]$, la plus grande valeur étant $a_2 = \frac54$.
- $n$ impair : $a_n = -\left(1 + \frac{1}{n^2}\right) \in [-2, -1[$, la plus petite valeur étant $a_1 = -2$.

**(a)** $A$ est majorée (par $\frac54$) et minorée (par $-2$) : elle est bornée.
**(b)** $\sup A = \frac54$ et $\inf A = -2$.
**(c)** Ces bornes sont atteintes ($\frac54 = a_2$, $-2 = a_1$) : $\max A = \frac54$ et $\min A = -2$.

**2. (a)** $X$ est **ouverte** si pour tout $x \in X$, il existe $\varepsilon > 0$ tel que $]x - \varepsilon, x + \varepsilon[ \subset X$. $X$ est **fermée** si son complémentaire $\mathbb{R} \setminus X$ est ouvert.

**(b)** $X = [0, 1[$.
- $X$ n'est pas ouverte : $0 \in X$, mais pour tout $\varepsilon > 0$, $-\frac\varepsilon2 \in \,]-\varepsilon, \varepsilon[$ et $-\frac\varepsilon2 \notin X$.
- $X$ n'est pas fermée : $\mathbb{R}\setminus X = \,]-\infty, 0[ \,\cup\, [1, +\infty[$ n'est pas ouvert, car $1$ y appartient mais tout intervalle $]1 - \varepsilon, 1 + \varepsilon[$ contient des points de $[0, 1[$.

**(c)** $a$ est un **point d'accumulation** de $X$ si tout voisinage de $a$ contient un point de $X$ **distinct de $a$** : $\forall \varepsilon > 0$, $]a - \varepsilon, a + \varepsilon[ \,\cap\, (X \setminus \{a\}) \neq \emptyset$.
$a$ est un **point adhérent** de $X$ si tout voisinage de $a$ rencontre $X$ : $\forall \varepsilon > 0$, $]a - \varepsilon, a + \varepsilon[ \,\cap\, X \neq \emptyset$.

**(d)** Prenons $X = \{1\}$. Le réel 1 est adhérent à $X$ ($1 \in X$, donc tout voisinage de 1 rencontre $X$). Mais 1 n'est pas un point d'accumulation : $]1 - \varepsilon, 1 + \varepsilon[ \,\cap\, (X \setminus \{1\}) = \emptyset$. Tout point d'accumulation est adhérent, mais la réciproque est fausse : les deux notions sont différentes.
