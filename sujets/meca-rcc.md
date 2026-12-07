---
ue: STI 1041
matiere: Mécanique du point matériel
ecole: ENSPY · Université de Yaoundé I
filiere: MSP · Niveau 1
type: rcc
annee: 2025-2026
examinateur: P. S. Ngohe-Ekam
citation: Ce n'est pas parce que les choses sont difficiles que nous n'osons pas, c'est parce que nous n'osons pas qu'elles sont difficiles.
auteur: Sénèque, Lettres à Lucilius
---

# Sujet

**Consignes :** l'épreuve comporte quatre exercices, à traiter de manière claire et concise, avec les résultats encadrés. Un résultat non justifié ou non encadré ne sera pas noté. Ce rattrapage reprend le contrôle continu : la note obtenue sur 20 sera ramenée, par une règle de trois, à un maximum de 15 sur 20.

## Exercice 1 — Analyse dimensionnelle (4 pts)

Bernoulli propose l'équation suivante pour une section de tuyau placée à une hauteur moyenne $z$, dans laquelle un fluide de masse volumique $\rho$ s'écoule à la vitesse $U$ sous la pression $P$ :
$$P^a + \frac12\,\rho^b U^c + \rho^d g z = \text{C}^{\text{te}}.$$

1. Déterminer les réels $a$, $b$, $c$ et $d$ pour que cette équation soit homogène. *(4 × 0,5 pt)*
2. Déterminer les scalaires $\alpha$, $\beta$ et $\delta$ du terme $m^\alpha g^\beta \rho^\delta$ tels que, en divisant toute l'équation précédente par ce terme, on retrouve une loi énergétique. *(0,5 + 0,5 + 1 pts)*

## Exercice 2 — Incertitudes de mesures (4 pts)

Un élève ingénieur veut déterminer l'excentricité $\tau = \dfrac{S}{D}$ d'une feuille de format A4, où $S$ désigne sa surface et $D$ sa diagonale. Il utilise une règle de 100 mm, graduée en millimètres, pour mesurer la longueur $L = 297$ mm, la largeur $\ell = 210$ mm et la diagonale $D = 360$ mm de la feuille.

1. Donner l'expression de la différentielle de $\tau$ en fonction de celles des grandeurs $L$, $\ell$ et $D$. *(1 pt)*
2. Donner l'expression de l'incertitude sur $\tau$ en fonction de celles des grandeurs $L$, $\ell$ et $D$. *(1 pt)*
3. En déduire, en passant par le tableau de conformité, la valeur de $\tau$ avec sa précision. *(2 pts)*

## Exercice 3 — Analyse vectorielle (7 pts)

On considère un repère orthonormé $(O, \vec e_x, \vec e_y, \vec e_z)$ et les points $A(1, 0, 1)$, $B(0, 1, 0)$, $C(1, 1, 0)$ et $D(0, 1, 1)$.

1. Donner la projection $P$ du vecteur $\overrightarrow{CD}$ sur $\overrightarrow{AB}$. *(1 pt)*
2. Donner l'aire $\mathcal A$ du triangle $ABC$. *(1 pt)*
3. Donner les valeurs du paramètre $\lambda$ qui rendent égal à 1 le volume du parallélépipède construit sur les vecteurs $\vec V_1 = \vec e_y + 2\vec e_z$, $\vec V_2 = \vec e_x + 2\vec e_y$ et $\vec V_{3\lambda} = \lambda\,\vec e_x + (\lambda - 1)\,\vec e_y + (\lambda^2 - 1)\,\vec e_z$. *(2 pts)*
4. Calculer au point $A$ le gradient du champ scalaire $f(x, y, z) = (zx - 1)^3 + (xy - 1)^2 + (yz - 1)^3$. *(1 pt)*
5. Calculer au point $B$ le rotationnel du champ vectoriel $\vec V$ de composantes $(zx - 1)^3$, $(xy - 1)^2$, $(yz - 1)^3$ en un point quelconque $M(x, y, z)$. *(1 pt)*
6. Déterminer au point $C$ le laplacien du champ vectoriel $\vec V$. *(1 pt)*

## Exercice 4 — Équations différentielles linéaires à coefficients constants (5 pts)

On propose l'équation suivante pour suivre la charge $q$ d'un nuage en fonction du temps $t$ :
$$\dot q + 2q = e^{-2t}. \qquad (1)$$

1. Déterminer la solution générale de l'équation homogène associée à (1). *(1 pt)*
2. Déterminer une solution particulière de l'équation complète (1). *(2 pts)*
3. Sachant qu'à $t = 0$ la charge vaut $Q_0$ (USI), déterminer la loi horaire $q = q(t)$. *(2 pts)*

# Corrigé

## Exercice 1

1. Dimensions : $[P] = ML^{-1}T^{-2}$, $[\rho] = ML^{-3}$, $[U] = LT^{-1}$, $[g] = LT^{-2}$, $[z] = L$. Les trois termes doivent avoir la même dimension.
   - Troisième terme : $[\rho^d g z] = M^d L^{2 - 3d} T^{-2}$.
   - Premier terme : $[P^a] = M^a L^{-a} T^{-2a}$. L'égalité des exposants de $T$ avec le troisième terme impose $-2a = -2$, donc $\boxed{a = 1}$ : chaque terme a la dimension d'une pression $ML^{-1}T^{-2}$.
   - Troisième terme : $M^d L^{2 - 3d} = ML^{-1}$ donne $\boxed{d = 1}$.
   - Deuxième terme : $[\rho^b U^c] = M^b L^{c - 3b} T^{-c} = ML^{-1}T^{-2}$ donne $\boxed{b = 1}$ et $\boxed{c = 2}$.

   On retrouve $P + \dfrac12\rho U^2 + \rho g z = \text{C}^{\text{te}}$.
2. Chaque terme est une pression, c'est-à-dire une énergie par unité de volume. Pour obtenir une énergie $ML^2T^{-2}$ en divisant par $m^\alpha g^\beta \rho^\delta$, il faut
$$\frac{ML^{-1}T^{-2}}{M^{\alpha + \delta} L^{\beta - 3\delta} T^{-2\beta}} = ML^2T^{-2} \iff \begin{cases} 1 - \alpha - \delta = 1 \\ -1 - \beta + 3\delta = 2 \\ -2 + 2\beta = -2 \end{cases} \iff \boxed{\alpha = -1, \quad \beta = 0, \quad \delta = 1}.$$
   On divise donc par $\dfrac{\rho}{m}$, c'est-à-dire qu'on multiplie par le volume $\dfrac{m}{\rho}$ : $\dfrac{m}{\rho}P + \dfrac12 mU^2 + mgz = \text{C}^{\text{te}}$.

## Exercice 2

1. $\tau = \dfrac{L\ell}{D}$ :
$$\boxed{d\tau = \frac{\ell}{D}\,dL + \frac{L}{D}\,d\ell - \frac{L\ell}{D^2}\,dD}, \quad \text{soit} \quad \frac{d\tau}{\tau} = \frac{dL}{L} + \frac{d\ell}{\ell} - \frac{dD}{D}.$$
2. En majorant (cas le plus défavorable), on prend les valeurs absolues :
$$\boxed{\Delta\tau = \frac{\ell}{D}\,\Delta L + \frac{L}{D}\,\Delta\ell + \frac{L\ell}{D^2}\,\Delta D}, \quad \text{soit} \quad \frac{\Delta\tau}{\tau} = \frac{\Delta L}{L} + \frac{\Delta\ell}{\ell} + \frac{\Delta D}{D}.$$
3. Avec une règle de 100 mm, chaque report introduit une incertitude de 1 mm :
   - $L = 297$ mm demande 3 reports : $\Delta L = 3$ mm et $\dfrac{\Delta L}{L} \approx 0{,}0101$ ;
   - $\ell = 210$ mm demande 3 reports : $\Delta\ell = 3$ mm et $\dfrac{\Delta\ell}{\ell} \approx 0{,}0143$ ;
   - $D = 360$ mm demande 4 reports : $\Delta D = 4$ mm et $\dfrac{\Delta D}{D} \approx 0{,}0111$.

   Valeur : $\tau = \dfrac{297 \times 210}{360} = 173{,}25$ mm. Précision : $\dfrac{\Delta\tau}{\tau} \approx 0{,}0101 + 0{,}0143 + 0{,}0111 = 0{,}0355$, d'où $\Delta\tau \approx 0{,}0355 \times 173{,}25 \approx 6{,}15$ mm.

   **Tableau de conformité**

   - $\tau$ (mm) : $173{,}3$
   - $\Delta\tau$ (mm) : $6{,}2$
   - $\Delta\tau / \tau$ : $0{,}0355$
   - $\tau$ et $\Delta\tau$ sont arrondis au même rang (le dixième de millimètre) : la présentation est conforme.

   $$\boxed{\tau = (173{,}3 \pm 6{,}2)\ \text{mm}}$$

## Exercice 3

On a $\overrightarrow{AB} = (-1, 1, -1)$, $\overrightarrow{AC} = (0, 1, -1)$ et $\overrightarrow{CD} = (-1, 0, 1)$.

1. $\overrightarrow{CD} \cdot \overrightarrow{AB} = 1 + 0 - 1 = 0$, donc $\boxed{P = 0}$ : les deux vecteurs sont orthogonaux.
2. $\overrightarrow{AB} \wedge \overrightarrow{AC} = (1 \cdot (-1) - (-1) \cdot 1,\ (-1) \cdot 0 - (-1)(-1),\ (-1) \cdot 1 - 1 \cdot 0) = (0, -1, -1)$, de norme $\sqrt 2$. Donc $\boxed{\mathcal A = \dfrac{\sqrt 2}{2} \approx 0{,}707}$ (unités d'aire).
3. Comme au contrôle continu, $(\vec V_1 \wedge \vec V_2) \cdot \vec V_{3\lambda} = (-4, 2, -1) \cdot (\lambda, \lambda - 1, \lambda^2 - 1) = -(\lambda + 1)^2$. Le volume vaut $(\lambda + 1)^2$, et
$$(\lambda + 1)^2 = 1 \iff \lambda + 1 = \pm 1 \iff \boxed{\lambda = 0 \text{ ou } \lambda = -2}.$$
4. $\dfrac{\partial f}{\partial x} = 3z(zx - 1)^2 + 2y(xy - 1)$, $\dfrac{\partial f}{\partial y} = 2x(xy - 1) + 3z(yz - 1)^2$, $\dfrac{\partial f}{\partial z} = 3x(zx - 1)^2 + 3y(yz - 1)^2$.

   En $A(1, 0, 1)$ : $zx - 1 = 0$, $xy - 1 = -1$, $yz - 1 = -1$, d'où
$$\boxed{\overrightarrow{\mathrm{grad}}\,f(A) = 0\,\vec e_x + \big(2 \cdot (-1) + 3 \cdot 1\big)\,\vec e_y + 0\,\vec e_z = \vec e_y}.$$
5. Avec $V_x = (zx - 1)^3$, $V_y = (xy - 1)^2$, $V_z = (yz - 1)^3$ :
$$\left(\overrightarrow{\mathrm{rot}}\,\vec V\right)_x = \frac{\partial V_z}{\partial y} - \frac{\partial V_y}{\partial z} = 3z(yz - 1)^2,$$
$$\left(\overrightarrow{\mathrm{rot}}\,\vec V\right)_y = \frac{\partial V_x}{\partial z} - \frac{\partial V_z}{\partial x} = 3x(zx - 1)^2,$$
$$\left(\overrightarrow{\mathrm{rot}}\,\vec V\right)_z = \frac{\partial V_y}{\partial x} - \frac{\partial V_x}{\partial y} = 2y(xy - 1).$$
   En $B(0, 1, 0)$ : $\boxed{\overrightarrow{\mathrm{rot}}\,\vec V(B) = 0\,\vec e_x + 0\,\vec e_y + 2 \cdot 1 \cdot (-1)\,\vec e_z = -2\,\vec e_z}$.
6. Laplacien de chaque composante :
$$\Delta V_x = 6(x^2 + z^2)(zx - 1), \qquad \Delta V_y = 2(x^2 + y^2), \qquad \Delta V_z = 6(y^2 + z^2)(yz - 1).$$
   En $C(1, 1, 0)$ : $zx - 1 = -1$ et $yz - 1 = -1$, d'où
$$\boxed{\Delta\vec V(C) = -6\,\vec e_x + 4\,\vec e_y - 6\,\vec e_z}.$$

## Exercice 4

1. L'équation homogène $\dot q + 2q = 0$ a pour équation caractéristique $r + 2 = 0$, d'où $\boxed{q_h(t) = A\,e^{-2t}, \ A \in \mathbb R}$.
2. Le second membre $e^{-2t}$ est solution de l'équation homogène : on cherche $q_p = a\,t\,e^{-2t}$. Alors $\dot q_p = a\,e^{-2t} - 2a t\,e^{-2t}$ et $\dot q_p + 2q_p = a\,e^{-2t}$, donc $a = 1$ et $\boxed{q_p(t) = t\,e^{-2t}}$.
3. La solution générale est $q(t) = (t + A)\,e^{-2t}$ et $q(0) = A = Q_0$, d'où $\boxed{q(t) = (t + Q_0)\,e^{-2t}}$.
