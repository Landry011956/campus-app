---
ue: STI 1041
matiere: Mécanique du point matériel
ecole: ENSPY · Université de Yaoundé I
filiere: MSP · Niveau 1
type: cc
annee: 2025-2026
date: 22 novembre 2025
duree: 2 h
examinateur: P. S. Ngohe-Ekam
citation: C'est par la logique qu'on démontre, c'est par l'intuition qu'on invente.
auteur: Henri Poincaré, Science et méthode (1908)
---

# Sujet

**Consignes :** l'épreuve comporte quatre exercices, à traiter de manière claire et concise, avec les résultats encadrés. Un résultat non justifié ou non encadré ne sera pas noté. Tous documents interdits.

## Exercice 1 — Analyse dimensionnelle (4 pts)

Dans une section de tuyau placée à une hauteur moyenne $z$, un fluide de masse volumique $\rho$ s'écoule à la vitesse $U$ sous la pression $P$.

1. Déterminer les réels $\alpha$ et $\beta$ pour que la formule de Bernoulli suivante soit homogène : *(1 + 1 pts)*
$$\frac{U^\alpha}{2g} + \frac{P^\beta}{\rho g} + z = \text{C}^{\text{te}}.$$
2. Déterminer les scalaires $\alpha'$ et $\beta'$ du terme $m^{\alpha'} g^{\beta'}$ tels que, en multipliant toute l'équation précédente par ce terme, on retrouve une loi énergétique. *(1 + 1 pts)*

## Exercice 2 — Incertitudes de mesures (6 pts)

Un étudiant mesure une feuille de format A4 avec une règle de 110 mm graduée en millimètres :

- la longueur $L$ en trois reports : $110 + 110 + 77$, soit $L = 297$ mm ;
- la largeur $\ell$ en deux reports : $110 + 100$, soit $\ell = 210$ mm ;
- la diagonale $D$ en quatre reports : $3 \times 110 + 30$, soit $D = 360$ mm.

Chaque report est connu à 1 mm près.

1. Déterminer la précision $\dfrac{\Delta L}{L}$ sur la longueur. *(1 pt)*
2. Déterminer la précision $\dfrac{\Delta \ell}{\ell}$ sur la largeur. *(1 pt)*
3. Déterminer la précision $\dfrac{\Delta D}{D}$ sur la diagonale. *(1 pt)*
4. Déterminer avec sa précision l'excentricité $\tau = \dfrac{D}{S}$, rapport de la diagonale de la feuille à sa surface. On passera obligatoirement par le tableau de conformité. *(3 pts)*

**Nota :** dans cet exercice, les précisions sont données en valeurs décimales avec 3 chiffres significatifs.

## Exercice 3 — Analyse vectorielle (6 pts)

On considère un repère orthonormé $(O, \vec e_x, \vec e_y, \vec e_z)$ et les points $A(1, 1, 0)$, $B(0, 1, 1)$ et $C(1, 0, 1)$.

1. Donner la projection $P$ du vecteur $\overrightarrow{BC}$ sur $\overrightarrow{AB}$. *(1 pt)*
2. Donner l'aire $\mathcal A$ du triangle construit sur les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{BC}$. *(1 pt)*
3. Déterminer le vecteur $\vec V_{3\lambda}$ qui annule le volume du parallélépipède construit sur les trois vecteurs $\vec V_1 = \vec e_y + 2\vec e_z$, $\vec V_2 = \vec e_x + 2\vec e_y$ et $\vec V_{3\lambda} = \lambda\,\vec e_x + (\lambda - 1)\,\vec e_y + (\lambda^2 - 1)\,\vec e_z$. *(1 pt)*
4. Calculer au point $D(1, 1, 1)$ le gradient du champ scalaire $f(x, y, z) = (x - a)^2 + (y - b)^2 + (z - c)^2$. *(1 pt)*
5. Calculer au point $D$ le rotationnel du champ vectoriel de composantes $(x - a)^2$, $(y - b)^2$, $(z - c)^2$. *(1 pt)*
6. Déterminer au point $D$ le laplacien de ce champ vectoriel. *(1 pt)*

## Exercice 4 — Équations différentielles linéaires à coefficients constants (4 pts)

On propose l'équation suivante pour décrire la charge $q$ d'un nuage en fonction du temps ($\tau > 0$ constante) :
$$\dot q + \frac{1}{\tau}\,q = e^{-t/\tau}. \qquad (1)$$

1. Déterminer la valeur de $a$ pour que la fonction $q_1 = a\,t\,e^{-t/\tau}$ soit une solution de (1). *(1 pt)*
2. En déduire la solution générale de l'équation (1). *(1 pt)*
3. Sachant qu'à $t = 0$ la charge vaut 2 (USI), déterminer la loi horaire $q = q(t)$. *(2 pts)*

# Corrigé

## Exercice 1

On note $[\,\cdot\,]$ la dimension, avec $[U] = LT^{-1}$, $[g] = LT^{-2}$, $[\rho] = ML^{-3}$ et $[P] = ML^{-1}T^{-2}$. Le terme $z$ est une longueur : chaque terme doit avoir la dimension $L$.

1. Premier terme :
$$\left[\frac{U^\alpha}{2g}\right] = \frac{L^\alpha T^{-\alpha}}{LT^{-2}} = L^{\alpha - 1}T^{2 - \alpha} = L \iff \alpha - 1 = 1 \text{ et } 2 - \alpha = 0,$$
   d'où $\boxed{\alpha = 2}$. Deuxième terme, avec $[\rho g] = ML^{-2}T^{-2}$ :
$$\left[\frac{P^\beta}{\rho g}\right] = M^{\beta - 1}L^{2 - \beta}T^{2 - 2\beta} = L \iff \beta = 1,$$
   d'où $\boxed{\beta = 1}$. On retrouve la forme classique $\dfrac{U^2}{2g} + \dfrac{P}{\rho g} + z = \text{C}^{\text{te}}$.
2. Une énergie a pour dimension $ML^2T^{-2}$. Il faut donc $[m^{\alpha'} g^{\beta'}] \cdot L = ML^2T^{-2}$, soit
$$M^{\alpha'} L^{\beta' + 1} T^{-2\beta'} = ML^2T^{-2} \iff \boxed{\alpha' = 1, \quad \beta' = 1}.$$
   En multipliant par $mg$, on obtient $\dfrac12 mU^2 + \dfrac{m}{\rho}P + mgz = \text{C}^{\text{te}}$ : énergie cinétique, travail des forces de pression et énergie potentielle de pesanteur.

## Exercice 2

Chaque report de la règle introduit une incertitude de 1 mm ; les incertitudes s'ajoutent.

1. $\Delta L = 3 \times 1 = 3$ mm, donc $\boxed{\dfrac{\Delta L}{L} = \dfrac{3}{297} \approx 0{,}0101}$.
2. $\Delta \ell = 2 \times 1 = 2$ mm, donc $\boxed{\dfrac{\Delta \ell}{\ell} = \dfrac{2}{210} \approx 0{,}00952}$.
3. $\Delta D = 4 \times 1 = 4$ mm, donc $\boxed{\dfrac{\Delta D}{D} = \dfrac{4}{360} \approx 0{,}0111}$.
4. $\tau = \dfrac{D}{L\ell}$, donc $\ln\tau = \ln D - \ln L - \ln \ell$ et $\dfrac{d\tau}{\tau} = \dfrac{dD}{D} - \dfrac{dL}{L} - \dfrac{d\ell}{\ell}$. Dans le cas le plus défavorable :
$$\frac{\Delta\tau}{\tau} = \frac{\Delta D}{D} + \frac{\Delta L}{L} + \frac{\Delta \ell}{\ell} \approx 0{,}0111 + 0{,}0101 + 0{,}00952 \approx 0{,}0307.$$
   Valeur numérique : $S = 297 \times 210 = 62\,370\ \text{mm}^2$ et $\tau = \dfrac{360}{62\,370} \approx 5{,}772 \times 10^{-3}\ \text{mm}^{-1}$, d'où $\Delta\tau \approx 0{,}0307 \times 5{,}772 \times 10^{-3} \approx 1{,}77 \times 10^{-4}\ \text{mm}^{-1}$.

   **Tableau de conformité**

   - $\tau$ (mm$^{-1}$) : $5{,}77 \times 10^{-3}$
   - $\Delta\tau$ (mm$^{-1}$) : $1{,}77 \times 10^{-4}$
   - $\Delta\tau / \tau$ : $0{,}0307$
   - Les chiffres de $\tau$ et de $\Delta\tau$ s'arrêtent au même rang décimal ($10^{-5}$) : la présentation est conforme.

   $$\boxed{\tau = (5{,}77 \pm 0{,}18) \times 10^{-3}\ \text{mm}^{-1}}$$

## Exercice 3

On a $\overrightarrow{AB} = (-1, 0, 1)$ et $\overrightarrow{BC} = (1, -1, 0)$.

1. $P = \dfrac{\overrightarrow{BC} \cdot \overrightarrow{AB}}{\|\overrightarrow{AB}\|} = \dfrac{-1 + 0 + 0}{\sqrt 2}$, soit $\boxed{P = -\dfrac{\sqrt 2}{2} \approx -0{,}707}$.
2. $\overrightarrow{AB} \wedge \overrightarrow{BC} = (0 \cdot 0 - 1 \cdot (-1),\ 1 \cdot 1 - (-1) \cdot 0,\ (-1)(-1) - 0 \cdot 1) = (1, 1, 1)$, de norme $\sqrt 3$. Donc $\boxed{\mathcal A = \dfrac12\|\overrightarrow{AB} \wedge \overrightarrow{BC}\| = \dfrac{\sqrt 3}{2} \approx 0{,}866}$ (unités d'aire).
3. Le volume est $\big|(\vec V_1 \wedge \vec V_2) \cdot \vec V_{3\lambda}\big|$. Avec $\vec V_1 = (0, 1, 2)$ et $\vec V_2 = (1, 2, 0)$ : $\vec V_1 \wedge \vec V_2 = (-4, 2, -1)$, puis
$$(\vec V_1 \wedge \vec V_2) \cdot \vec V_{3\lambda} = -4\lambda + 2(\lambda - 1) - (\lambda^2 - 1) = -(\lambda + 1)^2.$$
   Le volume est nul si et seulement si $\lambda = -1$, d'où $\boxed{\vec V_{3,-1} = -\vec e_x - 2\,\vec e_y}$ (on remarque que $\vec V_{3,-1} = -\vec V_2$).
4. $\overrightarrow{\mathrm{grad}}\,f = 2(x - a)\,\vec e_x + 2(y - b)\,\vec e_y + 2(z - c)\,\vec e_z$, donc
$$\boxed{\overrightarrow{\mathrm{grad}}\,f(D) = 2(1 - a)\,\vec e_x + 2(1 - b)\,\vec e_y + 2(1 - c)\,\vec e_z}.$$
5. Chaque composante $V_x = (x - a)^2$, $V_y = (y - b)^2$, $V_z = (z - c)^2$ ne dépend que de sa propre variable, donc toutes les dérivées croisées sont nulles : $\overrightarrow{\mathrm{rot}}\,\vec V = \vec 0$ en tout point, en particulier $\boxed{\overrightarrow{\mathrm{rot}}\,\vec V(D) = \vec 0}$.
6. $\Delta V_x = \dfrac{\partial^2 V_x}{\partial x^2} = 2$, et de même $\Delta V_y = \Delta V_z = 2$ :
$$\boxed{\Delta\vec V(D) = 2\,\vec e_x + 2\,\vec e_y + 2\,\vec e_z}.$$

## Exercice 4

1. $q_1 = a\,t\,e^{-t/\tau}$ donne $\dot q_1 = a\,e^{-t/\tau} - \dfrac{a t}{\tau}\,e^{-t/\tau}$, donc $\dot q_1 + \dfrac{1}{\tau}q_1 = a\,e^{-t/\tau}$. Pour que ce soit égal à $e^{-t/\tau}$, il faut $\boxed{a = 1}$.
2. L'équation homogène $\dot q + \dfrac{q}{\tau} = 0$ a pour solutions $q_h = A\,e^{-t/\tau}$, $A \in \mathbb R$. La solution générale est la somme de $q_h$ et de la solution particulière $q_1 = t\,e^{-t/\tau}$ :
$$\boxed{q(t) = (t + A)\,e^{-t/\tau}, \quad A \in \mathbb R}.$$
3. $q(0) = A = 2$, d'où $\boxed{q(t) = (t + 2)\,e^{-t/\tau}}$.
