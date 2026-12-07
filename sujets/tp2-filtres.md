---
ue: STI 2053
matiere: TP Laboratoire de physique 2
ecole: ENSPY · Université de Yaoundé I
filiere: MSP · Niveau 2
type: tp
num: 1
titre: Filtres passifs du premier et du second ordre
annee: 2025-2026
citation: Dans les champs de l'observation, le hasard ne favorise que les esprits préparés.
auteur: Louis Pasteur, discours à la Faculté des sciences de Lille (7 décembre 1854)
---

# Sujet

**But du TP :** tracer expérimentalement le diagramme de Bode d'un filtre $RC$ passe-bas et d'un filtre $RLC$ passe-bande, mesurer une fréquence de coupure, un facteur de qualité et un déphasage à l'oscilloscope.

**Matériel type :** générateur basse fréquence (GBF), oscilloscope bicourbe, boîtes de résistances et de capacités, bobine d'inductance $L$ et de résistance interne $r$, fils.

**À faire avant la séance :** répondre aux questions de préparation ci-dessous. Le corrigé te permet de vérifier tes réponses.

## Rappels

- Gain en décibels : $G_\text{dB} = 20\log\dfrac{U_{s}}{U_{e}}$ (valeurs crête ou efficaces, mais les mêmes pour les deux voies).
- Déphasage à l'oscilloscope : si $u_s$ est en retard de $\Delta t$ sur $u_e$, alors $\varphi = -360° \times \dfrac{\Delta t}{T}$.
- On fait les mesures à $U_e$ constant et l'on choisit des fréquences **régulièrement espacées en échelle logarithmique** : par exemple 1 ; 2 ; 5 ; 10 ; 20 ; 50… (en Hz, kHz).

## Question 1 — Filtre RC passe-bas (préparation)

On prend $R = 10\ \text{k}\Omega$ et $C = 10$ nF, la sortie étant prise aux bornes de $C$.

1. Rappeler $\underline H$ et calculer la fréquence de coupure $f_c$.
2. Quels gain (en dB) et déphasage attend-on à $f_c$, à $f_c/10$ et à $10 f_c$ ?
3. À $f_c$, quel décalage temporel $\Delta t$ doit-on lire entre les deux voies ?
4. Pourquoi l'oscilloscope (impédance d'entrée $1\ \text{M}\Omega$) ne perturbe-t-il presque pas la mesure ?

## Question 2 — Filtre RLC passe-bande (préparation)

On prend $R = 100\ \Omega$, $L = 10$ mH, $C = 100$ nF, la sortie étant prise aux bornes de $R$.

1. Calculer $f_0$, le facteur de qualité $Q$ et la bande passante $\Delta f$ en négligeant $r$.
2. La bobine a en réalité une résistance $r = 20\ \Omega$. Comment sont modifiés $Q$ et le gain maximal ?
3. Proposer une méthode rapide pour repérer $f_0$ à l'oscilloscope, sans tracer toute la courbe.

## Question 3 — Exploitation

1. Comment mesurer précisément $f_c$ sur la courbe expérimentale ?
2. Comment vérifier la pente de l'asymptote de haute fréquence ?
3. Citer deux sources d'écart entre la théorie et l'expérience.

# Corrigé

## Question 1

**1.** $\underline H = \dfrac{1}{1 + jRC\omega}$ et
$$f_c = \frac{1}{2\pi RC} = \frac{1}{2\pi \times 10^4 \times 10^{-8}} \approx 1\,592\ \text{Hz}.$$

**2.**

| Fréquence | $\lvert \underline H \rvert$ | $G$ (dB) | $\varphi$ |
|---|---|---|---|
| $f_c/10$ | $\approx 0{,}995$ | $\approx -0{,}04$ | $\approx -5{,}7°$ |
| $f_c$ | $0{,}707$ | $-3$ | $-45°$ |
| $10 f_c$ | $\approx 0{,}0995$ | $\approx -20$ | $\approx -84{,}3°$ |

**3.** $\varphi = -45°$, soit un huitième de période : $\Delta t = \dfrac{T}{8} = \dfrac{1}{8 f_c} \approx 79\ \mu\text{s}$, la sortie étant **en retard** sur l'entrée.

**4.** L'oscilloscope est une charge de $1\ \text{M}\Omega$ en parallèle sur $C$. Elle est très grande devant $R = 10\ \text{k}\Omega$ et devant $|Z_C|$ dans la zone utile : le courant qu'elle dérive est négligeable. *Attention :* le câble coaxial ajoute environ 100 pF, ce qui reste négligeable devant 10 nF.

## Question 2

**1.** $\omega_0 = \dfrac{1}{\sqrt{LC}} = \dfrac{1}{\sqrt{10^{-2} \times 10^{-7}}} \approx 31\,600\ \text{rad/s}$, soit $f_0 \approx 5\,030$ Hz. Puis
$$Q = \frac1R\sqrt{\frac LC} = \frac{316}{100} \approx 3{,}2, \qquad \Delta f = \frac{f_0}{Q} \approx 1\,590\ \text{Hz}.$$

**2.** La résistance totale du circuit devient $R + r = 120\ \Omega$. Donc $Q = \dfrac{L\omega_0}{R + r} \approx 2{,}6$ : le filtre est **moins sélectif**. À la résonance, la sortie est prise sur $R$ seule : $H_\text{max} = \dfrac{R}{R + r} \approx 0{,}83$, soit environ $-1{,}6$ dB au lieu de 0 dB.

**3.** À la résonance, $u_R$ est **en phase** avec $u_e$. On règle la fréquence jusqu'à ce que les deux courbes soient en phase. En **mode XY**, l'ellipse se réduit alors à un **segment de droite** : c'est très précis.

## Question 3

**1.** On repère le gain maximal $G_\text{max}$ (le plateau), puis la fréquence où $G = G_\text{max} - 3$ dB. On peut aussi chercher directement la fréquence où $\varphi = -45°$, ce qui est souvent plus précis.

**2.** Sur le diagramme en échelle logarithmique, on mesure le gain à deux fréquences séparées d'une décade, loin au-delà de $f_c$ : la différence doit être proche de $-20$ dB (ordre 1) ou $-40$ dB (ordre 2).

**3.** On peut citer :
- les tolérances des composants (souvent 5 à 10 %) ;
- la résistance de sortie du GBF (environ $50\ \Omega$), en série avec le filtre ;
- la résistance interne de la bobine ;
- les erreurs de lecture à l'oscilloscope (calibres mal choisis, traces trop petites).
