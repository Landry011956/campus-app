---
ue: STI 1041
matiere: Mécanique du point matériel
ecole: ENSPY · Université de Yaoundé I
filiere: MSP · Niveau 1
type: sn
annee: 2024-2025
date: Janvier 2025
examinateur: P. S. Ngohe-Ekam
citation: Si j'ai vu plus loin, c'est en me tenant sur les épaules de géants.
auteur: Isaac Newton, lettre à Robert Hooke (1675)
---

# Sujet

**Consignes :** l'épreuve comporte 4 exercices obligatoires, à traiter de manière claire et concise. Encadrer les résultats finaux : tout résultat non justifié ou non encadré ne sera pas pris en compte. Tous documents interdits.

## Exercice 1 — Changement de référentiel (5 pts)

Deux automobilistes, liés aux référentiels $R_1(O_1, \vec x_1)$ et $R_2(O_2, \vec x_2)$, se déplacent par rapport au sol, référentiel fixe $R(O, \vec x)$, de la manière suivante :

- $O_1$ : mouvement uniforme de vitesse $\vec V_1 = V_1\,\vec x_1$ ; à $t = 0$, $\overrightarrow{OO_1} = L_1\,\vec x_1$.
- $O_2$ : mouvement uniformément varié d'accélération $\vec\Gamma = \gamma_0\,\vec x_2$, partant sans vitesse initiale de la position $\overrightarrow{OO_2} = L_2\,\vec x_2$ à $t = 0$.

Les directions des vecteurs $\vec x_1$ et $\vec x_2$ sont constantes. Déterminer les dix vecteurs suivants *(0,5 pt chacun)* :

1. $\vec V(O_1)$ et $\vec V(O_2)$ : vitesses de $O_1$ et $O_2$ par rapport au sol.
2. $\vec V_{/R_2}(O_1)$ : vitesse de $O_1$ par rapport à $R_2$ ; $\vec V_{/R_1}(O_2)$ : vitesse de $O_2$ par rapport à $R_1$.
3. $\vec\Gamma(O_1)$ et $\vec\Gamma(O_2)$ : accélérations par rapport au sol.
4. $\vec\Gamma_{/R_2}(O_1)$ et $\vec\Gamma_{/R_1}(O_2)$ : accélérations relatives.
5. $\vec\Gamma_C(O_1)$ (mouvement de $O_1$ dans $R_2$) et $\vec\Gamma_C(O_2)$ (mouvement de $O_2$ dans $R_1$) : accélérations de Coriolis.

## Exercice 2 — Énergétique : moment, circulation et flux d'un champ de forces (5 pts)

Soient les points $A(1, 0, 0)$, $B(0, 1, 0)$, $C(0, 0, 1)$ et le champ de forces
$$\vec F = xy\,\vec e_x + yz\,\vec e_y + zx\,\vec e_z.$$

1. Calculer la circulation de $\vec F$ le long du contour du triangle $OAB$, parcouru dans le sens $O \to A \to B \to O$. *(2 pts)*
2. Quel est le flux de $\vec F$ à travers la surface de ce triangle ? *(1 pt)*
3. Déterminer l'ensemble des positions pour lesquelles le moment de $\vec F$ par rapport à l'axe $Oz$ est nul. *(2 pts)*

## Exercice 3 — Statique : charge soutenue par deux câbles (4 pts)

Une charge $M$ de masse $m$ est maintenue en équilibre, à l'aide de deux câbles, à une distance $OM = H$ d'une barre horizontale $IJ$. Les câbles $MI$ et $MJ$ forment avec la barre les angles $\alpha$ et $\beta$ (voir figure).

![Charge suspendue à deux câbles](fig/meca-sn-cables.svg)

1. Déterminer les tensions $T_1$ et $T_2$ des câbles $MJ$ et $MI$ respectivement. *(2 × 1,5 pt)*
2. Quelle relation doit-on avoir pour que les tensions soient égales dans les deux câbles ? *(1 pt)*

## Exercice 4 — Oscillateur harmonique (6 pts)

Un circuit $R, L, C$ série est alimenté par une pile de f.é.m. $E = 10$ V. On s'intéresse à la charge $q$ du condensateur.

1. Donner la loi horaire $q = q(t)$ du circuit oscillant, en supposant $L > \dfrac{R^2 C}{4}$. *(1 pt)*
2. Après un temps suffisamment long, considéré désormais comme instant initial, on court-circuite la f.é.m. L'enregistrement donne pour la charge (en coulombs) la courbe ci-dessous. En déduire les grandeurs $R$, $L$ et $C$. *(2 + 2 + 1 pts)*

![Charge du condensateur après court-circuit de la pile](fig/meca-sn-q.svg)

# Corrigé

## Exercice 1

Les directions de $\vec x_1$ et $\vec x_2$ sont fixes : $R_1$ et $R_2$ sont en **translation** par rapport au sol, leur vecteur rotation est nul ($\vec\Omega = \vec 0$). Les lois de composition se réduisent donc à
$$\vec V_{/R} = \vec V_{/R_k} + \vec V_{/R}(O_k), \qquad \vec\Gamma_{/R} = \vec\Gamma_{/R_k} + \vec\Gamma_{/R}(O_k), \qquad \vec\Gamma_C = 2\,\vec\Omega \wedge \vec V_{/R_k} = \vec 0.$$

**Mouvements par rapport au sol.** $O_1$ est en mouvement uniforme et $O_2$ part sans vitesse avec une accélération constante :
$$\boxed{\vec V(O_1) = V_1\,\vec x_1}, \qquad \boxed{\vec V(O_2) = \gamma_0 t\,\vec x_2},$$
$$\boxed{\vec\Gamma(O_1) = \vec 0}, \qquad \boxed{\vec\Gamma(O_2) = \gamma_0\,\vec x_2}.$$

**Mouvements relatifs.** Par composition des vitesses ($R_2$ entraîné à la vitesse $\vec V(O_2)$, $R_1$ à la vitesse $\vec V(O_1)$) :
$$\boxed{\vec V_{/R_2}(O_1) = \vec V(O_1) - \vec V(O_2) = V_1\,\vec x_1 - \gamma_0 t\,\vec x_2},$$
$$\boxed{\vec V_{/R_1}(O_2) = \vec V(O_2) - \vec V(O_1) = \gamma_0 t\,\vec x_2 - V_1\,\vec x_1}.$$

De même pour les accélérations :
$$\boxed{\vec\Gamma_{/R_2}(O_1) = \vec\Gamma(O_1) - \vec\Gamma(O_2) = -\gamma_0\,\vec x_2}, \qquad \boxed{\vec\Gamma_{/R_1}(O_2) = \vec\Gamma(O_2) - \vec\Gamma(O_1) = \gamma_0\,\vec x_2}.$$

**Coriolis.** Les référentiels étant en translation, $\vec\Omega = \vec 0$ :
$$\boxed{\vec\Gamma_C(O_1) = \vec 0}, \qquad \boxed{\vec\Gamma_C(O_2) = \vec 0}.$$

## Exercice 2

1. Le triangle $OAB$ est dans le plan $z = 0$, où $\vec F = xy\,\vec e_x$ et $d\vec\ell = dx\,\vec e_x + dy\,\vec e_y$, d'où $\vec F \cdot d\vec\ell = xy\,dx$.
   - Sur $[OA]$ : $y = 0$, donc $\vec F = \vec 0$ et la contribution est nulle.
   - Sur $[AB]$ : $y = 1 - x$, avec $x$ allant de $1$ à $0$ :
$$\int_{AB} \vec F \cdot d\vec\ell = \int_1^0 x(1 - x)\,dx = -\left[\frac{x^2}{2} - \frac{x^3}{3}\right]_0^1 = -\frac16.$$
   - Sur $[BO]$ : $x = 0$, donc $\vec F = \vec 0$ et la contribution est nulle.

   $$\boxed{\mathcal C = \oint_{OABO} \vec F \cdot d\vec\ell = -\frac16}$$
   *Vérification par le théorème de Stokes :* $\overrightarrow{\mathrm{rot}}\,\vec F = -y\,\vec e_x - z\,\vec e_y - x\,\vec e_z$ ; avec la normale $\vec e_z$ (sens $O \to A \to B$), $\displaystyle\iint_{OAB} (-x)\,dx\,dy = -\int_0^1 x(1 - x)\,dx = -\frac16$.
2. La surface du triangle a pour normale $\vec e_z$ et $d\vec S = dx\,dy\,\vec e_z$. Sur cette surface $z = 0$, donc $\vec F \cdot \vec e_z = zx = 0$ :
$$\boxed{\Phi = \iint_{OAB} \vec F \cdot d\vec S = 0}$$
3. Le moment par rapport à l'axe $Oz$ au point $M(x, y, z)$ est $\mathcal M_{Oz} = (\overrightarrow{OM} \wedge \vec F) \cdot \vec e_z = x F_y - y F_x$ :
$$\mathcal M_{Oz} = x \cdot yz - y \cdot xy = xy\,(z - y).$$
   Il est nul si et seulement si $x = 0$, $y = 0$ ou $z = y$. L'ensemble cherché est la **réunion des trois plans**
$$\boxed{(P_1) : x = 0, \qquad (P_2) : y = 0, \qquad (P_3) : z = y.}$$

## Exercice 3

1. Le point $M$ est soumis à son poids $\vec P = -mg\,\vec e_y$ ($\vec e_y$ vertical ascendant, $\vec e_x$ dirigé de $I$ vers $J$) et aux tensions
$$\vec T_1 = T_1(\cos\beta\,\vec e_x + \sin\beta\,\vec e_y) \ (\text{câble } MJ), \qquad \vec T_2 = T_2(-\cos\alpha\,\vec e_x + \sin\alpha\,\vec e_y) \ (\text{câble } MI).$$
   L'équilibre $\vec P + \vec T_1 + \vec T_2 = \vec 0$ donne
$$\begin{cases} T_1\cos\beta = T_2\cos\alpha \\ T_1\sin\beta + T_2\sin\alpha = mg \end{cases}$$
   En reportant $T_2 = T_1 \dfrac{\cos\beta}{\cos\alpha}$ dans la seconde équation : $T_1 \dfrac{\sin\beta\cos\alpha + \cos\beta\sin\alpha}{\cos\alpha} = mg$, d'où
$$\boxed{T_1 = \frac{mg\cos\alpha}{\sin(\alpha + \beta)}}, \qquad \boxed{T_2 = \frac{mg\cos\beta}{\sin(\alpha + \beta)}}.$$
2. $T_1 = T_2 \iff \cos\alpha = \cos\beta$. Comme $\alpha, \beta \in \left]0, \frac{\pi}{2}\right[$, cela équivaut à $\boxed{\alpha = \beta}$ : la charge doit être à égale distance de $I$ et de $J$ (configuration symétrique).

## Exercice 4

1. La loi des mailles donne $L\dfrac{di}{dt} + Ri + \dfrac{q}{C} = E$ avec $i = \dfrac{dq}{dt}$, soit
$$\ddot q + 2\lambda\,\dot q + \omega_0^2\,q = \frac{E}{L}, \qquad \lambda = \frac{R}{2L}, \quad \omega_0 = \frac{1}{\sqrt{LC}}.$$
   L'équation caractéristique $r^2 + 2\lambda r + \omega_0^2 = 0$ a pour discriminant réduit $\lambda^2 - \omega_0^2 = \dfrac{R^2}{4L^2} - \dfrac{1}{LC}$, qui est négatif car $L > \dfrac{R^2 C}{4}$ : le régime est **pseudo-périodique**. Une solution particulière est la constante $q_p = CE$. Ainsi
$$\boxed{q(t) = CE + e^{-\lambda t}\left(A\cos\omega t + B\sin\omega t\right), \qquad \omega = \sqrt{\omega_0^2 - \lambda^2}},$$
   où $A$ et $B$ sont fixées par les conditions initiales.
2. Après court-circuit ($E = 0$), le circuit oscille librement : $q(t) = Q_0\,e^{-\lambda t}\cos\omega t$.
   - **Capacité.** Au nouvel instant initial le condensateur est chargé sous la tension $U = E = 10$ V (régime permanent atteint) et la courbe donne $q(0) = 10$ C : $\boxed{C = \dfrac{q(0)}{U} = \dfrac{10}{10} = 1\ \text{F}}$.
   - **Pseudo-période.** Les maxima se succèdent à $t = 0$, $1$ s, $2$ s : $T = 1$ s, donc $\omega = \dfrac{2\pi}{T} \approx 6{,}283$ rad/s.
   - **Décrément logarithmique.** $q(0) = 10$ C et $q(T) \approx 6$ C : $\delta = \ln\dfrac{q(0)}{q(T)} = \ln\dfrac{10}{6} \approx 0{,}511$, donc $\lambda = \dfrac{\delta}{T} \approx 0{,}511\ \text{s}^{-1}$.
   - **Inductance.** $\omega_0^2 = \omega^2 + \lambda^2 \approx 39{,}48 + 0{,}26 = 39{,}74\ \text{s}^{-2}$, d'où $\boxed{L = \dfrac{1}{C\,\omega_0^2} \approx 2{,}52 \times 10^{-2}\ \text{H}}$.
   - **Résistance.** $\boxed{R = 2L\lambda \approx 2 \times 0{,}0252 \times 0{,}511 \approx 2{,}57 \times 10^{-2}\ \Omega}$.

   On vérifie bien $L > \dfrac{R^2 C}{4} \approx 1{,}7 \times 10^{-4}$ H. Les valeurs dépendent de la lecture du graphe (à quelques pour cent près).
