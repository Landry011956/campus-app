---
lang: en
ue: STI 2043
matiere: Mechanics II (rigid-body mechanics)
ecole: ENSPY · University of Yaoundé I
filiere: MSP · Level 2
type: td
num: 1
titre: Screws (torsors), kinematics, inertia and dynamics of rigid bodies
annee: 2025-2026
citation: If I have seen further it is by standing on the shoulders of giants.
auteur: Isaac Newton, letter to Robert Hooke (5 February 1676)
---

# Sujet

**Goals:** reduce a screw (torsor) and find its central axis, use the velocity transport formula and the instantaneous centre of rotation, compute moments of inertia, apply the fundamental principle of dynamics and the kinetic energy theorem to a rigid body.

The frame $(O, \vec x, \vec y, \vec z)$ is orthonormal and right-handed; $g = 9.81\ \text{m·s}^{-2}$.

## Exercise 1 — Reducing a screw

Consider two forces: $\vec F_1 = \vec x$ applied at $A(0, 1, 0)$ and $\vec F_2 = 2\vec z$ applied at $B(1, 0, 0)$ (in newtons and metres).

1. Find the reduction elements at $O$ of the screw $\{\mathcal{T}\}$ of these two forces: resultant $\vec R$ and moment $\vec M_O$.
2. Compute the scalar invariant. Is this screw a sliding vector? a couple?
3. Find the pitch and the central axis of the screw. Check at a point of the axis that the moment is collinear with $\vec R$.

## Exercise 2 — Rolling without slipping

A disc with centre $C$ and radius $r$ rolls without slipping on the axis $(O, \vec x)$, in the plane $(O, \vec x, \vec y)$. Let $x_C$ be the abscissa of $C$ and $\theta$ the rotation angle of the disc about $\vec z$.

1. Write the rolling-without-slipping condition at the contact point $I$. Deduce the relation between $\dot x_C$ and $\dot\theta$.
2. Find the velocities of $I$, of the highest point $H$ and of the point $D$ at the front, at the height of $C$.
3. What is the instantaneous centre of rotation of the disc? What is the path of a point on the rim?

## Exercise 3 — The sliding ladder

A ladder $AB$ of length $L$ slides: $A$ stays on the axis $(O, \vec x)$ (floor) and $B$ on the axis $(O, \vec y)$ (wall). The position is described by an angle $\theta \in \left[0, \frac\pi2\right]$ such that $A = (L\cos\theta, 0)$ and $B = (0, L\sin\theta)$ ($\theta$ is the angle between the ladder and the floor).

1. Find geometrically the instantaneous centre of rotation $I$ of the ladder.
2. Deduce the fixed and moving centrodes (paths of $I$ in the fixed frame and in the frame attached to the ladder).
3. What is the path of the midpoint $G$ of the ladder?

## Exercise 4 — Moments of inertia

1. Compute the moment of inertia of a uniform rod of mass $m$ and length $L$ about a perpendicular axis through its midpoint, then through one end (parallel axis theorem).
2. Compute the moment of inertia of a uniform solid disc of mass $m$ and radius $R$ about its axis.
3. Recall the moments of inertia of a thin hollow cylinder (hoop) and of a solid sphere about an axis of symmetry.

## Exercise 5 — Race down an incline

A uniform solid cylinder (mass $m$, radius $R$) rolls without slipping down a plane inclined at an angle $\alpha$ to the horizontal. It starts from rest. The friction coefficient is $f$.

1. Using the fundamental principle of dynamics (resultant and moment about $G$), find the acceleration $a$ of the centre and the friction force $T$.
2. Under what condition on $f$ is rolling without slipping possible?
3. Find the speed after descending a height $h$ using the kinetic energy theorem.
4. A hoop, a solid cylinder and a ball of the same radius are released together. Which one reaches the bottom first?

## Exercise 6 — Compound pendulum

A uniform rod of mass $m$ and length $L = 1$ m rotates without friction about a horizontal axis through one end $O$. Let $\theta$ be the angle with the downward vertical.

1. Derive the equation of motion with the angular momentum theorem about $O$.
2. In the small-angle approximation, compute the period of oscillation.
3. What is the length of the simple pendulum with the same period?

## Exercise 7 — The rotating stool

A student sits on a frictionless rotating stool, arms outstretched, holding a dumbbell in each hand. The moment of inertia of the whole system about the axis is $J_1 = 3\ \text{kg·m}^2$ and the angular velocity is $\omega_1 = 2$ rad/s. The student pulls the arms in: $J_2 = 1.2\ \text{kg·m}^2$.

1. Which quantity is conserved? Why? Compute $\omega_2$.
2. Compare the kinetic energies before and after. Where does the difference come from?

# Corrigé

## Exercise 1

**1.** $\vec R = \vec F_1 + \vec F_2 = (1, 0, 2)$. The moments about $O$ are
$$\overrightarrow{OA} \wedge \vec F_1 = (0, 1, 0) \wedge (1, 0, 0) = (0, 0, -1), \qquad \overrightarrow{OB} \wedge \vec F_2 = (1, 0, 0) \wedge (0, 0, 2) = (0, -2, 0),$$
hence $\vec M_O = (0, -2, -1)$.

**2.** $\mathcal{I} = \vec R \cdot \vec M_O = 0 + 0 - 2 = -2 \neq 0$. It is **neither a sliding vector** (that would require $\mathcal{I} = 0$ with $\vec R \ne \vec 0$) **nor a couple** ($\vec R \neq \vec 0$): it is a general screw.

**3.** **Pitch:** $p = \dfrac{\vec R \cdot \vec M_O}{\|\vec R\|^2} = -\dfrac25$. **Central axis:** it is the line through $P_0$ such that
$$\overrightarrow{OP_0} = \frac{\vec R \wedge \vec M_O}{\|\vec R\|^2} = \frac{(4, 1, -2)}{5} = (0.8,\ 0.2,\ -0.4),$$
directed by $\vec R = (1, 0, 2)$.
**Check:** $\vec M_{P_0} = \vec M_O + \overrightarrow{P_0O} \wedge \vec R = (0, -2, -1) - (0.4, -2, -0.2) = (-0.4, 0, -0.8) = -0.4\,\vec R$. The moment is indeed collinear with $\vec R$, with coefficient $p$.

## Exercise 2

**1.** The slip velocity is zero: $\vec V(I \in \text{disc}/\text{ground}) = \vec 0$. By velocity transport,
$$\vec V_I = \vec V_C + \overrightarrow{IC} \wedge \vec\Omega = \dot x_C\,\vec x + r\vec y \wedge \dot\theta\vec z = (\dot x_C + r\dot\theta)\,\vec x = \vec 0,$$
so $\boxed{\dot x_C = -r\dot\theta}$. The disc moves towards increasing $x$ when it turns clockwise ($\dot\theta < 0$).

**2.** Let $v = \dot x_C$ and $\vec\Omega = -\frac{v}{r}\vec z$.
- $\vec V_I = \vec 0$.
- $\vec V_H = \vec V_C + \overrightarrow{HC} \wedge \vec\Omega = v\vec x + (-r\vec y) \wedge \left(-\frac vr\vec z\right) = v\vec x + v\vec x = \boxed{2v\,\vec x}$.
- $\vec V_D = v\vec x + (-r\vec x) \wedge \left(-\frac vr \vec z\right) = v\vec x - v\vec y$: magnitude $v\sqrt2$, pointing $45°$ downwards.

**3.** $I$ has zero velocity: it is the **instantaneous centre of rotation**. Velocities are perpendicular to $\overrightarrow{IM}$ and proportional to $IM$, as confirmed by $V_H = 2v$ (since $IH = 2r$) and $V_D = v\sqrt2$ (since $ID = r\sqrt2$). A point on the rim describes a **cycloid**, with cusps each time it touches the ground.

## Exercise 3

**1.** $\vec V_A$ is along $\vec x$ and $\vec V_B$ along $\vec y$. The ICR lies at the intersection of the perpendiculars to these velocities: the vertical through $A$ and the horizontal through $B$. So
$$I = (L\cos\theta,\ L\sin\theta).$$

**2.** **Fixed centrode:** $OI = L$ whatever $\theta$, so $I$ describes the **circle with centre $O$ and radius $L$** (in the fixed frame).
**Moving centrode:** in the ladder's frame, the angle $\widehat{AIB}$ is a right angle (rectangle $OAIB$), so $I$ describes the **circle with diameter $[AB]$**. The motion of the ladder amounts to this circle rolling without slipping inside the circle of radius $L$.

**3.** $G = \left(\frac L2\cos\theta, \frac L2\sin\theta\right)$, so $OG = \frac L2$: $G$ describes an **arc of the circle with centre $O$ and radius $\frac{L}{2}$** (a quarter circle as $\theta$ goes from $\frac\pi2$ to 0).

## Exercise 4

**1.** With linear density $\lambda = \frac mL$:
$$J_G = \int_{-L/2}^{L/2} x^2\,\lambda\,\mathrm{d}x = \lambda\frac{L^3}{12} = \boxed{\frac{mL^2}{12}}, \qquad J_\text{end} = J_G + m\left(\frac L2\right)^2 = \boxed{\frac{mL^2}{3}}\ \ \text{(parallel axes)}.$$

**2.** Cut the disc into rings of radius $\rho$ and width $\mathrm{d}\rho$: $\mathrm{d}m = \sigma\,2\pi\rho\,\mathrm{d}\rho$, with $\sigma = \frac{m}{\pi R^2}$.
$$J = \int_0^R \rho^2\,\sigma\,2\pi\rho\,\mathrm{d}\rho = 2\pi\sigma\frac{R^4}{4} = \boxed{\frac{mR^2}{2}}.$$

**3.** **Hoop** (thin hollow cylinder): all the mass is at distance $R$, so $J = mR^2$. **Solid sphere:** $J = \frac25 mR^2$.

## Exercise 5

**1.** Let $x$ be the position of $G$ along the slope, downwards, $N$ the normal reaction and $T$ the friction force, pointing up the slope.
- Resultant along the slope: $m a = mg\sin\alpha - T$; perpendicular to it: $N = mg\cos\alpha$.
- Moment about $G$: $J\dot\omega = TR$, with $J = \frac12 mR^2$.
- Rolling without slipping: $a = R\dot\omega$, so $T = \frac{J a}{R^2} = \frac12 m a$.

Hence
$$\frac32 m a = mg\sin\alpha \quad\Longrightarrow\quad \boxed{a = \frac23 g\sin\alpha}, \qquad \boxed{T = \frac13 mg\sin\alpha}.$$

**2.** Coulomb's laws: we need $T \le fN$, that is $\frac13 mg\sin\alpha \le f\,mg\cos\alpha$, so $\boxed{f \ge \frac{\tan\alpha}{3}}$.

**3.** Rolling without slipping dissipates no energy: the power of $T$ is zero, since the contact point is at rest. Therefore
$$\frac12 m v^2 + \frac12 J\frac{v^2}{R^2} = mgh \ \Longrightarrow\ \frac34 m v^2 = mgh \ \Longrightarrow\ v = \sqrt{\frac{4gh}{3}}.$$

**4.** In general, $a = \dfrac{g\sin\alpha}{1 + J/(mR^2)}$:
- hoop ($J/mR^2 = 1$): $a = 0.5\,g\sin\alpha$;
- solid cylinder ($\frac12$): $a \approx 0.67\,g\sin\alpha$;
- ball ($\frac25$): $a \approx 0.71\,g\sin\alpha$.

**The ball wins**, then the cylinder, then the hoop, whatever their mass and radius. The closer the mass is to the axis, the less energy it takes to set it spinning.

## Exercise 6

**1.** Angular momentum about $O$: $J_O\dot\theta$, with $J_O = \frac{mL^2}{3}$. Only the weight, applied at $G$ at distance $\frac L2$, has a non-zero moment: $-mg\frac L2\sin\theta$. Hence
$$\frac{mL^2}{3}\ddot\theta = -mg\frac{L}{2}\sin\theta \quad\Longrightarrow\quad \boxed{\ddot\theta + \frac{3g}{2L}\sin\theta = 0}.$$

**2.** For $\sin\theta \approx \theta$: harmonic oscillator with angular frequency $\omega_0 = \sqrt{\frac{3g}{2L}}$, so
$$T = 2\pi\sqrt{\frac{2L}{3g}} = 2\pi\sqrt{\frac{2}{3 \times 9.81}} \approx \boxed{1.64\ \text{s}}.$$

**3.** The simple pendulum has period $2\pi\sqrt{\ell/g}$, so $\ell = \frac{2L}{3} \approx 0.67$ m.

## Exercise 7

**1.** The external forces (weight, reaction of the axis) have zero moment about the axis (no friction): the **angular momentum about the axis is conserved**.
$$J_1\omega_1 = J_2\omega_2 \quad\Longrightarrow\quad \omega_2 = \frac{3 \times 2}{1.2} = \boxed{5\ \text{rad/s}}.$$

**2.** $E_1 = \frac12 J_1\omega_1^2 = 6$ J and $E_2 = \frac12 J_2\omega_2^2 = 15$ J. The kinetic energy **increases by 9 J**: this is the **work done by the student's muscles**, pulling the dumbbells towards the axis against the centrifugal effect (in the rotating frame). Internal forces do not change the angular momentum, but they can change the kinetic energy. This is how a figure skater speeds up a spin.
