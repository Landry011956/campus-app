---
ue: STI 2073
matiere: Séries et intégrales
ecole: ENSPY · Université de Yaoundé I
filiere: MSP · Niveau 2
type: td
num: 1
titre: Séries numériques, intégrales généralisées, séries de fonctions et séries entières
annee: 2025-2026
citation: Les séries divergentes sont en général quelque chose de bien fatal, et c'est une honte qu'on ose y fonder aucune démonstration.
auteur: Niels Henrik Abel, lettre à Holmboe (1826)
---

# Sujet

**Objectifs :** choisir le bon critère de convergence, calculer des sommes et des intégrales généralisées, distinguer convergence simple, uniforme et normale, déterminer un rayon de convergence et sommer une série entière.

## Exercice 1 — Nature de séries numériques

Déterminer la nature des séries de terme général :

a) $u_n = \dfrac{n^2}{2^n}$ ; b) $u_n = \dfrac{1}{n \ln n}$ ($n \ge 2$) ; c) $u_n = 1 - \cos\dfrac1n$ ; d) $u_n = \dfrac{(-1)^n}{\sqrt n}$ ;

e) $u_n = \dfrac{n!}{n^n}$ ; f) $u_n = \sqrt{n + 1} - \sqrt n$ ; g) $u_n = \ln\!\left(1 + \dfrac{(-1)^n}{\sqrt n}\right)$ ($n \ge 2$).

## Exercice 2 — Calculs de sommes

1. Calculer $\displaystyle\sum_{n=1}^{+\infty} \frac{1}{n(n+1)}$.
2. Pour $|x| < 1$, calculer $\displaystyle\sum_{n=0}^{+\infty} x^n$ puis $\displaystyle\sum_{n=1}^{+\infty} n\,x^{n}$. En déduire $\displaystyle\sum_{n=1}^{+\infty} \frac{n}{2^n}$.

## Exercice 3 — Intégrales généralisées

1. Justifier la convergence et calculer :
   a) $\displaystyle\int_1^{+\infty} \frac{\ln t}{t^2}\,\mathrm{d}t$ ; b) $\displaystyle\int_0^1 \ln t\,\mathrm{d}t$ ; c) $\displaystyle\int_0^{+\infty} \frac{\mathrm{d}t}{1 + t^2}$ ; d) $\displaystyle\int_0^1 \frac{\mathrm{d}t}{\sqrt{t(1 - t)}}$ (poser $t = \sin^2\theta$).
2. Montrer que, pour tout entier $n \ge 0$, $I_n = \displaystyle\int_0^{+\infty} t^n e^{-t}\,\mathrm{d}t$ converge et vaut $n!$.
3. Montrer que $\displaystyle\int_0^{+\infty} \frac{\sin t}{t}\,\mathrm{d}t$ converge, mais pas absolument.

## Exercice 4 — Convergence simple et uniforme

1. Étudier la convergence simple puis uniforme de $f_n(x) = x^n$ sur $[0, 1]$, puis sur $[0, a]$ avec $0 < a < 1$.
2. Même question pour $g_n(x) = n x\,e^{-nx}$ sur $[0, +\infty[$, puis sur $[a, +\infty[$ avec $a > 0$.
3. Soit $h_n(x) = n^2 x\,e^{-nx}$. Montrer que $(h_n)$ converge simplement vers 0 sur $[0, 1]$ mais que $\displaystyle\int_0^1 h_n(x)\,\mathrm{d}x \to 1$. Que peut-on en conclure ?

## Exercice 5 — Séries de fonctions

1. Montrer que la série $\displaystyle\sum_{n \ge 1} \frac{(-1)^n}{n + x}$ converge uniformément sur $[0, +\infty[$, mais pas normalement.
2. On pose $\zeta(x) = \displaystyle\sum_{n=1}^{+\infty} \frac{1}{n^x}$.
   a) Déterminer le domaine de définition de $\zeta$.
   b) Montrer que $\zeta$ est continue sur $]1, +\infty[$.
   c) Montrer que $\zeta$ est de classe $C^1$ sur $]1, +\infty[$ et qu'elle est décroissante.
   d) Déterminer $\lim\limits_{x \to +\infty} \zeta(x)$.

## Exercice 6 — Séries entières

1. Déterminer le rayon de convergence, étudier le comportement au bord et calculer la somme de $\displaystyle\sum_{n \ge 1} \frac{x^n}{n\,3^n}$.
2. Rayon de convergence et somme de $\displaystyle\sum_{n \ge 0} n^2 x^n$.
3. Rayon de convergence et somme de $\displaystyle\sum_{n \ge 0} \frac{x^{2n}}{(2n)!}$.
4. Développer en série entière $f(x) = \dfrac{1}{1 - 3x + 2x^2}$ et préciser le rayon de convergence.

# Corrigé

## Exercice 1

a) **Critère de d'Alembert :** $\dfrac{u_{n+1}}{u_n} = \dfrac{(n + 1)^2}{2 n^2} \to \dfrac12 < 1$. La série **converge**.

b) **Comparaison série-intégrale :** $t \mapsto \dfrac{1}{t \ln t}$ est positive et décroissante sur $[2, +\infty[$, et
$$\int_2^X \frac{\mathrm{d}t}{t \ln t} = \ln(\ln X) - \ln(\ln 2) \xrightarrow[X \to +\infty]{} +\infty.$$
La série **diverge** (c'est une série de Bertrand).

c) $1 - \cos\dfrac1n \sim \dfrac{1}{2n^2}$, terme général positif d'une série de Riemann convergente : la série **converge**.

d) **Critère des séries alternées :** $\dfrac{1}{\sqrt n}$ décroît vers 0, donc la série **converge**. Elle ne converge pas absolument, car $\sum \frac{1}{\sqrt n}$ diverge (Riemann, $\alpha = \frac12 \le 1$).

e) $\dfrac{u_{n+1}}{u_n} = \dfrac{(n + 1)!}{(n + 1)^{n + 1}} \cdot \dfrac{n^n}{n!} = \left(\dfrac{n}{n + 1}\right)^n = \left(1 + \dfrac1n\right)^{-n} \to e^{-1} < 1$. La série **converge**.

f) La série est **télescopique** : $\displaystyle\sum_{n=0}^{N} u_n = \sqrt{N + 1} \to +\infty$. Elle **diverge** (on a aussi $u_n = \dfrac{1}{\sqrt{n + 1} + \sqrt n} \sim \dfrac{1}{2\sqrt n}$).

g) **Piège :** $u_n \sim \dfrac{(-1)^n}{\sqrt n}$, mais on ne peut pas conclure par équivalent, car $u_n$ n'est pas de signe constant. On développe à l'ordre 2, avec $\ln(1 + v) = v - \frac{v^2}{2} + O(v^3)$ :
$$u_n = \frac{(-1)^n}{\sqrt n} - \frac{1}{2n} + O\!\left(\frac{1}{n^{3/2}}\right).$$
Le premier terme donne une série convergente (d), le troisième une série absolument convergente, et le deuxième une série **divergente**. Par somme, la série $\sum u_n$ **diverge**.

## Exercice 2

**1.** $\dfrac{1}{n(n+1)} = \dfrac1n - \dfrac{1}{n+1}$, donc $\displaystyle\sum_{n=1}^{N} \frac{1}{n(n+1)} = 1 - \frac{1}{N + 1} \to \boxed{1}$.

**2.** $\displaystyle\sum_{n=0}^{+\infty} x^n = \frac{1}{1 - x}$. C'est une série entière de rayon 1 : on peut la dériver terme à terme sur $]-1, 1[$, ce qui donne $\displaystyle\sum_{n \ge 1} n x^{n-1} = \frac{1}{(1 - x)^2}$. En multipliant par $x$ :
$$\sum_{n=1}^{+\infty} n x^n = \frac{x}{(1 - x)^2}, \qquad \text{d'où} \qquad \sum_{n=1}^{+\infty} \frac{n}{2^n} = \frac{1/2}{(1/2)^2} = \boxed{2}.$$

## Exercice 3

**1.**
a) En $+\infty$, $\dfrac{\ln t}{t^2} = o\!\left(\dfrac{1}{t^{3/2}}\right)$ : l'intégrale converge. Par intégration par parties :
$$\int_1^{X} \frac{\ln t}{t^2}\,\mathrm{d}t = \left[-\frac{\ln t}{t}\right]_1^X + \int_1^X \frac{\mathrm{d}t}{t^2} = -\frac{\ln X}{X} + 1 - \frac1X \to \boxed{1}.$$

b) Une primitive de $\ln t$ est $t \ln t - t$, et $t \ln t \to 0$ quand $t \to 0^+$. Donc $\displaystyle\int_0^1 \ln t\,\mathrm{d}t = (0 - 1) - 0 = \boxed{-1}$.

c) $\displaystyle\int_0^X \frac{\mathrm{d}t}{1 + t^2} = \arctan X \to \boxed{\frac{\pi}{2}}$.

d) Il y a deux bornes impropres, avec $\dfrac{1}{\sqrt{t(1-t)}} \sim \dfrac{1}{\sqrt t}$ en 0 et $\sim \dfrac{1}{\sqrt{1 - t}}$ en 1 : l'intégrale converge. Avec $t = \sin^2\theta$, $\theta \in \left]0, \frac\pi2\right[$ : $\mathrm{d}t = 2\sin\theta\cos\theta\,\mathrm{d}\theta$ et $\sqrt{t(1 - t)} = \sin\theta\cos\theta$. Donc
$$\int_0^1 \frac{\mathrm{d}t}{\sqrt{t(1 - t)}} = \int_0^{\pi/2} 2\,\mathrm{d}\theta = \boxed{\pi}.$$

**2.** **Convergence :** $t^n e^{-t} = o\!\left(\frac{1}{t^2}\right)$ en $+\infty$, car $t^{n+2} e^{-t} \to 0$. **Valeur :** $I_0 = 1$. Pour $n \ge 0$, une intégration par parties donne
$$I_{n+1} = \left[-t^{n+1} e^{-t}\right]_0^{+\infty} + (n + 1)\int_0^{+\infty} t^n e^{-t}\,\mathrm{d}t = (n + 1)\,I_n.$$
Par récurrence, $I_n = n!$. C'est la fonction Gamma d'Euler : $\Gamma(n + 1) = n!$.

**3.** En 0, $\frac{\sin t}{t} \to 1$ : il n'y a pas de problème. Sur $[1, X]$, par intégration par parties :
$$\int_1^X \frac{\sin t}{t}\,\mathrm{d}t = \left[-\frac{\cos t}{t}\right]_1^X - \int_1^X \frac{\cos t}{t^2}\,\mathrm{d}t.$$
Le crochet a une limite, et $\left|\frac{\cos t}{t^2}\right| \le \frac{1}{t^2}$ est intégrable : l'intégrale **converge**.
Elle ne converge **pas absolument** : $|\sin t| \ge \sin^2 t = \dfrac{1 - \cos 2t}{2}$, et
$$\int_1^X \frac{\sin^2 t}{t}\,\mathrm{d}t = \frac12 \ln X - \frac12\int_1^X \frac{\cos 2t}{t}\,\mathrm{d}t.$$
La seconde intégrale converge (même argument), et $\frac12 \ln X \to +\infty$. (On peut montrer que la valeur de l'intégrale est $\frac{\pi}{2}$.)

## Exercice 4

**1.** **Limite simple :** $f(x) = 0$ si $0 \le x < 1$ et $f(1) = 1$. La limite n'est pas continue, alors que les $f_n$ le sont : la convergence **n'est pas uniforme** sur $[0, 1]$. Sur $[0, a]$ : $\sup_{[0, a]} |f_n - 0| = a^n \to 0$, donc la convergence est **uniforme**.

**2.** **Limite simple :** $g_n(0) = 0$, et pour $x > 0$, $n x e^{-nx} \to 0$ (croissances comparées). Donc $g = 0$.
$g_n'(x) = n e^{-nx}(1 - nx)$ : $g_n$ est maximale en $x = \frac1n$, avec $g_n\!\left(\frac1n\right) = e^{-1}$. Donc $\sup |g_n| = e^{-1} \not\to 0$ : **pas de convergence uniforme** sur $[0, +\infty[$.
Sur $[a, +\infty[$ : dès que $\frac1n \le a$, $g_n$ est décroissante sur cet intervalle, donc $\sup_{[a, +\infty[} g_n = g_n(a) = n a e^{-na} \to 0$. La convergence est **uniforme**.

**3.** Comme en 2, $h_n(x) \to 0$ pour tout $x \in [0, 1]$. Avec $u = nx$ :
$$\int_0^1 n^2 x e^{-nx}\,\mathrm{d}x = \int_0^n u\,e^{-u}\,\mathrm{d}u = 1 - (n + 1)e^{-n} \to 1 \neq \int_0^1 0\,\mathrm{d}x.$$
**Conclusion :** la convergence simple ne permet pas d'intervertir limite et intégrale. Il faut une hypothèse plus forte, comme la convergence uniforme sur un segment. Ici, $\sup h_n = h_n(1/n) = n/e \to +\infty$.

## Exercice 5

**1.** Pour $x \ge 0$ fixé, $\frac{1}{n + x}$ décroît vers 0 : la série converge (séries alternées). Le critère majore le reste :
$$|R_n(x)| \le \frac{1}{n + 1 + x} \le \frac{1}{n + 1},$$
majorant indépendant de $x$ qui tend vers 0 : la convergence est **uniforme** sur $[0, +\infty[$. En revanche, $\sup_{x \ge 0} \left|\frac{(-1)^n}{n + x}\right| = \frac1n$, terme général d'une série divergente : la convergence **n'est pas normale**.

**2.**
a) Pour $x$ réel fixé, $\sum \frac{1}{n^x}$ est une série de Riemann : elle converge si et seulement si $x > 1$. Le domaine est $]1, +\infty[$.

b) Soit $a > 1$. Pour $x \ge a$, $\left|\frac{1}{n^x}\right| \le \frac{1}{n^a}$, terme général d'une série convergente : la convergence est **normale** sur $[a, +\infty[$. Chaque terme est continu, donc $\zeta$ est continue sur $[a, +\infty[$ pour tout $a > 1$, donc sur $]1, +\infty[$.

c) $\frac{\mathrm{d}}{\mathrm{d}x}\left(n^{-x}\right) = -\frac{\ln n}{n^x}$, et pour $x \ge a > 1$, $\frac{\ln n}{n^x} \le \frac{\ln n}{n^a}$, qui est sommable (comparer à $\frac{1}{n^b}$ avec $1 < b < a$). La série des dérivées converge normalement sur $[a, +\infty[$ : $\zeta$ est $C^1$ et
$$\zeta'(x) = -\sum_{n=2}^{+\infty} \frac{\ln n}{n^x} < 0.$$
$\zeta$ est donc strictement décroissante.

d) Pour $x \ge 2$, $0 \le \zeta(x) - 1 = \sum_{n \ge 2} n^{-x}$. Chaque terme tend vers 0, et la convergence est normale sur $[2, +\infty[$ : on peut passer à la limite terme à terme. Donc $\lim\limits_{x \to +\infty} \zeta(x) = 1$.

## Exercice 6

**1.** $a_n = \frac{1}{n 3^n}$ et $\frac{a_{n+1}}{a_n} \to \frac13$ : **$R = 3$**.
- En $x = 3$ : $\sum \frac1n$ diverge.
- En $x = -3$ : $\sum \frac{(-1)^n}{n}$ converge (séries alternées).

Pour $|x| < 3$, avec $-\ln(1 - u) = \sum_{n \ge 1} \frac{u^n}{n}$ et $u = \frac{x}{3}$ :
$$\sum_{n \ge 1} \frac{x^n}{n 3^n} = -\ln\!\left(1 - \frac x3\right).$$

**2.** $\left(\frac{(n + 1)^2}{n^2}\right) \to 1$ : **$R = 1$**. On part de $S_1(x) = \sum n x^n = \frac{x}{(1 - x)^2}$ (exercice 2). Alors $\sum n^2 x^n = x\,S_1'(x)$, et
$$S_1'(x) = \frac{(1 - x)^2 + 2x(1 - x)}{(1 - x)^4} = \frac{1 + x}{(1 - x)^3}, \qquad \text{donc} \qquad \sum_{n \ge 0} n^2 x^n = \boxed{\frac{x(1 + x)}{(1 - x)^3}}.$$

**3.** Pour tout $x$, $\frac{x^{2n}}{(2n)!} \to 0$ très vite (d'Alembert : le rapport vaut $\frac{x^2}{(2n+1)(2n+2)} \to 0$) : **$R = +\infty$**. C'est la partie paire de $e^x = \sum \frac{x^n}{n!}$ :
$$\sum_{n \ge 0} \frac{x^{2n}}{(2n)!} = \frac{e^x + e^{-x}}{2} = \boxed{\operatorname{ch} x}.$$

**4.** $1 - 3x + 2x^2 = (1 - x)(1 - 2x)$, et la décomposition en éléments simples donne
$$f(x) = \frac{2}{1 - 2x} - \frac{1}{1 - x}.$$
*Vérification :* $2(1 - x) - (1 - 2x) = 1$. Pour $|x| < \frac12$ :
$$f(x) = \sum_{n \ge 0} \left(2^{n+1} - 1\right) x^n, \qquad \text{rayon } R = \frac12.$$
Le rayon ne peut pas être plus grand, car $f$ n'est pas bornée au voisinage de $\frac12$.
