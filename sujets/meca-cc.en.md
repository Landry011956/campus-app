---
lang: en
ue: STI 1041
matiere: Mechanics of a point particle
ecole: ENSPY · University of Yaoundé I
filiere: MSP · Level 1
type: cc
annee: 2025-2026
date: 22 November 2025
duree: 2 h
examinateur: P. S. Ngohe-Ekam
citation: It is by logic that we prove, but by intuition that we discover.
auteur: Henri Poincaré, Science and Method (1908)
---

# Sujet

**Instructions:** the paper has four exercises, to be answered clearly and concisely, with boxed results. A result that is not justified or not boxed will not be marked. No documents allowed.

## Exercise 1 — Dimensional analysis (4 pts)

In a section of pipe at mean height $z$, a fluid of density $\rho$ flows at speed $U$ under pressure $P$.

1. Find the reals $\alpha$ and $\beta$ for which the following Bernoulli formula is dimensionally consistent: *(1 + 1 pts)*
$$\frac{U^\alpha}{2g} + \frac{P^\beta}{\rho g} + z = \text{const}.$$
2. Find the scalars $\alpha'$ and $\beta'$ of the term $m^{\alpha'} g^{\beta'}$ such that multiplying the whole previous equation by this term gives an energy law. *(1 + 1 pts)*

## Exercise 2 — Measurement uncertainties (6 pts)

A student measures an A4 sheet with a 110 mm ruler graduated in millimetres:

- the length $L$ in three placements: $110 + 110 + 77$, i.e. $L = 297$ mm;
- the width $\ell$ in two placements: $110 + 100$, i.e. $\ell = 210$ mm;
- the diagonal $D$ in four placements: $3 \times 110 + 30$, i.e. $D = 360$ mm.

Each placement is known to within 1 mm.

1. Find the relative precision $\dfrac{\Delta L}{L}$ on the length. *(1 pt)*
2. Find the relative precision $\dfrac{\Delta \ell}{\ell}$ on the width. *(1 pt)*
3. Find the relative precision $\dfrac{\Delta D}{D}$ on the diagonal. *(1 pt)*
4. Find, with its precision, the eccentricity $\tau = \dfrac{D}{S}$, the ratio of the diagonal of the sheet to its area. You must use the conformity table. *(3 pts)*

**Note:** in this exercise, precisions are given as decimals with 3 significant figures.

## Exercise 3 — Vector analysis (6 pts)

Consider an orthonormal frame $(O, \vec e_x, \vec e_y, \vec e_z)$ and the points $A(1, 1, 0)$, $B(0, 1, 1)$ and $C(1, 0, 1)$.

1. Give the projection $P$ of the vector $\overrightarrow{BC}$ onto $\overrightarrow{AB}$. *(1 pt)*
2. Give the area $\mathcal A$ of the triangle built on the vectors $\overrightarrow{AB}$ and $\overrightarrow{BC}$. *(1 pt)*
3. Find the vector $\vec V_{3\lambda}$ that makes the volume of the parallelepiped built on the three vectors $\vec V_1 = \vec e_y + 2\vec e_z$, $\vec V_2 = \vec e_x + 2\vec e_y$ and $\vec V_{3\lambda} = \lambda\,\vec e_x + (\lambda - 1)\,\vec e_y + (\lambda^2 - 1)\,\vec e_z$ equal to zero. *(1 pt)*
4. Compute, at the point $D(1, 1, 1)$, the gradient of the scalar field $f(x, y, z) = (x - a)^2 + (y - b)^2 + (z - c)^2$. *(1 pt)*
5. Compute, at the point $D$, the curl of the vector field with components $(x - a)^2$, $(y - b)^2$, $(z - c)^2$. *(1 pt)*
6. Find, at the point $D$, the Laplacian of this vector field. *(1 pt)*

## Exercise 4 — Linear differential equations with constant coefficients (4 pts)

The following equation is proposed to describe the charge $q$ of a cloud as a function of time ($\tau > 0$ constant):
$$\dot q + \frac{1}{\tau}\,q = e^{-t/\tau}. \qquad (1)$$

1. Find the value of $a$ for which the function $q_1 = a\,t\,e^{-t/\tau}$ is a solution of (1). *(1 pt)*
2. Deduce the general solution of equation (1). *(1 pt)*
3. Given that the charge is 2 (SI units) at $t = 0$, find the time law $q = q(t)$. *(2 pts)*

# Corrigé

## Exercise 1

Let $[\,\cdot\,]$ denote the dimension, with $[U] = LT^{-1}$, $[g] = LT^{-2}$, $[\rho] = ML^{-3}$ and $[P] = ML^{-1}T^{-2}$. The term $z$ is a length: every term must have dimension $L$.

1. First term:
$$\left[\frac{U^\alpha}{2g}\right] = \frac{L^\alpha T^{-\alpha}}{LT^{-2}} = L^{\alpha - 1}T^{2 - \alpha} = L \iff \alpha - 1 = 1 \text{ and } 2 - \alpha = 0,$$
   hence $\boxed{\alpha = 2}$. Second term, with $[\rho g] = ML^{-2}T^{-2}$:
$$\left[\frac{P^\beta}{\rho g}\right] = M^{\beta - 1}L^{2 - \beta}T^{2 - 2\beta} = L \iff \beta = 1,$$
   hence $\boxed{\beta = 1}$. We recover the classic form $\dfrac{U^2}{2g} + \dfrac{P}{\rho g} + z = \text{const}$.
2. An energy has dimension $ML^2T^{-2}$. So we need $[m^{\alpha'} g^{\beta'}] \cdot L = ML^2T^{-2}$, i.e.
$$M^{\alpha'} L^{\beta' + 1} T^{-2\beta'} = ML^2T^{-2} \iff \boxed{\alpha' = 1, \quad \beta' = 1}.$$
   Multiplying by $mg$ gives $\dfrac12 mU^2 + \dfrac{m}{\rho}P + mgz = \text{const}$: kinetic energy, work of the pressure forces and gravitational potential energy.

## Exercise 2

Each placement of the ruler introduces an uncertainty of 1 mm; the uncertainties add up.

1. $\Delta L = 3 \times 1 = 3$ mm, so $\boxed{\dfrac{\Delta L}{L} = \dfrac{3}{297} \approx 0.0101}$.
2. $\Delta \ell = 2 \times 1 = 2$ mm, so $\boxed{\dfrac{\Delta \ell}{\ell} = \dfrac{2}{210} \approx 0.00952}$.
3. $\Delta D = 4 \times 1 = 4$ mm, so $\boxed{\dfrac{\Delta D}{D} = \dfrac{4}{360} \approx 0.0111}$.
4. $\tau = \dfrac{D}{L\ell}$, so $\ln\tau = \ln D - \ln L - \ln \ell$ and $\dfrac{d\tau}{\tau} = \dfrac{dD}{D} - \dfrac{dL}{L} - \dfrac{d\ell}{\ell}$. In the worst case:
$$\frac{\Delta\tau}{\tau} = \frac{\Delta D}{D} + \frac{\Delta L}{L} + \frac{\Delta \ell}{\ell} \approx 0.0111 + 0.0101 + 0.00952 \approx 0.0307.$$
   Numerical value: $S = 297 \times 210 = 62\,370\ \text{mm}^2$ and $\tau = \dfrac{360}{62\,370} \approx 5.772 \times 10^{-3}\ \text{mm}^{-1}$, hence $\Delta\tau \approx 0.0307 \times 5.772 \times 10^{-3} \approx 1.77 \times 10^{-4}\ \text{mm}^{-1}$.

   **Conformity table**

   - $\tau$ (mm$^{-1}$): $5.77 \times 10^{-3}$
   - $\Delta\tau$ (mm$^{-1}$): $1.77 \times 10^{-4}$
   - $\Delta\tau / \tau$: $0.0307$
   - The digits of $\tau$ and $\Delta\tau$ stop at the same decimal place ($10^{-5}$): the presentation is consistent.

   $$\boxed{\tau = (5.77 \pm 0.18) \times 10^{-3}\ \text{mm}^{-1}}$$

## Exercise 3

We have $\overrightarrow{AB} = (-1, 0, 1)$ and $\overrightarrow{BC} = (1, -1, 0)$.

1. $P = \dfrac{\overrightarrow{BC} \cdot \overrightarrow{AB}}{\|\overrightarrow{AB}\|} = \dfrac{-1 + 0 + 0}{\sqrt 2}$, i.e. $\boxed{P = -\dfrac{\sqrt 2}{2} \approx -0.707}$.
2. $\overrightarrow{AB} \wedge \overrightarrow{BC} = (0 \cdot 0 - 1 \cdot (-1),\ 1 \cdot 1 - (-1) \cdot 0,\ (-1)(-1) - 0 \cdot 1) = (1, 1, 1)$, with norm $\sqrt 3$. So $\boxed{\mathcal A = \dfrac12\|\overrightarrow{AB} \wedge \overrightarrow{BC}\| = \dfrac{\sqrt 3}{2} \approx 0.866}$ (area units).
3. The volume is $\big|(\vec V_1 \wedge \vec V_2) \cdot \vec V_{3\lambda}\big|$. With $\vec V_1 = (0, 1, 2)$ and $\vec V_2 = (1, 2, 0)$: $\vec V_1 \wedge \vec V_2 = (-4, 2, -1)$, then
$$(\vec V_1 \wedge \vec V_2) \cdot \vec V_{3\lambda} = -4\lambda + 2(\lambda - 1) - (\lambda^2 - 1) = -(\lambda + 1)^2.$$
   The volume is zero if and only if $\lambda = -1$, hence $\boxed{\vec V_{3,-1} = -\vec e_x - 2\,\vec e_y}$ (note that $\vec V_{3,-1} = -\vec V_2$).
4. $\overrightarrow{\mathrm{grad}}\,f = 2(x - a)\,\vec e_x + 2(y - b)\,\vec e_y + 2(z - c)\,\vec e_z$, so
$$\boxed{\overrightarrow{\mathrm{grad}}\,f(D) = 2(1 - a)\,\vec e_x + 2(1 - b)\,\vec e_y + 2(1 - c)\,\vec e_z}.$$
5. Each component $V_x = (x - a)^2$, $V_y = (y - b)^2$, $V_z = (z - c)^2$ depends only on its own variable, so all cross derivatives vanish: $\overrightarrow{\mathrm{rot}}\,\vec V = \vec 0$ everywhere, in particular $\boxed{\overrightarrow{\mathrm{rot}}\,\vec V(D) = \vec 0}$.
6. $\Delta V_x = \dfrac{\partial^2 V_x}{\partial x^2} = 2$, and likewise $\Delta V_y = \Delta V_z = 2$:
$$\boxed{\Delta\vec V(D) = 2\,\vec e_x + 2\,\vec e_y + 2\,\vec e_z}.$$

## Exercise 4

1. $q_1 = a\,t\,e^{-t/\tau}$ gives $\dot q_1 = a\,e^{-t/\tau} - \dfrac{a t}{\tau}\,e^{-t/\tau}$, so $\dot q_1 + \dfrac{1}{\tau}q_1 = a\,e^{-t/\tau}$. For this to equal $e^{-t/\tau}$, we need $\boxed{a = 1}$.
2. The homogeneous equation $\dot q + \dfrac{q}{\tau} = 0$ has solutions $q_h = A\,e^{-t/\tau}$, $A \in \mathbb R$. The general solution is the sum of $q_h$ and the particular solution $q_1 = t\,e^{-t/\tau}$:
$$\boxed{q(t) = (t + A)\,e^{-t/\tau}, \quad A \in \mathbb R}.$$
3. $q(0) = A = 2$, hence $\boxed{q(t) = (t + 2)\,e^{-t/\tau}}$.
