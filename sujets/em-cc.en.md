---
lang: en
ue: STI 1031
matiere: Electromagnetism 1
ecole: ENSPY · University of Yaoundé I
filiere: MSP · Level 1
type: cc
annee: 2025-2026
duree: 2 h 30
citation: What I cannot create, I do not understand.
auteur: Richard Feynman (1988)
---

# Sujet

## Exercise 1 — Course questions (6 pts)

1. Give the discontinuity relation of the field across the surface of an infinite plane. *(0.5 pt)*
2. Consider $\vec E = (\alpha\varepsilon_0 - R\lambda)\,\vec e_x + \vec e_y$, with $R$ constant. Show that $\vec E$ derives from a scalar potential. *(0.5 pt)*
3. For the same field, find the potential $V$ given that $V(x = y = 0) = 0$. *(0.5 pt)*
4. Consider an infinite charged plane with density $\sigma$; write, without proof, the expression of the electric field vector. *(0.5 pt)*
5. Consider a system of four charges $q_1, q_2, q_3, q_4$ placed at the points $A_1, A_2, A_3, A_4$ respectively. Let $V_1, V_2, V_3, V_4$ be the potentials at the $A_i$ created by this system of charges.
   a) What creates the potential $V_4$? *(0.5 pt)*
   b) Give its expression. *(0.5 pt)*
6. Consider a volume distribution with density $\rho$; write the Maxwell-Gauss equation. *(0.5 pt)*
7. Draw the field lines created by two point charges $q_1 = q$ and $q_2 = -2q$ ($q > 0$), given that 10 field lines belong to the charge $q_2$. *(0.5 pt)*
8. Give the expression of the electrostatic potential created by a dipole made of two point charges $+Q$ and $-Q$ at points $A$ and $B$ a distance $D$ apart. Write its vector form. *(0.5 pt)*
9. Give the expression of the electrostatic field created by this dipole. *(0.5 pt)*
10. Compare these two results with those of a point charge and conclude. *(0.5 pt)*
11. Write the Maxwell-Gauss and Laplace equations. *(0.5 pt)*

## Exercise 2 — Electric field and potential of a hollow sphere (8.5 pts)

A hollow sphere of radius $R$ carries a charge $Q$ uniformly distributed over its surface.

1. Find, in terms of $Q$, the field at a point: a) outside the sphere; b) inside the sphere; c) plot the field; d) deduce from a) or b) the surface density $\sigma$ for $R = 15$ cm and $Q = 10$ nC. *(4 × 0.5 pt)*
   Find, in terms of $Q$, the potential at a point: e) outside the sphere; f) inside; g) plot the potential. *(3 × 0.5 pt)*
2. Now assume the charge $Q$ is distributed through the volume with density $\rho$. Find, in terms of $\rho$: a) the field outside; b) the field inside; c) plot the field; d) the density $\rho$ for $R = 15$ cm and $Q = 10$ nC; e) the potential outside; f) the potential inside; g) plot the potential. *(0.75 or 0.5 pt each)*

## Exercise 3 — Field and potential of an infinite wire-cylinder system: Gauss's theorem (6 pts)

Consider an infinite wire with uniform linear charge density $\lambda > 0$, along the $Oz$ axis.
1. Examine the symmetry properties. *(0.5 pt)*
2. Find the field $\vec E(M)$ created by the wire at a point $M$. *(0.75 pt)*
3. Find the potential $V(M)$ created by the wire at a point $M$. *(0.75 pt)*

An infinite cylinder of radius $R$, with the same axis, carrying a surface density $\sigma > 0$, is added.
4. Draw the system and examine the symmetry properties again. *(1 pt)*
5. Find the field $\vec E_i(M)$ at a point $M$ inside the cylinder. *(1 pt)*
6. Find the field $\vec E_e(M)$ at a point $M$ outside the cylinder. *(1 pt)*
7. Find the potential $V_e(M)$ at a point $M$ outside the cylinder. *(1 pt)*

## Exercise 4 — Potential of a linear quadrupole (3 pts)

Carbon dioxide $\mathrm{CO_2}$ is an example of a linear quadrupole: a charge $2q$ at $O$ and two charges $-q$ at $(0, a)$ and $(0, -a)$ on the $Oy$ axis.
1. Find the total potential $V_A$ at a point $A(x, 0)$. *(0.75 pt)*
2. What does this potential become for $x \gg a$? Show that $V_A$ is proportional to $1/x^3$. *(0.75 pt)*
3. Find the total potential $V_B$ at a point $B(0, y)$ for $y > a$. *(0.75 pt)*
4. What does $V_B$ become for $y \gg a$? Show that $V_B$ is proportional to $1/y^3$. *(0.75 pt)*

# Corrigé

Let $k = \dfrac{1}{4\pi\varepsilon_0}$.

## Exercise 1

**1.** Across a charged surface with density $\sigma$, from medium 1 to medium 2 (normal $\vec n_{12}$): $\vec E_2 - \vec E_1 = \dfrac{\sigma}{\varepsilon_0}\vec n_{12}$. The tangential component is continuous; the normal component jumps by $\sigma/\varepsilon_0$.

**2.** The components $E_x = \alpha\varepsilon_0 - R\lambda$ and $E_y = 1$ are constant, so $\overrightarrow{\mathrm{rot}}\,\vec E = \left(\dfrac{\partial E_y}{\partial x} - \dfrac{\partial E_x}{\partial y}\right)\vec e_z = \vec 0$: $\vec E$ derives from a scalar potential ($\vec E = -\overrightarrow{\mathrm{grad}}\,V$).

**3.** $-\dfrac{\partial V}{\partial x} = \alpha\varepsilon_0 - R\lambda$ and $-\dfrac{\partial V}{\partial y} = 1$, so $V = -(\alpha\varepsilon_0 - R\lambda)x - y + C$; $V(0, 0) = 0$ gives $C = 0$:
$$V(x, y) = -(\alpha\varepsilon_0 - R\lambda)\,x - y .$$

**4.** $\vec E = \dfrac{\sigma}{2\varepsilon_0}\,\vec n$, where $\vec n$ is the unit vector normal to the plane, pointing from the plane towards the point considered (on each side).

**5. a)** $V_4$ is the potential created at $A_4$ by the **three other** charges $q_1, q_2, q_3$ (the charge $q_4$ creates no defined potential at its own location).
**b)** $V_4 = k\left(\dfrac{q_1}{A_1A_4} + \dfrac{q_2}{A_2A_4} + \dfrac{q_3}{A_3A_4}\right)$.

**6.** $\mathrm{div}\,\vec E = \dfrac{\rho}{\varepsilon_0}$.

**7.** The number of lines is proportional to the charge: $q_2 = -2q$ receives 10 lines, so $q_1 = q$ emits 5. The 5 lines of $q_1$ go to $q_2$; the other 5 lines arriving at $q_2$ come from infinity. *Sketch: lines leave $q_1$ radially; half the lines arriving at $q_2$ come from $q_1$, the others come from far away, and they are twice as dense around $q_2$.*

**8.** With $O$ the midpoint of $[AB]$, $\vec p = Q\,\overrightarrow{BA}$ (from $-Q$ to $+Q$), $p = QD$, and $M$ located by $r = OM \gg D$ and $\theta = (\vec p, \overrightarrow{OM})$:
$$V(M) = \frac{k\,p\cos\theta}{r^2} = \frac{k\,\vec p\cdot\vec u_r}{r^2} = \frac{\vec p\cdot\overrightarrow{OM}}{4\pi\varepsilon_0\,r^3}.$$

**9.** $E_r = \dfrac{2kp\cos\theta}{r^3}$, $E_\theta = \dfrac{kp\sin\theta}{r^3}$, or in vector form $\vec E = \dfrac{k}{r^3}\big(3(\vec p\cdot\vec u_r)\vec u_r - \vec p\big)$.

**10.** Point charge: $V \propto \frac1r$ and $E \propto \frac{1}{r^2}$. Dipole: $V \propto \frac{1}{r^2}$ and $E \propto \frac{1}{r^3}$. Since the dipole is neutral overall, its effects decrease faster with distance.

**11.** Maxwell-Gauss: $\mathrm{div}\,\vec E = \dfrac{\rho}{\varepsilon_0}$, which gives Poisson's equation $\Delta V + \dfrac{\rho}{\varepsilon_0} = 0$. In a charge-free region ($\rho = 0$): Laplace's equation $\Delta V = 0$.

## Exercise 2

Spherical symmetry: $\vec E = E(r)\vec u_r$; apply Gauss on a sphere of radius $r$: $4\pi r^2 E(r) = Q_{int}/\varepsilon_0$. We take $V(\infty) = 0$.

**1. a)** $r > R$: $\vec E = \dfrac{kQ}{r^2}\vec u_r$.
**b)** $r < R$: $Q_{int} = 0$, so $\vec E = \vec 0$.
**c)** $E$ is zero for $r < R$, jumps to $\dfrac{kQ}{R^2}$ at $r = R$, then decreases as $\frac{1}{r^2}$. *(discontinuity of $\sigma/\varepsilon_0$ at $R$)*
**d)** $\sigma = \dfrac{Q}{4\pi R^2} = \dfrac{10\times10^{-9}}{4\pi\times(0.15)^2} \approx 3.54\times10^{-8}$ C/m².
**e)** $r > R$: $V = \dfrac{kQ}{r}$.
**f)** $r < R$: $V$ is constant and continuous at $R$: $V = \dfrac{kQ}{R}$ (i.e. 600 V with the data).
**g)** $V$ is constant ($kQ/R$) for $r \le R$, then decreases as $\frac1r$.

**2.** $\rho = \dfrac{3Q}{4\pi R^3}$.
**a)** $r > R$: $\vec E = \dfrac{\rho R^3}{3\varepsilon_0 r^2}\vec u_r$ (same as $\frac{kQ}{r^2}$).
**b)** $r < R$: $Q_{int} = \frac43\pi r^3\rho$, so $\vec E = \dfrac{\rho\, r}{3\varepsilon_0}\vec u_r$.
**c)** $E$ increases linearly from 0 to $\dfrac{\rho R}{3\varepsilon_0}$ for $r \le R$, then decreases as $\frac{1}{r^2}$; it is continuous at $R$.
**d)** $\rho = \dfrac{3\times10\times10^{-9}}{4\pi\times(0.15)^3} \approx 7.07\times10^{-7}$ C/m³.
**e)** $r > R$: $V = \dfrac{\rho R^3}{3\varepsilon_0 r}$.
**f)** $r < R$: $V = -\dfrac{\rho r^2}{6\varepsilon_0} + C$; continuity at $R$ gives $C = \dfrac{\rho R^2}{2\varepsilon_0}$, hence $V = \dfrac{\rho}{6\varepsilon_0}\left(3R^2 - r^2\right)$.
**g)** $V$ is a decreasing parabola from $\dfrac{\rho R^2}{2\varepsilon_0}$ (at $r = 0$) to $\dfrac{\rho R^2}{3\varepsilon_0}$ (at $R$), then decreases as $\frac1r$.

## Exercise 3

**1.** Cylindrical coordinates $(r, \theta, z)$. The planes $(M, \vec u_r, \vec u_z)$ and $(M, \vec u_r, \vec u_\theta)$ are planes of symmetry: $\vec E = E\,\vec u_r$. Invariance under rotation about $Oz$ and translation along $Oz$: $E$ depends only on $r$.

**2.** Gaussian surface: cylinder with axis $Oz$, radius $r$ and height $h$. The flux through the end faces is zero; $2\pi r h\,E(r) = \dfrac{\lambda h}{\varepsilon_0}$, so
$$\vec E(M) = \frac{\lambda}{2\pi\varepsilon_0 r}\vec u_r .$$

**3.** $\dfrac{dV}{dr} = -\dfrac{\lambda}{2\pi\varepsilon_0 r}$, so $V(M) = -\dfrac{\lambda}{2\pi\varepsilon_0}\ln\dfrac{r}{r_0}$, where $r_0$ is the distance where we choose $V = 0$ (we cannot take $V(\infty) = 0$ since the distribution is infinite).

**4.** Wire on the $Oz$ axis surrounded by a coaxial cylinder of radius $R$. The symmetries and invariances are the same: $\vec E = E(r)\vec u_r$.

**5.** $r < R$: only the wire is inside the Gaussian surface: $\vec E_i = \dfrac{\lambda}{2\pi\varepsilon_0 r}\vec u_r$.

**6.** $r > R$: $Q_{int} = \lambda h + \sigma\,2\pi R h$, so $\vec E_e = \dfrac{\lambda + 2\pi R\sigma}{2\pi\varepsilon_0 r}\vec u_r$.

**7.** $V_e(r) = -\dfrac{\lambda + 2\pi R\sigma}{2\pi\varepsilon_0}\ln\dfrac{r}{R} + V(R)$, where $V(R)$ is the potential of the cylinder (chosen reference).

## Exercise 4

**1.** The two charges $-q$ are at distance $\sqrt{x^2 + a^2}$ from $A$ and the charge $2q$ at distance $|x|$:
$$V_A = k\left(\frac{2q}{|x|} - \frac{2q}{\sqrt{x^2 + a^2}}\right).$$

**2.** For $x \gg a$ (with $x > 0$): $\dfrac{1}{\sqrt{x^2 + a^2}} = \dfrac1x\left(1 + \dfrac{a^2}{x^2}\right)^{-1/2} \approx \dfrac1x\left(1 - \dfrac{a^2}{2x^2}\right)$, so
$$V_A \approx \frac{kq a^2}{x^3} \propto \frac{1}{x^3}.$$

**3.** For $y > a$:
$$V_B = k\left(\frac{2q}{y} - \frac{q}{y-a} - \frac{q}{y+a}\right) = kq\left(\frac{2}{y} - \frac{2y}{y^2 - a^2}\right) = -\frac{2kq a^2}{y\,(y^2 - a^2)}.$$

**4.** For $y \gg a$: $V_B \approx -\dfrac{2kqa^2}{y^3} \propto \dfrac{1}{y^3}$. The quadrupole (zero total charge and zero dipole moment) creates a potential that decreases as $\frac{1}{r^3}$, faster than that of the dipole ($\frac{1}{r^2}$).
