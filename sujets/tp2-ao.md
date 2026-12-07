---
ue: STI 2053
matiere: TP Laboratoire de physique 2
ecole: ENSPY · Université de Yaoundé I
filiere: MSP · Niveau 2
type: tp
num: 2
titre: Amplificateur opérationnel
annee: 2025-2026
citation: Peu importe la beauté de votre théorie, peu importe votre intelligence : si elle ne concorde pas avec l'expérience, elle est fausse.
auteur: Richard Feynman, The Character of Physical Law (1965)
---

# Sujet

**But du TP :** câbler et caractériser les montages inverseur, non-inverseur, intégrateur et dérivateur ; observer les limites d'un AO réel (saturation, vitesse de balayage).

**Matériel type :** AO (TL081 ou µA741) sur platine, alimentation symétrique $\pm 15$ V, GBF, oscilloscope, résistances et condensateurs.

**Sécurité du montage :** câbler **alimentation coupée** ; brancher le $+15$ V, le $-15$ V et la masse **avant** d'appliquer un signal d'entrée.

## Rappels

- AO idéal en régime linéaire : $v_+ = v_-$ et $i_+ = i_- = 0$.
- Tension de saturation : $V_\text{sat} \approx 13{,}5$ V sous $\pm 15$ V, selon le modèle.
- **Vitesse de balayage** (*slew rate*) $SR$ : la sortie ne peut pas varier plus vite que $SR$. Ordres de grandeur : $0{,}5\ \text{V}/\mu\text{s}$ pour le 741, $13\ \text{V}/\mu\text{s}$ pour le TL081.

## Question 1 — Amplificateurs (préparation)

On prend $R_1 = 10\ \text{k}\Omega$ et $R_2 = 100\ \text{k}\Omega$.

1. Donner le gain de l'inverseur et celui du non-inverseur.
2. Inverseur, entrée sinusoïdale de 1 kHz : quelle est l'amplitude de sortie pour une entrée de 1 V d'amplitude ? pour 2 V ? Décrire ce qu'on verra à l'écran dans le second cas.
3. On garde 1 V d'amplitude d'entrée (sortie de 10 V) et l'on augmente la fréquence. Avec un 741, à partir de quelle fréquence la sortie se déforme-t-elle (en triangle) ? Et avec un TL081 ?

## Question 2 — Intégrateur et dérivateur (préparation)

1. **Intégrateur** ($R = 10\ \text{k}\Omega$ en entrée, $C = 10$ nF en contre-réaction) : on applique un carré $\pm 1$ V à 1 kHz. Prévoir la forme et l'amplitude crête à crête de la sortie.
2. Pourquoi faut-il ajouter une résistance $R_p$ (par exemple $1\ \text{M}\Omega$) en parallèle sur $C$ ?
3. **Dérivateur** ($C = 10$ nF en entrée, $R = 10\ \text{k}\Omega$ en contre-réaction) : on applique un triangle de $2$ V crête à crête à 1 kHz. Prévoir la sortie.

## Question 3 — Exploitation

1. Comment mesurer le gain d'un montage en dB, et vérifier son signe (inversion) ?
2. Comment mettre en évidence et mesurer la vitesse de balayage ?

# Corrigé

## Question 1

**1.** Inverseur : $A = -\dfrac{R_2}{R_1} = -10$. Non-inverseur : $A = 1 + \dfrac{R_2}{R_1} = 11$.

**2.** Pour 1 V, la sortie vaut **10 V** d'amplitude, en opposition de phase avec l'entrée. Pour 2 V, on attend 20 V, ce qui dépasse $V_\text{sat} \approx 13{,}5$ V : la sortie est **écrêtée**. On voit une sinusoïde « coupée » en haut et en bas, avec des paliers à $\pm 13{,}5$ V environ.

**3.** La pente maximale de $V_m\sin(\omega t)$ vaut $V_m\omega$. La sortie suit tant que $V_m \cdot 2\pi f \le SR$, d'où
$$f_\text{max} = \frac{SR}{2\pi V_m}.$$
- 741 : $f_\text{max} = \dfrac{0{,}5 \times 10^6}{2\pi \times 10} \approx \boxed{8\ \text{kHz}}$.
- TL081 : $f_\text{max} \approx \dfrac{13 \times 10^6}{2\pi \times 10} \approx \boxed{200\ \text{kHz}}$. En pratique, le produit gain-bande (environ 3 MHz) limite d'abord : avec un gain de 10, la bande passante est d'environ 300 kHz.

## Question 2

**1.** $v_s = -\dfrac{1}{RC}\displaystyle\int v_e\,\mathrm{d}t$, avec $RC = 10^{-4}$ s. Sur chaque demi-période (0,5 ms), $v_e = \pm 1$ V est constante : la sortie varie linéairement, avec une pente de $\mp 10^4$ V/s. On obtient un **triangle** de $10^4 \times 0{,}5 \times 10^{-3} = 5$ V **crête à crête**.

**2.** Sans $R_p$, le gain en continu est infini : le moindre décalage (offset de l'AO, composante continue du GBF) est intégré et la sortie **dérive jusqu'à saturer**. $R_p$ limite le gain en continu à $-\dfrac{R_p}{R} = -100$. Le montage intègre correctement pour $f \gg \dfrac{1}{2\pi R_p C} \approx 16$ Hz, ce qui est bien le cas à 1 kHz.

**3.** $v_s = -RC\,\dfrac{\mathrm{d}v_e}{\mathrm{d}t}$. Le triangle de 2 V crête à crête monte de 2 V en 0,5 ms, d'où une pente de $\pm 4\,000$ V/s. La sortie est un **carré** de $\pm RC \times 4\,000 = \pm 0{,}4$ V. En pratique, on voit des oscillations parasites aux changements de pente : on les amortit avec une petite résistance en série avec $C$.

## Question 3

**1.** On mesure les amplitudes crête à crête des deux voies avec des calibres adaptés, puis $G_\text{dB} = 20\log\dfrac{V_s}{V_e}$. L'inversion se voit en superposant les voies (opposition de phase) ou en mode XY : on obtient un segment de pente négative.

**2.** On applique un **carré** d'amplitude assez grande au suiveur ou à l'inverseur : la sortie montre des fronts inclinés au lieu de fronts verticaux. La pente de ces fronts, $\dfrac{\Delta V}{\Delta t}$ mesurée à l'oscilloscope, donne $SR$.
