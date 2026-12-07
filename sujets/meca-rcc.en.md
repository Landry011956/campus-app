---
lang: en
ue: STI 1041
matiere: Mechanics of a point particle
ecole: ENSPY · University of Yaoundé I
filiere: MSP · Level 1
type: rcc
annee: 2025-2026
examinateur: P. S. Ngohe-Ekam
citation: It is not because things are difficult that we do not dare; it is because we do not dare that they are difficult.
auteur: Seneca, Letters to Lucilius
---

# Sujet

**Instructions:** the paper has four exercises, to be answered clearly and concisely, with boxed results. A result that is not justified or not boxed will not be marked. This resit repeats the continuous assessment: the mark out of 20 will be scaled down, by the rule of three, to a maximum of 15 out of 20.

## Exercise 1 — Dimensional analysis (4 pts)

Bernoulli proposes the following equation for a section of pipe at mean height $z$, in which a fluid of density $\rho$ flows at speed $U$ under pressure $P$:
$$P^a + \frac12\,\rho^b U^c + \rho^d g z = \text{const}.$$

1. Find the reals $a$, $b$, $c$ and $d$ for which this equation is dimensionally consistent. *(4 × 0.5 pt)*
2. Find the scalars $\alpha$, $\beta$ and $\delta$ of the term $m^\alpha g^\beta \rho^\delta$ such that dividing the whole previous equation by this term gives an energy law. *(0.5 + 0.5 + 1 pts)*

## Exercise 2 — Measurement uncertainties (4 pts)

An engineering student wants to find the eccentricity $\tau = \dfrac{S}{D}$ of an A4 sheet, where $S$ is its area and $D$ its diagonal. He uses a 100 mm ruler, graduated in millimetres, to measure the length $L = 297$ mm, the width $\ell = 210$ mm and the diagonal $D = 360$ mm of the sheet.

1. Express the differential of $\tau$ in terms of those of $L$, $\ell$ and $D$. *(1 pt)*
2. Express the uncertainty on $\tau$ in terms of those of $L$, $\ell$ and $D$. *(1 pt)*
3. Deduce, using the conformity table, the value of $\tau$ with its precision. *(2 pts)*

## Exercise 3 — Vector analysis (7 pts)

Consider an orthonormal frame $(O, \vec e_x, \vec e_y, \vec e_z)$ and the points $A(1, 0, 1)$, $B(0, 1, 0)$, $C(1, 1, 0)$ and $D(0, 1, 1)$.

1. Give the projection $P$ of the vector $\overrightarrow{CD}$ onto $\overrightarrow{AB}$. *(1 pt)*
2. Give the area $\mathcal A$ of the triangle $ABC$. *(1 pt)*
3. Give the values of the parameter $\lambda$ for which the volume of the parallelepiped built on the vectors $\vec V_1 = \vec e_y + 2\vec e_z$, $\vec V_2 = \vec e_x + 2\vec e_y$ and $\vec V_{3\lambda} = \lambda\,\vec e_x + (\lambda - 1)\,\vec e_y + (\lambda^2 - 1)\,\vec e_z$ equals 1. *(2 pts)*
4. Compute, at the point $A$, the gradient of the scalar field $f(x, y, z) = (zx - 1)^3 + (xy - 1)^2 + (yz - 1)^3$. *(1 pt)*
5. Compute, at the point $B$, the curl of the vector field $\vec V$ with components $(zx - 1)^3$, $(xy - 1)^2$, $(yz - 1)^3$ at any point $M(x, y, z)$. *(1 pt)*
6. Find, at the point $C$, the Laplacian of the vector field $\vec V$. *(1 pt)*

## Exercise 4 — Linear differential equations with constant coefficients (5 pts)

The following equation is proposed to track the charge $q$ of a cloud as a function of time $t$:
$$\dot q + 2q = e^{-2t}. \qquad (1)$$

1. Find the general solution of the homogeneous equation associated with (1). *(1 pt)*
2. Find a particular solution of the full equation (1). *(2 pts)*
3. Given that the charge is $Q_0$ (SI units) at $t = 0$, find the time law $q = q(t)$. *(2 pts)*

# Corrigé

## Exercise 1

1. Dimensions: $[P] = ML^{-1}T^{-2}$, $[\rho] = ML^{-3}$, $[U] = LT^{-1}$, $[g] = LT^{-2}$, $[z] = L$. The three terms must have the same dimension.
   - Third term: $[\rho^d g z] = M^d L^{2 - 3d} T^{-2}$.
   - First term: $[P^a] = M^a L^{-a} T^{-2a}$. Equating the exponents of $T$ with the third term gives $-2a = -2$, so $\boxed{a = 1}$: each term has the dimension of a pressure $ML^{-1}T^{-2}$.
   - Third term: $M^d L^{2 - 3d} = ML^{-1}$ gives $\boxed{d = 1}$.
   - Second term: $[\rho^b U^c] = M^b L^{c - 3b} T^{-c} = ML^{-1}T^{-2}$ gives $\boxed{b = 1}$ and $\boxed{c = 2}$.

   We recover $P + \dfrac12\rho U^2 + \rho g z = \text{const}$.
2. Each term is a pressure, that is, an energy per unit volume. To get an energy $ML^2T^{-2}$ by dividing by $m^\alpha g^\beta \rho^\delta$, we need
$$\frac{ML^{-1}T^{-2}}{M^{\alpha + \delta} L^{\beta - 3\delta} T^{-2\beta}} = ML^2T^{-2} \iff \begin{cases} 1 - \alpha - \delta = 1 \\ -1 - \beta + 3\delta = 2 \\ -2 + 2\beta = -2 \end{cases} \iff \boxed{\alpha = -1, \quad \beta = 0, \quad \delta = 1}.$$
   So we divide by $\dfrac{\rho}{m}$, that is, multiply by the volume $\dfrac{m}{\rho}$: $\dfrac{m}{\rho}P + \dfrac12 mU^2 + mgz = \text{const}$.

## Exercise 2

1. $\tau = \dfrac{L\ell}{D}$:
$$\boxed{d\tau = \frac{\ell}{D}\,dL + \frac{L}{D}\,d\ell - \frac{L\ell}{D^2}\,dD}, \quad \text{i.e.} \quad \frac{d\tau}{\tau} = \frac{dL}{L} + \frac{d\ell}{\ell} - \frac{dD}{D}.$$
2. Taking the worst case, we use absolute values:
$$\boxed{\Delta\tau = \frac{\ell}{D}\,\Delta L + \frac{L}{D}\,\Delta\ell + \frac{L\ell}{D^2}\,\Delta D}, \quad \text{i.e.} \quad \frac{\Delta\tau}{\tau} = \frac{\Delta L}{L} + \frac{\Delta\ell}{\ell} + \frac{\Delta D}{D}.$$
3. With a 100 mm ruler, each placement introduces an uncertainty of 1 mm:
   - $L = 297$ mm needs 3 placements: $\Delta L = 3$ mm and $\dfrac{\Delta L}{L} \approx 0.0101$;
   - $\ell = 210$ mm needs 3 placements: $\Delta\ell = 3$ mm and $\dfrac{\Delta\ell}{\ell} \approx 0.0143$;
   - $D = 360$ mm needs 4 placements: $\Delta D = 4$ mm and $\dfrac{\Delta D}{D} \approx 0.0111$.

   Value: $\tau = \dfrac{297 \times 210}{360} = 173.25$ mm. Precision: $\dfrac{\Delta\tau}{\tau} \approx 0.0101 + 0.0143 + 0.0111 = 0.0355$, hence $\Delta\tau \approx 0.0355 \times 173.25 \approx 6.15$ mm.

   **Conformity table**

   - $\tau$ (mm): $173.3$
   - $\Delta\tau$ (mm): $6.2$
   - $\Delta\tau / \tau$: $0.0355$
   - $\tau$ and $\Delta\tau$ are rounded to the same place (tenth of a millimetre): the presentation is consistent.

   $$\boxed{\tau = (173.3 \pm 6.2)\ \text{mm}}$$

## Exercise 3

We have $\overrightarrow{AB} = (-1, 1, -1)$, $\overrightarrow{AC} = (0, 1, -1)$ and $\overrightarrow{CD} = (-1, 0, 1)$.

1. $\overrightarrow{CD} \cdot \overrightarrow{AB} = 1 + 0 - 1 = 0$, so $\boxed{P = 0}$: the two vectors are orthogonal.
2. $\overrightarrow{AB} \wedge \overrightarrow{AC} = (1 \cdot (-1) - (-1) \cdot 1,\ (-1) \cdot 0 - (-1)(-1),\ (-1) \cdot 1 - 1 \cdot 0) = (0, -1, -1)$, with norm $\sqrt 2$. So $\boxed{\mathcal A = \dfrac{\sqrt 2}{2} \approx 0.707}$ (area units).
3. As in the continuous assessment, $(\vec V_1 \wedge \vec V_2) \cdot \vec V_{3\lambda} = (-4, 2, -1) \cdot (\lambda, \lambda - 1, \lambda^2 - 1) = -(\lambda + 1)^2$. The volume is $(\lambda + 1)^2$, and
$$(\lambda + 1)^2 = 1 \iff \lambda + 1 = \pm 1 \iff \boxed{\lambda = 0 \text{ or } \lambda = -2}.$$
4. $\dfrac{\partial f}{\partial x} = 3z(zx - 1)^2 + 2y(xy - 1)$, $\dfrac{\partial f}{\partial y} = 2x(xy - 1) + 3z(yz - 1)^2$, $\dfrac{\partial f}{\partial z} = 3x(zx - 1)^2 + 3y(yz - 1)^2$.

   At $A(1, 0, 1)$: $zx - 1 = 0$, $xy - 1 = -1$, $yz - 1 = -1$, hence
$$\boxed{\overrightarrow{\mathrm{grad}}\,f(A) = 0\,\vec e_x + \big(2 \cdot (-1) + 3 \cdot 1\big)\,\vec e_y + 0\,\vec e_z = \vec e_y}.$$
5. With $V_x = (zx - 1)^3$, $V_y = (xy - 1)^2$, $V_z = (yz - 1)^3$:
$$\left(\overrightarrow{\mathrm{rot}}\,\vec V\right)_x = \frac{\partial V_z}{\partial y} - \frac{\partial V_y}{\partial z} = 3z(yz - 1)^2,$$
$$\left(\overrightarrow{\mathrm{rot}}\,\vec V\right)_y = \frac{\partial V_x}{\partial z} - \frac{\partial V_z}{\partial x} = 3x(zx - 1)^2,$$
$$\left(\overrightarrow{\mathrm{rot}}\,\vec V\right)_z = \frac{\partial V_y}{\partial x} - \frac{\partial V_x}{\partial y} = 2y(xy - 1).$$
   At $B(0, 1, 0)$: $\boxed{\overrightarrow{\mathrm{rot}}\,\vec V(B) = 0\,\vec e_x + 0\,\vec e_y + 2 \cdot 1 \cdot (-1)\,\vec e_z = -2\,\vec e_z}$.
6. Laplacian of each component:
$$\Delta V_x = 6(x^2 + z^2)(zx - 1), \qquad \Delta V_y = 2(x^2 + y^2), \qquad \Delta V_z = 6(y^2 + z^2)(yz - 1).$$
   At $C(1, 1, 0)$: $zx - 1 = -1$ and $yz - 1 = -1$, hence
$$\boxed{\Delta\vec V(C) = -6\,\vec e_x + 4\,\vec e_y - 6\,\vec e_z}.$$

## Exercise 4

1. The homogeneous equation $\dot q + 2q = 0$ has characteristic equation $r + 2 = 0$, hence $\boxed{q_h(t) = A\,e^{-2t}, \ A \in \mathbb R}$.
2. The right-hand side $e^{-2t}$ is a solution of the homogeneous equation: we look for $q_p = a\,t\,e^{-2t}$. Then $\dot q_p = a\,e^{-2t} - 2a t\,e^{-2t}$ and $\dot q_p + 2q_p = a\,e^{-2t}$, so $a = 1$ and $\boxed{q_p(t) = t\,e^{-2t}}$.
3. The general solution is $q(t) = (t + A)\,e^{-2t}$ and $q(0) = A = Q_0$, hence $\boxed{q(t) = (t + Q_0)\,e^{-2t}}$.
