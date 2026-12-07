---
titre: Analyse réelle 1 — Examen final (session normale 2025-2026)
ue: STI 1081
source: KAPPA Semestre 1, COPA 2031 (pages 151–172)
---

# Sujet

**Université de Yaoundé I — École Nationale Supérieure Polytechnique de Yaoundé**
Année 2025-2026 · UE : Analyse réelle I (MSP1) et Analyse I (LSI1) · Examen final · Durée : 3 h
Proposé par Pr E. Takou

## Exercice 1 (5 points)

Fin 2020, un club de rugby comptait 7000 abonnés. À la fin de chaque année, le club constate que 20 % des abonnés ne se réabonnent pas et que 4000 nouveaux abonnés arrivent. Le stade comporte 19 000 places, et le club voudrait savoir s'il sera nécessaire de l'agrandir pour pouvoir accueillir tous les abonnés. On note $a_n$ le nombre d'abonnés à la fin de l'année $2020 + n$.

1. Préciser $a_0$ et exprimer $a_{n+1}$ en fonction de $a_n$.
2. On pose, pour $n \ge 0$, $b_n = a_n - 20000$.
   (a) Justifier que $(b_n)$ est une suite géométrique, et préciser sa raison.
   (b) Quelle est la limite de la suite $(b_n)$ ? En déduire la limite de $(a_n)$.
   (c) Démontrer que la suite $(a_n)$ est majorée.
   (d) Démontrer que la suite $(a_n)$ est croissante.
   (e) En déduire que $(a_n)$ converge et retrouver sa limite à l'aide de la première question.
3. Le club devra-t-il agrandir son stade ? Si oui, déterminer la première année où le nombre d'abonnés dépassera la capacité du stade.

## Exercice 2 (7 points)

1. Soit $u$ la suite définie par $u_0 \in \,]0, 1]$ et par la relation de récurrence $u_{n+1} = \dfrac{u_n}{2} + \dfrac{u_n^2}{4}$.
   (a) Démontrer que pour tout $n \in \mathbb{N}$, on a $0 < u_n \le 1$.
   (b) Démontrer que la suite est monotone.
   (c) En déduire qu'elle est convergente et déterminer sa limite.
2. Soient $a$ et $b$ deux réels positifs. On définit deux suites $(u_n)_{n\ge 0}$ et $(v_n)_{n \ge 0}$ par $u_0 = a$, $v_0 = b$, $u_{n+1} = \sqrt{u_n v_n}$ et $v_{n+1} = \dfrac{u_n + v_n}{2}$.
   (a) Montrer que $2\sqrt{ab} \le a + b$.
   (b) Montrer que les suites $(u_n)$ et $(v_n)$ sont adjacentes.
   (c) En déduire qu'elles convergent vers une même limite. On note $l(a, b)$ cette limite.
   (d) Calculer $l(a, a)$ et $l(a, 0)$ pour $a \in \mathbb{R}_+$.
   (e) Exprimer $l(\lambda a, \lambda b)$ en fonction de $l(a, b)$ pour $\lambda \in \mathbb{R}_+$.
3. On définit $(x_n)$, $(y_n)$ et $(z_n)$ par : $x_n = \dfrac{n^3 + 2^n}{n^2 + 3^n}$, $y_n = \dfrac{\sin(n) + \cos^2(n)}{\sqrt{n}}$ et $z_n = \sqrt{2n+1} - \sqrt{n+1}$.
   (a) Étudier la suite $(x_n)_{n \ge 0}$ et calculer sa limite le cas échéant.
   (b) Déterminer la limite de $(y_n)_{n \ge 1}$ et justifier votre réponse en revenant à la définition.
   (c) Déterminer la limite de $(z_n)_{n \ge 0}$ et justifier votre réponse en revenant à la définition.

## Exercice 3 (4 points)

On définit $f : \mathbb{R} \to \mathbb{R}$ par $f(x) = \begin{cases} x^2 \sin\frac{1}{x} & \text{si } x \neq 0 \\ 0 & \text{si } x = 0. \end{cases}$

1. Quand dit-on qu'une fonction est de classe $C^1$ sur un intervalle $I$ de $\mathbb{R}$ ?
2. Montrer que $f$ est continue sur $\mathbb{R}$, en particulier en 0.
3. Montrer que $f$ est dérivable sur $\mathbb{R}$, en particulier en 0.
4. Montrer que $f$ est de classe $C^1$.

## Exercice 4 (5 points)

1. Déterminer (s'ils existent) : les majorants, les minorants, la borne supérieure, la borne inférieure, le plus grand élément, le plus petit élément des ensembles suivants :
$$A = [1, 2] \cap \mathbb{Q}, \qquad B = [1, 2[ \,\cap\, \mathbb{Q}, \qquad C = \left\{(-1)^n + \frac{1}{n+1},\ n \in \mathbb{N}\right\}.$$
2. Soit $\Omega$ une partie de $\mathbb{R}$.
   (a) Quand dit-on qu'un élément $x \in \mathbb{R}$ est un point adhérent à $\Omega$ ?
   (b) Quand dit-on qu'un élément $x \in \Omega$ est un point intérieur à $\Omega$ ?
   (c) Soit $\mathbb{Q}$ l'ensemble des nombres rationnels. Déterminer, en vous justifiant, l'intérieur $\mathring{\mathbb{Q}}$, l'adhérence $\overline{\mathbb{Q}}$ de $\mathbb{Q}$ et la frontière $\mathrm{Fr}(\mathbb{Q})$ de $\mathbb{Q}$.

**NB :** Il sera tenu compte de la qualité de la rédaction. D'autre part, l'essentiel n'est pas de tout faire, mais de bien faire tout ce que l'on peut faire.

# Corrigé

## Exercice 1

**1.** $a_0 = 7000$ (abonnés fin 2020). Chaque année, 20 % des abonnés partent et 4000 arrivent :
$$a_{n+1} = a_n - \frac{20}{100}a_n + 4000 = \frac{4}{5}a_n + 4000 .$$

**2. (a)** Pour tout $n \in \mathbb{N}$ :
$$b_{n+1} = a_{n+1} - 20000 = \frac45 a_n - 16000 = \frac45\,(a_n - 20000) = \frac45\, b_n .$$
$(b_n)$ est géométrique de raison $q = \frac45$ et de premier terme $b_0 = 7000 - 20000 = -13000$.

**(b)** $b_n = -13000\left(\frac45\right)^n$ et $\left|\frac45\right| < 1$, donc $\lim b_n = 0$. Comme $a_n = b_n + 20000$, $\lim a_n = 20000$.

**(c)** $b_n < 0$ pour tout $n$, donc $a_n = 20000 + b_n < 20000$ : $(a_n)$ est majorée par 20000.

**(d)** $a_{n+1} - a_n = b_{n+1} - b_n = -13000\left(\frac45\right)^n\left(\frac45 - 1\right) = 2600\left(\frac45\right)^n > 0$ : $(a_n)$ est strictement croissante.

**(e)** $(a_n)$ est croissante et majorée, donc convergente. Sa limite $\ell$ vérifie, par passage à la limite dans $a_{n+1} = \frac45 a_n + 4000$ (fonction continue) : $\ell = \frac45\ell + 4000$, d'où $\ell = 20000$.

**3.** La limite $20000$ dépasse la capacité de $19000$ places : le club **devra agrandir** son stade. On cherche le plus petit $n$ tel que $a_n > 19000$ :
$$20000 - 13000\left(\tfrac45\right)^n > 19000 \iff \left(\tfrac45\right)^n < \tfrac{1}{13} \iff n > \frac{\ln 13}{\ln(5/4)} \approx 11{,}49 .$$
Donc $n = 12$ : c'est à la fin de l'année **2032** que le nombre d'abonnés dépassera la capacité du stade ($a_{11} \approx 18\,883$ et $a_{12} \approx 19\,107$).

## Exercice 2

**1. (a)** Par récurrence. $0 < u_0 \le 1$. Si $0 < u_n \le 1$, alors $u_{n+1} = \frac{u_n}{2} + \frac{u_n^2}{4} > 0$ et $u_{n+1} \le \frac12 + \frac14 = \frac34 \le 1$. Donc $0 < u_n \le 1$ pour tout $n$.

**(b)** $u_{n+1} - u_n = \frac{u_n^2}{4} - \frac{u_n}{2} = \frac{u_n(u_n - 2)}{4} < 0$ car $u_n > 0$ et $u_n - 2 < 0$. La suite est **strictement décroissante**.

**(c)** $(u_n)$ est décroissante et minorée par 0, donc elle converge vers $\ell \in [0, 1]$. Par continuité, $\ell = \frac{\ell}{2} + \frac{\ell^2}{4}$, soit $\ell(\ell - 2) = 0$, donc $\ell = 0$ ou $\ell = 2$. Comme $\ell \le 1$ : $\lim u_n = 0$.

**2. (a)** $a + b - 2\sqrt{ab} = (\sqrt a - \sqrt b)^2 \ge 0$, donc $2\sqrt{ab} \le a + b$.

**(b)** Les suites sont bien définies et positives (récurrence immédiate). D'après (a) appliqué à $u_n, v_n$ : $u_{n+1} = \sqrt{u_nv_n} \le \frac{u_n + v_n}{2} = v_{n+1}$, donc $u_n \le v_n$ pour tout $n \ge 1$. Pour $n \ge 1$ :
- $u_{n+1} = \sqrt{u_n v_n} \ge \sqrt{u_n u_n} = u_n$ : $(u_n)_{n\ge1}$ est croissante ;
- $v_{n+1} = \frac{u_n + v_n}{2} \le \frac{v_n + v_n}{2} = v_n$ : $(v_n)_{n \ge 1}$ est décroissante ;
- $0 \le v_{n+1} - u_{n+1} \le v_{n+1} - u_n = \frac{v_n - u_n}{2}$, donc $0 \le v_n - u_n \le \frac{v_1 - u_1}{2^{n-1}} \to 0$.

Les suites $(u_n)_{n \ge 1}$ et $(v_n)_{n\ge1}$ sont donc **adjacentes**.

**(c)** Deux suites adjacentes convergent vers une même limite $l(a, b)$, avec $u_n \le l(a, b) \le v_n$ pour $n \ge 1$.

**(d)** Si $a = b$, les deux suites sont constantes égales à $a$ : $l(a, a) = a$. Si $b = 0$ : $u_1 = 0$ puis $u_n = 0$ pour tout $n \ge 1$, donc $l(a, 0) = 0$.

**(e)** Si on part de $(\lambda a, \lambda b)$ avec $\lambda \ge 0$, on obtient par récurrence les suites $(\lambda u_n)$ et $(\lambda v_n)$ (car $\sqrt{\lambda u \cdot \lambda v} = \lambda\sqrt{uv}$ et $\frac{\lambda u + \lambda v}{2} = \lambda\frac{u+v}{2}$). Donc $l(\lambda a, \lambda b) = \lambda\, l(a, b)$.

**3. (a)** On factorise par les termes dominants :
$$x_n = \frac{2^n\left(1 + \frac{n^3}{2^n}\right)}{3^n\left(1 + \frac{n^2}{3^n}\right)} = \left(\frac23\right)^n \frac{1 + n^3/2^n}{1 + n^2/3^n}.$$
Par croissances comparées, $\frac{n^3}{2^n} \to 0$ et $\frac{n^2}{3^n} \to 0$ ; comme $\left(\frac23\right)^n \to 0$, on obtient $\lim x_n = 0$.

**(b)** Pour $n \ge 1$, $|\sin n + \cos^2 n| \le 2$, donc $|y_n| \le \dfrac{2}{\sqrt n}$. *Définition :* soit $\varepsilon > 0$ ; posons $N = \left\lfloor \frac{4}{\varepsilon^2}\right\rfloor + 1$. Pour $n \ge N$, $n > \frac{4}{\varepsilon^2}$, donc $\frac{2}{\sqrt n} < \varepsilon$ et $|y_n - 0| < \varepsilon$. Ainsi $\lim y_n = 0$.

**(c)** Avec la quantité conjuguée :
$$z_n = \frac{(2n+1) - (n+1)}{\sqrt{2n+1} + \sqrt{n+1}} = \frac{n}{\sqrt{2n+1} + \sqrt{n+1}} .$$
Pour $n \ge 1$, $2n + 1 \le 3n$ et $n + 1 \le 3n$, donc $z_n \ge \dfrac{n}{2\sqrt{3n}} = \dfrac{\sqrt n}{2\sqrt3}$.
*Définition :* soit $A > 0$ ; posons $N = \lfloor 12A^2 \rfloor + 1$. Pour $n \ge N$, $\sqrt n > 2\sqrt3\,A$, donc $z_n > A$. Ainsi $\lim z_n = +\infty$.

## Exercice 3

**1.** $f$ est de classe $C^1$ sur $I$ si $f$ est dérivable sur $I$ et si sa dérivée $f'$ est continue sur $I$.

**2.** Sur $\mathbb{R}^*$, $f$ est continue comme produit et composée de fonctions continues. En 0 : $|f(x)| = x^2\left|\sin\frac1x\right| \le x^2 \xrightarrow[x\to0]{} 0 = f(0)$. Donc $f$ est continue sur $\mathbb{R}$.

**3.** Sur $\mathbb{R}^*$, $f$ est dérivable et $f'(x) = 2x\sin\frac1x - \cos\frac1x$. En 0 :
$$\left|\frac{f(x) - f(0)}{x - 0}\right| = \left|x\sin\frac1x\right| \le |x| \xrightarrow[x\to0]{} 0,$$
donc $f$ est dérivable en 0 et $f'(0) = 0$. $f$ est dérivable sur $\mathbb{R}$.

**4. Attention : $f$ n'est pas de classe $C^1$ sur $\mathbb{R}$.** $f'$ est continue sur $\mathbb{R}^*$ (donc $f$ est $C^1$ sur $]-\infty, 0[$ et sur $]0, +\infty[$), mais $f'$ n'est pas continue en 0. En effet, pour $x_n = \frac{1}{2\pi n} \to 0$ :
$$f'(x_n) = \frac{2}{2\pi n}\sin(2\pi n) - \cos(2\pi n) = -1 \not\to 0 = f'(0).$$
Plus précisément, $2x\sin\frac1x \to 0$ alors que $\cos\frac1x$ n'a pas de limite en 0, donc $f'$ n'a pas de limite en 0. La question 4 de l'énoncé, telle qu'elle est posée, est fausse : c'est l'exemple classique d'une fonction dérivable sur $\mathbb{R}$ dont la dérivée n'est pas continue.

## Exercice 4

**1.**
- $A = [1, 2] \cap \mathbb{Q}$ : majorants $[2, +\infty[$, minorants $]-\infty, 1]$ ; $\sup A = \max A = 2$ et $\inf A = \min A = 1$ (car $1, 2 \in \mathbb{Q}$).
- $B = [1, 2[ \,\cap\, \mathbb{Q}$ : majorants $[2, +\infty[$, minorants $]-\infty, 1]$ ; $\inf B = \min B = 1$. $\sup B = 2$ (les rationnels $2 - \frac1n$ sont dans $B$ et tendent vers 2), mais $2 \notin B$ : **pas de plus grand élément**.
- $C$ : pour $n = 2p$ pair, $c_n = 1 + \frac{1}{2p+1} \in \,]1, 2]$, décroissant, maximal pour $p = 0$ : $c_0 = 2$. Pour $n = 2p + 1$ impair, $c_n = -1 + \frac{1}{2p+2} \in \,]-1, -\tfrac12]$, décroissant vers $-1$. Donc majorants $[2, +\infty[$, $\sup C = \max C = 2$ ; minorants $]-\infty, -1]$, $\inf C = -1$, mais $-1 \notin C$ : **pas de plus petit élément**.

**2. (a)** $x \in \mathbb{R}$ est **adhérent** à $\Omega$ si tout voisinage de $x$ rencontre $\Omega$ : $\forall \varepsilon > 0$, $]x - \varepsilon, x + \varepsilon[ \,\cap\, \Omega \neq \emptyset$ (de manière équivalente : $x$ est limite d'une suite d'éléments de $\Omega$).

**(b)** $x \in \Omega$ est **intérieur** à $\Omega$ s'il existe $\varepsilon > 0$ tel que $]x - \varepsilon, x + \varepsilon[ \subset \Omega$.

**(c)**
- $\mathring{\mathbb{Q}} = \emptyset$ : tout intervalle $]x - \varepsilon, x + \varepsilon[$ contient des irrationnels (densité de $\mathbb{R} \setminus \mathbb{Q}$ dans $\mathbb{R}$), donc n'est jamais inclus dans $\mathbb{Q}$.
- $\overline{\mathbb{Q}} = \mathbb{R}$ : tout intervalle $]x - \varepsilon, x + \varepsilon[$ contient des rationnels (densité de $\mathbb{Q}$ dans $\mathbb{R}$).
- $\mathrm{Fr}(\mathbb{Q}) = \overline{\mathbb{Q}} \setminus \mathring{\mathbb{Q}} = \mathbb{R}$.
