---
ue: STI 2043
matiere: Mécanique II (mécanique du solide)
ecole: ENSPY · Université de Yaoundé I
filiere: MSP · Niveau 2
type: td
num: 1
titre: Torseurs, cinématique, inertie et dynamique du solide
annee: 2025-2026
citation: Si j'ai vu plus loin, c'est en me tenant sur les épaules de géants.
auteur: Isaac Newton, lettre à Robert Hooke (5 février 1676)
---

# Sujet

**Objectifs :** réduire un torseur et trouver son axe central, utiliser la relation de transport des vitesses et le centre instantané de rotation, calculer des moments d'inertie, appliquer le principe fondamental de la dynamique et le théorème de l'énergie cinétique à un solide.

Le repère $(O, \vec x, \vec y, \vec z)$ est orthonormé direct ; $g = 9{,}81\ \text{m·s}^{-2}$.

## Exercice 1 — Réduction d'un torseur

On considère deux forces : $\vec F_1 = \vec x$ appliquée en $A(0, 1, 0)$ et $\vec F_2 = 2\vec z$ appliquée en $B(1, 0, 0)$ (en newtons et en mètres).

1. Déterminer les éléments de réduction en $O$ du torseur $\{\mathcal{T}\}$ de ces deux forces : résultante $\vec R$ et moment $\vec M_O$.
2. Calculer l'invariant scalaire. Ce torseur est-il un glisseur ? un couple ?
3. Déterminer le pas et l'axe central du torseur. Vérifier en un point de l'axe que le moment est colinéaire à $\vec R$.

## Exercice 2 — Roulement sans glissement

Un disque de centre $C$ et de rayon $r$ roule sans glisser sur l'axe $(O, \vec x)$, dans le plan $(O, \vec x, \vec y)$. On note $x_C$ l'abscisse de $C$ et $\theta$ l'angle de rotation du disque autour de $\vec z$.

1. Écrire la condition de roulement sans glissement au point de contact $I$. En déduire la relation entre $\dot x_C$ et $\dot\theta$.
2. Déterminer les vitesses du point $I$, du point le plus haut $H$ et du point $D$ situé à l'avant, à la hauteur de $C$.
3. Quel est le centre instantané de rotation du disque ? Quelle est la trajectoire d'un point de la périphérie ?

## Exercice 3 — L'échelle qui glisse

Une échelle $AB$ de longueur $L$ glisse : $A$ reste sur l'axe $(O, \vec x)$ (sol) et $B$ sur l'axe $(O, \vec y)$ (mur). On repère la position par un angle $\theta \in \left[0, \frac\pi2\right]$ tel que $A = (L\cos\theta, 0)$ et $B = (0, L\sin\theta)$ ($\theta$ est l'angle que fait l'échelle avec le sol).

1. Déterminer géométriquement le centre instantané de rotation $I$ de l'échelle.
2. En déduire la base et la roulante (trajectoires de $I$ dans le repère fixe et dans le repère lié à l'échelle).
3. Quelle est la trajectoire du milieu $G$ de l'échelle ?

## Exercice 4 — Moments d'inertie

1. Calculer le moment d'inertie d'une tige homogène de masse $m$ et de longueur $L$ par rapport à un axe perpendiculaire passant par son milieu, puis par une extrémité (théorème de Huygens).
2. Calculer le moment d'inertie d'un disque plein homogène de masse $m$ et de rayon $R$ par rapport à son axe.
3. Rappeler les moments d'inertie d'un cylindre creux (cerceau) et d'une sphère pleine par rapport à un axe de symétrie.

## Exercice 5 — Course sur un plan incliné

Un cylindre plein homogène (masse $m$, rayon $R$) roule sans glisser sur un plan incliné d'un angle $\alpha$ sur l'horizontale. Il part du repos. Le coefficient de frottement est $f$.

1. Par le principe fondamental de la dynamique (résultante et moment en $G$), déterminer l'accélération $a$ du centre et la force de frottement $T$.
2. À quelle condition sur $f$ le roulement sans glissement est-il possible ?
3. Retrouver la vitesse après une descente de hauteur $h$ par le théorème de l'énergie cinétique.
4. On lâche en même temps un cerceau, un cylindre plein et une boule de même rayon. Lequel arrive en bas le premier ?

## Exercice 6 — Pendule pesant

Une tige homogène de masse $m$ et de longueur $L = 1$ m tourne sans frottement autour d'un axe horizontal passant par une extrémité $O$. On note $\theta$ l'angle avec la verticale descendante.

1. Établir l'équation du mouvement par le théorème du moment cinétique en $O$.
2. Dans l'approximation des petits angles, calculer la période des oscillations.
3. Quelle est la longueur du pendule simple de même période ?

## Exercice 7 — Le tabouret tournant

Un étudiant est assis sur un tabouret tournant sans frottement, bras tendus, avec un haltère dans chaque main. Le moment d'inertie de l'ensemble autour de l'axe vaut $J_1 = 3\ \text{kg·m}^2$ et la vitesse angulaire $\omega_1 = 2$ rad/s. Il ramène les bras contre lui : $J_2 = 1{,}2\ \text{kg·m}^2$.

1. Quelle grandeur se conserve ? Pourquoi ? Calculer $\omega_2$.
2. Comparer les énergies cinétiques avant et après. D'où vient la différence ?

# Corrigé

## Exercice 1

**1.** $\vec R = \vec F_1 + \vec F_2 = (1, 0, 2)$. Les moments en $O$ valent
$$\overrightarrow{OA} \wedge \vec F_1 = (0, 1, 0) \wedge (1, 0, 0) = (0, 0, -1), \qquad \overrightarrow{OB} \wedge \vec F_2 = (1, 0, 0) \wedge (0, 0, 2) = (0, -2, 0),$$
d'où $\vec M_O = (0, -2, -1)$.

**2.** $\mathcal{I} = \vec R \cdot \vec M_O = 0 + 0 - 2 = -2 \neq 0$. Ce n'est **ni un glisseur** (il faudrait $\mathcal{I} = 0$ avec $\vec R \ne \vec 0$) **ni un couple** ($\vec R \neq \vec 0$) : c'est un torseur quelconque.

**3.** **Pas :** $p = \dfrac{\vec R \cdot \vec M_O}{\|\vec R\|^2} = -\dfrac25$. **Axe central :** c'est la droite passant par $P_0$ tel que
$$\overrightarrow{OP_0} = \frac{\vec R \wedge \vec M_O}{\|\vec R\|^2} = \frac{(4, 1, -2)}{5} = (0{,}8\ ;\ 0{,}2\ ;\ -0{,}4),$$
dirigée par $\vec R = (1, 0, 2)$.
**Vérification :** $\vec M_{P_0} = \vec M_O + \overrightarrow{P_0O} \wedge \vec R = (0, -2, -1) - (0{,}4\ ;\ -2\ ;\ -0{,}2) = (-0{,}4\ ;\ 0\ ;\ -0{,}8) = -0{,}4\,\vec R$. Le moment est bien colinéaire à $\vec R$, avec le coefficient $p$.

## Exercice 2

**1.** La vitesse de glissement est nulle : $\vec V(I \in \text{disque}/\text{sol}) = \vec 0$. Par transport des vitesses,
$$\vec V_I = \vec V_C + \overrightarrow{IC} \wedge \vec\Omega = \dot x_C\,\vec x + r\vec y \wedge \dot\theta\vec z = (\dot x_C + r\dot\theta)\,\vec x = \vec 0,$$
donc $\boxed{\dot x_C = -r\dot\theta}$. Le disque avance vers les $x$ croissants quand il tourne dans le sens horaire ($\dot\theta < 0$).

**2.** On pose $v = \dot x_C$ et $\vec\Omega = -\frac{v}{r}\vec z$.
- $\vec V_I = \vec 0$.
- $\vec V_H = \vec V_C + \overrightarrow{HC} \wedge \vec\Omega = v\vec x + (-r\vec y) \wedge \left(-\frac vr\vec z\right) = v\vec x + v\vec x = \boxed{2v\,\vec x}$.
- $\vec V_D = v\vec x + (-r\vec x) \wedge \left(-\frac vr \vec z\right) = v\vec x - v\vec y$ : norme $v\sqrt2$, dirigée à $45°$ vers le bas.

**3.** $I$ a une vitesse nulle : c'est le **centre instantané de rotation**. Les vitesses sont perpendiculaires à $\overrightarrow{IM}$ et proportionnelles à $IM$, ce que confirment $V_H = 2v$ (car $IH = 2r$) et $V_D = v\sqrt2$ (car $ID = r\sqrt2$). Un point de la périphérie décrit une **cycloïde**, avec des points de rebroussement à chaque contact avec le sol.

## Exercice 3

**1.** $\vec V_A$ est porté par $\vec x$ et $\vec V_B$ par $\vec y$. Le CIR est à l'intersection des perpendiculaires à ces vitesses : la verticale passant par $A$ et l'horizontale passant par $B$. Donc
$$I = (L\cos\theta,\ L\sin\theta).$$

**2.** **Base :** $OI = L$ quel que soit $\theta$, donc $I$ décrit le **cercle de centre $O$ et de rayon $L$** (dans le repère fixe).
**Roulante :** dans le repère de l'échelle, l'angle $\widehat{AIB}$ est droit (rectangle $OAIB$), donc $I$ décrit le **cercle de diamètre $[AB]$**. Le mouvement de l'échelle revient au roulement sans glissement de ce cercle à l'intérieur du cercle de rayon $L$.

**3.** $G = \left(\frac L2\cos\theta, \frac L2\sin\theta\right)$, donc $OG = \frac L2$ : $G$ décrit un **arc du cercle de centre $O$ et de rayon $\frac{L}{2}$** (un quart de cercle quand $\theta$ varie de $\frac\pi2$ à 0).

## Exercice 4

**1.** Avec la masse linéique $\lambda = \frac mL$ :
$$J_G = \int_{-L/2}^{L/2} x^2\,\lambda\,\mathrm{d}x = \lambda\frac{L^3}{12} = \boxed{\frac{mL^2}{12}}, \qquad J_\text{extr} = J_G + m\left(\frac L2\right)^2 = \boxed{\frac{mL^2}{3}}\ \ \text{(Huygens)}.$$

**2.** On découpe le disque en couronnes de rayon $\rho$ et d'épaisseur $\mathrm{d}\rho$ : $\mathrm{d}m = \sigma\,2\pi\rho\,\mathrm{d}\rho$, avec $\sigma = \frac{m}{\pi R^2}$.
$$J = \int_0^R \rho^2\,\sigma\,2\pi\rho\,\mathrm{d}\rho = 2\pi\sigma\frac{R^4}{4} = \boxed{\frac{mR^2}{2}}.$$

**3.** **Cerceau** (cylindre creux mince) : toute la masse est à la distance $R$, donc $J = mR^2$. **Sphère pleine** : $J = \frac25 mR^2$.

## Exercice 5

**1.** On note $x$ l'abscisse de $G$ le long de la pente, vers le bas, $N$ la réaction normale et $T$ le frottement, dirigé vers le haut.
- Résultante, selon la pente : $m a = mg\sin\alpha - T$ ; perpendiculairement : $N = mg\cos\alpha$.
- Moment en $G$ : $J\dot\omega = TR$, avec $J = \frac12 mR^2$.
- Roulement sans glissement : $a = R\dot\omega$, donc $T = \frac{J a}{R^2} = \frac12 m a$.

On en tire
$$\frac32 m a = mg\sin\alpha \quad\Longrightarrow\quad \boxed{a = \frac23 g\sin\alpha}, \qquad \boxed{T = \frac13 mg\sin\alpha}.$$

**2.** Lois de Coulomb : il faut $T \le fN$, c'est-à-dire $\frac13 mg\sin\alpha \le f\,mg\cos\alpha$, soit $\boxed{f \ge \frac{\tan\alpha}{3}}$.

**3.** Le roulement sans glissement ne dissipe pas d'énergie : la puissance de $T$ est nulle, car le point de contact est immobile. On a donc
$$\frac12 m v^2 + \frac12 J\frac{v^2}{R^2} = mgh \ \Longrightarrow\ \frac34 m v^2 = mgh \ \Longrightarrow\ v = \sqrt{\frac{4gh}{3}}.$$

**4.** En général, $a = \dfrac{g\sin\alpha}{1 + J/(mR^2)}$ :
- cerceau ($J/mR^2 = 1$) : $a = 0{,}5\,g\sin\alpha$ ;
- cylindre plein ($\frac12$) : $a \approx 0{,}67\,g\sin\alpha$ ;
- boule ($\frac25$) : $a \approx 0{,}71\,g\sin\alpha$.

**La boule gagne**, puis vient le cylindre, puis le cerceau, quels que soient la masse et le rayon. Moins la masse est loin de l'axe, moins il faut d'énergie pour la mettre en rotation.

## Exercice 6

**1.** Moment cinétique en $O$ : $J_O\dot\theta$, avec $J_O = \frac{mL^2}{3}$. Seul le poids, appliqué en $G$ à la distance $\frac L2$, a un moment non nul : $-mg\frac L2\sin\theta$. Donc
$$\frac{mL^2}{3}\ddot\theta = -mg\frac{L}{2}\sin\theta \quad\Longrightarrow\quad \boxed{\ddot\theta + \frac{3g}{2L}\sin\theta = 0}.$$

**2.** Pour $\sin\theta \approx \theta$ : oscillateur harmonique de pulsation $\omega_0 = \sqrt{\frac{3g}{2L}}$, d'où
$$T = 2\pi\sqrt{\frac{2L}{3g}} = 2\pi\sqrt{\frac{2}{3 \times 9{,}81}} \approx \boxed{1{,}64\ \text{s}}.$$

**3.** Le pendule simple a la période $2\pi\sqrt{\ell/g}$, donc $\ell = \frac{2L}{3} \approx 0{,}67$ m.

## Exercice 7

**1.** Les forces extérieures (poids, réaction de l'axe) ont un moment nul par rapport à l'axe (pas de frottement) : le **moment cinétique par rapport à l'axe se conserve**.
$$J_1\omega_1 = J_2\omega_2 \quad\Longrightarrow\quad \omega_2 = \frac{3 \times 2}{1{,}2} = \boxed{5\ \text{rad/s}}.$$

**2.** $E_1 = \frac12 J_1\omega_1^2 = 6$ J et $E_2 = \frac12 J_2\omega_2^2 = 15$ J. L'énergie cinétique **augmente de 9 J** : c'est le **travail des muscles** de l'étudiant, qui tire les haltères vers l'axe contre l'effet centrifuge (dans le repère tournant). Les forces intérieures ne changent pas le moment cinétique, mais elles peuvent changer l'énergie cinétique. C'est le principe de la patineuse qui accélère sa pirouette.
