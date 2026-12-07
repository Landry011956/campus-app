---
lang: en
ue: STI 1041
matiere: Mechanics of a point particle
ecole: ENSPY · University of Yaoundé I
filiere: MSP · Level 1
type: sn
annee: 2024-2025
date: January 2025
examinateur: P. S. Ngohe-Ekam
citation: If I have seen further, it is by standing on the shoulders of giants.
auteur: Isaac Newton, letter to Robert Hooke (1675)
---

# Sujet

**Instructions:** the paper has 4 compulsory exercises, to be answered clearly and concisely. Box your final results: any result that is not justified or not boxed will not be counted. No documents allowed.

## Exercise 1 — Change of reference frame (5 pts)

Two drivers, attached to the frames $R_1(O_1, \vec x_1)$ and $R_2(O_2, \vec x_2)$, move relative to the ground, the fixed frame $R(O, \vec x)$, as follows:

- $O_1$: uniform motion with velocity $\vec V_1 = V_1\,\vec x_1$; at $t = 0$, $\overrightarrow{OO_1} = L_1\,\vec x_1$.
- $O_2$: uniformly accelerated motion with acceleration $\vec\Gamma = \gamma_0\,\vec x_2$, starting from rest at the position $\overrightarrow{OO_2} = L_2\,\vec x_2$ at $t = 0$.

The directions of the vectors $\vec x_1$ and $\vec x_2$ are constant. Find the following ten vectors *(0.5 pt each)*:

1. $\vec V(O_1)$ and $\vec V(O_2)$: velocities of $O_1$ and $O_2$ relative to the ground.
2. $\vec V_{/R_2}(O_1)$: velocity of $O_1$ relative to $R_2$; $\vec V_{/R_1}(O_2)$: velocity of $O_2$ relative to $R_1$.
3. $\vec\Gamma(O_1)$ and $\vec\Gamma(O_2)$: accelerations relative to the ground.
4. $\vec\Gamma_{/R_2}(O_1)$ and $\vec\Gamma_{/R_1}(O_2)$: relative accelerations.
5. $\vec\Gamma_C(O_1)$ (motion of $O_1$ in $R_2$) and $\vec\Gamma_C(O_2)$ (motion of $O_2$ in $R_1$): Coriolis accelerations.

## Exercise 2 — Energy: moment, circulation and flux of a force field (5 pts)

Consider the points $A(1, 0, 0)$, $B(0, 1, 0)$, $C(0, 0, 1)$ and the force field
$$\vec F = xy\,\vec e_x + yz\,\vec e_y + zx\,\vec e_z.$$

1. Compute the circulation of $\vec F$ around the triangle $OAB$, travelled in the direction $O \to A \to B \to O$. *(2 pts)*
2. What is the flux of $\vec F$ through the surface of this triangle? *(1 pt)*
3. Find the set of positions for which the moment of $\vec F$ about the $Oz$ axis is zero. *(2 pts)*

## Exercise 3 — Statics: load held by two cables (4 pts)

A load $M$ of mass $m$ is held in equilibrium by two cables, at a distance $OM = H$ from a horizontal bar $IJ$. The cables $MI$ and $MJ$ make the angles $\alpha$ and $\beta$ with the bar (see figure).

![Load hanging from two cables](fig/meca-sn-cables.svg)

1. Find the tensions $T_1$ and $T_2$ of the cables $MJ$ and $MI$ respectively. *(2 × 1.5 pt)*
2. What relation must hold for the tensions in the two cables to be equal? *(1 pt)*

## Exercise 4 — Harmonic oscillator (6 pts)

A series $R, L, C$ circuit is powered by a cell of emf $E = 10$ V. We study the charge $q$ of the capacitor.

1. Give the time law $q = q(t)$ of the oscillating circuit, assuming $L > \dfrac{R^2 C}{4}$. *(1 pt)*
2. After a long enough time, now taken as the initial instant, the emf is short-circuited. The recording gives the curve below for the charge (in coulombs). Deduce the values of $R$, $L$ and $C$. *(2 + 2 + 1 pts)*

![Capacitor charge after the cell is short-circuited](fig/meca-sn-q.svg)

# Corrigé

## Exercise 1

The directions of $\vec x_1$ and $\vec x_2$ are fixed: $R_1$ and $R_2$ are in **translation** relative to the ground, their rotation vector is zero ($\vec\Omega = \vec 0$). The composition laws therefore reduce to
$$\vec V_{/R} = \vec V_{/R_k} + \vec V_{/R}(O_k), \qquad \vec\Gamma_{/R} = \vec\Gamma_{/R_k} + \vec\Gamma_{/R}(O_k), \qquad \vec\Gamma_C = 2\,\vec\Omega \wedge \vec V_{/R_k} = \vec 0.$$

**Motions relative to the ground.** $O_1$ moves uniformly and $O_2$ starts from rest with constant acceleration:
$$\boxed{\vec V(O_1) = V_1\,\vec x_1}, \qquad \boxed{\vec V(O_2) = \gamma_0 t\,\vec x_2},$$
$$\boxed{\vec\Gamma(O_1) = \vec 0}, \qquad \boxed{\vec\Gamma(O_2) = \gamma_0\,\vec x_2}.$$

**Relative motions.** By composition of velocities ($R_2$ moving with velocity $\vec V(O_2)$, $R_1$ with velocity $\vec V(O_1)$):
$$\boxed{\vec V_{/R_2}(O_1) = \vec V(O_1) - \vec V(O_2) = V_1\,\vec x_1 - \gamma_0 t\,\vec x_2},$$
$$\boxed{\vec V_{/R_1}(O_2) = \vec V(O_2) - \vec V(O_1) = \gamma_0 t\,\vec x_2 - V_1\,\vec x_1}.$$

Likewise for the accelerations:
$$\boxed{\vec\Gamma_{/R_2}(O_1) = \vec\Gamma(O_1) - \vec\Gamma(O_2) = -\gamma_0\,\vec x_2}, \qquad \boxed{\vec\Gamma_{/R_1}(O_2) = \vec\Gamma(O_2) - \vec\Gamma(O_1) = \gamma_0\,\vec x_2}.$$

**Coriolis.** Since the frames are in translation, $\vec\Omega = \vec 0$:
$$\boxed{\vec\Gamma_C(O_1) = \vec 0}, \qquad \boxed{\vec\Gamma_C(O_2) = \vec 0}.$$

## Exercise 2

1. The triangle $OAB$ lies in the plane $z = 0$, where $\vec F = xy\,\vec e_x$ and $d\vec\ell = dx\,\vec e_x + dy\,\vec e_y$, so $\vec F \cdot d\vec\ell = xy\,dx$.
   - On $[OA]$: $y = 0$, so $\vec F = \vec 0$ and the contribution is zero.
   - On $[AB]$: $y = 1 - x$, with $x$ going from $1$ to $0$:
$$\int_{AB} \vec F \cdot d\vec\ell = \int_1^0 x(1 - x)\,dx = -\left[\frac{x^2}{2} - \frac{x^3}{3}\right]_0^1 = -\frac16.$$
   - On $[BO]$: $x = 0$, so $\vec F = \vec 0$ and the contribution is zero.

   $$\boxed{\mathcal C = \oint_{OABO} \vec F \cdot d\vec\ell = -\frac16}$$
   *Check with Stokes' theorem:* $\overrightarrow{\mathrm{rot}}\,\vec F = -y\,\vec e_x - z\,\vec e_y - x\,\vec e_z$; with the normal $\vec e_z$ (direction $O \to A \to B$), $\displaystyle\iint_{OAB} (-x)\,dx\,dy = -\int_0^1 x(1 - x)\,dx = -\frac16$.
2. The surface of the triangle has normal $\vec e_z$ and $d\vec S = dx\,dy\,\vec e_z$. On this surface $z = 0$, so $\vec F \cdot \vec e_z = zx = 0$:
$$\boxed{\Phi = \iint_{OAB} \vec F \cdot d\vec S = 0}$$
3. The moment about the $Oz$ axis at the point $M(x, y, z)$ is $\mathcal M_{Oz} = (\overrightarrow{OM} \wedge \vec F) \cdot \vec e_z = x F_y - y F_x$:
$$\mathcal M_{Oz} = x \cdot yz - y \cdot xy = xy\,(z - y).$$
   It is zero if and only if $x = 0$, $y = 0$ or $z = y$. The required set is the **union of the three planes**
$$\boxed{(P_1) : x = 0, \qquad (P_2) : y = 0, \qquad (P_3) : z = y.}$$

## Exercise 3

1. The point $M$ is subject to its weight $\vec P = -mg\,\vec e_y$ ($\vec e_y$ vertical upwards, $\vec e_x$ pointing from $I$ to $J$) and to the tensions
$$\vec T_1 = T_1(\cos\beta\,\vec e_x + \sin\beta\,\vec e_y) \ (\text{cable } MJ), \qquad \vec T_2 = T_2(-\cos\alpha\,\vec e_x + \sin\alpha\,\vec e_y) \ (\text{cable } MI).$$
   Equilibrium $\vec P + \vec T_1 + \vec T_2 = \vec 0$ gives
$$\begin{cases} T_1\cos\beta = T_2\cos\alpha \\ T_1\sin\beta + T_2\sin\alpha = mg \end{cases}$$
   Substituting $T_2 = T_1 \dfrac{\cos\beta}{\cos\alpha}$ into the second equation: $T_1 \dfrac{\sin\beta\cos\alpha + \cos\beta\sin\alpha}{\cos\alpha} = mg$, hence
$$\boxed{T_1 = \frac{mg\cos\alpha}{\sin(\alpha + \beta)}}, \qquad \boxed{T_2 = \frac{mg\cos\beta}{\sin(\alpha + \beta)}}.$$
2. $T_1 = T_2 \iff \cos\alpha = \cos\beta$. Since $\alpha, \beta \in \left]0, \frac{\pi}{2}\right[$, this is equivalent to $\boxed{\alpha = \beta}$: the load must be equidistant from $I$ and $J$ (symmetric configuration).

## Exercise 4

1. Kirchhoff's voltage law gives $L\dfrac{di}{dt} + Ri + \dfrac{q}{C} = E$ with $i = \dfrac{dq}{dt}$, i.e.
$$\ddot q + 2\lambda\,\dot q + \omega_0^2\,q = \frac{E}{L}, \qquad \lambda = \frac{R}{2L}, \quad \omega_0 = \frac{1}{\sqrt{LC}}.$$
   The characteristic equation $r^2 + 2\lambda r + \omega_0^2 = 0$ has reduced discriminant $\lambda^2 - \omega_0^2 = \dfrac{R^2}{4L^2} - \dfrac{1}{LC}$, which is negative since $L > \dfrac{R^2 C}{4}$: the regime is **underdamped (pseudo-periodic)**. A particular solution is the constant $q_p = CE$. Hence
$$\boxed{q(t) = CE + e^{-\lambda t}\left(A\cos\omega t + B\sin\omega t\right), \qquad \omega = \sqrt{\omega_0^2 - \lambda^2}},$$
   where $A$ and $B$ are fixed by the initial conditions.
2. After the short circuit ($E = 0$), the circuit oscillates freely: $q(t) = Q_0\,e^{-\lambda t}\cos\omega t$.
   - **Capacitance.** At the new initial instant the capacitor is charged under the voltage $U = E = 10$ V (steady state reached) and the curve gives $q(0) = 10$ C: $\boxed{C = \dfrac{q(0)}{U} = \dfrac{10}{10} = 1\ \text{F}}$.
   - **Pseudo-period.** The maxima occur at $t = 0$, $1$ s, $2$ s: $T = 1$ s, so $\omega = \dfrac{2\pi}{T} \approx 6.283$ rad/s.
   - **Logarithmic decrement.** $q(0) = 10$ C and $q(T) \approx 6$ C: $\delta = \ln\dfrac{q(0)}{q(T)} = \ln\dfrac{10}{6} \approx 0.511$, so $\lambda = \dfrac{\delta}{T} \approx 0.511\ \text{s}^{-1}$.
   - **Inductance.** $\omega_0^2 = \omega^2 + \lambda^2 \approx 39.48 + 0.26 = 39.74\ \text{s}^{-2}$, hence $\boxed{L = \dfrac{1}{C\,\omega_0^2} \approx 2.52 \times 10^{-2}\ \text{H}}$.
   - **Resistance.** $\boxed{R = 2L\lambda \approx 2 \times 0.0252 \times 0.511 \approx 2.57 \times 10^{-2}\ \Omega}$.

   We check that $L > \dfrac{R^2 C}{4} \approx 1.7 \times 10^{-4}$ H. The values depend on how the graph is read (to within a few percent).
