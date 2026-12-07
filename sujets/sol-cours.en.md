---
lang: en
ue: STI 2043
matiere: Mechanics II (rigid-body mechanics)
ecole: ENSPY · University of Yaoundé I
filiere: MSP · Level 2
type: cours
titre: Key points of the semester
annee: 2025-2026
citation: If I have seen further it is by standing on the shoulders of giants.
auteur: Isaac Newton, letter to Robert Hooke (5 February 1676)
---

# Sujet

**How to use this summary:** it gathers the tools, theorems and methods you need to know. Then practise with tutorial sheet no. 1.

## 1. Screws (torsors)

- A **screw** $\{\mathcal{T}\}$ is defined by its **resultant** $\vec R$ and a moment field satisfying the transport formula (Varignon):
$$\vec M_B = \vec M_A + \overrightarrow{BA} \wedge \vec R.$$
- **Invariants:** $\vec R$, and the **scalar invariant** $\vec R \cdot \vec M_A$ (independent of $A$).
- **Special screws:**
  - **sliding vector**: $\vec R \ne \vec 0$ and $\vec R \cdot \vec M = 0$; there are points where the moment is zero (a single force);
  - **couple**: $\vec R = \vec 0$; the moment is the same everywhere.
- **Central axis** (if $\vec R \neq \vec 0$): the set of points where $\vec M \parallel \vec R$, the line through $P_0$ with $\overrightarrow{AP_0} = \dfrac{\vec R \wedge \vec M_A}{\|\vec R\|^2}$, directed by $\vec R$. The **pitch** is $p = \dfrac{\vec R \cdot \vec M_A}{\|\vec R\|^2}$.
- **Comoment** of two screws: $\vec R_1 \cdot \vec M_{2,A} + \vec R_2 \cdot \vec M_{1,A}$ (independent of $A$). It is the **power** when a kinematic screw and a screw of mechanical actions are combined.

## 2. Rigid-body kinematics

- **Kinematic screw:** $\{\mathcal{V}\} = \{\vec\Omega\ ;\ \vec V_A\}$, with $\vec V_B = \vec V_A + \overrightarrow{BA} \wedge \vec\Omega$. Velocities are **equiprojective**: $\vec V_A \cdot \overrightarrow{AB} = \vec V_B \cdot \overrightarrow{AB}$.
- **Composition of motions:**
  - $\vec V(M/R_0) = \vec V(M/R_1) + \vec V(M \in R_1/R_0)$;
  - $\vec\Omega_{2/0} = \vec\Omega_{2/1} + \vec\Omega_{1/0}$.
- **Vector differentiation:** $\left.\dfrac{\mathrm{d}\vec u}{\mathrm{d}t}\right|_{R_0} = \left.\dfrac{\mathrm{d}\vec u}{\mathrm{d}t}\right|_{R_1} + \vec\Omega_{1/0} \wedge \vec u$.
- **Contact at a point $I$:** the **slip velocity** is $\vec V_g = \vec V(I \in S_1/S_2)$. **Rolling without slipping** means $\vec V_g = \vec 0$ (for example, $v = R\omega$ for a wheel).
- **Plane motion:** the **instantaneous centre of rotation** $I$ (point of zero velocity) lies at the intersection of the perpendiculars to the velocities of two points. All velocities are $\vec V_M = \vec\Omega \wedge \overrightarrow{IM}$. The path of $I$ is the **fixed centrode** in the fixed frame and the **moving centrode** in the body frame.

## 3. Mass geometry

- **Centre of mass:** $m\,\overrightarrow{OG} = \int \overrightarrow{OM}\,\mathrm{d}m$.
- **Inertia operator (matrix)** at $O$:
$$I_O = \begin{pmatrix} A & -F & -E \\ -F & B & -D \\ -E & -D & C \end{pmatrix}, \qquad A = \int (y^2 + z^2)\,\mathrm{d}m, \quad D = \int yz\,\mathrm{d}m, \ \dots$$
Any plane of material symmetry cancels two products of inertia.
- **Moment of inertia** about the axis $\Delta$ with unit vector $\vec u$: $J_\Delta = \vec u \cdot I_O\,\vec u$.
- **Parallel axis theorem (Huygens):** $J_\Delta = J_{\Delta_G} + m\,d^2$ (parallel axes, $\Delta_G$ through $G$).
- **To know:**
  - rod ($L$): $\frac{mL^2}{12}$ at the centre, $\frac{mL^2}{3}$ at one end;
  - hoop: $mR^2$;
  - solid disc or cylinder: $\frac{mR^2}{2}$;
  - solid sphere: $\frac25 mR^2$;
  - hollow sphere: $\frac23 mR^2$.

## 4. Kinetics

- **Linear momentum:** $m\vec V_G$. **Angular momentum:** $\vec\sigma_A = \int \overrightarrow{AM} \wedge \vec V_M\,\mathrm{d}m$, with $\vec\sigma_B = \vec\sigma_A + \overrightarrow{BA} \wedge m\vec V_G$.
- **In practice:** $\vec\sigma_G = I_G\,\vec\Omega$; if $A$ is a fixed point of the body, $\vec\sigma_A = I_A\,\vec\Omega$.
- **Kinetic energy (König):** $E_c = \frac12 m V_G^2 + \frac12\,\vec\Omega \cdot I_G\,\vec\Omega$. For rotation about a fixed axis $\Delta$, $E_c = \frac12 J_\Delta\,\omega^2$.

## 5. Dynamics

- **Fundamental principle** (in an inertial frame): the dynamic screw equals the screw of external actions.
  - **Resultant theorem:** $m\,\vec a_G = \sum \vec F_\text{ext}$.
  - **Dynamic moment theorem:** $\vec\delta_A = \sum \vec M_A(\vec F_\text{ext})$. At $G$ or at a fixed point, $\vec\delta = \dfrac{\mathrm{d}\vec\sigma}{\mathrm{d}t}$.
- **Rotation about a fixed axis:** $J_\Delta\,\ddot\theta = \mathcal{M}_\Delta$.
- **Kinetic energy theorem:** $\dfrac{\mathrm{d}E_c}{\mathrm{d}t} = \mathcal{P}_\text{ext} + \mathcal{P}_\text{int}$, with $\mathcal{P}_\text{int} = 0$ for a rigid body.
- **Energy first integral:** if all actions are conservative or do no work, $E_c + E_p = \text{const}$. This is the case for rolling without slipping, an ideal pivot and a frictionless joint.
- **Coulomb's laws:** $\|\vec T\| \le f\,\|\vec N\|$ without slipping; $\|\vec T\| = f\,\|\vec N\|$, with $\vec T$ opposite to $\vec V_g$, when slipping.
- **Conservation of angular momentum:** if the moment of external actions about a fixed axis is zero, $\sigma_\Delta = J_\Delta\,\omega$ is conserved.

## 6. Method for a dynamics problem

1. Isolate the system and list the **external actions**, including the unknown joint forces.
2. Choose the theorem according to the goal: the **moment** about a point where unknowns have zero moment (pivot, contact point), or **energy** to get an equation directly, without joint unknowns.
3. Add the **kinematic relations** (rolling without slipping, joints).
4. Check the hypotheses at the end: no-slip condition $|T| \le f N$, contact maintained $N > 0$.

## 7. Common mistakes

- Applying $\vec\delta_A = \dfrac{\mathrm{d}\vec\sigma_A}{\mathrm{d}t}$ at an arbitrary moving point $A$: this is wrong in general.
- Forgetting the parallel axis theorem when the axis does not pass through $G$.
- Assuming that a friction force always equals $fN$: this holds only when slipping.
- Confusing the velocity of the geometric contact point with the velocity of the body point in contact.
